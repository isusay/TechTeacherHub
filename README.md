# TechTeacherHub

TechTeacherHub adalah platform web yang dirancang khusus untuk seorang guru dan ahli elektronik yang mengkhususkan diri dalam mikrokontroler, sistem IoT, pemrograman PLC, dan robotika. Aplikasi ini menampilkan portofolio, keahlian, proyek, dan kursus yang ditawarkan oleh seorang profesional di bidang elektronik dan otomasi.

## 🌟 Fitur Utama

- **Portofolio Interaktif**: Menampilkan proyek-proyek terkini di bidang elektronik, IoT, dan robotika
- **Area Keahlian**: Detail keahlian dalam empat area utama:
  - Mikrokontroler (Arduino, ESP32, STM32, PIC, AVR)
  - Sistem IoT (MQTT, WiFi, LoRa, Cloud Integration, Node-RED)
  - Pemrograman PLC (Siemens, Allen-Bradley, Ladder Logic, SCADA, HMI)
  - Robotika (ROS, Servo Control, Path Planning, Computer Vision, Sensors)
- **Kursus & Pelatihan**: Informasi tentang kursus yang ditawarkan dengan tingkat kesulitan berbeda
- **Desain Responsif**: Tampilan yang optimal di berbagai perangkat (desktop, tablet, mobile)
- **UI Modern**: Antarmuka pengguna yang menarik dengan animasi dan transisi halus

## 🛠️ Teknologi yang Digunakan

### Frontend
- **React 18.3.1**: Library JavaScript untuk membangun antarmuka pengguna
- **TypeScript**: Superset JavaScript yang menambahkan tipe statis
- **Vite**: Build tool yang cepat dan modern
- **Tailwind CSS**: Framework CSS untuk styling yang efisien
- **Radix UI**: Komponen UI yang dapat diakses dan dapat disesuaikan
- **Framer Motion**: Library untuk animasi dan gestur
- **React Router**: Navigasi antar halaman
- **React Query**: Manajemen state dan caching data

### Backend
- **Node.js**: Runtime environment JavaScript
- **Express.js**: Framework web untuk Node.js
- **TypeScript**: Untuk pengembangan backend yang aman secara tipe
- **Drizzle ORM**: ORM untuk interaksi dengan database
- **PostgreSQL**: Database relasional
- **Passport.js**: Middleware autentikasi

### DevOps & Deployment
- **Docker**: Kontainerisasi aplikasi
- **Docker Compose**: Orkestrasi multi-kontainer
- **Nginx**: Reverse proxy dan server web
- **CasaOS**: Platform deployment yang digunakan

## 🚀 Instalasi & Pengaturan

### Prasyarat
- Node.js 20 atau lebih tinggi
- npm atau yarn
- PostgreSQL (jika menjalankan tanpa Docker)

### Instalasi Lokal

1. **Clone repository**
   ```bash
   git clone https://github.com/username/TechTeacherHub.git
   cd TechTeacherHub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Konfigurasi environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit file `.env` sesuai dengan konfigurasi Anda.

4. **Jalankan database migrations**
   ```bash
   npm run db:push
   ```

5. **Jalankan aplikasi dalam mode development**
   ```bash
   npm run dev
   ```

6. **Buka browser**
   Aplikasi akan tersedia di `http://localhost:5000`

### Deployment dengan Docker

#### Opsi 1: Menggunakan Docker Compose (Direkomendasikan)

1. **Clone repository**
   ```bash
   git clone https://github.com/username/TechTeacherHub.git
   cd TechTeacherHub
   ```

2. **Konfigurasi environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit file `.env` sesuai dengan konfigurasi Anda.

3. **Jalankan dengan Docker Compose**
   ```bash
   # Tanpa Nginx
   docker-compose up -d --build
   
   # Dengan Nginx reverse proxy
   docker-compose --profile with-nginx up -d --build
   ```

4. **Akses aplikasi**
   - Tanpa Nginx: `http://localhost:5000`
   - Dengan Nginx: `http://localhost`

#### Opsi 2: Deployment ke CasaOS

