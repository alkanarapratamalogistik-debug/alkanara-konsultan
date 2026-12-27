# Master Setup dan Design System `alkanarakonsultan.com`

Dokumen ini merupakan panduan induk (*master prompt* dan spesifikasi sistem desain) untuk membangun dan melakukan *deployment* website multibahasa Alkanara Konsultan (CV Alkanara) melalui Antigravity. Seluruh instruksi di bawah ini mengintegrasikan identitas korporasi CV Alkanara, referensi desain *Editorial Bento Minimalist*, aturan warna ketat, lokalisasi 9 bahasa termasuk *Right-to-Left* (RTL) Bahasa Arab, serta fitur pengelolaan aset visual di lingkungan pengembangan.

---

## 1\. Prompt Inisiasi Siap Pakai untuk Chat Antigravity

Salin dan tempelkan *prompt* berikut pada awal sesi pembangunan proyek di Antigravity agar sistem langsung memahami konteks, tautan referensi, struktur 6 dokumen panduan, dan batasan desain:

Instruksi Proyek `alkanarakonsultan.com`: Bangun website korporasi, direktori regulasi, dan pusat simulasi interaktif untuk Alkanara Konsultan (CV Alkanara) — pilar legalitas dan kepatuhan regulasi dalam ekosistem PT Alkanara Pratama Logistik (`alkanaralogistik.com`, berdiri sejak April 2015 di Bandung).

Sumber Referensi & Aset Pemilik Proyek:

* Folder Google Drive Profil & Materi: `https://drive.google.com/drive/folders/17GNtIM7m4taYPlQHAS7nBnxYfio-MdPq`  
* Folder Google Drive Aset & Screenshot Desain (`X0002`): `https://drive.google.com/drive/folders/1a9pZY-gCQsZrV18xpGPZ68H-V78N98qD?usp=drive_link`  
* Dokumen Referensi Desain: `https://docs.google.com/document/d/1XQqi0y_7Rh1hfejtGwCO9tA7hAskbzeUDCkTI-DNLG4/edit?usp=sharing`  
* Dokumen Materi CV Alkanara: `https://docs.google.com/document/d/1xPC5iX0meCZmh-yn2u7dH7OcIDTzIZq0/edit?usp=sharing&ouid=114788303288415457060&rtpof=true&sd=true`

Paket 6 Dokumen Panduan Wajib Diikuti:

1. `01_Master_Setup_dan_Design_System.md` (Design system, warna, RTL, tipografi 9 bahasa, dev upload overlay)  
2. `02_Arsitektur_Informasi_dan_Taksonomi_14_Klaster.md` (Sitemap, navigasi, 22 sektor PP 28/2025 \+ 4 sektor luar OSS)  
3. `03_Blueprint_Simulasi_Proses_Interaktif_Training_Grade.md` (Halaman simulasi proses interaktif setara kualitas training)  
4. `04_Panduan_Master_SEO_dan_GEO_9_Bahasa.md` (Teknis SEO, XML sitemap `hreflang`, Schema.org, Baidu/Naver/Yahoo Japan, glosarium 9 bahasa)  
5. `05_Paket_Konten_Siap_Deploy_14_Klaster_dan_GEO_QA.md` (Naskah siap pakai profil, 14 klaster layanan, dan blok Q\&A GEO)  
6. `06_Direktori_Master_Link_Otoritas_dan_Internal_Linking.md` (Daftar URL otoritas pemerintah, JDIH, dan tautan silang ekosistem)

Aturan Keras:

