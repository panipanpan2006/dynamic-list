# 🎯 Campus Events Hub

Aplikasi web dinamis untuk menampilkan dan mencari event-event yang tersedia di kampus. Dibangun menggunakan Vanilla JavaScript, Tailwind CSS, dan Vite.

---

## 📋 Daftar Isi
- [Cara Menjalankan](#cara-menjalankan)
- [Fitur yang Dibuat](#fitur-yang-dibuat)
- [Keterangan Proyek](#keterangan-proyek)

---

## 📸 Demo Screenshots

### 1. Tampilan di Browser
![Browser View](screenshots/tampilan_browser.png)
- Hero section dengan welcome message
- 6 card components dengan emoji icon
- Search bar interaktif untuk mencari event
- Responsive grid layout dengan 3 kolom

### 2. Terminal - npm run dev
![Terminal npm run dev](screenshots/tampilan_npm.png)
- Output dari menjalankan `npm run dev`
- Aplikasi berjalan di `http://localhost:5173`
- Vite development server running

## 🚀 Cara Menjalankan

### Prasyarat
- Node.js versi 14 atau lebih tinggi
- npm atau yarn

### Langkah-Langkah Instalasi

1. **Clone atau Extract Proyek**
   ```bash
   cd dynamic-list-app
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Menjalankan Mode Development**
   ```bash
   npm run dev
   ```
   Aplikasi akan berjalan di `http://localhost:5173`

4. **Build untuk Production**
   ```bash
   npm run build
   ```
   File hasil build akan tersimpan di folder `dist/`

5. **Preview Build Production**
   ```bash
   npm run preview
   ```

---

## ✨ Fitur yang Dibuat

### 1. **Tampilan Event Dinamis**
   - Menampilkan daftar event dalam grid layout yang responsif
   - Setiap event ditampilkan dalam bentuk card dengan informasi lengkap
   - Design modern dengan Tailwind CSS dan gradien warna yang menarik

### 2. **Search Bar Interaktif**
   - Pencarian real-time event berdasarkan judul, deskripsi, atau kategori
   - Input field dengan placeholder dan icon search
   - Hasil pencarian diperbarui secara instan saat user mengetik

### 3. **Filter Event Otomatis**
   - Sistem filter yang mencari keyword di berbagai field (title, description, category)
   - Case-insensitive search untuk kemudahan pengguna
   - Menampilkan pesan "Event tidak ditemukan" jika hasil kosong

### 4. **Statistics Counter**
   - Menampilkan jumlah event yang ditampilkan vs total event
   - Update secara real-time sesuai hasil pencarian
   - Terletak di bagian bawah untuk memberikan overview

### 5. **Responsive Design**
   - Layout yang menyesuaikan dengan berbagai ukuran layar
   - Mobile-first approach dengan Tailwind CSS
   - Grid responsif: 1 kolom (mobile), 2 kolom (tablet), 3 kolom (desktop)

### 6. **Event Card Component**
   - Menampilkan emoji icon, kategori, judul, deskripsi, dan tanggal
   - Hover effect dengan border animasi
   - Format tanggal yang user-friendly dalam bahasa Indonesia

### 7. **kategori Event**
   - Competition
   - Seminar
   - Entertainment
   - Workshop
   - Career
   - Campus Life

---

## 📝 Keterangan Proyek

### Struktur Proyek
```
dynamic-list-app/
├── index.html              # File HTML utama
├── package.json            # Dependencies dan scripts
├── tailwind.config.js      # Konfigurasi Tailwind CSS
├── postcss.config.js       # Konfigurasi PostCSS
├── README.md               # File dokumentasi
└── src/
    ├── main.js             # Entry point aplikasi
    ├── style.css           # Custom CSS dan Tailwind imports
    ├── assets/             # Folder untuk aset statis
    ├── components/
    │   ├── EventCard.js    # Komponen untuk menampilkan event
    │   └── SearchBar.js    # Komponen search bar
    └── data/
        └── items.js        # Data event statis
```

### Teknologi yang Digunakan

| Teknologi | Versi | Fungsi |
|-----------|-------|--------|
| **Vite** | 7.2.2 | Build tool modern |
| **Tailwind CSS** | 4.1.17 | Styling framework |
| **PostCSS** | 8.5.6 | CSS processor |
| **Autoprefixer** | 10.4.22 | Cross-browser compatibility |
| **JavaScript (ES6+)** | Vanilla JS | Logic aplikasi |

### Fitur Teknis

- **Component-Based Architecture**: Struktur modular dengan komponen terpisah
- **Event Handling**: Real-time event listeners untuk interaktivitas
- **DOM Manipulation**: Rendering dinamis menggunakan vanilla JavaScript
- **Class-Based App**: Menggunakan class `EventApp` untuk state management
- **Responsive Grid**: CSS Grid dengan breakpoint Tailwind untuk responsivitas

### Data Event

Aplikasi memiliki 6 event sampel dengan struktur:
```javascript
{
  id: number,
  title: string,
  description: string,
  date: string (YYYY-MM-DD),
  category: string,
  image: emoji
}
```

### Kemampuan Search

Search engine mencari di 3 field:
1. **Title** (Judul Event)
2. **Description** (Deskripsi Event)
3. **Category** (Kategori Event)

Pencarian bersifat case-insensitive dan dapat mencocokkan substring.

---

## 💡 Catatan Pengembangan

- Aplikasi menggunakan data statis yang dapat dimodifikasi di `src/data/items.js`
- Untuk integrasi dengan API backend, modifikasi bagian `handleSearch()` di `src/main.js`
- Styling dapat disesuaikan melalui `tailwind.config.js`
- Build output tersimpan di folder `dist/` siap untuk deployment

---

## 📧 Kontak

- **Email**: ivankuncoro06@gmail.com
- **LinkedIn**: [Ivan Kuncoro](https://www.linkedin.com/in/ivan-kuncoro/)
- **GitHub**: [@panipanpan2006](https://github.com/panipanpan2006)
- **Instagram**: [@ivanadmajak2](https://www.instagram.com/ivanadmajak2)

## 📝 License

© 2025 Ivan Admaja Kuncoro. All rights reserved.

---