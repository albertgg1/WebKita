# WebKita — Hybrid Learning & Portfolio Platform

WebKita adalah website statis (Multi-Page Application) untuk belajar **Pemrograman Web 1** sekaligus menampilkan profil, portofolio, dan artikel pengembang. Project ini dikembangkan dari project UTS WebKita (Kelompok 10, Kelas 05TPLP024) dengan materi bersumber dari project P19 *e-Tutorial Web Programming*.

- Tanpa backend, tanpa database, tanpa login.
- Konten ditulis langsung di berkas HTML.
- JavaScript dipakai untuk pencarian, filter, pergantian tema, dan validasi formulir.

## Teknologi

- HTML5, CSS3, JavaScript Vanilla (ES6+)
- Bootstrap 5.3.3 (lokal, `assets/vendor/`) — grid, navbar, offcanvas, modal
- CSS kustom `assets/css/webkita.css` — **Dark Luxury Design System** (`#080908` Obsidian Black, `#C6FF36` Electric Neon Lime, Ambient Aurora Glow, Glassmorphism, serta dukungan Dark/Light Mode)
- Tipografi editorial lokal (`assets/fonts/`) — *Instrument Serif*, *Playfair Display*, *Plus Jakarta Sans*, dan *JetBrains Mono* (self-hosted `.woff2`, bekerja penuh secara offline)
- Tidak ada library eksternal/CDN berbayar. (Satu-satunya sumber luar: embed YouTube, hanya aktif setelah ID video diisi.)

## Daftar halaman

| Halaman | Berkas |
|---|---|
| Beranda | `index.html` |
| Materi Pembelajaran (ringkasan + pencarian) | `materi/index.html` |
| Materi Bab 1–8 | `materi/bab-1.html` … `materi/bab-8.html` |
| Tentang WebKita (profil + video presentasi) | `tentang.html` |
| Portofolio | `portofolio.html` |
| Blog / Artikel (daftar, kategori, pencarian) | `blog.html` |
| Detail artikel | `blog/<nama-artikel>.html` |
| Registrasi (formulir demonstrasi) | `registrasi.html` |

## Struktur folder

```text
webkita/
├── index.html
├── tentang.html
├── portofolio.html
├── blog.html
├── registrasi.html
├── materi/            # index.html + bab-1.html ... bab-8.html
├── blog/              # satu berkas HTML per artikel
├── assets/
│   ├── css/webkita.css
│   ├── fonts/         # font lokal woff2 (Instrument Serif, Playfair, Plus Jakarta Sans, JetBrains Mono)
│   ├── js/            # theme-init, theme, main, materi, materi-index, blog,
│   │                  # portofolio, registrasi, video, config
│   ├── img/           # logo, sampul, proyek/, tim/ (foto pengembang, opsional)
│   ├── media/         # profil.mp4 / profil.webm (dipakai pada contoh materi 2.7)
│   └── vendor/        # bootstrap.min.css, bootstrap.bundle.min.js
└── README.md
```

## Menjalankan secara lokal

Cara paling mudah: buka `index.html` di browser (klik dua kali). Untuk perilaku yang sama dengan hosting, jalankan server statis dari folder `webkita/`:

```bash
# Python
python -m http.server 8080
# atau Node.js
npx serve .
```

lalu buka `http://localhost:8080`. VS Code + ekstensi *Live Server* juga dapat dipakai.

## Mengganti video presentasi

Video belum tersedia, sehingga halaman **Tentang** menampilkan placeholder.

1. Unggah video ke YouTube.
2. Salin ID video — 11 karakter setelah `v=` pada URL (`https://www.youtube.com/watch?v=ID_VIDEO`).
3. Buka `assets/js/config.js` dan isi:
   ```js
   youtubeVideoId: "ID_VIDEO_ANDA"
   ```
4. Simpan. Placeholder otomatis diganti YouTube Embed (`youtube-nocookie.com`).

## Menambahkan foto pengembang

Foto belum tersedia, sehingga ditampilkan inisial nama. Simpan foto (rasio 1:1) di `assets/img/tim/` dengan nama `aizhia-azwan.jpg`, `albert-cristian-dani.jpg`, `defandra-falerio-putra.jpg`, lalu pada `tentang.html` dan `portofolio.html` buka tanda komentar `<!-- FOTO (opsional) ... -->` pada kartu pengembang yang bersangkutan.

## Mengubah konten

**Materi** — Edit langsung `materi/bab-N.html`. Setiap subbab adalah `<section class="subbab" id="sub-N-M">` berisi penjelasan, `<pre class="kode">` (contoh kode), dan `<div class="demo-hasil">` (hasil). Jika menambah/mengubah judul atau penjelasan subbab, perbarui juga `assets/js/materi-index.js` (indeks pencarian materi) dan daftar subbab pada sidebar di halaman bab tersebut.

**Artikel** — Salin salah satu berkas di `blog/` sebagai artikel baru dan ubah isinya. Lalu tambahkan kartu artikel di `blog.html` (salin satu blok `<div class="... artikel-item">`, ubah `data-kategori`, `data-cari`, tautan, judul, ringkasan). Kategori baru: tambahkan tombol `data-kategori-filter="NamaKategori"` di `blog.html`.

**Portofolio** — Tambah/ubah kartu `proyek-item` di `portofolio.html` (atribut `data-jenis`, `data-nama`, `data-deskripsi`, `data-foto`, `data-sumber`).

## Deployment: GitHub → Cloudflare Pages

> Deployment belum dilakukan. Langkah berikut untuk dilakukan sendiri.

1. **Buat repositori GitHub** dan unggah isi project. Disarankan `webkita/` menjadi root repositori (atau tetap di dalam subfolder, lihat langkah 3).
   ```bash
   cd webkita
   git init
   git add .
   git commit -m "WebKita: versi awal"
   git branch -M main
   git remote add origin https://github.com/<username>/<repositori>.git
   git push -u origin main
   ```
2. Di dashboard **Cloudflare** buka *Workers & Pages* → *Create* → *Pages* → *Connect to Git*, lalu pilih repositori tersebut.
3. Konfigurasi build:
   - **Framework preset:** `None`
   - **Build command:** *(kosongkan)*
   - **Build output directory:** `/` (jika `webkita/` adalah root repositori) atau `webkita` (jika repositori berisi folder `UAS_WebKita` lengkap).
4. Klik *Save and Deploy*. Setiap `git push` ke branch `main` akan men-deploy ulang otomatis.

Catatan:
- Jangan memasukkan token, password, atau API key ke repositori.
- Jangan unggah folder sumber (UTS/P19) bila tidak diperlukan; website ini tidak bergantung pada keduanya.
- (Alternatif) GitHub Pages juga bisa dipakai untuk website statis ini; Cloudflare Pages adalah target yang dipilih pada PRD.

## Catatan konten

- Materi Bab 1–8 bersumber dari project P19 (44 subbab) dan telah disunting: koreksi contoh (mis. berkas audio contoh, rujukan deployment), penyesuaian warna ke palet WebKita, serta rujukan silang ke halaman WebKita.
- Karya pembelajaran di Portofolio (Toko Kopi Nusantara s.d. Galeri Wisata) diambil dari data portofolio project UTS; gambarnya berupa tampilan/mockup. Mohon verifikasi sebelum presentasi.
- Peran pengembang (Direktur, Lead Developer, UI/UX Designer) berasal dari project UTS.
- Tanggal artikel memakai tanggal penulisan (16 Desember 2026).