* Terapkan gaya Editorial Bento Minimalist dengan proporsi warna Putih & Abu-abu Muda (\>80%), Hitam Pekat (\~15%), dan Amber Gold (2%–5%). Netralkan warna kuning/biru luas dari referensi asli.  
* Gunakan arsitektur 9 bahasa (`/id/`, `/en/`, `/zh/`, `/ar/`, `/es/`, `/pt/`, `/vi/`, `/ko/`, `/ja/`) dengan dukungan penuh `dir="rtl"` pada `/ar/`.  
* Sertakan tombol Upload / Ganti Gambar pada mode *development* di setiap elemen gambar agar pemilik web mudah mengganti aset visual.  
* Jika membutuhkan file gambar resolusi penuh dari folder `X0002` atau logo resmi *sister company*, minta pengguna mengunggahnya pada langkah pertama.

---

## 2\. Identitas Merek, Ekosistem & Aset Referensi

Website `alkanarakonsultan.com` harus memosisikan diri secara konsisten sebagai bagian dari satu ekosistem terpadu bersama *sister company* PT Alkanara Pratama Logistik (`https://alkanaralogistik.com`), mitra pajak dan hukum MUC Consulting (`https://muc.co.id`), serta kolaborasi riset akademik Finder U-CoE Universitas Padjadjaran.

| Komponen Identitas | Detail Resmi untuk Ditampilkan di Website |
| ----- | ----- |
| Nama Entitas & Merek | CV Alkanara (lini layanan: Alkanara Konsultan) |
| Tahun Berdiri | April 2015 di Kota Bandung |
| Alamat Kantor Bandung | Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Kota Bandung (terhubung dengan HQ Logistik di Jl. Kosar No. 150, Ujung Berung, Bandung 40619\) |
| Operasional Jakarta | Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, Jakarta Utara (Operasional Pelabuhan Tanjung Priok & Bandara Soetta) |
| Kontak Resmi | WhatsApp: `+62 851-0433-0000` (konsisten dengan kanal respon cepat Alkanara) |
| Pilar Keunggulan | Layanan Hulu-ke-Hilir (11 Layanan Utama & 14 Klaster Sektor), Orkestrasi 5 Portal Pemerintah, Struktur 3 Lapis Biaya, dan 4 No's Policy (anti-suap standar korporasi & BUMN) |
| Konsistensi Logo | Logo Alkanara Konsultan wajib menggunakan karakter tipografi dan bentuk *monogram/emblem* yang seragam dengan logo Alkanara Logistik untuk menjaga otoritas grup |

---

## 3\. DNA Visual: *Editorial Bento Minimalist*

Berdasarkan analisis tampilan referensi desain pada folder `X0002`, tata letak antarmuka dibangun di atas grid asimetris modern yang memadukan keterbacaan editorial dengan kartu modular bersudut membulat.

### 3.1. Komponen Tata Letak Utama

1. Floating Pill Navbar: Bilah navigasi melayang berbentuk kapsul berwarna hitam pekat (`#0A0A0A`) di bagian atas tengah layar. Memuat logo di sisi awal, tautan menu berwarna putih di tengah, pemilih bahasa ringkas (`ID / EN / 中文 / AR / +5`), dan satu tombol CTA kapsul di sisi akhir.  
2. Hero Tipografi Rapat (*Tight-Tracked Display*): Judul utama berukuran besar, rata tengah, menggunakan *letter-spacing* rapat (`-0.03em` pada aksara Latin; nonaktif pada Arab), disertai aksen ikon garis tipis (*line-art arrow*) di ujung kalimat, subjudul ringkas 2 baris, dan tombol CTA kapsul berikon panah miring (`↗`).  
3. Bento Grid Sudut Membulat (`16px`–`24px`): Kartu layanan, angka metrik, dan langkah proses disusun dalam *grid* asimetris dengan kombinasi kartu berlatar Putih bersih, Abu-abu muda, dan Hitam pekat. Komponen di dalam kartu meliputi angka metrik berukuran besar, kartu bernomor urut (`01`, `02`, `03`, `04`), garis batas tipis (*hairline border*), serta *pill badge* ber-outline (misalnya `Sejak 2015`, `PP 28/2025`, `KBLI 2025`).  
4. Blok Kontras Gelap (*Dark Band*): Di tengah halaman utama dan halaman pilar layanan, sediakan satu bagian berlatar Hitam pekat (*"Mengapa Alkanara Konsultan"* atau *"Standar Tata Kelola 4 No's & 3 Lapis Biaya"*) dengan judul besar di satu sisi dan *grid* 2×2 di sisi berseberangan untuk menjaga ritme visual.  
5. Visualisasi Data & Bingkai Foto: Grafik simulasi atau metrik SLA menggunakan diagram batang berujung atas membulat (*rounded-top bars*) dan *icon-array*. Seluruh foto kantor, tim, atau ilustrasi proses wajib dibingkai sudut membulat (`20px`–`24px`), bukan kotak tajam.

