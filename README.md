# Nayowa VTO — Frontend Website

Antarmuka web interaktif untuk **Nayowa Batik Papua** dengan fitur *Real-Time Virtual Try-On* menggunakan React, Vite, dan Tailwind CSS.

## Menjalankan Secara Lokal

1. Install dependensi:
   ```bash
   npm install
   ```

2. (Opsional) Salin `.env.example` menjadi `.env` jika backend berjalan di URL selain `http://localhost:8000`:
   ```bash
   cp .env.example .env
   ```

3. Jalankan server development:
   ```bash
   npm run dev
   ```

4. Build untuk produksi:
   ```bash
   npm run build
   ```

> Pastikan **Backend VTO** sudah berjalan (default di `http://localhost:8000`) agar halaman Try-On dapat memproses kamera secara real-time.
