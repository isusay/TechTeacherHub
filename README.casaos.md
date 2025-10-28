# Deploying TechTeacherHub to CasaOS

Ringkasan: repo ini adalah aplikasi fullstack (Vite React client + Express server). Build menghasilkan folder `dist` yang berisi client dan bundle server; `npm run build` membuat hasil tersebut. Saya menambahkan `Dockerfile` dan `docker-compose.yml` untuk memudahkan deploy ke CasaOS.

Opsi 1 — Deploy langsung di CasaOS menggunakan Docker Compose (direkomendasikan)

1. Buka CasaOS web UI.
2. Pilih Apps -> Add App -> Import Docker Compose.
3. Buka file `docker-compose.yml` di repo ini dan paste isinya ke form import.
4. Jika aplikasi membutuhkan variabel lingkungan (database, API keys), buat file `.env` di root atau isi variabelnya di UI saat import.
5. Submit. CasaOS akan menarik image build lokal (jika build tersedia) atau membangun image bila mesin CasaOS punya akses ke Dockerfile.

Catatan: jika CasaOS tidak membangun dari Dockerfile otomatis, gunakan Opsi 2 (push image ke registry).

Opsi 2 — Build image lokal dan push ke Docker Hub (atau registry lain)

1. Build image lokal (PowerShell):

```powershell
docker build -t yourdockerhubuser/techteacherhub:latest .
docker push yourdockerhubuser/techteacherhub:latest
```

2. Di CasaOS, buat aplikasi baru -> pilih image -> isi nama image `yourdockerhubuser/techteacherhub:latest` -> set environment variables dan port mapping (5000) -> deploy.

Opsi 3 — Jalankan langsung sebagai container di CasaOS (manual)

1. Buka CasaOS UI -> Containers -> Add Container.
2. Isi image sebagai `techteacherhub:latest` (jika sudah dibangun di mesin CasaOS) atau `yourdockerhubuser/techteacherhub:latest`.
3. Set port host:container 5000:5000.
4. Tambahkan `env_file` atau environment variables yang diperlukan.

Langkah verifikasi lokal sebelum deploy

1. Install deps dan build (Windows PowerShell):

```powershell
npm ci
npm run build
npm run start
```

2. Buka browser di `http://localhost:5000`.

Tips CasaOS khusus

- Jika CasaOS memiliki fitur import Docker Compose, itu cara paling cepat.
- Pastikan variabel lingkungan sensitif (DB passwords, API keys) disimpan di Secrets/Env pada CasaOS, jangan commit ke repo.
- Jika menggunakan Postgres atau layanan lain, hubungkan service tersebut via Docker network atau gunakan layanan eksternal.

Masalah yang mungkin muncul

- Build gagal karena esbuild/vite: pastikan mesin build punya akses jaringan untuk npm install.
- Port berbeda: server default pakai PORT env (5000). Jika CasaOS memblokir port, sesuaikan mapping di compose.

Jika mau, saya bisa:
- Membuat file `.env.example` dengan variabel yang biasa diperlukan.
- Menambahkan konfigurasi Compose untuk database (Postgres) jika Anda menggunakan DB.
- Membuat GitHub Actions workflow untuk membuild dan push image otomatis.
