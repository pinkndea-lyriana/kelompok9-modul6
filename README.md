# UNTAG Event Hub — Portal Kegiatan & Navigasi SKPI (Modul 8)

Aplikasi web interaktif dua arah (*Read & Write*) berbasis **React + Vite** untuk manajemen kegiatan kemahasiswaan dan pelacakan poin SKPI di **Universitas 17 Agustus 1945 Surabaya (UNTAG Surabaya)** — Kelompok 9.

## Tautan Publik & Deliverables
- **Link Live Web (Produksi):** `https://kelompok9-modul6.vercel.app dan https://kelompok9-modul6.vercel.app/pengelola`
- **Repositori GitHub Publik:** `https://github.com/pinkndea-lyriana/kelompok9-modul6.git`
- **Desain Figma Modul 5:** `https://www.figma.com/design/CrxuLupieVYeY0IBiITx0b/UIUX-VINIX7-KELOMPOK-9?node-id=295-3451&t=WSypj73wZHL3r1r3-1`

---

## Panduan Singkat Halaman & Form yang Dapat Dicoba Mentor

Aplikasi ini memiliki **dua portal terpisah** dalam satu basis kode (*codebase*):

1. **Portal Mahasiswa (`/`)**
   - **Login Mahasiswa (`01_Login` & `02_Login_Error`):**
     - Masukkan **NBI 10 digit** (contoh: `1462400170`) dan kata sandi minimal 4 karakter (contoh: `1234`), lalu klik **Masuk** (tombol berubah menjadi `Mengirim...` sebelum masuk ke Beranda).
     - Untuk menguji validasi error *real-time*, masukkan **NBI 9 digit** seperti `146200070` atau kolom kosong — pesan peringatan merah otomatis muncul di bawah kolom dan tombol **Masuk** dinonaktifkan.
   - **Beranda & Katalog Kegiatan (`03_Beranda`, `04_Katalog`, `05_Katalog_Kosong`):**
     - Data kegiatan ditarik secara asinkron (`fetch('/data/events.json')`) dengan animasi **Loading Skeleton**.
     - Gunakan kolom pencarian, tab kategori (`Semua Acara`, `Seminar`, `Workshop`, `Lomba`), filter status SKPI, bulan pelaksanaan, dan kuota. Jika hasil pencarian kosong, **Empty State** tampil lengkap dengan tombol **Reset Filter & Tampilkan Semua Kegiatan**.
     - Untuk menguji **Error State**, buka URL dengan parameter `?error=1` (contoh: `http://localhost:5173/?error=1`) untuk melihat pesan gangguan koneksi beserta tombol **Coba Lagi**.
   - **Formulir Pendaftaran 3 Langkah (`06_Detail_Acara` → `07` → `08` → `09_Sukses_ETiket`):**
     - Pilih salah satu kegiatan (misalnya *Workshop UI/UX Design Figma Dasar*) → klik **Daftar Sekarang**.
     - Uji validasi `.trim()` dan pesan error *inline* di bawah kolom Nama, NBI 10 digit, Fakultas, Program Studi, dan Email.
     - Pada langkah konfirmasi, klik **Kirim Pendaftaran** — tombol terkunci dan berubah menjadi **`Mengirim...`**, **Toast Notification** muncul, kuota berkurang otomatis, dan **E-Tiket QR** tersimpan permanen di `localStorage` (`Riwayat Tiket`) meskipun halaman di-*refresh*.

2. **Portal Pengelola — Admin PKA & Pengurus HIMA/BEM (`/#/pengelola`)**
   - Akses langsung melalui URL `/#/pengelola` (sengaja dipisahkan dari antarmuka mahasiswa).
   - Masukkan email valid (contoh: `admin.pka@untag-sby.ac.id`) dan kata sandi minimal 4 karakter, lalu pilih **Masuk sebagai Admin (PKA)** atau **Masuk sebagai Pengurus (HIMA/BEM)**.
   - **Alur Pengajuan & Persetujuan Dua Arah:**
     1. Masuk sebagai **Pengurus (HIMA/BEM)** → buka formulir **Pengajuan Acara Baru** di bagian bawah halaman, isi data dengan valid, dan klik **Kirim untuk Persetujuan Admin** (tombol terkunci menjadi `Mengirim...` + muncul Toast).
     2. Keluar dan masuk sebagai **Admin (PKA)** → tinjau pengajuan baru pada **Antrean Persetujuan Acara**, klik **Setujui** (atau **Tolak** dengan alasan wajib yang tervalidasi), lalu cek pencatatan otomatisnya pada **Jejak Audit Sistem**.
   - **Simulasi Scan QR Check-in (`Scan QR Check-in`):**
     - Klik tombol **Simulasi Scan Valid (Pinkan)** (`#UNTAG-2026-0902`) untuk mencatat kehadiran pertama kali, atau klik **Simulasi Scan Ganda** (`#UNTAG-2026-0891`) untuk menguji penolakan tiket yang sudah pernah dipindai.

---

## Arsitektur Data Dinamis, Form & UX States (Modul 8)

### 1. Sumber Data Dinamis & Persistensi (`src/services/eventService.js`)
- **Dataset JSON Asinkron (`public/data/events.json`):** Seluruh daftar kegiatan dimuat secara dinamis menggunakan `fetch('/data/events.json')` dan dirender melalui komponen tunggal `EventCard.jsx` dengan `.map()` tanpa *hardcode* kartu berulang.
- **Dukungan Endpoint Eksternal Opsional:** Jika variabel `VITE_API_BASE_URL` diisi pada `.env.local`, layanan otomatis mengarahkan operasi `GET` dan `POST` ke REST API eksternal (seperti MockAPI.io).
- **Persistensi `localStorage` Terstruktur:** Seluruh pendaftaran tiket, sisa kuota, daftar favorit, pengajuan acara HIMA, status persetujuan Admin, hasil scan QR, dan jejak audit disimpan pada `localStorage` (`untag_event_hub_v8_*`) serta dapat diatur ulang melalui tombol **Reset Data Simulasi** di halaman **Profil**.