### 3.2. Aturan Proporsi Warna Ketat

Pada referensi desain asli terdapat blok warna kuning dan biru muda yang luas. Untuk `alkanarakonsultan.com`, warna-warna cerah yang mendominasi kartu wajib dinetralkan agar sesuai dengan standar estetika korporasi:

| Peran Warna | Kode Hex / Token | Proporsi Layar | Penggunaan yang Diizinkan |
| ----- | ----- | ----- | ----- |
| Putih Bersih | `#FFFFFF` | \~55% | Latar utama halaman, kartu layanan utama, ruang kosong (*whitespace*) |
| Abu-abu Muda | `#F3F4F6` / `#F8FAFC` | \~25%–30% | Latar kartu Bento sekunder, kotak prasyarat, sel tabel selang-seling, panel simulasi |
| Hitam Pekat | `#0A0A0A` / `#111827` | \~15% | Floating Pill Navbar, blok Dark Band, kartu kontras, tombol CTA utama, teks judul |
| Abu-abu Teks & Garis | `#4B5563` & `#E5E7EB` | Pendukung | Teks paragraf (*body text*) dan garis pemisah tipis (*hairline border*) |
| Amber Gold | `#D97706` / `#F59E0B` | 2%–5% Maksimal | Hanya untuk ikon mikro (panah, *asterisk*, titik indikator *live*), penanda langkah aktif pada simulasi, dan *badge* kecil (`Sejak 2015`) |

---

## 4\. Spesifikasi Teknis: 9 Bahasa, Tipografi & RTL Bahasa Arab

Website melayani 9 bahasa melalui subdirektori pada satu domain utama (`/id/`, `/en/`, `/zh/`, `/ar/`, `/es/`, `/pt/`, `/vi/`, `/ko/`, `/ja/`).

### 4.1. Pemetaan Tipografi Menggunakan Selektor `:lang()`

Gunakan selektor CSS `:lang()` dan *font subsetting* agar setiap aksara memiliki bobot visual yang seimbang dan tidak memperlambat *Core Web Vitals*:

| Kode Bahasa | Aksara | Pasangan Font Utama | Aturan *Line-Height* & Penyesuaian Teknis |
| ----- | ----- | ----- | ----- |
| `id`, `en`, `es`, `pt` | Latin | `Plus Jakarta Sans` (Display) \+ `Inter` (Body) | `line-height: 1.55` untuk body; `letter-spacing: -0.02em` untuk display |
| `vi` | Latin Berdiakritik | `Plus Jakarta Sans` \+ `Inter` | Naikkan `line-height` ke `1.65` agar diakritik bertumpuk (contoh: `ớ`, `ệ`, `ữ`) tidak bertabrakan |
| `zh` | Mandarin Sederhana (`简体中文`) | `Noto Sans SC` | Gunakan Mandarin Sederhana secara eksklusif; `line-height: 1.7` |
| `ja` | Jepang (Kanji/Kana) | `Noto Sans JP` | `line-height: 1.75`; jaga kepadatan Kanji dengan spasi paragraf yang lega |
| `ko` | Korea (Hangul) | `Noto Sans KR` | `line-height: 1.65`; pertahankan keselarasan tinggi angka Latin dengan Hangul |
| `ar` | Arab (`dir="rtl"`) | `IBM Plex Sans Arabic` atau `Tajawal` | `line-height: 1.75–1.85`; ukuran *body* minimal `16px–18px` (`+2px` lebih besar dari Latin); dilarang `letter-spacing` (`0`), dilarang *italics* dan *all-caps* |

