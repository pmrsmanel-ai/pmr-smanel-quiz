import { useEffect, useMemo, useState } from 'react'
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import { supabase, isConfigured } from './lib/supabase'
import * as XLSX from 'xlsx'
import { Activity, BookOpen, Check, ChevronRight, CircleHelp, ClipboardList, Clock3, Download, FileText, Home, LogOut, Menu, Plus, Radio, RefreshCw, ShieldCheck, Smartphone, Trophy, Users, X, Eye, EyeOff, Settings, Trash2, Play, Square, LockKeyhole } from 'lucide-react'

const cx=(...a)=>a.filter(Boolean).join(' ')
const fmt=(d)=>d?new Date(d).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'}):'-'
const codeGen=()=>`PMR${Math.random().toString(36).slice(2,7).toUpperCase()}`
function Notice({message,type='error',onClose}){if(!message)return null;return <div className={cx('rounded-xl px-4 py-3 text-sm flex items-start justify-between gap-3',type==='success'?'bg-emerald-50 text-emerald-800':'bg-rose-50 text-rose-800')}><span>{message}</span><button onClick={onClose}><X size={16}/></button></div>}
function Btn({children,variant='primary',className='',...props}){return <button className={cx('btn',variant==='primary'?'btn-primary':variant==='danger'?'btn-danger':variant==='outline'?'btn-outline':'btn-secondary',className)} {...props}>{children}</button>}
function Field({label,...props}){return <label className="block"><span className="label">{label}</span><input className="field" {...props}/></label>}
function TextArea({label,...props}){return <label className="block"><span className="label">{label}</span><textarea className="field min-h-24" {...props}/></label>}
function SetupNotice(){return <div className="min-h-screen flex items-center justify-center p-5"><div className="card p-7 max-w-xl w-full"><div className="w-14 h-14 rounded-2xl bg-red-50 text-red-700 flex items-center justify-center mb-4"><Settings/></div><h1 className="text-2xl font-bold">Konfigurasi Supabase belum diisi</h1><p className="muted mt-2 text-sm leading-6">Aplikasi sudah siap dijalankan, tetapi perlu dihubungkan ke database Supabase Anda.</p><ol className="list-decimal ml-5 mt-4 space-y-2 text-sm"><li>Buat proyek di Supabase.</li><li>Jalankan file <b>supabase/schema.sql</b> pada SQL Editor.</li><li>Salin <b>.env.example</b> menjadi <b>.env.local</b>.</li><li>Isi URL proyek dan anon public key.</li><li>Restart server dengan <code>npm run dev</code>.</li></ol><p className="text-xs muted mt-5">Jangan pernah memasukkan service_role key ke file frontend.</p></div></div>}
function App(){if(!isConfigured)return <SetupNotice/>;return <Routes><Route path="/" element={<Landing/>}/><Route path="/admin/login" element={<AdminLogin/>}/><Route path="/admin/*" element={<AdminGuard/>}/><Route path="/gabung" element={<JoinQuiz/>}/><Route path="/peserta" element={<ParticipantRoom/>}/><Route path="*" element={<Landing/>}/></Routes>}
function Landing(){
  return (
    <div className="min-h-screen overflow-hidden bg-[#fffafa] text-[#302735]">
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
        <Brand/>
        <Link
          to="/admin/login"
          className="rounded-full border-2 border-[#f3dfe2] bg-white px-3 py-2.5 text-xs sm:px-5 sm:py-3 sm:text-sm font-bold text-[#55434a] shadow-sm transition hover:-translate-y-1 hover:border-red-200 hover:bg-red-50"
        >
          <span className="flex items-center gap-2">
            <ShieldCheck size={17} className="text-[#b91c2b}"/>
            Login Admin
          </span>
        </Link>
      </header>

      <main className="relative mx-auto grid max-w-7xl items-center gap-9 px-4 pb-10 pt-6 sm:px-5 sm:pt-10 md:grid-cols-2 md:gap-12 md:px-8 md:pb-24 md:pt-16">

        <div className="pointer-events-none absolute -left-20 top-10 h-48 w-48 rounded-full bg-pink-100/60 blur-3xl"/>
        <div className="pointer-events-none absolute bottom-10 right-0 h-56 w-56 rounded-full bg-red-100/50 blur-3xl"/>

        <section className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-100 bg-white px-4 py-2 text-xs font-extrabold tracking-wide text-[#b91c2b] shadow-sm">
            <span className="animate-pulse">♥</span>
            LIVE QUIZ
            <span className="text-rose-300">•</span>
            PMR WIRA
            <span>✨</span>
          </div>

          <div className="mt-7">
            <div className="mb-2 text-lg font-bold text-[#b91c2b]">
              Hai, teman-teman! 👋
            </div>

            <h1 className="max-w-2xl text-[2.45rem] font-black leading-[1.12] tracking-tight text-[#302735] sm:text-5xl md:text-6xl">
              Halo, TIM
              <span className="block text-[#b91c2b]">
                PMR SMANEL!
                <span className="ml-2 inline-block">♥</span>
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#81747b] sm:mt-6 sm:text-base sm:leading-8 md:text-lg">
              Yuk, belajar sambil bermain! Asah pengetahuan kepalangmerahan,
              ikuti tantangan seru, dan tunjukkan kemampuan terbaikmu bersama
              teman-teman PMR.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row sm:mt-8">
            <Link
              to="/gabung"
              className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#c52230] to-[#a91525] px-7 py-4 font-extrabold text-white shadow-lg shadow-red-200 transition hover:-translate-y-1 hover:shadow-xl active:scale-95"
            >
              <span>Gabung Kuis</span>
              <ChevronRight size={19} className="transition group-hover:translate-x-1"/>
              <span>🎮</span>
            </Link>

            <Link
              to="/admin/login"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-[#f0dfe2] bg-white px-6 py-4 font-bold text-[#55434a] transition hover:-translate-y-1 hover:bg-rose-50"
            >
              <ShieldCheck size={18}/>
              Masuk Admin
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-4 gap-y-3 text-xs sm:mt-9 sm:gap-x-6 sm:text-sm font-medium text-[#81747b]">
            <span className="flex items-center gap-2">
              <Radio size={17} className="text-[#b91c2b}"/>
              Real-time
            </span>
            <span className="flex items-center gap-2">
              <Smartphone size={17} className="text-[#b91c2b}"/>
              Tanpa instalasi
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-[#b91c2b}"/>
              Dua akses
            </span>
          </div>
        </section>

        <section className="relative z-10 mx-auto w-full min-w-0 max-w-xl">
          <div className="absolute -right-3 -top-7 z-20 flex h-16 w-16 rotate-12 items-center justify-center rounded-2xl border-4 border-white bg-[#ffe1e5] text-3xl shadow-lg">
            ⭐
          </div>

          <div className="absolute -bottom-5 -left-4 z-20 flex h-14 w-14 -rotate-12 items-center justify-center rounded-2xl border-4 border-white bg-white text-3xl shadow-lg">
            💗
          </div>

          <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#d12b39] via-[#bd202e] to-[#991b2b] p-3 text-white shadow-xl shadow-red-200/70 sm:rounded-[34px] sm:p-9">

            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border-[35px] border-white/5"/>
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white/5"/>

            <div className="relative flex items-center justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-[.2em] text-rose-100">
                  PMR SMANEL
                </div>
                <div className="mt-1 text-sm font-medium text-white/80">
                  Quiz Adventure
                </div>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl sm:h-12 sm:w-12 bg-white/15">
                <Activity size={20}/>
              </div>
            </div>

            <div className="relative my-3 rounded-2xl border border-white/15 bg-white/10 p-3 text-center backdrop-blur-sm sm:my-9 sm:rounded-[25px] sm:p-6">
              <div className="text-6xl sm:text-7xl">🦺</div>
              <div className="mt-2 text-lg font-semibold leading-tight sm:mt-3 sm:text-3xl">
                Siap Jadi
                <br/>
                Juara Umum?
              </div>
              <p className="mt-2 text-xs leading-5 text-rose-100 sm:mt-3 sm:text-sm sm:leading-6">
                Belajar, berlatih, dan berkompetisi bersama!
              </p>
              <div className="mt-4 flex justify-center gap-2 text-xl">
                <span>❤️</span>
                <span>✨</span>
                <span>⭐</span>
              </div>
            </div>

            <div className="relative grid grid-cols-2 gap-2 sm:gap-3">
              <Link
                to="/gabung"
                className="group rounded-2xl border border-white/15 bg-white/15 p-3 transition sm:p-4 hover:-translate-y-1 hover:bg-white/25"
              >
                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg sm:mb-3 sm:h-10 sm:w-10 bg-white/20">
                  <Users size={22}/>
                </div>
                <div className="font-extrabold">Peserta 🎀</div>
                <div className="mt-1 text-xs leading-5 text-rose-100">
                  Yuk, ikutan kuis!
                </div>
                <div className="mt-2 text-[11px] font-medium text-white sm:mt-3 sm:text-xs">
                  Gabung sekarang →
                </div>
              </Link>

              <div className="rounded-2xl border border-white/15 bg-white/15 p-3 sm:p-4">
                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg sm:mb-3 sm:h-10 sm:w-10 bg-white/20">
                  <ShieldCheck size={22}/>
                </div>
                <div className="font-extrabold">Admin ⭐</div>
                <div className="mt-1 text-xs leading-5 text-rose-100">
                  Kelola permainan.
                </div>
                <div className="mt-2 text-[11px] font-medium text-white sm:mt-3 sm:text-xs">
                  Area pengelola
                </div>
              </div>
            </div>

            <div className="relative mt-3 flex items-center justify-center gap-2 text-[11px] font-medium text-rose-100 sm:mt-6 sm:text-xs">
              <span>Made with</span>
              <span className="text-base text-white">♥</span>
              <span>for PMR SMANEL</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-rose-100 bg-white/80 px-5 py-6 text-center text-xs text-[#81747b]">
        <div className="font-semibold">
          © {new Date().getFullYear()} PMR SMANEL Quiz
        </div>
        <div className="mt-1">
          SMAN 1 Aikmel • Belajar dengan semangat, berbagi dengan hati ♥
        </div>
      </footer>
    </div>
  )
}
function Brand(){return <Link to="/" className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-red-700 text-white flex items-center justify-center font-black">+</div><div><div className="font-extrabold tracking-tight">PMR SMANEL</div><div className="text-xs muted">QUIZ PLATFORM</div></div></Link>}
function AdminLogin(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [busy,setBusy]=useState(false)
  const [err,setErr]=useState('')
  const [showPassword,setShowPassword]=useState(false)
  const nav=useNavigate()

  async function login(e){
    e.preventDefault()
    setBusy(true)
    setErr('')
    const {error}=await supabase.auth.signInWithPassword({email,password})
    setBusy(false)
    if(error){
      setErr(error.message)
      return
    }
    nav('/admin')
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#fff7f8] px-4 py-8 sm:px-6">

      <div className="pointer-events-none absolute -left-24 -top-20 h-72 w-72 rounded-full bg-pink-200/40 blur-3xl"/>
      <div className="pointer-events-none absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-red-100/60 blur-3xl"/>

      <div className="relative w-full max-w-md">

        <div className="absolute -right-2 -top-5 z-10 flex h-14 w-14 rotate-12 items-center justify-center rounded-2xl border-4 border-white bg-[#ffe3e7] text-2xl shadow-lg">
          ⭐
        </div>

        <div className="card overflow-hidden rounded-[28px] border border-rose-100 bg-white p-5 shadow-xl shadow-rose-100/70 sm:p-8">

          <div className="flex justify-center">
            <Brand/>
          </div>

          <div className="mt-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[22px] bg-gradient-to-br from-[#c52230] to-[#991b2b] text-white shadow-lg shadow-red-200">
              <ShieldCheck size={32}/>
            </div>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-rose-50 px-4 py-2 text-xs font-bold text-[#b91c2b]">
              <span>♥</span>
              AREA ADMIN PMR SMANEL
            </div>

            <h1 className="mt-4 text-2xl font-black tracking-tight text-[#302735] sm:text-3xl">
              Halo, Admin! 👋
            </h1>

            <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[#81747b]">
              Silakan masuk untuk mengelola bank soal dan memulai keseruan kuis PMR.
            </p>
          </div>

          <div className="mt-7">
            <Notice message={err} onClose={()=>setErr('')}/>
          </div>

          <form onSubmit={login} className="mt-5 space-y-5">

            <Field
              label="Email Admin"
              type="email"
              value={email}
              onChange={e=>setEmail(e.target.value)}
              required
              placeholder="admin@email.com"
              autoComplete="username"
            />

            <label className="block">
              <span className="label">Password</span>
              <div className="relative">
                <input
                  className="field pr-12"
                  type={showPassword?'text':'password'}
                  value={password}
                  onChange={e=>setPassword(e.target.value)}
                  required
                  placeholder="Masukkan password"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={()=>setShowPassword(v=>!v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-[#9a858c] hover:bg-rose-50 hover:text-[#b91c2b]"
                  aria-label={showPassword?'Sembunyikan password':'Lihat password'}
                >
                  {showPassword?<EyeOff size={18}/>:<Eye size={18}/>}
                </button>
              </div>
            </label>

            <button
              type="submit"
              disabled={busy}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#c52230] to-[#a91525] px-5 py-3 font-extrabold text-white shadow-lg shadow-red-200 transition hover:-translate-y-1 hover:shadow-xl active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy?(
                <>
                  <span className="loader"/>
                  Memeriksa akun...
                </>
              ):(
                <>
                  <LockKeyhole size={18}/>
                  Masuk Dashboard
                  <ChevronRight size={18}/>
                </>
              )}
            </button>

          </form>

          <div className="mt-6 rounded-2xl border border-rose-100 bg-[#fff8f9] p-4 text-center">
            <div className="text-sm font-bold text-[#55434a]">
              Area khusus administrator 🔐
            </div>
            <p className="mt-1 text-xs leading-5 text-[#81747b]">
              Gunakan akun admin yang telah didaftarkan dan diberikan akses oleh pengelola aplikasi.
            </p>
          </div>

          <Link
            to="/"
            className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-[#8b747b] transition hover:text-[#b91c2b]"
          >
            <ChevronRight size={16} className="rotate-180"/>
            Kembali ke halaman utama
          </Link>

        </div>

        <div className="mt-5 text-center text-xs text-[#a18e94]">
          © {new Date().getFullYear()} PMR SMANEL Quiz
          <span className="mx-1 text-[#c52230]">♥</span>
          SMAN 1 Aikmel
        </div>

      </div>
    </div>
  )
}
function AdminGuard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [allowed, setAllowed] = useState(false);
  const [diagnostic, setDiagnostic] = useState(null);

  useEffect(() => {
    let active = true;

    async function checkAdmin() {
      setLoading(true);
      setDiagnostic(null);
      setAllowed(false);

      try {
        const {
          data: { session },
          error: sessionError,
        } = await supabase.auth.getSession();

        if (sessionError) throw sessionError;

        const currentUser = session?.user;

        if (!active) return;

        setUser(currentUser || null);

        if (!currentUser) {
          setLoading(false);
          return;
        }

        const { data: profile, error: profileError } =
          await supabase
            .from('profiles')
            .select('id, full_name, role')
            .eq('id', currentUser.id)
            .maybeSingle();

        if (!active) return;

        if (profileError) {
          setDiagnostic({
            type: 'error',
            message: profileError.message,
            code: profileError.code,
            userId: currentUser.id,
            email: currentUser.email,
          });
          setAllowed(false);
        } else if (!profile) {
          setDiagnostic({
            type: 'missing',
            message: 'Profil tidak ditemukan.',
            userId: currentUser.id,
            email: currentUser.email,
          });
          setAllowed(false);
        } else {
          setDiagnostic({
            type: 'success',
            message: 'Profil berhasil dibaca.',
            userId: currentUser.id,
            profileId: profile.id,
            email: currentUser.email,
            role: profile.role,
            fullName: profile.full_name,
          });

          setAllowed(profile.role === 'admin');
        }
      } catch (error) {
        if (!active) return;

        setDiagnostic({
          type: 'error',
          message: error.message || 'Terjadi kesalahan.',
        });
        setAllowed(false);
      } finally {
        if (active) setLoading(false);
      }
    }

    checkAdmin();

    const { data: listener } =
      supabase.auth.onAuthStateChange((event) => {
        if (event === 'SIGNED_OUT') {
          setUser(null);
          setAllowed(false);
          setDiagnostic(null);
          setLoading(false);
        }
      });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  if (loading) return <Loading />;

  if (!user) return <AdminLogin />;

  if (!allowed) {
    return (
      <div className="min-h-screen flex items-center justify-center p-5">
        <div className="card p-7 max-w-lg w-full">
          <LockKeyhole className="text-red-700" size={32} />

          <h2 className="font-bold text-xl mt-3">
            Akses Admin Belum Berhasil
          </h2>

          <p className="muted text-sm mt-2">
            Informasi pemeriksaan akun:
          </p>

          <div className="mt-4 space-y-3 text-sm">
            <div>
              <b>Email:</b>
              <p>{diagnostic?.email || user.email}</p>
            </div>

            <div>
              <b>UID Login:</b>
              <p className="break-all">{diagnostic?.userId || user.id}</p>
            </div>

            {diagnostic?.profileId && (
              <div>
                <b>Profile ID:</b>
                <p className="break-all">{diagnostic.profileId}</p>
              </div>
            )}

            {diagnostic?.role && (
              <div>
                <b>Role:</b>
                <p>{diagnostic.role}</p>
              </div>
            )}

            <div className="rounded-xl bg-red-50 p-4 text-red-800">
              <b>Hasil pemeriksaan:</b>
              <p className="mt-1 break-words">
                {diagnostic?.message || 'Profil belum dapat diverifikasi.'}
              </p>

              {diagnostic?.code && (
                <p className="mt-1">
                  Kode error: {diagnostic.code}
                </p>
              )}
            </div>
          </div>

          <Btn
            className="mt-5"
            variant="outline"
            onClick={() => supabase.auth.signOut()}
          >
            Keluar
          </Btn>
        </div>
      </div>
    );
  }

  return <AdminLayout />;
}
function Loading(){return <div className="min-h-screen grid place-items-center"><div className="text-center"><div className="loader mx-auto !border-red-200 !border-t-red-700"/><p className="muted text-sm mt-3">Memuat aplikasi...</p></div></div>}
const menu=[['Ringkasan',Home,'/admin'],['Bank Soal',BookOpen,'/admin/questions'],['Materi',ClipboardList,'/admin/materials'],['Sesi Kuis',Radio,'/admin/sessions'],['Hasil & Nilai',Trophy,'/admin/results']]
function AdminLayout(){const loc=useLocation(),nav=useNavigate(),[mobile,setMobile]=useState(false);async function logout(){await supabase.auth.signOut();nav('/')}return <div className="screen flex"><aside className={cx('sidebar min-h-screen p-4 flex flex-col',mobile?'fixed z-40 inset-y-0 left-0 shadow-xl':'hidden md:flex')}><Brand/><div className="mt-9 text-[10px] uppercase tracking-widest font-bold muted px-3 mb-2">Menu Utama</div>{menu.map(([name,Icon,path])=><Link key={path} to={path} onClick={()=>setMobile(false)} className={cx('navlink',loc.pathname===path?'active':'')}><Icon size={18}/>{name}</Link>)}<div className="mt-auto"><div className="bg-red-50 rounded-xl p-3 text-xs text-red-800 mb-3">PMR SMANEL Quiz<br/><span className="text-red-600">Panel administrator</span></div><button onClick={logout} className="navlink w-full"><LogOut size={18}/>Keluar</button></div></aside>{mobile&&<button onClick={()=>setMobile(false)} className="fixed inset-0 bg-black/30 z-30 md:hidden"/>}<div className="content"><header className="h-16 bg-white border-b flex items-center justify-between px-4 md:px-7"><button className="md:hidden" onClick={()=>setMobile(true)}><Menu/></button><div className="font-bold">Administrator</div><div className="text-xs muted">PMR SMANEL Quiz</div></header><main className="p-4 md:p-7 max-w-7xl mx-auto"><Routes><Route index element={<AdminDashboard/>}/><Route path="questions" element={<QuestionManager/>}/><Route path="materials" element={<MaterialManager/>}/><Route path="sessions" element={<SessionManager/>}/><Route path="live/:id" element={<LiveControl/>}/><Route path="results" element={<Results/>}/><Route path="*" element={<AdminDashboard/>}/></Routes></main></div></div>}
function PageTitle({title,desc,action}){return <div className="flex flex-wrap items-start justify-between gap-4 mb-6"><div><h1 className="text-2xl font-extrabold">{title}</h1><p className="muted text-sm mt-1">{desc}</p></div>{action}</div>}
function useAdminData(){const [sessions,setSessions]=useState([]);const [participants,setParticipants]=useState([]);async function refresh(){const {data}=await supabase.from('quiz_sessions').select('*').order('created_at',{ascending:false}).limit(30);setSessions(data||[]);if(data?.length){const ids=data.map(x=>x.id);const {data:p}=await supabase.from('participants').select('id,session_id,display_name,unit_name,joined_at').in('session_id',ids);setParticipants(p||[])}}useEffect(()=>{refresh()},[]);return {sessions,participants,refresh}}
function AdminDashboard(){
  const {sessions,participants,refresh}=useAdminData()
  const [count,setCount]=useState(0)
  const [loading,setLoading]=useState(false)

  async function loadCount(){
    const {count}=await supabase
      .from('questions')
      .select('id',{count:'exact',head:true})
    setCount(count||0)
  }

  useEffect(()=>{
    loadCount()
  },[])

  async function reload(){
    setLoading(true)
    await Promise.all([refresh(),loadCount()])
    setLoading(false)
  }

  const liveCount=sessions.filter(s=>s.status==='live').length
  const latest=sessions.slice(0,5)

  return (
    <div className="space-y-6 sm:space-y-7">

      {/* GREETING */}
      <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#c52230] via-[#bd202e] to-[#941b2a] p-5 text-white shadow-xl shadow-rose-200/60 sm:rounded-[30px] sm:p-8">

        <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10"/>
        <div className="pointer-events-none absolute -bottom-28 right-24 h-64 w-64 rounded-full bg-white/5"/>

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold tracking-wide text-rose-50">
            <span>♥</span>
            PMR SMANEL ADMIN SPACE
            <span>✨</span>
          </div>

          <h1 className="mt-5 text-2xl font-black leading-tight sm:text-3xl md:text-4xl">
            Halo, Admin! 👋
            <br/>
            Selamat datang kembali.
          </h1>

          <p className="mt-3 max-w-lg text-sm leading-6 text-rose-100 sm:text-base">
            Siap membuat kegiatan belajar dan kuis PMR menjadi lebih seru?
            Kelola soal, mulai sesi live, dan pantau jawaban peserta di sini.
          </p>

          <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row">
            <Link
              to="/admin/sessions"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-[#b91c2b] shadow-lg transition hover:-translate-y-0.5 hover:bg-rose-50"
            >
              <Plus size={18}/>
              Buat Kuis Baru
              <ChevronRight size={17}/>
            </Link>

            <Link
              to="/admin/questions"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
            >
              <BookOpen size={17}/>
              Kelola Bank Soal
            </Link>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-5 right-5 hidden rotate-12 text-7xl opacity-20 sm:block">
          🎀
        </div>
      </section>

      {/* STATISTIK */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-[#302735]">
              Ringkasan Aktivitas
            </h2>
            <p className="mt-1 text-xs text-[#8b7b82]">
              Statistik aplikasi PMR SMANEL Quiz.
            </p>
          </div>

          <button
            onClick={reload}
            disabled={loading}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-100 bg-white text-[#b91c2b] shadow-sm transition hover:bg-rose-50 disabled:opacity-50"
            title="Perbarui statistik"
          >
            <RefreshCw size={17} className={loading?'animate-spin':''}/>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">

          <div className="card rounded-2xl border-rose-100 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-[#bd202e]">
                <BookOpen size={20}/>
              </div>
              <span className="text-xl">📚</span>
            </div>
            <div className="mt-4 text-2xl font-black text-[#302735] sm:text-3xl">
              {count}
            </div>
            <div className="mt-1 text-xs font-semibold text-[#82737a] sm:text-sm">
              Total Soal
            </div>
          </div>

          <div className="card rounded-2xl border-rose-100 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <Radio size={20}/>
              </div>
              <span className="text-xl">🎮</span>
            </div>
            <div className="mt-4 text-2xl font-black text-[#302735] sm:text-3xl">
              {sessions.length}
            </div>
            <div className="mt-1 text-xs font-semibold text-[#82737a] sm:text-sm">
              Total Sesi
            </div>
          </div>

          <div className="card rounded-2xl border-rose-100 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
                <Users size={20}/>
              </div>
              <span className="text-xl">👥</span>
            </div>
            <div className="mt-4 text-2xl font-black text-[#302735] sm:text-3xl">
              {participants.length}
            </div>
            <div className="mt-1 text-xs font-semibold text-[#82737a] sm:text-sm">
              Peserta Terdata
            </div>
          </div>

          <div className="card rounded-2xl border-rose-100 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Activity size={20}/>
              </div>
              <span className="text-xl">🔥</span>
            </div>
            <div className="mt-4 text-2xl font-black text-[#302735] sm:text-3xl">
              {liveCount}
            </div>
            <div className="mt-1 text-xs font-semibold text-[#82737a] sm:text-sm">
              Sesi Berlangsung
            </div>
          </div>

        </div>
      </section>

      {/* MENU CEPAT */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-extrabold text-[#302735]">
            Menu Cepat ✨
          </h2>
          <p className="mt-1 text-xs text-[#8b7b82]">
            Pilih aktivitas yang ingin dikelola.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">

          <Link
            to="/admin/questions"
            className="group flex items-center gap-3 rounded-2xl border border-rose-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-[#bd202e]">
              <BookOpen size={23}/>
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-extrabold text-[#302735]">Bank Soal</div>
              <div className="mt-1 text-xs text-[#8b7b82]">Tambah dan edit soal</div>
            </div>
            <ChevronRight size={18} className="text-rose-300 transition group-hover:translate-x-1"/>
          </Link>

          <Link
            to="/admin/materials"
            className="group flex items-center gap-3 rounded-2xl border border-rose-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
              <ClipboardList size={23}/>
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-extrabold text-[#302735]">Materi</div>
              <div className="mt-1 text-xs text-[#8b7b82]">Atur kategori materi</div>
            </div>
            <ChevronRight size={18} className="text-rose-300 transition group-hover:translate-x-1"/>
          </Link>

          <Link
            to="/admin/sessions"
            className="group flex items-center gap-3 rounded-2xl border border-rose-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <Radio size={23}/>
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-extrabold text-[#302735]">Sesi Kuis</div>
              <div className="mt-1 text-xs text-[#8b7b82]">Buat dan mulai kuis</div>
            </div>
            <ChevronRight size={18} className="text-rose-300 transition group-hover:translate-x-1"/>
          </Link>

          <Link
            to="/admin/results"
            className="group flex items-center gap-3 rounded-2xl border border-rose-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
              <Trophy size={23}/>
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-extrabold text-[#302735]">Hasil & Nilai</div>
              <div className="mt-1 text-xs text-[#8b7b82]">Lihat leaderboard</div>
            </div>
            <ChevronRight size={18} className="text-rose-300 transition group-hover:translate-x-1"/>
          </Link>

        </div>
      </section>

      {/* SESI TERBARU */}
      <section className="overflow-hidden rounded-[24px] border border-rose-100 bg-white shadow-sm">

        <div className="flex items-center justify-between gap-3 border-b border-rose-50 p-4 sm:p-5">
          <div>
            <h2 className="font-extrabold text-[#302735]">
              Sesi Kuis Terbaru 🎀
            </h2>
            <p className="mt-1 text-xs text-[#8b7b82]">
              Pantau kegiatan kuis yang sudah dibuat.
            </p>
          </div>

          <Link
            to="/admin/sessions"
            className="shrink-0 text-xs font-extrabold text-[#b91c2b] hover:underline"
          >
            Lihat Semua
          </Link>
        </div>

        <div className="divide-y divide-rose-50">

          {latest.map(s=>(
            <div
              key={s.id}
              className="flex flex-col gap-3 p-4 transition hover:bg-rose-50/40 sm:flex-row sm:items-center sm:justify-between sm:px-5"
            >
              <div className="min-w-0 flex-1">
                <div className="break-words font-bold text-[#302735]">
                  {s.title}
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#8b7b82]">
                  <span>Kode:</span>
                  <span className="rounded-lg bg-rose-50 px-2 py-1 font-extrabold tracking-wider text-[#b91c2b]">
                    {s.code}
                  </span>
                  <span>•</span>
                  <span>{fmt(s.created_at)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <Status value={s.status}/>
                <Link
                  to={`/admin/live/${s.id}`}
                  className="inline-flex items-center gap-1 rounded-xl border border-rose-100 bg-white px-3 py-2 text-xs font-bold text-[#b91c2b] transition hover:bg-rose-50"
                >
                  Kelola
                  <ChevronRight size={15}/>
                </Link>
              </div>
            </div>
          ))}

          {!latest.length&&(
            <div className="px-5 py-10 text-center">
              <div className="text-4xl">🎈</div>
              <div className="mt-3 font-bold text-[#55434a]">
                Belum ada sesi kuis.
              </div>
              <p className="mt-1 text-xs text-[#8b7b82]">
                Yuk, buat sesi kuis pertama PMR SMANEL!
              </p>
              <Link
                to="/admin/sessions"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#b91c2b] px-4 py-2.5 text-sm font-bold text-white"
              >
                <Plus size={16}/>
                Buat Sesi
              </Link>
            </div>
          )}

        </div>
      </section>

      {/* FOOTER */}
      <div className="pb-3 text-center text-xs text-[#a18e94]">
        Made with <span className="text-[#c52230]">♥</span> for PMR SMANEL
      </div>

    </div>
  )
}
function Stat({icon:Icon,label,value}){return <div className="card p-3 sm:p-5 min-w-0"><div className="flex justify-between items-start gap-1"><span className="muted text-[11px] sm:text-sm leading-tight">{label}</span><Icon size={17} className="text-red-700 shrink-0"/></div><div className="text-xl sm:text-3xl font-black mt-2 sm:mt-3">{value}</div></div>}
function Status({value}){const map={waiting:['Menunggu','bg-amber-50 text-amber-700'],live:['Live','bg-emerald-50 text-emerald-700'],review:['Penilaian','bg-blue-50 text-blue-700'],completed:['Selesai','bg-gray-100 text-gray-700']};const [t,c]=map[value]||[value,'bg-gray-100'];return <span className={`pill ${c}`}>{t}</span>}
function QuestionManager() {
  const [questions, setQuestions] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [show, setShow] = useState(false);
  const [edit, setEdit] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [uploadRows, setUploadRows] = useState([]);
  const [uploadBusy, setUploadBusy] = useState(false);
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [deletingQuestions, setDeletingQuestions] = useState(false);
  const [readingExcel, setReadingExcel] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStage, setUploadStage] = useState('');

  const blank = {
    question: '',
    question_type: 'single',
    material_id: '',
    explanation: '',
    difficulty: 'Sedang',
    default_points: 10,
    options: [
      { label: 'A', text: '' },
      { label: 'B', text: '' },
      { label: 'C', text: '' },
      { label: 'D', text: '' }
    ],
    correct_value: 'A'
  };

  const [form, setForm] = useState(blank);

  async function load() {
    const [{ data: q, error: qe }, { data: m, error: me }] =
      await Promise.all([
        supabase.from('questions')
          .select('*,materials(name)')
          .order('created_at', { ascending: false }),
        supabase.from('materials')
          .select('*')
          .order('name')
      ]);

    if (qe) {
      setMsg('Gagal memuat bank soal: ' + qe.message);
      return;
    }

    if (me) {
      setMsg('Gagal memuat materi: ' + me.message);
      return;
    }

    setQuestions(q || []);
    setMaterials(m || []);
  }

  useEffect(() => {
    load();
  }, []);

  function open(q) {
    setEdit(q || null);

    if (!q) {
      setForm({
        ...blank,
        options: blank.options.map(x => ({ ...x }))
      });
    } else {
      supabase.from('question_options')
        .select('*')
        .eq('question_id', q.id)
        .order('sort_order')
        .then(({ data }) => {
          setForm(f => ({
            ...f,
            ...q,
            options: (data || []).map(o => ({
              label: o.option_label,
              text: o.option_text
            }))
          }));
        });

      supabase.from('question_keys')
        .select('correct_value')
        .eq('question_id', q.id)
        .maybeSingle()
        .then(({ data }) => {
          setForm(f => ({
            ...f,
            correct_value: data?.correct_value || ''
          }));
        });
    }

    setShow(true);
  }

  async function save(e) {
    e.preventDefault();
    setBusy(true);
    setMsg('');

    try {
      const payload = {
        question: form.question,
        question_type: form.question_type,
        material_id: form.material_id || null,
        explanation: form.explanation,
        difficulty: form.difficulty,
        default_points: Number(form.default_points)
      };

      let id = edit?.id;

      if (id) {
        const { error } = await supabase
          .from('questions')
          .update(payload)
          .eq('id', id);

        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from('questions')
          .insert(payload)
          .select('id')
          .single();

        if (error) throw error;
        id = data.id;
      }

      const { error: deleteError } = await supabase
        .from('question_options')
        .delete()
        .eq('question_id', id);

      if (deleteError) throw deleteError;

      if (['single', 'boolean'].includes(form.question_type)) {
        const opts = form.question_type === 'boolean'
          ? [
              { label: 'Benar', text: 'Benar' },
              { label: 'Salah', text: 'Salah' }
            ]
          : form.options;

        const { error } = await supabase
          .from('question_options')
          .insert(
            opts.filter(o => o.text.trim()).map((o, i) => ({
              question_id: id,
              option_label: o.label,
              option_text: o.text,
              sort_order: i
            }))
          );

        if (error) throw error;
      }

      if (form.correct_value.trim()) {
        const { error } = await supabase
          .from('question_keys')
          .upsert({
            question_id: id,
            correct_value: form.correct_value.trim(),
            explanation: form.explanation
          });

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('question_keys')
          .delete()
          .eq('question_id', id);

        if (error) throw error;
      }

      setShow(false);
      await load();
      setMsg('Soal berhasil disimpan.');
    } catch (e) {
      setMsg(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function deleteQuestions(ids, description = 'soal') {
    if (!ids.length) {
      setMsg('Pilih soal yang ingin dihapus.');
      return;
    }

    if (!confirm(
      `Hapus ${description} sebanyak ${ids.length} soal? Soal yang masih digunakan dalam sesi kuis akan dipertahankan.`
    )) return;

    setDeletingQuestions(true);
    setMsg('');

    try {
      const { data: linked, error: linkError } = await supabase
        .from('session_questions')
        .select('question_id')
        .in('question_id', ids);

      if (linkError) throw linkError;

      const blockedIds = new Set(
        (linked || []).map(item => item.question_id)
      );

      const safeIds = ids.filter(id => !blockedIds.has(id));

      if (!safeIds.length) {
        setMsg(
          `Tidak ada soal yang dihapus. ${blockedIds.size} soal masih digunakan dalam sesi kuis.`
        );
        return;
      }

      const { error } = await supabase
        .from('questions')
        .delete()
        .in('id', safeIds);

      if (error) throw error;

      setSelectedQuestions(previous =>
        previous.filter(id => !safeIds.includes(id))
      );

      await load();

      setMsg(
        `${safeIds.length} soal berhasil dihapus. ` +
        `${blockedIds.size} soal dipertahankan karena masih digunakan dalam sesi kuis.`
      );
    } catch (error) {
      setMsg('Gagal menghapus soal: ' + error.message);
    } finally {
      setDeletingQuestions(false);
    }
  }

  async function remove(q) {
    await deleteQuestions([q.id], 'soal ini');
  }

  async function removeSelected() {
    await deleteQuestions(selectedQuestions, 'soal terpilih');
  }

  async function removeAll() {
    await deleteQuestions(
      questions.map(q => q.id),
      'seluruh Bank Soal'
    );
  }
  function downloadTemplate() {
    const wb = XLSX.utils.book_new();

    const sheets = [
      {
        name: 'Pilihan Ganda',
        headers: [
          'pertanyaan', 'materi', 'opsi_a', 'opsi_b',
          'opsi_c', 'opsi_d', 'kunci_jawaban',
          'pembahasan', 'kesulitan', 'poin'
        ],
        sample: [
          'Apa kepanjangan PMR?', '', 'Palang Merah Remaja',
          'Palang Muda Remaja', 'Pemuda Merah Indonesia',
          'Palang Remaja Indonesia', 'A',
          'PMR adalah Palang Merah Remaja.', 'Mudah', 10
        ]
      },
      {
        name: 'Benar Salah',
        headers: [
          'pertanyaan', 'materi', 'kunci_jawaban',
          'pembahasan', 'kesulitan', 'poin'
        ],
        sample: [
          'PMR merupakan singkatan dari Palang Merah Remaja.',
          '', 'Benar', 'PMR adalah Palang Merah Remaja.',
          'Mudah', 10
        ]
      },
      {
        name: 'Jawaban Singkat',
        headers: [
          'pertanyaan', 'materi', 'pedoman_penilaian',
          'kesulitan', 'poin'
        ],
        sample: [
          'Sebutkan kepanjangan PMR!',
          '',
          'Jawaban harus menyebutkan Palang Merah Remaja.',
          'Sedang',
          10
        ]
      }
    ];

    sheets.forEach(item => {
      const ws = XLSX.utils.aoa_to_sheet([
        item.headers,
        item.sample
      ]);

      ws['!cols'] = item.headers.map(h => ({
        wch: h === 'pertanyaan' || h === 'pedoman_penilaian' || h === 'pembahasan'
          ? 48
          : 20
      }));

      XLSX.utils.book_append_sheet(wb, ws, item.name);
    });

    XLSX.writeFile(wb, 'Template_Upload_Quiz_PMR_SMANEL.xlsx');
  }

  async function readExcel(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setMsg('');
    setUploadRows([]);

    try {
      const workbook = XLSX.read(await file.arrayBuffer(), {
        type: 'array'
      });

      const sheetDefinitions = [
        { name: 'Pilihan Ganda', type: 'single' },
        { name: 'Benar Salah', type: 'boolean' },
        { name: 'Jawaban Singkat', type: 'short' }
      ];

      const materialMap = new Map(
        materials.map(m => [
          String(m.name).trim().toLowerCase(),
          m.id
        ])
      );

      const preview = [];

      for (const definition of sheetDefinitions) {
        const sheet = workbook.Sheets[definition.name];

        if (!sheet) continue;

        const rawRows = XLSX.utils.sheet_to_json(sheet, {
          defval: '',
          raw: false
        });

        rawRows.forEach((raw, index) => {
          const row = {};

          Object.entries(raw).forEach(([key, value]) => {
            row[String(key).trim().toLowerCase().replace(/\s+/g, '_')] = value;
          });

          const question = String(
            row.pertanyaan || row.question || ''
          ).trim();

          if (!question) return;

          const materialName = String(row.materi || '').trim();
          const materialId = materialName
            ? materialMap.get(materialName.toLowerCase()) || null
            : null;

          const explanation = String(
            row.pedoman_penilaian ||
            row.pembahasan ||
            row.explanation ||
            ''
          ).trim();

          const difficulty = String(
            row.kesulitan || 'Sedang'
          ).trim();

          const points = Number(
            String(row.poin || '10').trim()
          );

          const errors = [];
          let correctValue = '';

          const options = [
            { label: 'A', text: String(row.opsi_a || '').trim() },
            { label: 'B', text: String(row.opsi_b || '').trim() },
            { label: 'C', text: String(row.opsi_c || '').trim() },
            { label: 'D', text: String(row.opsi_d || '').trim() }
          ];

          if (materialName && !materialId) {
            errors.push('Materi tidak ditemukan di menu Materi.');
          }

          if (!['Mudah', 'Sedang', 'Sulit'].includes(difficulty)) {
            errors.push('Kesulitan harus Mudah, Sedang, atau Sulit.');
          }

          if (!Number.isFinite(points) || points < 0) {
            errors.push('Poin harus berupa angka minimal 0.');
          }

          if (definition.type === 'single') {
            correctValue = String(row.kunci_jawaban || '')
              .trim().toUpperCase();

            if (options.filter(o => o.text).length < 2) {
              errors.push('Minimal dua opsi harus diisi.');
            }

            if (!['A', 'B', 'C', 'D'].includes(correctValue)) {
              errors.push('Kunci jawaban harus A, B, C, atau D.');
            } else if (!options.find(o =>
              o.label === correctValue && o.text
            )) {
              errors.push('Opsi yang menjadi kunci belum diisi.');
            }
          }

          if (definition.type === 'boolean') {
            const answer = String(row.kunci_jawaban || '')
              .trim().toLowerCase();

            if (answer === 'benar' || answer === 'true') {
              correctValue = 'Benar';
            } else if (answer === 'salah' || answer === 'false') {
              correctValue = 'Salah';
            } else {
              errors.push('Kunci harus Benar atau Salah.');
            }
          }

          if (
            ['short', 'essay', 'case'].includes(definition.type) &&
            !explanation
          ) {
            errors.push('Pedoman penilaian wajib diisi.');
          }

          preview.push({
            rowNumber: `${definition.name} - ${index + 2}`,
            errors,
            data: {
              question,
              question_type: definition.type,
              material_id: materialId,
              explanation,
              difficulty,
              default_points: Number.isFinite(points) ? points : 10,
              options,
              correct_value: correctValue
            }
          });
        });
      }

      if (!preview.length) {
        throw new Error(
          'Tidak ada soal ditemukan. Gunakan template dengan lima nama sheet yang disediakan.'
        );
      }

      setUploadRows(preview);

      const validCount = preview.filter(x => !x.errors.length).length;
      const invalidCount = preview.length - validCount;

      setMsg(
        `Excel berhasil dibaca: ${validCount} soal valid dan ${invalidCount} soal perlu diperbaiki.`
      );
    } catch (error) {
      setMsg('Gagal membaca Excel: ' + error.message);
    } finally {
      e.target.value = '';
    }
  }
  async function importExcel() {
    const validRows = uploadRows.filter(x => !x.errors.length);

    if (!validRows.length) {
      setMsg('Tidak ada soal valid untuk diimpor.');
      return;
    }

    if (!confirm(`Impor ${validRows.length} soal valid ke Bank Soal?`)) {
      return;
    }

    setUploadBusy(true);
    let success = 0;
    const failures = [];

    try {
      for (const item of validRows) {
        const q = item.data;

        try {
          const payload = {
            question: q.question,
            question_type: q.question_type,
            material_id: q.material_id,
            explanation: q.explanation,
            difficulty: q.difficulty,
            default_points: q.default_points
          };

          const { data, error } = await supabase
            .from('questions')
            .insert(payload)
            .select('id')
            .single();

          if (error) throw error;

          const id = data.id;

          if (['single', 'boolean'].includes(q.question_type)) {
            const opts = q.question_type === 'boolean'
              ? [
                  { label: 'Benar', text: 'Benar' },
                  { label: 'Salah', text: 'Salah' }
                ]
              : q.options.filter(o => o.text);

            const { error: optionError } = await supabase
              .from('question_options')
              .insert(
                opts.map((o, i) => ({
                  question_id: id,
                  option_label: o.label,
                  option_text: o.text,
                  sort_order: i
                }))
              );

            if (optionError) throw optionError;
          }

          if (q.correct_value) {
            const { error: keyError } = await supabase
              .from('question_keys')
              .upsert({
                question_id: id,
                correct_value: q.correct_value,
                explanation: q.explanation
              });

            if (keyError) throw keyError;
          }

          success++;
        } catch (error) {
          failures.push(`Baris ${item.rowNumber}: ${error.message}`);
        }
      }

      await load();

      setUploadRows([]);

      setMsg(
        `${success} soal berhasil diimpor. ` +
        `${failures.length} soal gagal. ` +
        (failures.length ? failures.slice(0, 3).join(' | ') : '')
      );
    } finally {
      setUploadBusy(false);
    }
  }

  const validCount = uploadRows.filter(x => !x.errors.length).length;
  const invalidCount = uploadRows.length - validCount;
  const errorSummary = uploadRows.reduce((summary, item) => {
    item.errors.forEach(error => {
      if (!summary[error]) {
        summary[error] = {
          count: 0,
          rows: []
        };
      }

      summary[error].count++;
      summary[error].rows.push(item.rowNumber);
    });

    return summary;
  }, {});

  const errorEntries = Object.entries(errorSummary);

  return (
    <>
      <PageTitle
        title="Bank Soal"
        desc="Kelola pertanyaan, kunci jawaban, dan impor soal PMR."
        action={
          <div className="flex flex-wrap gap-2">
            <Btn variant="outline" onClick={downloadTemplate}>
              <Download size={17} /> Template Excel
            </Btn>
            <Btn onClick={() => open(null)}>
              <Plus size={17} /> Tambah Soal
            </Btn>
          </div>
        }
      />

      <Notice
        message={msg}
        type={
          msg.includes('berhasil') || msg.includes('dihapus')
            ? 'success'
            : 'error'
        }
        onClose={() => setMsg('')}
      />

      <div className="card mt-4 p-4 space-y-4">
        <div>
          <h3 className="font-bold">Upload Quiz dari Excel</h3>
          <p className="text-sm muted mt-1">
            Unggah file .xlsx atau .xls yang berisi banyak soal sekaligus.
          </p>
        </div>

        <label className="block">
          <span className="label">Pilih file Excel</span>
          <input
            type="file"
            accept=".xlsx,.xls"
            className="field"
            onChange={readExcel}
            disabled={readingExcel || uploadBusy}
          />
        </label>

        {readingExcel && (
          <div className="rounded-xl border p-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="animate-spin rounded-full h-8 w-8 border-4 border-blue-100 border-t-blue-600" />
              <div>
                <p className="font-semibold text-sm">
                  Sedang membaca file Excel
                </p>
                <p className="text-xs muted">
                  Mohon tunggu, file sedang diperiksa.
                </p>
              </div>
            </div>
          </div>
        )}

        {uploadBusy && (
          <div className="rounded-xl border p-4 space-y-3">
            <div className="flex justify-between items-center gap-3">
              <div>
                <p className="font-semibold text-sm">
                  Mengimpor Bank Soal
                </p>
                <p className="text-xs muted mt-1">
                  {uploadStage}
                </p>
              </div>
              <span className="font-bold text-blue-700 tabular-nums">
                {uploadProgress}%
              </span>
            </div>

            <div
              className="w-full h-3 rounded-full bg-slate-100 overflow-hidden"
              role="progressbar"
              aria-valuenow={uploadProgress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-300 ease-out"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>

            <p className="text-xs muted">
              Jangan tutup halaman selama proses impor berlangsung.
            </p>
          </div>
        )}

        <p className="text-xs muted">
          Gunakan template Excel agar nama kolom sesuai format sistem.
          Materi harus sudah tersedia di menu Materi.
        </p>
      </div>
      {uploadRows.length > 0 && (
        <div className="card mt-4 p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold">Pratinjau Upload Quiz</h3>
              <p className="text-sm muted">
                {uploadRows.length} baris diperiksa.
              </p>
            </div>

            <div className="flex gap-2 text-xs font-bold">
              <span className="rounded-lg bg-emerald-50 text-emerald-700 px-3 py-2">
                {validCount} Valid
              </span>
              <span className="rounded-lg bg-rose-50 text-rose-700 px-3 py-2">
                {invalidCount} Perlu diperbaiki
              </span>
            </div>
          </div>

          {invalidCount > 0 && (
            <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4 space-y-3">
              <div>
                <h4 className="font-bold text-rose-800">
                  Rincian Kesalahan
                </h4>
                <p className="text-xs text-rose-700 mt-1">
                  Periksa kesalahan berikut dan perbaiki baris Excel yang disebutkan.
                </p>
              </div>

              <div className="space-y-3">
                {errorEntries.map(([error, detail]) => (
                  <div
                    key={error}
                    className="rounded-lg bg-white border border-rose-100 p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-800">
                        {error}
                      </p>
                      <span className="rounded-full bg-rose-100 text-rose-700 px-3 py-1 text-xs font-bold">
                        {detail.count} soal
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 mt-2">
                      Baris Excel:
                    </p>

                    <div className="flex flex-wrap gap-1 mt-1">
                      {detail.rows.slice(0, 20).map(row => (
                        <span
                          key={row}
                          className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-700"
                        >
                          {row}
                        </span>
                      ))}

                      {detail.rows.length > 20 && (
                        <span className="text-xs muted px-2 py-1">
                          +{detail.rows.length - 20} baris lainnya
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Baris</th>
                  <th>Pertanyaan</th>
                  <th>Jenis</th>
                  <th>Kunci</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {uploadRows.slice(0, 30).map(item => (
                  <tr key={item.rowNumber}>
                    <td>{item.rowNumber}</td>
                    <td className="max-w-sm whitespace-normal">
                      {item.data.question || '-'}
                      {item.errors.length > 0 && (
                        <p className="text-xs text-rose-700 mt-1">
                          {item.errors.join(' ')}
                        </p>
                      )}
                    </td>
                    <td>{item.data.question_type}</td>
                    <td>{item.data.correct_value || '-'}</td>
                    <td>
                      {item.errors.length
                        ? <span className="text-rose-700">Tidak valid</span>
                        : <span className="text-emerald-700">Valid</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {uploadRows.length > 30 && (
            <p className="text-xs muted">
              Menampilkan 30 dari {uploadRows.length} baris.
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            <Btn
              onClick={importExcel}
              disabled={uploadBusy || validCount === 0}
            >
              {uploadBusy
                ? 'Mengimpor...'
                : `Impor ${validCount} Soal Valid`}
            </Btn>

            <Btn
              variant="outline"
              onClick={() => setUploadRows([])}
              disabled={uploadBusy}
            >
              Batal
            </Btn>
          </div>

          {invalidCount > 0 && (
            <p className="text-xs text-rose-700">
              Baris tidak valid tidak akan diimpor. Perbaiki file Excel
              kemudian unggah kembali.
            </p>
          )}
        </div>
      )}

      <div className="card mt-4">
        <div className="p-4 border-b space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold">Daftar Bank Soal</h3>
              <p className="text-sm muted">
                Total {questions.length} soal tersedia.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Btn
                variant="outline"
                onClick={removeSelected}
                disabled={deletingQuestions || selectedQuestions.length === 0}
              >
                <Trash2 size={16} />
                Hapus Terpilih ({selectedQuestions.length})
              </Btn>

              <Btn
                variant="outline"
                onClick={removeAll}
                disabled={deletingQuestions || questions.length === 0}
              >
                <Trash2 size={16} />
                Hapus Semua
              </Btn>
            </div>
          </div>

          {selectedQuestions.length > 0 && (
            <p className="text-sm text-blue-700">
              {selectedQuestions.length} soal dipilih.
            </p>
          )}
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    aria-label="Pilih semua soal"
                    checked={
                      questions.length > 0 &&
                      selectedQuestions.length === questions.length
                    }
                    onChange={e => {
                      setSelectedQuestions(
                        e.target.checked ? questions.map(q => q.id) : []
                      );
                    }}
                    disabled={deletingQuestions || questions.length === 0}
                  />
                </th>
                <th>Pertanyaan</th>
                <th>Materi</th>
                <th>Jenis</th>
                <th>Bobot</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {questions.map(q => (
                <tr key={q.id}>
                  <td>
                    <input
                      type="checkbox"
                      aria-label="Pilih soal"
                      checked={selectedQuestions.includes(q.id)}
                      onChange={e => {
                        setSelectedQuestions(previous =>
                          e.target.checked
                            ? [...previous, q.id]
                            : previous.filter(id => id !== q.id)
                        );
                      }}
                      disabled={deletingQuestions}
                    />
                  </td>
                  <td className="max-w-md whitespace-normal">{q.question}</td>
                  <td>{q.materials?.name || '-'}</td>
                  <td>{({ single: "Pilihan Ganda", boolean: "Benar / Salah", short: "Jawaban Singkat", essay: "Esai", case: "Studi Kasus" }[q.question_type] || q.question_type || "-")}</td>
                  <td>{q.default_points}</td>
                  <td>
                    <div className="flex gap-2">
                      <button
                        onClick={() => open(q)}
                        className="text-blue-700"
                        disabled={deletingQuestions}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => remove(q)}
                        className="text-rose-700"
                        disabled={deletingQuestions}
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {!questions.length && (
                <tr>
                  <td colSpan="6" className="text-center muted py-8">
                    Belum ada soal. Tambahkan soal pertama.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {show && (
        <Modal
          title={edit ? 'Edit Soal' : 'Tambah Soal'}
          onClose={() => setShow(false)}
        >
          <form onSubmit={save} className="space-y-4">
            <TextArea
              label="Pertanyaan"
              value={form.question}
              onChange={e => setForm({ ...form, question: e.target.value })}
              required
            />

            <div className="grid sm:grid-cols-2 gap-3">
              <label>
                <span className="label">Materi</span>
                <select
                  className="field"
                  value={form.material_id || ''}
                  onChange={e => setForm({ ...form, material_id: e.target.value })}
                >
                  <option value="">Pilih materi</option>
                  {materials.map(m => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>
              </label>

              <label>
                <span className="label">Jenis Soal</span>
                <select
                  className="field"
                  value={form.question_type}
                  onChange={e => setForm({
                    ...form,
                    question_type: e.target.value,
                    correct_value: ''
                  })}
                >
                  <option value="single">Pilihan Ganda</option>
                  <option value="boolean">Benar / Salah</option>
                  <option value="short">Isian Singkat</option>
                  
                  
                </select>
              </label>
            </div>

            {form.question_type === 'single' && (
              <div>
                <span className="label">Pilihan jawaban</span>
                <div className="grid sm:grid-cols-2 gap-2">
                  {form.options.map((o, i) => (
                    <input
                      className="field"
                      key={i}
                      placeholder={`Opsi ${o.label}`}
                      value={o.text}
                      onChange={e => setForm({
                        ...form,
                        options: form.options.map((x, j) =>
                          j === i ? { ...x, text: e.target.value } : x
                        )
                      })}
                    />
                  ))}
                </div>
              </div>
            )}

            {form.question_type === 'boolean' && (
              <p className="text-xs muted">
                Pilihan Benar dan Salah akan dibuat otomatis.
              </p>
            )}

            <Field
              label={
                ['single', 'boolean', 'short'].includes(form.question_type)
                  ? 'Kunci jawaban (wajib agar bisa dinilai otomatis)'
                  : 'Kunci/rubrik jawaban (opsional)'
              }
              value={form.correct_value || ''}
              onChange={e => setForm({ ...form, correct_value: e.target.value })}
              placeholder={
                form.question_type === 'single'
                  ? 'Contoh: A'
                  : form.question_type === 'boolean'
                    ? 'Benar atau Salah'
                    : 'Tulis jawaban acuan'
              }
            />

            <TextArea
              label="Pembahasan / rubrik"
              value={form.explanation || ''}
              onChange={e => setForm({ ...form, explanation: e.target.value })}
            />

            <div className="grid grid-cols-2 gap-3">
              <label>
                <span className="label">Tingkat kesulitan</span>
                <select
                  className="field"
                  value={form.difficulty}
                  onChange={e => setForm({ ...form, difficulty: e.target.value })}
                >
                  <option>Mudah</option>
                  <option>Sedang</option>
                  <option>Sulit</option>
                </select>
              </label>

              <Field
                label="Bobot poin"
                type="number"
                min="0"
                value={form.default_points}
                onChange={e => setForm({ ...form, default_points: e.target.value })}
              />
            </div>

            <Btn className="w-full" disabled={busy}>
              {busy ? 'Menyimpan...' : 'Simpan Soal'}
            </Btn>
          </form>
        </Modal>
      )}
    </>
  );
}
function typeName(type) {
  const names = {
    single: "Pilihan Ganda",
    boolean: "Benar / Salah",
    short: "Jawaban Singkat",
    essay: "Esai",
    case: "Studi Kasus"
  };

  return names[type] || type || "-";
}
function Modal({title,children,onClose}){return <div className="fixed inset-0 z-50 bg-black/40 p-3 flex items-center justify-center"><div className="bg-white rounded-2xl w-full max-w-2xl max-h-[92vh] overflow-auto shadow-2xl"><div className="p-5 border-b flex items-center justify-between sticky top-0 bg-white"><h2 className="font-bold">{title}</h2><button onClick={onClose}><X/></button></div><div className="p-5">{children}</div></div></div>}
function MaterialManager(){const [items,setItems]=useState([]),[name,setName]=useState(''),[desc,setDesc]=useState(''),[msg,setMsg]=useState('');async function load(){const {data}=await supabase.from('materials').select('*').order('name');setItems(data||[])}useEffect(()=>{load()},[]);async function add(e){e.preventDefault();const {error}=await supabase.from('materials').insert({name,description:desc});setMsg(error?.message||'Materi ditambahkan.');if(!error){setName('');setDesc('');load()}}async function del(id){if(!confirm('Hapus materi? Soal yang terhubung akan tetap ada tanpa kategori.'))return;const {error}=await supabase.from('materials').delete().eq('id',id);setMsg(error?.message||'Materi dihapus.');load()}return <><PageTitle title="Materi" desc="Kategori materi untuk mengelompokkan bank soal."/><Notice message={msg} type={msg.includes('ditambahkan')||msg.includes('dihapus')?'success':'error'} onClose={()=>setMsg('')}/><div className="grid lg:grid-cols-3 gap-5 mt-4"><div className="card p-5"><h2 className="font-bold mb-4">Tambah Materi</h2><form onSubmit={add} className="space-y-3"><Field label="Nama materi" value={name} onChange={e=>setName(e.target.value)} required/><TextArea label="Deskripsi" value={desc} onChange={e=>setDesc(e.target.value)}/><Btn className="w-full"><Plus size={16}/>Tambah</Btn></form></div><div className="card lg:col-span-2"><div className="p-4 border-b font-bold">Daftar Materi ({items.length})</div>{items.map(m=><div key={m.id} className="p-4 border-b flex justify-between items-center gap-3"><div><div className="font-semibold">{m.name}</div><div className="text-xs muted mt-1">{m.description}</div></div><button onClick={()=>del(m.id)} className="text-rose-700"><Trash2 size={17}/></button></div>)}</div></div></>}
function SessionManager(){const [sessions,setSessions]=useState([]),[questions,setQuestions]=useState([]),[title,setTitle]=useState(''),[description,setDescription]=useState(''),[selected,setSelected]=useState([]),[typeFilter,setTypeFilter]=useState('all'),[materialFilter,setMaterialFilter]=useState('all'),[msg,setMsg]=useState(''),[busy,setBusy]=useState(false),[allowChange,setAllowChange]=useState(true),[showResults,setShowResults]=useState(false);const filteredQuestions=questions.filter(q=>(typeFilter==='all'||q.question_type===typeFilter)&&(materialFilter==='all'||(materialFilter==='__none__'?!q.materials?.name:q.materials?.name===materialFilter)));
const availableMaterials=Array.from(new Set(questions.map(q=>q.materials?.name).filter(Boolean))).sort();
async function load(){const [{data:s},{data:q}]=await Promise.all([supabase.from('quiz_sessions').select('*').order('created_at',{ascending:false}),supabase.from('questions').select('id,question,question_type,default_points,materials(name)').order('created_at',{ascending:false})]);setSessions(s||[]);setQuestions(q||[])}useEffect(()=>{load()},[]);async function create(e){e.preventDefault();if(!selected.length){setMsg('Pilih minimal satu soal.');return}setBusy(true);try{const {data:s,error}=await supabase.from('quiz_sessions').insert({code:codeGen(),title,description,allow_answer_change:allowChange,show_results:showResults,created_by:(await supabase.auth.getUser()).data.user.id}).select('*').single();if(error)throw error;const rows=selected.map((id,i)=>({session_id:s.id,question_id:id,sort_order:i+1,status:'queued',duration_seconds:30,points:questions.find(q=>q.id===id)?.default_points||10}));const {error:e2}=await supabase.from('session_questions').insert(rows);if(e2)throw e2;setTitle('');setDescription('');setSelected([]);setMsg(`Sesi ${s.code} berhasil dibuat.`);load()}catch(e){setMsg(e.message)}finally{setBusy(false)}}async function del(s){if(!confirm('Hapus sesi ini beserta data pesertanya?'))return;const {error}=await supabase.from('quiz_sessions').delete().eq('id',s.id);setMsg(error?.message||'Sesi dihapus.');load()}return <><PageTitle title="Sesi Kuis" desc="Buat ruang live quiz dan pilih soal yang akan dimainkan."/><Notice message={msg} type={msg.includes('berhasil')||msg.includes('dihapus')?'success':'error'} onClose={()=>setMsg('')}/><div className="grid xl:grid-cols-5 gap-5 mt-4"><div className="card p-5 xl:col-span-2"><h2 className="font-bold mb-4">Buat Sesi Baru</h2><form onSubmit={create} className="space-y-3"><Field label="Nama kegiatan" value={title} onChange={e=>setTitle(e.target.value)} required placeholder="Contoh: Evaluasi PMR Wira"/><TextArea label="Deskripsi" value={description} onChange={e=>setDescription(e.target.value)} placeholder="Keterangan sesi (opsional)"/><label className="flex gap-2 text-sm"><input type="checkbox" checked={allowChange} onChange={e=>setAllowChange(e.target.checked)}/> Peserta boleh mengubah jawaban sebelum soal ditutup</label><label className="flex gap-2 text-sm"><input type="checkbox" checked={showResults} onChange={e=>setShowResults(e.target.checked)}/> Tampilkan hasil setelah sesi selesai</label><div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
<label className="block">
<span className="label">Jenis soal</span>
<select className="field" value={typeFilter} onChange={e=>setTypeFilter(e.target.value)}>
<option value="all">Semua Jenis Soal</option>
<option value="single">Pilihan Ganda (PG)</option>
<option value="boolean">Benar/Salah (BS)</option>
<option value="short">Isian Singkat</option>
</select>
</label>
<label className="block">
<span className="label">Materi Kepalangmerahan</span>
<select className="field" value={materialFilter} onChange={e=>setMaterialFilter(e.target.value)}>
<option value="all">Semua Materi</option>
{availableMaterials.map(name=><option key={name} value={name}>{name}</option>)}
<option value="__none__">Tanpa Materi</option>
</select>
</label>
</div><div className="flex items-center justify-between gap-3 mb-2">
<div className="label">Pilih soal ({selected.length} dipilih)</div>
<label className="flex items-center gap-2 text-xs font-semibold text-red-700 cursor-pointer whitespace-nowrap">
<input
type="checkbox"
checked={filteredQuestions.length > 0 && filteredQuestions.every(q=>selected.includes(q.id))}
onChange={e=>setSelected(v=>e.target.checked?Array.from(new Set([...v,...filteredQuestions.map(q=>q.id)])):v.filter(id=>!filteredQuestions.some(q=>q.id===id)))}
/>
Tandai semua
</label>
</div>
<div className="border rounded-xl max-h-72 overflow-auto divide-y">{filteredQuestions.map(q=><label key={q.id} className="p-3 flex gap-2 items-start text-sm"><input type="checkbox" checked={selected.includes(q.id)} onChange={e=>setSelected(v=>e.target.checked?[...v,q.id]:v.filter(x=>x!==q.id))}/><span>{q.question}<span className="block text-xs muted mt-1">{q.materials?.name||'Tanpa materi'} • {typeName(q.question_type)}</span></span></label>)}{!filteredQuestions.length&&<p className="p-4 text-xs muted">Belum ada bank soal.</p>}</div></div><Btn className="w-full" disabled={busy}>{busy?'Membuat sesi...':'Buat Sesi Kuis'}</Btn></form></div><div className="card xl:col-span-3"><div className="p-5 border-b font-bold">Daftar Sesi</div><div className="divide-y">{sessions.map(s=><div key={s.id} className="p-4 flex flex-wrap items-center gap-3"><div className="flex-1 min-w-40"><div className="font-bold">{s.title}</div><div className="text-xs muted mt-1">Kode: <b className="text-red-700">{s.code}</b> • {fmt(s.created_at)}</div></div><Status value={s.status}/><Link to={`/admin/live/${s.id}`} className="btn btn-outline text-xs">Kelola</Link><button onClick={()=>del(s)} className="text-rose-700"><Trash2 size={16}/></button></div>)}{!sessions.length&&<p className="p-8 text-center muted text-sm">Belum ada sesi kuis.</p>}</div></div></div></>}
function LiveControl(){const {id}=useParamsSafe();const [session,setSession]=useState(null),[rows,setRows]=useState([]),[participants,setParticipants]=useState([]),[answers,setAnswers]=useState([]),[keys,setKeys]=useState({}),[selectedKey,setSelectedKey]=useState(''),[explanation,setExplanation]=useState(''),[seconds,setSeconds]=useState(0),[msg,setMsg]=useState(''),[busy,setBusy]=useState(false),[questionPage,setQuestionPage]=useState(1);const current=rows.find(x=>x.id===session?.current_session_question_id);const q=current?.questions;async function load(){const [{data:s},{data:r},{data:p}]=await Promise.all([supabase.from('quiz_sessions').select('*').eq('id',id).maybeSingle(),supabase.from('session_questions').select('*,questions(id,question,question_type,explanation,question_options(*))').eq('session_id',id).order('sort_order'),supabase.from('participants').select('*').eq('session_id',id).order('joined_at')]);setSession(s);setRows(r||[]);setParticipants(p||[]);if(s?.current_session_question_id){const {data:a}=await supabase.from('answers').select('*,participants(display_name,unit_name)').eq('session_question_id',s.current_session_question_id).order('submitted_at');setAnswers(a||[]);const {data:k}=await supabase.from('question_keys').select('*').eq('question_id',r?.find(x=>x.id===s.current_session_question_id)?.questions?.id||'').maybeSingle();if(k){setKeys(k);setSelectedKey(k.correct_value);setExplanation(k.explanation||r?.find(x=>x.id===s.current_session_question_id)?.questions?.explanation||'')}else{setKeys({});setSelectedKey('');setExplanation('')}}else setAnswers([])}useEffect(()=>{load();const ch=supabase.channel(`admin-live-${id}`).on('postgres_changes',{event:'*',schema:'public',table:'answers'},load).on('postgres_changes',{event:'*',schema:'public',table:'participants',filter:`session_id=eq.${id}`},load).on('postgres_changes',{event:'*',schema:'public',table:'quiz_sessions',filter:`id=eq.${id}`},load).subscribe();return()=>supabase.removeChannel(ch)},[id]);useEffect(()=>{if(!current||current.status!=='open'){setSeconds(0);return}const end=new Date(current.opened_at).getTime()+current.duration_seconds*1000;const tick=()=>setSeconds(Math.max(0,Math.ceil((end-Date.now())/1000)));tick();const t=setInterval(tick,1000);return()=>clearInterval(t)},[current?.id,current?.status,current?.opened_at]);async function start(){setBusy(true);const {error}=await supabase.from('quiz_sessions').update({status:'live',started_at:session.started_at||new Date().toISOString()}).eq('id',id);setBusy(false);setMsg(error?.message||'Sesi dimulai.');load()}async function openQuestion(row){setBusy(true);try{if(current&&current.status==='open')await supabase.from('session_questions').update({status:'closed',closed_at:new Date().toISOString()}).eq('id',current.id);const {error:e}=await supabase.from('session_questions').update({status:'open',opened_at:new Date().toISOString(),closed_at:null}).eq('id',row.id);if(e)throw e;const {error}=await supabase.from('quiz_sessions').update({status:'live',current_session_question_id:row.id}).eq('id',id);if(error)throw error;setMsg(`Soal ${row.sort_order} ditampilkan.`);await load()}catch(e){setMsg(e.message)}finally{setBusy(false)}}async function closeQuestion(){if(!current)return;const {error}=await supabase.from('session_questions').update({status:'closed',closed_at:new Date().toISOString()}).eq('id',current.id);setMsg(error?.message||'Soal ditutup.');load()}async function saveKey(){if(!current||!selectedKey.trim())return setMsg('Isi kunci jawaban terlebih dahulu.');setBusy(true);const {error}=await supabase.rpc('admin_set_session_key',{p_session_question_id:current.id,p_correct_value:selectedKey,p_explanation:explanation});setBusy(false);setMsg(error?.message||'Kunci dikonfirmasi dan jawaban objektif dinilai.');load()}async function reveal(){if(!current)return;const {error}=await supabase.from('session_questions').update({status:'revealed'}).eq('id',current.id);setMsg(error?.message||'Pembahasan dibuka untuk peserta.');load()}async function finish(){if(!confirm('Akhiri sesi kuis? Peserta tidak dapat mengirim jawaban lagi.'))return; if(current?.status==='open')await closeQuestion();const {error}=await supabase.from('quiz_sessions').update({status:'completed',ended_at:new Date().toISOString()}).eq('id',id);setMsg(error?.message||'Sesi selesai.');load()}async function setDuration(v){if(!current)return;const {error}=await supabase.from('session_questions').update({duration_seconds:Number(v)}).eq('id',current.id);setMsg(error?.message||'Durasi diperbarui.');load()}if(!session)return <><PageTitle title="Live Control" desc="Sesi tidak ditemukan."/><Link to="/admin/sessions" className="btn btn-outline">Kembali</Link></>;return <><PageTitle title="Live Control" desc={session.title} action={<Link to="/admin/sessions" className="btn btn-outline">Kembali ke Sesi</Link>}/><Notice message={msg} type={/ditampilkan|dimulai|ditutup|dikonfirmasi|dibuka|diperbarui|selesai/.test(msg)?'success':'error'} onClose={()=>setMsg('')}/><div className="grid grid-cols-3 gap-2 sm:gap-3 mb-5"><Stat icon={Users} label="Peserta bergabung" value={participants.length}/><Stat icon={BookOpen} label="Jumlah soal" value={rows.length}/><Stat icon={Check} label="Jawaban masuk" value={answers.length}/></div><div className="grid xl:grid-cols-5 gap-5"><div className="xl:col-span-3 space-y-4"><div className="card p-5"><div className="flex justify-between items-start gap-3"><div><div className="text-xs muted">KODE SESI</div><div className="text-3xl font-black tracking-wider text-red-700">{session.code}</div><div className="text-sm muted mt-1">Bagikan kode ini kepada peserta.</div></div><Status value={session.status}/></div><div className="flex flex-wrap gap-2 mt-5">{session.status==='waiting'&&<Btn onClick={start} disabled={busy}><Play size={16}/>Mulai Sesi</Btn>}<Btn variant="danger" onClick={finish} disabled={session.status==='completed'}><Square size={15}/>Akhiri Sesi</Btn></div></div><div className="card p-5"><div className="flex items-center justify-between gap-3"><h2 className="font-bold">Soal Saat Ini</h2>{current&&<span className="pill bg-red-50 text-red-700">Nomor {current.sort_order}</span>}</div>{current?<><div className="text-lg font-bold mt-4">{q?.question}</div><div className="muted text-xs mt-2">{typeName(q?.question_type)} • {current.points} poin • Status: {current.status}</div>{q?.question_options?.length>0&&<div className="grid sm:grid-cols-2 gap-2 mt-4">{q.question_options.sort((a,b)=>a.sort_order-b.sort_order).map(o=><div key={o.id} className="border rounded-xl p-3 text-sm"><b>{o.option_label}.</b> {o.option_text}</div>)}</div>}<div className="flex flex-wrap items-center gap-3 mt-5"><div className="text-3xl font-black tabular-nums">{current.status==='open'?`${Math.floor(seconds/60).toString().padStart(2,'0')}:${(seconds%60).toString().padStart(2,'0')}`:'\u2014'}</div><label className="text-xs muted">Durasi <select className="field inline-block w-24 py-2" value={current.duration_seconds} onChange={e=>setDuration(e.target.value)}><option value="15">15 detik</option><option value="30">30 detik</option><option value="45">45 detik</option><option value="60">60 detik</option><option value="90">90 detik</option><option value="120">120 detik</option></select></label>{current.status==='open'&&<Btn variant="danger" onClick={closeQuestion}>Tutup Jawaban</Btn>}</div><div className="mt-5 border-t pt-4"><div className="font-bold text-sm mb-2">Konfirmasi Kunci Jawaban</div><div className="grid sm:grid-cols-2 gap-2"><Field label="Kunci jawaban" value={selectedKey} onChange={e=>setSelectedKey(e.target.value)} placeholder="Contoh: A / Benar / jawaban"/><TextArea label="Pembahasan" value={explanation} onChange={e=>setExplanation(e.target.value)}/></div><div className="flex flex-wrap gap-2 mt-3"><Btn onClick={saveKey} disabled={busy||current.status==='open'}><Check size={16}/>Simpan Kunci & Nilai</Btn><Btn variant="outline" onClick={reveal} disabled={current.status==='open'}><Eye size={16}/>Buka Pembahasan</Btn></div><p className="muted text-xs mt-2">Tutup soal sebelum mengonfirmasi kunci. Kunci baru akan ditampilkan ke peserta setelah tombol Buka Pembahasan.</p></div></>:<div className="py-10 text-center muted">Belum ada soal yang ditampilkan. Pilih soal dari daftar di bawah.</div>}</div><div className="card min-w-0 overflow-hidden">
<div className="p-5 border-b font-bold flex flex-wrap items-center justify-between gap-2">
<span>Urutan Soal</span>
<span className="text-xs muted font-normal">{rows.length} soal</span>
</div>
{rows.slice((questionPage-1)*10,questionPage*10).map(row=>(
<div key={row.id} className="p-4 border-b flex flex-col sm:flex-row sm:items-start gap-3 min-w-0">
<div className="flex items-start gap-3 min-w-0 flex-1">
<div className="w-8 h-8 shrink-0 rounded-lg bg-gray-100 grid place-items-center text-sm font-bold">{row.sort_order}</div>
<div className="flex-1 min-w-0">
<div className="font-semibold text-sm whitespace-normal break-words leading-relaxed">{row.questions?.question}</div>
<div className="text-xs muted mt-1">{typeName(row.questions?.question_type)} · {row.points} poin</div>
</div>
</div>
<div className="flex items-center justify-between sm:justify-end gap-2 pl-11 sm:pl-0 shrink-0">
<span className="pill bg-gray-100 text-gray-600">{row.status}</span>
<Btn variant="outline" className="text-xs !px-3 !py-2" disabled={busy||session.status==='completed'} onClick={()=>openQuestion(row)}>
{row.status==='open'?'Tayang':'Tampilkan'}
</Btn>
</div>
</div>
))}
{rows.length>0&&(
<div className="p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
<div className="text-xs muted text-center">
Menampilkan {(questionPage-1)*10+1}–{Math.min(questionPage*10,rows.length)} dari {rows.length} soal
</div>
<div className="flex flex-wrap justify-center items-center gap-2">
<button className="btn btn-outline text-xs !px-3 !py-2" disabled={questionPage===1} onClick={()=>setQuestionPage(p=>p-1)}>Sebelumnya</button>
{Array.from({length:Math.ceil(rows.length/10)},(_,i)=>i+1).map(page=>(
<button key={page} onClick={()=>setQuestionPage(page)} className={`btn text-xs !px-3 !py-2 ${questionPage===page?'btn-primary':'btn-outline'}`}>{page}</button>
))}
<button className="btn btn-outline text-xs !px-3 !py-2" disabled={questionPage>=Math.ceil(rows.length/10)} onClick={()=>setQuestionPage(p=>p+1)}>Berikutnya</button>
</div>
</div>
)}
{!rows.length&&<p className="p-5 text-center muted text-sm">Belum ada soal dalam sesi ini.</p>}
</div></div><div className="xl:col-span-2 space-y-4"><div className="card"><div className="p-4 border-b flex justify-between"><b>Peserta bergabung</b><span className="text-xs muted">{participants.length} orang</span></div><div className="max-h-72 overflow-auto">{participants.map((p,i)=><div key={p.id} className="px-4 py-3 border-b flex justify-between gap-2 text-sm"><div><b>{i+1}. {p.display_name}</b><div className="text-xs muted">{p.unit_name}</div></div><span className="text-[11px] muted">{fmt(p.joined_at)}</span></div>)}{!participants.length&&<p className="p-5 text-sm muted text-center">Belum ada peserta.</p>}</div></div><div className="card"><div className="p-4 border-b"><b>Jawaban soal aktif</b><div className="text-xs muted mt-1">Jawaban yang masuk untuk soal saat ini.</div></div><div className="max-h-96 overflow-auto">{answers.map(a=><div key={a.id} className="px-4 py-3 border-b"><div className="font-semibold text-sm">{a.participants?.display_name||'Peserta'}</div><div className="text-sm mt-1 break-words">{a.answer_text}</div><div className="text-xs muted mt-1">{fmt(a.submitted_at)}</div></div>)}{!answers.length&&<p className="p-5 text-sm muted text-center">Belum ada jawaban masuk.</p>}</div></div></div></div></>}
function useParamsSafe(){const loc=useLocation();const id=loc.pathname.split('/').filter(Boolean).pop()||'';return {id}}
function Results(){const [sessions,setSessions]=useState([]),[sid,setSid]=useState(''),[data,setData]=useState([]),[msg,setMsg]=useState('');async function load(){const {data}=await supabase.from('quiz_sessions').select('id,title,code,status').order('created_at',{ascending:false});setSessions(data||[]);if(data?.length&&!sid)setSid(data[0].id)}useEffect(()=>{load()},[]);useEffect(()=>{if(!sid)return;supabase.from('answers').select('id,answer_text,score,is_correct,submitted_at,graded_at,participants(display_name,unit_name),essay_grades(feedback),session_questions(sort_order,points,questions(question,question_type))').eq('session_questions.session_id',sid).then(({data,error})=>{setData(data||[]);setMsg(error?.message||'')})},[sid]);const totals=useMemo(()=>{const map={};data.forEach(a=>{const k=a.participants?.display_name+'|'+a.participants?.unit_name;map[k]??={name:a.participants?.display_name,unit:a.participants?.unit_name,score:0,count:0};map[k].score+=Number(a.score||0);map[k].count++});return Object.values(map).sort((a,b)=>b.score-a.score)},[data]);function csv(){const rows=[['Peringkat','Nama','Unit PMR','Total Nilai','Jumlah Jawaban'],...totals.map((p,i)=>[i+1,p.name,p.unit,p.score,p.count])];const blob=new Blob(['\ufeff'+rows.map(r=>r.map(x=>`"${String(x??'').replaceAll('"','""')}"`).join(',')).join('\n')],{type:'text/csv;charset=utf-8;'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='rekap-pmr-smanel.csv';a.click();URL.revokeObjectURL(a.href)}return <><PageTitle title="Hasil & Nilai" desc="Rekap nilai peserta dan unduh leaderboard." action={<Btn variant="outline" onClick={csv} disabled={!totals.length}><Download size={16}/>Ekspor CSV</Btn>}/><Notice message={msg} onClose={()=>setMsg('')}/><div className="card p-4 mt-4"><label className="block max-w-md"><span className="label">Pilih sesi</span><select className="field" value={sid} onChange={e=>setSid(e.target.value)}><option value="">Pilih sesi</option>{sessions.map(s=><option key={s.id} value={s.id}>{s.title} ({s.code})</option>)}</select></label></div><div className="card mt-4"><div className="p-4 border-b font-bold">Leaderboard</div><div className="table-wrap"><table><thead><tr><th>Peringkat</th><th>Nama</th><th>Unit PMR</th><th>Nilai</th><th>Jawaban</th></tr></thead><tbody>{totals.map((p,i)=><tr key={p.name+p.unit}><td className="font-bold">{i+1}</td><td>{p.name}</td><td>{p.unit}</td><td className="font-bold text-red-700">{p.score}</td><td>{p.count}</td></tr>)}{!totals.length&&<tr><td colSpan="5" className="text-center muted py-8">Belum ada data jawaban atau belum memilih sesi.</td></tr>}</tbody></table></div></div><div className="card mt-4"><div className="p-4 border-b font-bold">Detail Jawaban</div><div className="table-wrap"><table><thead><tr><th>Peserta</th><th>Soal</th><th>Jawaban</th><th>Nilai</th><th>Status</th></tr></thead><tbody>{data.map(a=><tr key={a.id}><td>{a.participants?.display_name}<div className="text-xs muted">{a.participants?.unit_name}</div></td><td className="max-w-xs whitespace-normal">{a.session_questions?.questions?.question}</td><td className="max-w-xs whitespace-normal">{a.answer_text}</td><td>{a.score}</td><td>{a.session_questions?.questions?.question_type === 'short'?<EssayGradeCell answer={a} maxPoints={a.session_questions?.points ?? 0} onSaved={()=>supabase.from('answers').select('id,answer_text,score,is_correct,submitted_at,graded_at,participants(display_name,unit_name),essay_grades(feedback),session_questions(sort_order,points,questions(question,question_type))').eq('session_questions.session_id',sid).then(({data})=>setData(data||[]))}/>:a.is_correct===null?'Perlu dinilai':a.is_correct?'Benar':'Salah'}</td></tr>)}</tbody></table></div></div></>}
function EssayGradeCell({answer,maxPoints,onSaved}){
  const [score,setScore]=useState(answer.graded_at?String(answer.score??0):'');
  const [feedback,setFeedback]=useState(answer.essay_grades?.[0]?.feedback||'');
  const [busy,setBusy]=useState(false);
  const [msg,setMsg]=useState('');

  async function save(){
    const value=Number(score);

    if(score===''||!Number.isFinite(value)||value<0||value>maxPoints){
      setMsg(`Nilai harus antara 0 dan ${maxPoints}.`);
      return;
    }

    setBusy(true);
    setMsg('');

    const {error}=await supabase.rpc('admin_grade_short',{
      p_answer_id:answer.id,
      p_score:value,
      p_feedback:feedback
    });

    setBusy(false);

    if(error){
      setMsg(error.message);
      return;
    }

    setMsg('Nilai berhasil disimpan.');
    await onSaved();
  }

  return <div className="min-w-48 space-y-2">
    <div className="text-[10px] muted">
      {answer.graded_at?'Sudah dinilai':'Belum dinilai'} · Maks. {maxPoints} poin
    </div>
    <div className="flex gap-2 items-center">
      <input
        className="field !w-20 !py-1"
        type="number"
        min="0"
        max={maxPoints}
        step="0.01"
        value={score}
        onChange={e=>setScore(e.target.value)}
        placeholder="Nilai"
      />
      <button
        className="text-xs text-red-700 font-bold"
        onClick={save}
        disabled={busy}
      >
        {busy?'Menyimpan...':'Simpan'}
      </button>
    </div>
    <input
      className="field !py-1 text-xs"
      value={feedback}
      onChange={e=>setFeedback(e.target.value)}
      placeholder="Umpan balik (opsional)"
    />
    <span className="text-[10px] muted">{msg}</span>
  </div>
}

function JoinQuiz(){const [code,setCode]=useState(''),[name,setName]=useState(''),[unit,setUnit]=useState(''),[busy,setBusy]=useState(false),[err,setErr]=useState('');const nav=useNavigate();async function join(e){e.preventDefault();setBusy(true);setErr('');const {data,error}=await supabase.rpc('join_quiz',{p_code:code.trim().toUpperCase(),p_name:name.trim(),p_unit:unit.trim()});setBusy(false);if(error){setErr(error.message);return}sessionStorage.setItem('pmr_participant_token',data.token);sessionStorage.setItem('pmr_participant_id',data.participant_id);sessionStorage.setItem('pmr_session_id',data.session_id);nav('/peserta')}return <div className="min-h-screen flex items-center justify-center p-5"><div className="card p-7 w-full max-w-lg"><Brand/><div className="mt-8"><span className="pill bg-blue-50 text-blue-700">AREA PESERTA</span><h1 className="text-2xl font-black mt-3">Gabung Kuis</h1><p className="muted text-sm mt-1">Masukkan kode sesi dari admin untuk bergabung.</p></div><Notice message={err} onClose={()=>setErr('')}/><form onSubmit={join} className="space-y-4 mt-5"><Field label="Kode sesi" value={code} onChange={e=>setCode(e.target.value.toUpperCase())} required placeholder="Contoh: PMR26AB"/><Field label="Nama peserta" value={name} onChange={e=>setName(e.target.value)} required minLength={2} placeholder="Nama lengkap"/><Field label="Asal unit PMR / sekolah" value={unit} onChange={e=>setUnit(e.target.value)} required minLength={2} placeholder="Contoh: PMR Wira SMAN 1 Aikmel"/><Btn className="w-full" disabled={busy}>{busy?'Menghubungkan...':'Masuk Ruang Kuis'}</Btn></form><p className="text-xs muted mt-5 text-center">Tidak perlu membuat akun. Gunakan nama dan unit yang benar.</p><Link to="/" className="block text-center text-sm muted mt-4">Kembali</Link></div></div>}
function ParticipantRoom(){const token=sessionStorage.getItem('pmr_participant_token'),sessionId=sessionStorage.getItem('pmr_session_id');const [state,setState]=useState(null),[answer,setAnswer]=useState(''),[busy,setBusy]=useState(false),[err,setErr]=useState(''),[success,setSuccess]=useState('');const [participantId]=useState(sessionStorage.getItem('pmr_participant_id'));async function refresh(){if(!token)return;const {data,error}=await supabase.rpc('participant_public_state',{p_token:token});if(error){setErr(error.message);return}setState(data);if(data?.question?.own_answer)setAnswer(data.question.own_answer)}useEffect(()=>{if(!token){return}refresh();const channel=supabase.channel(`participant-${sessionId}`).on('postgres_changes',{event:'*',schema:'public',table:'quiz_sessions',filter:`id=eq.${sessionId}`},refresh).on('postgres_changes',{event:'*',schema:'public',table:'session_questions',filter:`session_id=eq.${sessionId}`},refresh).subscribe();const timer=setInterval(refresh,5000);return()=>{supabase.removeChannel(channel);clearInterval(timer)}},[token,sessionId]);async function submit(e){e.preventDefault();if(!state?.question?.session_question_id)return;setBusy(true);setErr('');setSuccess('');const {error}=await supabase.rpc('submit_quiz_answer',{p_token:token,p_session_question_id:state.question.session_question_id,p_answer:answer});setBusy(false);if(error){setErr(error.message);return}setSuccess('Jawaban berhasil dikirim.');refresh()}if(!token)return <div className="min-h-screen grid place-items-center p-5"><div className="card p-7 max-w-md"><h2 className="font-bold text-xl">Sesi peserta tidak ditemukan</h2><p className="muted text-sm mt-2">Silakan bergabung kembali menggunakan kode sesi.</p><Link to="/gabung" className="btn btn-primary mt-5">Gabung Kuis</Link></div></div>;const q=state?.question;return <div className="min-h-screen bg-slate-50"><header className="bg-white border-b px-4 py-4"><div className="max-w-3xl mx-auto flex items-center justify-between"><Brand/><span className="pill bg-emerald-50 text-emerald-700">Terhubung</span></div></header><main className="max-w-3xl mx-auto p-4 md:p-7"><div className="card p-5 mb-4"><div className="text-xs muted">RUANG KUIS</div><h1 className="text-xl font-black mt-1">{state?.session_title||'Memuat sesi...'}</h1><div className="text-xs muted mt-1">ID Peserta: {participantId?.slice(0,8)}</div></div><Notice message={err} onClose={()=>setErr('')}/><Notice message={success} type="success" onClose={()=>setSuccess('')}/>{state?.session_status==='completed'?<div className="card p-8 text-center"><Trophy size={40} className="mx-auto text-amber-500"/><h2 className="text-2xl font-bold mt-3">Kuis telah selesai</h2><p className="muted text-sm mt-2">Terima kasih telah mengikuti PMR SMANEL Quiz.</p><button className="btn btn-outline mt-5" onClick={()=>{sessionStorage.clear();location.href='/'}}>Keluar</button></div>:!q?<div className="card p-10 text-center"><div className="w-16 h-16 rounded-full bg-red-50 text-red-700 mx-auto grid place-items-center"><Clock3 size={30}/></div><h2 className="text-xl font-bold mt-4">Menunggu admin menampilkan soal</h2><p className="muted text-sm mt-2">Halaman ini akan diperbarui otomatis ketika soal dibuka.</p><div className="loader !border-red-200 !border-t-red-700 mx-auto mt-5"/></div>:<div className="card p-5 md:p-7"><div className="flex justify-between items-center"><span className="pill bg-red-50 text-red-700">SOAL LIVE</span><span className="text-xs muted">{typeName(q.type)} • {q.points} poin</span></div><h2 className="text-xl md:text-2xl font-extrabold leading-relaxed mt-5">{q.text}</h2>{q.status==='revealed'&&<div className="mt-5 bg-emerald-50 text-emerald-900 rounded-xl p-4"><div className="font-bold flex gap-2 items-center"><Check size={17}/>Pembahasan dibuka</div><div className="text-sm mt-2">Kunci jawaban: <b>{q.correct_value||'-'}</b></div><p className="text-sm mt-1">{q.explanation}</p>{q.is_correct!==null&&<div className="text-sm font-bold mt-2">Jawaban Anda: {q.is_correct?'Benar':'Belum tepat'} • {q.score} poin</div>}</div>}{q.status==='open'&&!q.answer_submitted&&<form onSubmit={submit} className="mt-6 space-y-4">{['single','boolean'].includes(q.type)?<div className="space-y-2">{q.options.map((o,i)=><button type="button" key={i} onClick={()=>setAnswer(o.label)} className={cx('answer-option',answer===o.label?'selected':'')}><span className="font-bold mr-3">{o.label}</span>{o.text}</button>)}</div>:<TextArea label={q.type==='short'?'Jawaban singkat':'Jawaban Anda'} value={answer} onChange={e=>setAnswer(e.target.value)} required placeholder="Ketik jawaban di sini..."/>}<Btn className="w-full" disabled={busy||!answer.trim()}>{busy?'Mengirim...':'Kirim Jawaban'}</Btn><p className="text-xs muted text-center">Jawaban dikirim ke admin. Pastikan pilihan Anda sudah benar.</p></form>}{q.status==='open'&&q.answer_submitted&&<div className="mt-6 rounded-xl bg-emerald-50 p-4 text-emerald-800"><div className="flex gap-2 items-center font-bold"><Check size={18}/>Jawaban telah diterima</div><p className="text-sm mt-1">Jawaban Anda: {q.own_answer}</p><p className="text-xs mt-2">{state?.session_status==='live'?'Menunggu soal ditutup dan hasil dibuka admin.':''}</p></div>}{['closed','revealed'].includes(q.status)&&q.status==='closed'&&<div className="mt-6 bg-amber-50 text-amber-800 p-4 rounded-xl text-sm"><b>Soal ditutup.</b> Jawaban tidak dapat dikirim lagi. Tunggu admin membuka pembahasan atau soal berikutnya.</div>}</div>}</main></div>}

export default App