### 2. Validasi, Sanitasi & Keamanan `.env`
- Seluruh formulir menerapkan sanitasi `.trim()`, pengecekan format NBI 10 digit, format email, angka, dan tautan URL (`http://` / `https://`) dengan pesan error merah tepat di bawah kolom bermasalah (`noValidate`).
- Seluruh tombol submit memiliki *state* pengiriman (`disabled` + spinner + teks **`Mengirim...`**) untuk mencegah pengiriman ganda (*double submit*).
- File `.env` dan `.env.local` dikecualikan melalui `.gitignore`, sedangkan `.env.example` disediakan sebagai template aman di repositori publik.

### 3. Kelengkapan UX States
- **Loading State:** Komponen `EventCardSkeleton.jsx` dengan animasi *shimmer* saat data dimuat serta indikator `Mengirim...` pada tombol formulir.
- **Empty State:** Tampilan informatif dengan ringkasan filter aktif dan tombol **Reset Filter** saat pencarian/filter katalog tidak menemukan hasil.
- **Error State:** Penanganan `try / catch` saat `fetch()` gagal dengan kartu error ramah pengguna dan tombol **Coba Lagi**.
- **Toast Notification:** Komponen `ToastContainer.jsx` menggantikan seluruh `alert()` / `confirm()` bawaan browser.

---

## Alur Git Branch, Pull Request & Deployment

1. **Kerja pada Branch Fitur (`feat/dynamic-data`):**
   ```bash
   git checkout -b feat/dynamic-data
   git add .
   git commit -m "feat(modul-8): implementasi data dinamis, validasi form inline, dan UX states"
   git push -u origin feat/dynamic-data
   ```
2. **Pull Request ke `main`:** Buat **Pull Request** di GitHub dari `feat/dynamic-data` menuju `main`, tinjau perubahan, lalu klik **Merge Pull Request**.
3. **Deploy Produksi:** Hubungkan repositori GitHub ke **Vercel** atau **Netlify** (konfigurasi SPA sudah disiapkan pada `vercel.json`).

## Cara Menjalankan Proyek Secara Lokal

1. Pastikan **Node.js** (v18+) sudah terpasang.
2. Pasang dependensi dan jalankan server lokal:
   ```bash
   npm install
   npm run dev
   ```
3. Buka alamat lokal yang muncul di terminal (biasanya `http://localhost:5173`).

---

## Kontribusi Anggota Kelompok
| Nama Anggota | NBI / NIM | Peran & Kontribusi |
| :--- | :--- | :--- |
| Evania Junia Amanda | 1462400170 | Design System, Implementasi React + Vite, Data Dinamis, Validasi Form & UX States. |
| Pinkan Dea Sastri Yuliana | 1462400153 | Melakukan pengujian fitur aplikasi, melengkapi dokumentasi, dan menyusun laporan akhir PDF. |
| `[Anggota 3]` | `[NBI]` | `[Isi kontribusi di sini]` |

---

## Log Prompt AI & Catatan Perbaikan Manual

### Log Prompt AI (Modul 7 & Modul 8)
1. **Fondasi Design System & 19 Layar (Modul 7):** *"Bangun aplikasi React + Vite untuk UNTAG Event Hub berdasarkan 19 layar Figma dengan palet merah kampus #B40000, tipografi Inter, Portal Mahasiswa, Portal Pengelola (Admin PKA & Pengurus HIMA), dan navigasi responsif mobile drawer."*
2. **Pemisahan Rute Portal & Data Dinamis JSON (Modul 8):** *"Pisahkan akses Portal Pengelola ke rute #/pengelola agar tidak muncul di halaman mahasiswa, pindahkan daftar acara ke public/data/events.json, dan buat layanan fetch asinkron dengan persistensi localStorage."*
3. **UX States Lengkap (Modul 8):** *"Tambahkan komponen EventCardSkeleton dengan animasi shimmer, penanganan try/catch dengan kartu Error State + tombol Coba Lagi, tombol Reset pada Empty State katalog, serta ToastContainer untuk menggantikan alert() bawaan browser."*
4. **Validasi Form Inline, Sanitasi `.trim()`, & Status `Mengirim...` (Modul 8):** *"Tambahkan validasi .trim() dan pesan error tepat di bawah setiap kolom input pada seluruh formulir (Login, Pendaftaran 3 Langkah, Profil, Pengajuan Acara HIMA, Modal Admin & Pengurus, serta Verifikasi Manual Scan QR) beserta penguncian tombol dan teks 'Mengirim...' saat submit."*

### Catatan Perbaikan Manual
- Membersihkan komponen `EventCard.jsx` dari ikon centang berlebih pada *badge* status `Sudah Terdaftar` serta menghapus *unused import* `CheckIcon` agar tampilan kartu kegiatan lebih minimalis.
- Menambahkan kelas `.textarea-input.input-has-error` pada `src/styles/global.css` agar *border* merah konsisten pada kolom `textarea` modal penolakan acara dan perubahan status manual peserta.
- Menyelaraskan penamaan acara, sisa kuota, dan format NBI 10 digit (`1462400170`) di seluruh layar Portal Mahasiswa dan Portal Pengelola.
