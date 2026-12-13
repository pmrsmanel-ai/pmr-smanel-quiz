-- PMR SMANEL Quiz | Jalankan seluruh file ini di Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default 'Admin',
  role text not null default 'admin' check (role in ('admin')),
  created_at timestamptz not null default now()
);
create table if not exists public.materials (
  id uuid primary key default gen_random_uuid(), name text not null unique,
  description text default '', created_at timestamptz not null default now()
);
create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(), material_id uuid references public.materials(id) on delete set null,
  question text not null, question_type text not null check(question_type in ('single','boolean','short','essay','case')),
  explanation text default '', difficulty text not null default 'Sedang' check(difficulty in ('Mudah','Sedang','Sulit')),
  default_points integer not null default 10 check(default_points >= 0), created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.question_options (
  id uuid primary key default gen_random_uuid(), question_id uuid not null references public.questions(id) on delete cascade,
  option_label text not null, option_text text not null, sort_order integer not null default 0
);
-- Kunci jawaban disimpan terpisah agar tidak ikut terbaca peserta.
create table if not exists public.question_keys (
  question_id uuid primary key references public.questions(id) on delete cascade,
  correct_value text not null, explanation text default '', updated_at timestamptz not null default now()
);
create table if not exists public.quiz_sessions (
  id uuid primary key default gen_random_uuid(), code text not null unique,
  title text not null, description text default '', status text not null default 'waiting' check(status in ('waiting','live','review','completed')),
  current_session_question_id uuid, allow_late_join boolean not null default true,
  allow_answer_change boolean not null default true, show_results boolean not null default false,
  show_leaderboard boolean not null default true, created_by uuid references auth.users(id),
  created_at timestamptz not null default now(), started_at timestamptz, ended_at timestamptz
);
create table if not exists public.session_questions (
  id uuid primary key default gen_random_uuid(), session_id uuid not null references public.quiz_sessions(id) on delete cascade,
  question_id uuid not null references public.questions(id), sort_order integer not null,
  status text not null default 'queued' check(status in ('queued','open','closed','revealed')),
  duration_seconds integer not null default 30 check(duration_seconds between 5 and 3600),
  points integer not null default 10 check(points >= 0), opened_at timestamptz, closed_at timestamptz,
  unique(session_id, sort_order)
);
alter table public.quiz_sessions drop constraint if exists quiz_sessions_current_session_question_id_fkey;
alter table public.quiz_sessions add constraint quiz_sessions_current_session_question_id_fkey foreign key(current_session_question_id) references public.session_questions(id) on delete set null;
create table if not exists public.participants (
  id uuid primary key default gen_random_uuid(), session_id uuid not null references public.quiz_sessions(id) on delete cascade,
  display_name text not null, unit_name text not null, token_hash text not null,
  joined_at timestamptz not null default now(), last_seen_at timestamptz not null default now()
);
create table if not exists public.answers (
  id uuid primary key default gen_random_uuid(), participant_id uuid not null references public.participants(id) on delete cascade,
  session_question_id uuid not null references public.session_questions(id) on delete cascade,
  answer_text text not null, is_correct boolean, score numeric(8,2) not null default 0,
  submitted_at timestamptz not null default now(), graded_at timestamptz,
  unique(participant_id, session_question_id)
);
create table if not exists public.essay_grades (
  answer_id uuid primary key references public.answers(id) on delete cascade,
  score numeric(8,2) not null default 0, feedback text default '', graded_by uuid references auth.users(id), graded_at timestamptz not null default now()
);

create index if not exists idx_sessions_code on public.quiz_sessions(code);
create index if not exists idx_session_questions_session on public.session_questions(session_id,sort_order);
create index if not exists idx_participants_session on public.participants(session_id);
create index if not exists idx_answers_question on public.answers(session_question_id);

create or replace function public.is_admin() returns boolean language sql stable security definer set search_path=public as $$
 select exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='admin');
$$;

-- Keamanan: JANGAN membuat semua akun baru otomatis menjadi admin.
-- Buat akun admin melalui Supabase Auth Dashboard, lalu jalankan:
-- insert into public.profiles(id,full_name,role) values ('UUID_AUTH_USER','Nama Admin','admin');

-- Peserta bergabung tanpa akun permanen. Token mentah hanya dikembalikan sekali ke perangkat peserta.
create or replace function public.join_quiz(p_code text,p_name text,p_unit text)
returns jsonb language plpgsql security definer set search_path=public as $$
declare s public.quiz_sessions; pid uuid; raw_token text;
begin
 select * into s from public.quiz_sessions where code=upper(trim(p_code));
 if not found then raise exception 'Kode sesi tidak ditemukan.'; end if;
 if s.status='completed' or (s.status='live' and not s.allow_late_join) then raise exception 'Sesi tidak menerima peserta baru.'; end if;
 if length(trim(p_name))<2 or length(trim(p_unit))<2 then raise exception 'Nama dan unit PMR wajib diisi.'; end if;
 raw_token:=encode(gen_random_bytes(32),'hex');
 insert into public.participants(session_id,display_name,unit_name,token_hash) values(s.id,trim(p_name),trim(p_unit),encode(digest(raw_token,'sha256'),'hex')) returning id into pid;
 return jsonb_build_object('participant_id',pid,'token',raw_token,'session_id',s.id,'session_title',s.title);