### 4.2. Aturan *Layout Mirroring* untuk RTL Bahasa Arab (`/ar/`)

Setel `dir="rtl"` pada tag `<html>` saat pengguna mengakses rute `/ar/`. Seluruh aturan *spacing* dan perataan teks wajib menggunakan *CSS Logical Properties* (`margin-inline-start`, `padding-inline-end`, `text-align: start`, `inset-inline-start`) sejak baris kode pertama, bukan `left`/`right` fisik.

1. Elemen yang Wajib Dibalik (*Mirror*): Alur baca dari kanan ke kiri, urutan menu pada *Floating Pill Navbar*, posisi tombol CTA di ujung baris, urutan *breadcrumb*, arah *progress bar* pada halaman Simulasi Proses, tata letak kolom tabel perbandingan izin, serta ikon arah (panah kanan/kiri, tombol lanjut/kembali).  
2. Elemen yang Dilarang Dibalik: Logo perusahaan, foto kantor/tim, angka numerik (gunakan angka Eropa `0123456789` agar konsisten dengan kode KBLI, tarif PNBP, dan nominal modal Rp2,5M / Rp10M), grafik deret waktu, URL, alamat email, nomor telepon/WhatsApp, serta ikon universal (kaca pembesar pencarian, tanda centang, jam).

---

## 5\. Fitur Wajib Lingkungan Pengembangan: *Dev Image Upload Overlay*

Untuk mempermudah pemilik website mengganti foto, ilustrasi kartu Bento, dan logo mitra langsung dari peramban tanpa menyentuh kode sumber, implementasikan komponen pembungkus gambar khusus (`EditableMediaSlot`) yang aktif hanya saat `NODE_ENV === 'development'` (atau ketika parameter pratinjau dev aktif):

1. Posisi & Tampilan Tombol: Saat kursor diarahkan ke wadah gambar mana pun (Hero visual, kartu portofolio, foto tim Bandung/Jakarta, atau diagram alur), tampilkan tombol *overlay* kecil di pojok kanan atas wadah bertuliskan "Upload / Ganti Gambar".  
2. Mekanisme Kerja: Mengklik tombol tersebut membuka pemilih file lokal (`.png`, `.jpg`, `.webp`, `.svg`) dan langsung memperbarui pratinjau gambar serta menyimpannya ke direktori aset lokal proyek (misalnya `/public/images/uploads/` dengan nama file terstruktur sesuai *slot ID*).  
3. Keamanan Produksi: Komponen tombol *overlay* tersebut wajib otomatis nonaktif dan tidak dirender pada *build* produksi (*deployment* publik).

---

## 6\. Checklist Kesiapan Eksekusi Desain

Sebelum Antigravity mulai menyusun kode halaman layanan dan simulasi, pastikan fondasi berikut selesai dibangun dan diverifikasi terlebih dahulu:

1. Konfigurasi *design token* warna (Putih/Abu-abu \>80%, Hitam \~15%, Amber Gold 2%–5%) dan sudut membulat Bento (`16px`–`24px`).  
2. Sistem *routing* `i18n` untuk 9 bahasa (`/id/` s.d. `/ja/`) dengan pemetaan `:lang()` dan pengalihan otomatis `dir="rtl"` pada `/ar/`.  
3. Komponen *Floating Pill Navbar*, *Dark Band*, kartu Bento bernomor, dan komponen `EditableMediaSlot` untuk mode *development*.  
4. Integrasi tautan *sister company* (`alkanaralogistik.com`), kanal WhatsApp (`+62 851-0433-0000`), serta pencantuman alamat resmi Bandung dan Jakarta Utara di *footer*.