Untuk instruksi lengkap deployment ke CasaOS, lihat [CASA_OS_DEPLOYMENT.md](CASA_OS_DEPLOYMENT.md) atau [README.casaos.md](README.casaos.md).

## 📁 Struktur Proyek

```
TechTeacherHub/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Komponen React
│   │   ├── pages/          # Halaman aplikasi
│   │   ├── hooks/          # Custom hooks
│   │   ├── lib/            # Utilitas dan konfigurasi
│   │   └── main.tsx        # Entry point
│   └── public/             # Aset statis
├── server/                 # Backend Express application
│   ├── index.ts           # Entry point server
│   ├── routes.ts          # Definisi routes
│   ├── storage.ts         # Konfigurasi storage
│   └── vite.ts            # Konfigurasi Vite untuk server
├── shared/                # Kode yang dibagi antara client dan server
│   └── schema.ts          # Definisi schema database
├── attached_assets/       # Aset gambar dan media
├── docker-compose.yml     # Konfigurasi Docker Compose
├── Dockerfile            # Konfigurasi Docker
├── nginx.conf            # Konfigurasi Nginx
├── .env.example          # Template environment variables
├── package.json          # Dependencies dan scripts
└── README.md             # Dokumentasi proyek
```

## 🎯 Komponen Utama

### Hero Section
Bagian pembuka yang menampilkan judul utama, deskripsi singkat, dan tombol navigasi ke bagian lain dari situs.

### Expertise Section
Menampilkan empat area keahlian utama dengan ikon, deskripsi, dan teknologi terkait.

### About Section
Informasi tentang latar belakang, filosofi pengajaran, dan pendekatan profesional.

### Projects Section
Showcase proyek-proyek terkini dengan gambar, deskripsi, dan teknologi yang digunakan.

### Teaching Section
Informasi tentang kursus yang ditawarkan dengan detail durasi, tingkat kesulitan, dan topik yang dibahas.

### Contact Section
Formulir kontak dan informasi untuk menghubungi.

## 🔧 Konfigurasi

### Environment Variables
Variabel lingkungan utama yang perlu dikonfigurasi:

```bash
# Database Configuration
DB_USER=techteacher
DB_PASSWORD=techteacher123
DB_NAME=techteacherhub
DATABASE_URL=postgresql://techteacher:techteacher123@localhost:5432/techteacherhub

# Application Configuration
NODE_ENV=production
PORT=5000
SESSION_SECRET=your-secret-key-here-change-this-in-production
```

### Database
Aplikasi ini menggunakan PostgreSQL sebagai database. Schema database didefinisikan di `shared/schema.ts` dan menggunakan Drizzle ORM untuk interaksi.

## 📝 Skrip Penting

- `npm run dev`: Menjalankan aplikasi dalam mode development
- `npm run build`: Membangun aplikasi untuk produksi
- `npm run start`: Menjalankan aplikasi dalam mode produksi
- `npm run db:push`: Menerapkan perubahan schema ke database
- `npm run check`: Melakukan pengecekan tipe TypeScript

## 🤝 Kontribusi

Kontribusi sangat diterima! Jika Anda ingin berkontribusi pada proyek ini, silakan ikuti langkah-langkah berikut:

1. Fork repository
2. Buat branch fitur baru (`git checkout -b feature/amazing-feature`)
3. Commit perubahan Anda (`git commit -m 'Add some amazing feature'`)
4. Push ke branch (`git push origin feature/amazing-feature`)
5. Buka Pull Request

## 📄 Lisensi

Proyek ini dilisensikan di bawah Lisensi MIT - lihat file [LICENSE](LICENSE) untuk detailnya.

## 🙏 Terima Kasih

- Tim pengembang React dan komunitas open source
- Kontributor Tailwind CSS dan Radix UI
- Tim pengembang Node.js dan Express.js
- Semua pihak yang telah mendukung pengembangan proyek ini

## 📞 Kontak

Jika Anda memiliki pertanyaan atau ingin berkolaborasi, jangan ragu untuk menghubungi:

- Email: [email@example.com](mailto:email@example.com)
- GitHub: [username](https://github.com/username)

---

**TechTeacherHub** - Membangun masa depan pendidikan elektronik melalui teknologi dan inovasi.