end; $$;

create or replace function public.submit_quiz_answer(p_token text,p_session_question_id uuid,p_answer text)
returns jsonb language plpgsql security definer set search_path=public as $$
declare p public.participants; sq public.session_questions; s public.quiz_sessions; prior public.answers; k public.question_keys; q public.questions; new_score numeric:=0; correct boolean:=null;
begin
 select * into p from public.participants where token_hash=encode(digest(p_token,'sha256'),'hex');
 if not found then raise exception 'Sesi peserta tidak valid. Silakan bergabung kembali.'; end if;
 select * into sq from public.session_questions where id=p_session_question_id;
 if not found then raise exception 'Soal tidak ditemukan.'; end if;
 select * into s from public.quiz_sessions where id=sq.session_id;
 if s.status<>'live' or s.current_session_question_id<>sq.id or sq.status<>'open' then raise exception 'Soal sudah ditutup atau belum dibuka.'; end if;
 select * into prior from public.answers where participant_id=p.id and session_question_id=sq.id;
 if found and not s.allow_answer_change then raise exception 'Jawaban sudah dikirim dan tidak dapat diubah.'; end if;
 if trim(coalesce(p_answer,''))='' then raise exception 'Jawaban tidak boleh kosong.'; end if;
 select * into q from public.questions where id=sq.question_id;
 if q.question_type in ('single','boolean','short') then
   select * into k from public.question_keys where question_id=q.id;
   if found then
     correct:=lower(trim(p_answer))=lower(trim(k.correct_value));
     if correct then new_score:=sq.points; end if;
   end if;
 end if;
 insert into public.answers(participant_id,session_question_id,answer_text,is_correct,score,submitted_at,graded_at)
 values(p.id,sq.id,trim(p_answer),correct,new_score,now(),case when correct is not null then now() else null end)
 on conflict(participant_id,session_question_id) do update set answer_text=excluded.answer_text,is_correct=excluded.is_correct,score=excluded.score,submitted_at=now(),graded_at=excluded.graded_at;
 update public.participants set last_seen_at=now() where id=p.id;
 return jsonb_build_object('ok',true,'submitted_at',now());
end; $$;

create or replace function public.admin_set_session_key(p_session_question_id uuid,p_correct_value text,p_explanation text default '')
returns void language plpgsql security definer set search_path=public as $$
declare sq public.session_questions; q public.questions; a record; isright boolean;
begin
 if not public.is_admin() then raise exception 'Akses admin diperlukan.'; end if;
 select * into sq from public.session_questions where id=p_session_question_id;
 select * into q from public.questions where id=sq.question_id;
 insert into public.question_keys(question_id,correct_value,explanation) values(q.id,trim(p_correct_value),coalesce(p_explanation,''))
 on conflict(question_id) do update set correct_value=excluded.correct_value,explanation=excluded.explanation,updated_at=now();
 for a in select an.id,an.answer_text from public.answers an where an.session_question_id=sq.id loop
   isright:=lower(trim(a.answer_text))=lower(trim(p_correct_value));
   update public.answers set is_correct=isright,score=case when isright then sq.points else 0 end,graded_at=now() where id=a.id;
 end loop;
end; $$;

create or replace function public.admin_grade_essay(p_answer_id uuid,p_score numeric,p_feedback text default '')
returns void language plpgsql security definer set search_path=public as $$
declare max_points integer;
begin
 if not public.is_admin() then raise exception 'Akses admin diperlukan.'; end if;
 select sq.points into max_points from public.answers a join public.session_questions sq on sq.id=a.session_question_id where a.id=p_answer_id;
 if max_points is null or p_score<0 or p_score>max_points then raise exception 'Nilai harus antara 0 dan %.',max_points; end if;
 insert into public.essay_grades(answer_id,score,feedback,graded_by) values(p_answer_id,p_score,coalesce(p_feedback,''),auth.uid())
 on conflict(answer_id) do update set score=excluded.score,feedback=excluded.feedback,graded_by=auth.uid(),graded_at=now();
 update public.answers set score=p_score,graded_at=now() where id=p_answer_id;
end; $$;

