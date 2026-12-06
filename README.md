# Kelompok 9 – Modul 6

## Anggota
- Pinkan Dea Sastri Yuliana (Repo Maintainer)
- La Ode Nauval Aqiilah Tsaqif (PRD: Scope & User Flow)
- La Ode Nauval Aqiilah Tsaqif (PRD: Tech & Components)
- Evania Junia Amanda (README & PR Reviewer)

## Figma
- Design: https://www.figma.com/design/CrxuLupieVYeY0IBiITx0b/UIUX-VINIX7-KELOMPOK-9?node-id=0-1&t=iUYEkR0VQPJUunRc-1
- Proto: https://www.figma.com/proto/CrxuLupieVYeY0IBiITx0b/UIUX-VINIX7-KELOMPOK-9?node-id=0-1&t=iUYEkR0VQPJUunRc-1

- ---
---

# Modul 7 — Implementasi Prototipe Web Interaktif (UNTAG Event Hub)

Implementasi kode sumber frontend responsif berbasis **React 18.3.1 + Vite 5.4.8** dan **CSS murni (Design Tokens)** dari 19 layar desain Figma proyek **UNTAG Event Hub** (Portal Kegiatan & Navigasi SKPI Universitas 17 Agustus 1945 Surabaya).

## Tautan Penting
- **Desain Figma:** [UIUX VINIX7 Kelompok 9](https://www.figma.com/design/CrxuLupieVYeY0IBiITx0b/UIUX-VINIX7-KELOMPOK-9?node-id=0-1&t=iUYEkR0VQPJUunRc-1)
- **Prototipe Interaktif Figma (2 Flow Terpisah):** [Play Prototype](https://www.figma.com/proto/CrxuLupieVYeY0IBiITx0b/UIUX-VINIX7-KELOMPOK-9?node-id=0-1&t=iUYEkR0VQPJUunRc-1)
- **Portal SIMPOINT Kampus:** [SIMPOINT UNTAG Surabaya](https://point.untag-sby.ac.id/)

## Cakupan Layar & Fitur Utama (19 Layar Figma + Fitur Pelengkap)

### Portal Mahasiswa (`01`–`11`)
- **`01_Login` & `02_Login_Error`:** Layout *split-screen* merah solid UNTAG (`#B40000`), fokus input biru (`#2563EB`), validasi NBI 10 digit saat *blur*/*submit*, *toggle* kata sandi, serta modal Lupa Kata Sandi & Pusat Bantuan.
- **`03_Beranda`:** Hero portal SKPI, rekap progres SKPI otomatis (`45 / 100 Poin`), pencarian kegiatan berdasarkan kata kunci dan bulan, serta grid Kegiatan Terdekat Minggu Ini (3 kolom desktop, 2 kolom *mobile*).
- **`04_Katalog` & `05_Katalog_Kosong`:** Filter multi-kriteria (Status SKPI, Kategori, Bulan, Kuota tersedia) yang pada *mobile* berubah menjadi tombol ikon *sidebar slide-over drawer* dari kanan, tab kategori, pengurutan (*Deadline Terdekat*, *Poin SKPI*, *Sisa Kuota*), serta *empty state* dengan chip filter aktif dan tombol reset.
- **`06_Detail_Acara`, `07`–`09` Pendaftaran 3 Langkah:** Rincian sesi dan sisa kuota, tombol simpan favorit, serta formulir pendaftaran 3 langkah (*Data Peserta* → *Konfirmasi Jadwal* → *Terbit E-Tiket QR*) yang otomatis memperbarui kuota dan riwayat tiket.
- **`10a` & `10b` Riwayat Tiket, `11_Modal_QR_Tiket` & Profil:** Rekap poin SKPI dengan tautan langsung ke portal resmi SIMPOINT UNTAG (`https://point.untag-sby.ac.id/`), tab *Akan Datang*, *Selesai Diikuti* (akses Drive E-Sertifikat), *Disimpan/Favorit*, modal QR presensi, cetak E-Tiket PDF (`window.print()`), dan halaman Profil Mahasiswa.

### Portal Pengelola (`12`–`18`)
- **`12_Portal_Pengelola_Login`:** Gerbang masuk terpisah untuk **Admin (PKA)** dan **Pengurus (HIMA/BEM)**.
- **`13`–`15` Panel Admin PKA:** KPI langsung, antrean persetujuan acara (**Setujui** / **Tolak** dengan alasan wajib ke *Audit Log*), manajemen pengguna & organisasi, monitoring seluruh acara, dan ekspor CSV.
- **`16`–`18` Panel Pengurus HIMA/BEM:** Kelola acara HIMA & pengajuan acara baru (tautan grup WhatsApp & Drive E-Sertifikat), daftar peserta & ubah status manual, serta simulasi **Scan QR Check-in** sekali pakai anti check-in ganda.

## Cara Menjalankan Proyek Secara Lokal

Pastikan **Node.js (v18+)** dan **Git** sudah terpasang di perangkat:

```bash
# 1. Clone repositori (atau git pull origin main jika sudah pernah clone)
git clone [https://github.com/pinkndea-lyriana/kelompok9-modul6.git](https://github.com/pinkndea-lyriana/kelompok9-modul6.git)
cd kelompok9-modul6

# 2. Pasang dependensi (cukup dijalankan sekali di awal)
npm install

# 3. Jalankan server lokal Vite
npm run dev
