# Nayowa Batik Papua — Frontend Website

Antarmuka web interaktif **Nayowa Batik Papua** untuk pengenalan budaya & pariwisata Papua melalui cerita filosofi motif batik, buku interaktif **3D Filosofi Batik**, katalog koleksi 6 motif Papua, serta fitur **Coba AR (*Real-Time Virtual Try-On*)** berbasis kamera.

## Repositori Terkait (Sistem Lengkap)

Proyek **Nayowa Batik Papua** terdiri dari dua repositori publik yang saling terintegrasi:
- **Frontend Website (Repositori ini):** https://github.com/zhihab-cor/nayowa-batik-frontend
- **Backend API & AI Virtual Try-On (DensePose):** https://github.com/zhihab-cor/nayowa-batik-backend

> **Catatan Database:** Aplikasi ini **tidak memerlukan instalasi database eksternal** (SQL/NoSQL). Seluruh data katalog, asal daerah, cerita rakyat, dan filosofi motif disimpan secara terstruktur di `src/data/batikCatalog.js`, sedangkan tekstur kain dan pemrosesan AI ditangani secara langsung oleh layanan Backend.

---

## Fitur Utama

1. **Beranda & Filosofi Budaya Papua (`/`)** — Pengenalan cerita di balik motif batik Papua bersama maskot Nayowa serta pratinjau motif interaktif.
2. **3D Filosofi Batik** — Pop-up buku interaktif 3D beranimasi (mendukung *scroll* lembar kertas dan navigasi halaman) yang menyajikan kisah asal-usul dan filosofi motif di lembar kiri serta potongan kain berbingkai mading di lembar kanan.
3. **Katalog Koleksi Batik Papua (`/batik-collection`)** — Arsip enam motif utama (*Cendrawasih*, *Tifa Honai*, *Asmat*, *Komoro*, *Sentani*, dan *Raja Ampat*) yang terhubung langsung ke fitur AR dan 3D Filosofi Batik.
4. **Coba AR / *Real-Time Virtual Try-On* (`/try-on`)** — Mencoba motif batik Papua secara langsung melalui kamera perangkat (*WebRTC*) dengan pemetaan tubuh AI *DensePose*, pergantian motif instan, dan fitur **Unduh JPG**.

---

## Prasyarat Sistem

- **Node.js** versi `18.x` atau lebih baru (disarankan `Node.js 20 LTS` / `22 LTS`)
- **npm** versi `9.x` atau lebih baru
- Browser modern dengan dukungan akses kamera/*WebRTC* (Google Chrome, Microsoft Edge, Firefox, atau Safari)
- Layanan **Backend VTO** yang berjalan di `http://localhost:8000` (opsional untuk eksplorasi halaman katalog/buku cerita, **wajib** untuk pemrosesan kamera pada halaman **Coba AR**)

---

## Petunjuk Instalasi & Menjalankan Secara Lokal

### Tahap 1 — Jalankan Backend Terlebih Dahulu (Untuk Fitur Coba AR)

Ikuti petunjuk lengkap pada repositori backend, atau jalankan langkah ringkas berikut di terminal terpisah:

```bash
git clone https://github.com/zhihab-cor/nayowa-batik-backend.git
cd nayowa-batik-backend

python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
pip install --no-build-isolation 'git+https://github.com/facebookresearch/detectron2.git'

./start.sh
```
Pastikan server backend aktif di `http://localhost:8000` (cek melalui `http://localhost:8000/api/health`).

### Tahap 2 — Instalasi & Menjalankan Frontend Website

1. **Clone repositori frontend:**
   ```bash
   git clone https://github.com/zhihab-cor/nayowa-batik-frontend.git
   cd nayowa-batik-frontend
   ```

2. **Install seluruh dependensi paket:**
   ```bash
   npm install
   ```

3. **Konfigurasi *Environment Variable* (Opsional):**
   Secara bawaan, frontend terhubung ke backend di `http://localhost:8000`. Jika backend berjalan pada alamat/port berbeda, salin berkas `.env.example` menjadi `.env` lalu sesuaikan nilainya:
   ```bash
   cp .env.example .env
   ```
   Isi `.env`:
   ```env
   VITE_API_URL=http://localhost:8000
   ```

4. **Jalankan server *development*:**
   ```bash
   npm run dev
   ```
   Buka browser dan akses **`http://localhost:5173/`**.

5. **Perintah Tambahan (Verifikasi Kualitas & Build Produksi):**
   ```bash
   # Cek standar kode (ESLint)
   npm run lint

   # Build aset statis untuk produksi (output di folder dist/)
   npm run build

   # Pratinjau hasil build produksi secara lokal
   npm run preview
   ```

---

## Struktur Direktori Utama

```text
nayowa-batik-frontend/
├── index.html                      # Entry HTML & pemuatan Google Fonts
├── package.json                    # Daftar dependensi & skrip npm
├── vite.config.js                  # Konfigurasi Vite & Tailwind CSS v4
├── .env.example                    # Contoh konfigurasi URL API Backend
└── src/
    ├── App.jsx                     # Komponen akar aplikasi
    ├── router.jsx                  # Navigasi SPA (/, /batik-collection, /try-on)
    ├── index.css                   # Desain sistem, utilitas responsif, & animasi 3D
    ├── data/
    │   └── batikCatalog.js         # Data katalog, cerita, & filosofi 6 motif Papua
    ├── pages/
    │   ├── HomePage.jsx            # Halaman utama (Beranda)
    │   ├── BatikCollectionPage.jsx # Halaman katalog koleksi batik
    │   └── TryOnPage.jsx           # Halaman Coba AR (Real-Time Virtual Try-On)
    └── components/
        ├── Hero.jsx                # Bagian pembuka & maskot Nayowa
        ├── FilosofiSection.jsx     # Bagian edukasi filosofi Nayowa
        ├── MotifSection.jsx        # Kartu 6 motif & pratinjau AR
        ├── MotifStoryModal.jsx     # Buku interaktif 3D Filosofi Batik
        ├── Navbar.jsx              # Navigasi utama (desktop & mobile)
        └── Footer.jsx              # Bagian kaki halaman
```

---

## Lisensi & Kredit Komponen Pihak Ketiga

Seluruh pustaka (*library*), *framework*, dan fon pihak ketiga yang digunakan dalam proyek ini mematuhi lisensi *open-source* masing-masing:

- **[React](https://react.dev/) & [React DOM](https://react.dev/)** — Lisensi MIT
- **[React Router DOM](https://reactrouter.com/)** — Lisensi MIT
- **[Vite](https://vite.dev/)** — Lisensi MIT
- **[Tailwind CSS](https://tailwindcss.com/)** — Lisensi MIT
- **Tipografi ([Playfair Display](https://fonts.google.com/specimen/Playfair+Display), [Manrope](https://fonts.google.com/specimen/Manrope), [Inter](https://fonts.google.com/specimen/Inter), [Caveat](https://fonts.google.com/specimen/Caveat))** — *SIL Open Font License 1.1* melalui Google Fonts
