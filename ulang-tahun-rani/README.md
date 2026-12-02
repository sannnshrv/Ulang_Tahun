# Website Ulang Tahun — Rani

Website ucapan ulang tahun statis dengan gaya **elegant aesthetic**. Dibuat memakai HTML, CSS, dan JavaScript murni (tanpa framework, database, atau proses build).

## Fitur

- Layar pembuka sebelum masuk ke halaman utama.
- Ucapan **Barakallah Fii Umrik, Rani**.
- Galeri tiga foto kenangan dengan tampilan foto besar (lightbox).
- Surat digital yang dapat dibuka dan ditutup.
- Tombol musik latar.
- Kejutan doa dengan animasi konfeti.
- Tampilan responsif untuk laptop dan ponsel.

## Struktur folder

```text
ulang-tahun-rani/
├── index.html
├── style.css
├── script.js
├── README.md
├── .nojekyll
└── assets/
    ├── favicon.svg
    ├── foto-1.svg
    ├── foto-2.svg
    ├── foto-3.svg
    └── musik.mp3       <- instrumental orisinal sudah disertakan
```

## 1. Menjalankan website di laptop

1. Ekstrak folder proyek.
2. Buka folder `ulang-tahun-rani`.
3. Klik dua kali `index.html` atau klik kanan → **Open with** → browser.
4. Klik **Buka hadiah kecil** untuk melihat halaman.

Website ini tidak memerlukan instalasi aplikasi atau server lokal.

## 2. Mengganti foto kenangan

Ada tiga gambar contoh di folder `assets`:

- `foto-1.svg`
- `foto-2.svg`
- `foto-3.svg`

Cara paling mudah:

1. Siapkan tiga foto milikmu yang ingin dibagikan.
2. Simpan salinannya ke folder `assets` dengan nama `foto-1.jpg`, `foto-2.jpg`, dan `foto-3.jpg`.
3. Buka `index.html`.
4. Pada setiap kartu foto, ganti nama file di **dua tempat**: atribut `data-image` dan atribut `src`.

Contoh untuk foto pertama:

```html
<button class="memory-card memory-large" type="button"
  data-image="assets/foto-1.jpg"
  data-caption="Hari yang menyenangkan bersama Rani."
  aria-label="Lihat foto kenangan pertama">
  <span class="memory-image">
    <img src="assets/foto-1.jpg" alt="Kenangan bersama Rani" />
  </span>
```

Lakukan hal yang sama untuk foto kedua dan ketiga. Sesuaikan `alt` dan `data-caption` dengan isi foto. File SVG contoh boleh tetap disimpan atau dihapus.

**Privasi:** gunakan foto yang memang nyaman dibagikan melalui tautan publik. Siapa pun yang memiliki alamat website dapat melihat foto tersebut.

## 3. Menambahkan musik latar

1. Pilih file audio MP3 yang kamu miliki atau berhak gunakan.
2. Ubah nama file menjadi `musik.mp3`.
3. Letakkan file tersebut di folder `assets`, sejajar dengan `foto-1.svg`.
4. Tidak perlu mengubah kode karena HTML sudah menunjuk ke `assets/musik.mp3`.

Musik instrumental orisinal sudah disertakan sebagai `assets/musik.mp3`. Musik tidak otomatis diputar saat halaman dibuka. Pengunjung perlu menekan tombol **Putar musik** karena browser umumnya membatasi audio otomatis. Kamu boleh mengganti file tersebut dengan MP3 yang kamu miliki atau berhak gunakan, tetapi pertahankan nama `musik.mp3`.

## 4. Mengubah isi surat

Buka `index.html`, lalu cari bagian berikut:

```html
<article class="letter-paper" id="letterContent" hidden>
```

Edit paragraf di dalamnya sesuai cerita dan doa yang ingin kamu sampaikan. Pertahankan elemen pembungkus dan penutup HTML agar tombol surat tetap bekerja.

Untuk mengubah nama penerima dan teks utama, gunakan fitur pencarian di editor kode dan ganti teks `Rani` atau `Barakallah Fii Umrik` sesuai kebutuhan. Nama yang tampil saat ini sudah diatur untuk Rani.

## 5. Publikasi gratis menggunakan GitHub Pages

GitHub Pages dapat menerbitkan file HTML, CSS, dan JavaScript langsung dari repositori. Pada akun GitHub Free, gunakan repositori **Public**.

1. Buat atau masuk ke akun di [GitHub](https://github.com/).
2. Klik tombol **New repository**.
3. Isi nama repositori, misalnya `ulang-tahun-rani`.
4. Pilih **Public**, lalu klik **Create repository**.
5. Di halaman repositori, pilih **Add file → Upload files**.
6. Unggah seluruh isi folder proyek: `index.html`, `style.css`, `script.js`, `README.md`, `.nojekyll`, dan folder `assets` beserta isinya. Pastikan `index.html` berada di bagian teratas (root) repositori, bukan di dalam folder bertingkat lain.
7. Klik **Commit changes**.
8. Buka tab **Settings** pada repositori.
9. Di menu samping, buka **Pages**.
10. Pada **Build and deployment**, pilih **Deploy from a branch**.
11. Pilih branch **main** dan folder **/(root)**, lalu klik **Save**.
12. Tunggu proses publikasi selesai. Kembali ke bagian **Settings → Pages** dan buka tautan **Visit site**.

Alamat website biasanya berbentuk:

```text
https://USERNAME.github.io/ulang-tahun-rani/
```

Ganti `USERNAME` dengan username GitHub milikmu. Tautan final akan ditampilkan GitHub pada halaman **Settings → Pages**.

Dokumentasi resmi:
- [Creating a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 6. Jika ada perubahan setelah website online

Edit file di komputer, lalu unggah ulang file yang berubah ke repositori GitHub (atau edit langsung dari GitHub). Setelah perubahan disimpan ke branch `main`, GitHub Pages akan membangun dan menerbitkan ulang website secara otomatis.

## Catatan teknis

- Website ini statis; tidak menyimpan data pengunjung dan tidak memerlukan backend.
- Foto dan audio yang diunggah menjadi bagian dari repositori publik jika memakai GitHub Free. Hindari mengunggah materi pribadi yang tidak ingin dibagikan. Musik contoh di dalam proyek ini dibuat secara orisinal untuk halaman ini; kamu dapat menggantinya dengan audio milikmu.
- Jangan unggah lagu berhak cipta tanpa izin. Pilih audio buatan sendiri, berlisensi, atau audio yang memang diizinkan untuk dibagikan.
- GitHub Pages memiliki batas penggunaan; layanan ini cocok untuk halaman ucapan pribadi berskala kecil, bukan untuk transaksi atau aplikasi bisnis.