create or replace function public.participant_public_state(p_token text)
returns jsonb language plpgsql stable security definer set search_path=public as $$
declare p public.participants; s public.quiz_sessions; sq public.session_questions; q public.questions; opts jsonb; own_answer public.answers; show_key boolean:=false; k public.question_keys;
begin
 select * into p from public.participants where token_hash=encode(digest(p_token,'sha256'),'hex');
 if not found then raise exception 'Token peserta tidak valid.'; end if;
 select * into s from public.quiz_sessions where id=p.session_id;
 if s.current_session_question_id is null then return jsonb_build_object('session_status',s.status,'session_title',s.title,'question',null); end if;
 select * into sq from public.session_questions where id=s.current_session_question_id;
 select * into q from public.questions where id=sq.question_id;
 select coalesce(jsonb_agg(jsonb_build_object('label',option_label,'text',option_text) order by sort_order),'[]'::jsonb) into opts from public.question_options where question_id=q.id;
 select * into own_answer from public.answers where participant_id=p.id and session_question_id=sq.id;
 show_key:=sq.status='revealed' or (s.status='completed' and s.show_results);
 if show_key then select * into k from public.question_keys where question_id=q.id; end if;
 return jsonb_build_object('session_status',s.status,'session_title',s.title,'question',jsonb_build_object('session_question_id',sq.id,'question_id',q.id,'text',q.question,'type',q.question_type,'options',opts,'status',sq.status,'duration_seconds',sq.duration_seconds,'points',sq.points,'answer_submitted',own_answer.id is not null,'own_answer',own_answer.answer_text,'show_key',show_key,'correct_value',case when show_key then k.correct_value else null end,'explanation',case when show_key then coalesce(k.explanation,q.explanation) else null end,'is_correct',case when show_key then own_answer.is_correct else null end,'score',case when show_key then own_answer.score else null end));
end; $$;

-- RLS
alter table public.profiles enable row level security;
alter table public.materials enable row level security;
alter table public.questions enable row level security;
alter table public.question_options enable row level security;
alter table public.question_keys enable row level security;
alter table public.quiz_sessions enable row level security;
alter table public.session_questions enable row level security;
alter table public.participants enable row level security;
alter table public.answers enable row level security;
alter table public.essay_grades enable row level security;

create policy "admin profiles read" on public.profiles for select to authenticated using (public.is_admin());
create policy "admin materials all" on public.materials for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "admin questions all" on public.questions for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "admin options all" on public.question_options for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "admin keys all" on public.question_keys for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "admin sessions all" on public.quiz_sessions for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "public read session by code flow" on public.quiz_sessions for select to anon,authenticated using(status in ('waiting','live','review','completed'));
create policy "admin session questions all" on public.session_questions for all to authenticated using(public.is_admin()) with check(public.is_admin());
-- Peserta hanya dapat membaca daftar soal yang sudah dibuka/ditutup; kunci tetap berada di tabel terpisah.
create policy "public read visible session questions" on public.session_questions for select to anon,authenticated using(status in ('open','closed','revealed'));
create policy "admin participants read" on public.participants for select to authenticated using(public.is_admin());
create policy "admin answers read" on public.answers for select to authenticated using(public.is_admin());
create policy "admin grades read" on public.essay_grades for select to authenticated using(public.is_admin());
create policy "admin grades write" on public.essay_grades for all to authenticated using(public.is_admin()) with check(public.is_admin());

-- Realtime: aktifkan pada tabel berikut dari Database > Publications jika belum aktif.
do $$ begin
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='quiz_sessions') then alter publication supabase_realtime add table public.quiz_sessions; end if;
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='session_questions') then alter publication supabase_realtime add table public.session_questions; end if;
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='answers') then alter publication supabase_realtime add table public.answers; end if;
end $$;
alter table public.quiz_sessions replica identity full;
alter table public.session_questions replica identity full;
alter table public.answers replica identity full;

grant execute on function public.join_quiz(text,text,text) to anon,authenticated;
grant execute on function public.submit_quiz_answer(text,uuid,text) to anon,authenticated;
grant execute on function public.participant_public_state(text) to anon,authenticated;
grant execute on function public.admin_set_session_key(uuid,text,text) to authenticated;
grant execute on function public.admin_grade_essay(uuid,numeric,text) to authenticated;

insert into public.materials(name,description) values
('Kepalangmerahan','Sejarah, prinsip dasar, dan organisasi kepalangmerahan'),
('Pertolongan Pertama','Pengetahuan dan keterampilan pertolongan pertama'),
('Pendidikan Remaja Sebaya','Pendidikan dan keterampilan remaja sebaya'),
('Remaja Sehat Peduli Sesama','Materi kesehatan remaja dan kepedulian sosial'),
('Ayo Siaga Bencana','Kesiapsiagaan dan penanggulangan bencana'),
('Donor Darah','Pengetahuan donor darah'),
('Kepemimpinan','Kepemimpinan dan organisasi')
on conflict(name) do nothing;
