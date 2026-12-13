# PMR SMANEL Quiz

Aplikasi web Live Quiz untuk PMR Wira SMANEL. Frontend React + Vite + Tailwind CSS, backend Supabase (PostgreSQL, Auth, Realtime, RPC).

## Fitur pada MVP ini
- Login admin melalui Supabase Auth.
- Peserta bergabung dengan kode sesi, nama, dan unit PMR (tanpa akun permanen).
- Bank soal: pilihan ganda, benar/salah, isian singkat, uraian, studi kasus.
- Pengelolaan materi dan sesi kuis.
- Admin menayangkan soal satu per satu, memantau peserta dan jawaban secara langsung.
- Peserta menerima perubahan tampilan melalui Realtime dan fallback refresh berkala.
- Penilaian otomatis untuk pilihan ganda, benar/salah, dan isian singkat (kecocokan teks persis setelah trim dan lowercase).
- Penilaian manual uraian/studi kasus melalui panel nilai pada halaman Hasil & Nilai.
- Rekap nilai dasar dan ekspor CSV.

## 1. Siapkan Supabase
1. Buat proyek di https://supabase.com.
2. Buka SQL Editor, jalankan seluruh isi `supabase/schema.sql`.
3. Buka Authentication > Users, buat satu user admin dengan email dan password.
4. Salin UID user tersebut.
5. Jalankan SQL berikut, ganti UID dan nama:

```sql
insert into public.profiles(id, full_name, role)
values ('UUID_AUTH_USER_ANDA', 'Nama Admin', 'admin');
```

**Penting:** SQL tidak mengangkat setiap user baru menjadi admin. Hanya UID yang dimasukkan secara manual ke `profiles` yang menjadi admin.

6. Buka Project Settings > API, salin Project URL dan `anon` / publishable key.
7. Pastikan Realtime aktif. SQL mencoba menambahkan tabel sesi, soal sesi, dan jawaban ke publication `supabase_realtime`.

## 2. Konfigurasi aplikasi
Salin `.env.example` menjadi `.env.local`, kemudian isi:

```env
VITE_SUPABASE_URL=https://PROJECT-ID.supabase.co
VITE_SUPABASE_ANON_KEY=ANON_PUBLIC_KEY_ANDA
```

Jangan menggunakan `service_role` key di frontend. Jangan commit `.env.local` ke GitHub.

## 3. Jalankan di Windows PowerShell
Buka PowerShell pada folder `pmr-smanel-quiz`, kemudian jalankan:

```powershell
npm install
Copy-Item .env.example .env.local
notepad .env.local
npm run dev
```

Buka alamat lokal yang muncul, biasanya `http://localhost:5173`.

## 4. Alur penggunaan
1. Admin login dari menu Login Admin.
2. Admin mengisi bank soal dan kategori materi.
3. Admin membuat sesi dan memilih soal.
4. Admin membuka menu Live Control, lalu bagikan kode sesi.
5. Peserta membuka halaman Gabung Kuis, mengisi kode, nama, dan unit PMR.
6. Admin menampilkan soal. Peserta menjawab dari HP.
7. Admin menutup soal, mengisi kunci, lalu menekan Simpan Kunci & Nilai.
8. Admin dapat membuka pembahasan. Setelah semua soal selesai, akhiri sesi.
9. Lihat hasil di menu Hasil & Nilai dan ekspor CSV.

## 5. Catatan penilaian
- Pilihan ganda: isi kunci dengan label opsi, misalnya `A`.
- Benar/Salah: isi kunci dengan `Benar` atau `Salah`.
- Isian singkat: isi jawaban acuan. Pencocokan MVP adalah exact match setelah trim dan lowercase; variasi ejaan belum didukung.
- Uraian/Studi kasus: perlu dinilai manual. Fungsi database `admin_grade_essay` sudah tersedia, tetapi layar penilaian manual belum termasuk pada versi MVP ini.
- Kunci jawaban berada di tabel terpisah dan tidak disertakan pada data soal publik peserta.

## 6. Deploy GitHub Pages (opsional)
GitHub Pages hanya meng-host frontend statis; Supabase tetap menjadi backend. Atur `base` pada `vite.config.js` sesuai nama repository. Untuk build lokal dengan base repository:

```powershell
$env:GITHUB_PAGES="true"
npm run build
```

Folder hasil build adalah `dist`. Atur deployment GitHub Actions untuk mengirim folder tersebut ke GitHub Pages. Jika nama repository bukan `pmr-smanel-quiz`, ubah nilai `base` di `vite.config.js`.

## 7. Batasan yang perlu diketahui
- Ini adalah MVP fungsional, belum versi produksi final.
- Timer ditampilkan pada perangkat admin; admin tetap menekan Tutup Jawaban. Penutupan otomatis berdasarkan waktu belum diaktifkan.
- Jawaban peserta anonim menggunakan token acak yang disimpan pada sessionStorage browser. Jika browser/site data dibersihkan, peserta dapat bergabung kembali; data peserta baru akan tercatat sebagai entri terpisah.
- Isian singkat menggunakan pencocokan persis setelah trim dan lowercase; sinonim atau variasi jawaban perlu dinilai manual atau ditangani pada pengembangan lanjutan.
- Sebelum digunakan untuk lomba resmi atau peserta dalam jumlah besar, lakukan uji beban, uji keamanan, dan uji pemulihan koneksi.
