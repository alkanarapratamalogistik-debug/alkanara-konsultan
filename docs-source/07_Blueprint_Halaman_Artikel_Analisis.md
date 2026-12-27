# Dokumen 07: Blueprint Halaman Artikel Analisis Editorial & Peta Populasi 68 Artikel (*Newsroom & Think-Tank Grade*)

Halaman Pusat Analisis & Wawasan Regulasi (`/analisis/` atau `/id/analisis/` dan padanannya di 9 bahasa) dirancang sebagai mesin akuisisi SEO & GEO utama untuk `alkanarakonsultan.com`. Berbeda dari halaman layanan komersial yang ringkas dan transaksional, halaman artikel analisis ini mengadopsi standar tata letak situs berita bisnis dan *think-tank* terkemuka (seperti *Financial Times*, *The Economist*, *Bloomberg*, atau *Kompas.id*), namun tetap tunduk pada sistem desain *Editorial Bento Minimalist* Alkanara (Putih & Abu-abu muda \>80%, Hitam pekat 15%, dan Amber Gold maksimal 2%–5%).

---

## 1\. Filosofi Desain Halaman Artikel (*Newsroom Editorial Standard*)

Pengunjung korporat dan investor asing menilai kredibilitas sebuah firma konsultan dari kedalaman analisis dan kenyamanan membaca dokumen panjang. Oleh karena itu, halaman artikel tidak boleh terlihat seperti blog pemasaran generik.

### A. Prinsip Tata Letak 3 Zona (*Asymmetric Editorial Grid*)

Pada tampilan *desktop* (`>= 1024px`), kontainer halaman artikel menggunakan lebar maksimal `1280px` yang dibagi ke dalam tiga zona fungsional:

1. Kolom Kiri (`22%` — *Sticky Navigation Rail*):  
   * Reading Progress Bar: Garis tipis `2px` berwarna Amber Gold tepat di bawah *Floating Pill Navbar* yang memanjang seiring posisi *scroll* pembaca.  
   * Sticky Table of Contents (Daftar Isi): Daftar tautan jangkar (*anchor links*) ke setiap bab `H2` dengan indikator titik Amber Gold pada bab yang sedang dibaca.  
   * Tombol Aksi Cepat: Opsi salin tautan (*Copy Link*), cetak/simpan PDF bersih, dan tombol lompat ke *Simulasi Interaktif* terkait.  
2. Kolom Tengah (`54%` — *Optimal Reading Column*, maks `68ch–72ch`):  
   * Lebar kolom baca dikunci pada kisaran `68–72` karakter per baris (*optimal reading measure*) agar mata tidak cepat lelah saat membaca analisis 2.500–4.000 kata.  
   * Seluruh paragraf, kutipan pakar, tabel data, *callout box*, dan studi kasus berada di kolom ini.  
3. Kolom Kanan (`24%` — *Editorial Context & Conversion Rail*):  
   * Kotak Verifikasi Editorial (*Fact-Check Badge*): Menampilkan tanggal pembaruan regulasi terakhir, dasar hukum utama (misalnya *PP No. 28/2025*), dan tim peninjau (*Alkanara Regulatory & Customs Desk*).  
   * Tautan Portal Resmi Terkait: Kartu ringkas berisi 3–4 tautan langsung ke sistem pemerintah yang dibahas (OSS-RBA, INSW, SIINas, SIMBG, Amdalnet).  
   * Kartu Layanan & Simulasi Terkait: Satu kartu kontekstual berwarna Hitam pekat (`#0A0A0A`) yang mengarahkan pembaca ke halaman layanan atau modul simulasi interaktif yang relevan (maksimal 1 kartu agar tidak mengganggu pengalaman baca).

Pada tampilan *tablet/mobile* (`< 1024px`), kolom kiri bertransformasi menjadi *accordion* "Daftar Isi Artikel" tepat di bawah *Ringkasan Eksekutif*, sedangkan kolom kanan turun ke bagian bawah artikel sebelum blok *Artikel Terkait*.

### B. Tipografi Khusus Artikel Analisis Panjang

Meskipun navigasi, label kategori, tabel, dan UI tetap menggunakan *font* sans-serif utama (`Plus Jakarta Sans` / `Inter` untuk Latin, `Noto Sans SC` untuk Mandarin, `Noto Sans JP` untuk Jepang, `Noto Sans KR` untuk Korea, dan `IBM Plex Sans Arabic` untuk Arab), teks tubuh artikel panjang (*long-form body copy*) untuk aksara Latin disarankan memakai kombinasi editorial:

* Judul Artikel (`H1`): `Plus Jakarta Sans` / `Inter` (Bold, *tight letter-spacing* `-0.03em`, ukuran `36px–48px` di desktop) agar konsisten dengan DNA *Editorial Bento Minimalist* di Beranda.  
* Subjudul Pengantar (*Deck / Standfirst*): `18px–20px`, warna abu-abu gelap (`#4B5563`), `line-height: 1.55`.  
* Paragraf Isi (*Body Copy*): Untuk artikel analisis beraksara Latin (`/id/`, `/en/`, `/es/`, `/pt/`, `/vi/`), gunakan Newsreader atau Source Serif 4 (`18px`, `line-height: 1.75`, `#1F2937`) — atau tetap `Inter` (`17px`, `line-height: 1.75`) jika ingin 100% seragam sans-serif modern. Untuk `/zh/`, `/ja/`, `/ko/`, dan `/ar/` (`dir="rtl"`), tetap gunakan keluarga `Noto Sans` / `IBM Plex Sans Arabic` dengan `line-height: 1.85` agar aksara kompleks tetap tajam.

---

## 2\. Anatomi Baku Setiap Artikel Analisis (Dari Atas ke Bawah)

Antigravity wajib merender setiap halaman artikel menggunakan 10 komponen berurutan berikut agar konsisten secara visual maupun struktur GEO (*Generative Engine Optimization*):

1. Breadcrumb & Kicker Kategori:  
   * Contoh: `Beranda > Analisis Regulasi > Lapisan 1: Fondasi OSS & KBLI 2025`.  
   * *Pill badge* kecil ber-outline (`Lapisan 1 · Makro & Fondasi` atau `Updated 2026`).  
2. Headline (`H1`), Deck (*Standfirst*), & Metadata Bar:  
   * Judul analitis yang mengandung entitas hukum dan tahun berlaku.  
   * Metadata Bar: Nama Penulis/Desk (`Tim Analisis Regulasi Alkanara`), Tanggal Publikasi & Pembaruan Terakhir, Estimasi Waktu Baca (misal `14 Menit Baca`), dan *Language Switcher* langsung ke 8 bahasa lainnya.  
3. Hero Visual / Infografis Data Utama (Rasio `16:9`):  
   * Bingkai sudut membulat `20px` dengan keterangan (*caption*) dan sumber data di bawahnya. Wajib menyertakan tombol overlay "Upload / Ganti Gambar" saat mode *development*.  
4. Kotak Ringkasan Eksekutif & Jawaban Langsung (*GEO Executive Brief*):  
   * Kotak berlatar abu-abu sangat muda (`#F9FAFB`) dengan garis aksen vertikal `3px` berwarna Amber Gold di sisi awal baca (kiri pada LTR, kanan pada RTL).  
   * Berisi 3–5 poin *Key Takeaways* dan satu paragraf jawaban langsung (40–60 kata) yang dirancang untuk langsung dikutip oleh Google AI Overviews, Gemini, dan Perplexity.  
5. Data Makro & Parameter Kuantitatif (*Data Bento Strip*):  
   * *Grid* 2x2 atau 3 kolom kecil yang menyorot angka kunci (misal: jumlah sektor PP 28/2025 dari 16 menjadi 22, batas waktu SLA, tarif PNBP, atau persentase denda/penumpukan).  
6. Isi Analisis Mendalam (*A-to-Z Sections*):  
   * Dibagi menjadi 5–7 bab (`H2`) terstruktur dengan sub-bab (`H3`), dilengkapi tabel perbandingan regulasi lama vs baru, matriks risiko, serta diagram alur/grafik batang ujung membulat (*rounded-top bars* sesuai DNA referensi desain).  
7. Blok Studi Kasus Nyata (*Field Case Study Box*):  
   * Kotak kontras ringan dengan label `STUDI KASUS LAPANGAN` yang membedah kronologi masalah riil klien, akar masalah hukum/dokumen, solusi orkestrasi lintas portal, serta hasil kuantitatifnya (waktu & biaya yang diselamatkan).  
8. Tanya Jawab Teknis (*GEO FAQ Accordion* \+ Schema `FAQPage`):  
   * 4–6 pertanyaan spesifik yang paling sering ditanyakan praktisi dan investor asing, lengkap dengan jawaban ringkas bernomor/tabel.  
9. Referensi Dasar Hukum & Tautan Otoritas:  
   * Daftar tautan eksternal terverifikasi (`rel="noopener"`) ke naskah peraturan (JDIH BPK/Kemenkeu/BKPM) dan portal operasional pemerintah (OSS, INSW, SIINas, Amdalnet, SIMBG).  
10. Navigasi Lintas Lapisan (*Next Layer & Related Analysis*):  
    * Kartu Bento di bagian bawah yang mengarahkan pembaca ke artikel Lapisan berikutnya, modul Simulasi Interaktif terkait, atau layanan pendampingan CV Alkanara & Alkanara Logistik.

---

## 3\. Tata Kelola Kode & Komponen untuk Antigravity

Untuk membangun halaman artikel di atas secara efisien bagi 65–75 artikel dan 9 bahasa:

* Template Tunggal Berbasis MDX / JSON Terstruktur: Gunakan satu *layout template* `ArticleLayout.tsx` yang menerima *props* standar (`layer`, `cluster`, `regulationBasis`, `keyTakeaways`, `macroStats`, `caseStudy`, `faqs`, `authorityLinks`, `relatedSimulationSlug`).  
* Auto-Generated Schema.org: Setiap artikel wajib secara otomatis menyuntikkan JSON-LD gabungan: `Article` (atau `AnalysisNewsArticle`), `BreadcrumbList`, dan `FAQPage` dengan atribut `inLanguage` dinamis sesuai rute (`/id/`, `/en/`, `/zh/`, `/ar/`, `/es/`, `/pt/`, `/vi/`, `/ko/`, `/ja/`).  
* RTL Mirroring untuk `/ar/`: Garis aksen vertikal pada *GEO Executive Brief*, posisi *Sticky TOC*, ikon panah, dan perataan metadata otomatis berpindah dari kiri ke kanan menggunakan *CSS Logical Properties* (`border-inline-start`, `padding-inline-start`, `text-align: start`).

---

## 4\. Peta Populasi Lengkap: 68 Artikel Analisis *A-to-Z*

Agar website `alkanarakonsultan.com` mencapai status referensi paling lengkap di Indonesia, berikut peta 68 artikel analisis yang terbagi ke dalam 3 Lapisan. Dokumen `08`, `09`, dan `10` dalam paket ini merupakan 3 artikel nyata pertama (masing-masing mewakili Lapisan 1, Lapisan 2, dan Lapisan 3).

### Lapisan 1: Makro & Fondasi Regulasi (14 Artikel — 1 Pilar per Klaster)

1. Klaster 00: Bedah Tuntas PP No. 28 Tahun 2025 & Transisi Wajib KBLI 2025 *(Sudah tersedia penuh di Dokumen 08\)*  
2. Klaster 01: Peta Besar Tata Niaga Ekspor–Impor, INSW, Sinas NK & CEISA 4.0  
3. Klaster 02: Lanskap Penanaman Modal Asing (PT PMA) & Sinkronisasi LKPM–Coretax  
4. Klaster 03: Arsitektur Persyaratan Dasar Tata Ruang (KKPR/KKPRL) & Bangunan (PBG/SLF)  
5. Klaster 04: Reformasi Sektor Perindustrian Pasca-Permenperin 37/2025 & SIINas  
6. Klaster 05: Sistem Integrasi Persetujuan Lingkungan di Amdalnet & Pengelolaan B3  
7. Klaster 06: Peta Kepatuhan Produk Konsumen: BPOM, Alkes, Halal 2028, SNI & K3L  
8. Klaster 07: Regulasi Distribusi Perdagangan, Metrologi Legal & Perlindungan HAKI  
9. Klaster 08: Tata Kelola Ekonomi Digital: PSE Komdigi, Postel/DJID & Geospasial  
10. Klaster 09: Kepatuhan Ketenagakerjaan, Riksa Uji K3 Pabrik & Imigrasi TKA (UU 27/2026)  
11. Klaster 10: Perizinan Berbasis Risiko Sektor Sumber Daya Alam, Karantina & Pariwisata  
12. Klaster 11: Regulasi Sektor Strategis: Pertambangan ESDM, Radiasi BAPETEN & Logistik Maritim  
13. Klaster 12: Tata Kelola Sektor Khusus: Lembaga Vokasi (LPK), BUJP Polri & Koperasi  
14. Klaster 13: Ekosistem Perizinan di Luar OSS (OJK, BI, Bappebti), TP Doc & PP PDP 33/2026

### Lapisan 2: Analisis Subjek Tunggal *A-to-Z* (44 Artikel Spesifik)

* Klaster 00 (2): (1) Fiktif Positif & SLA Perizinan PP 28/2025; (2) Mekanisme Pengawasan & Sanksi Administratif Pasal 355\.  
* Klaster 01 — Flagship (7): (3) API-U vs API-P & Kewajiban Lapor Tanggal 15 Permendag 18/2026 *(Sudah tersedia penuh di Dokumen 09\)*; (4) Persetujuan Impor (PI) Kehutanan, TPT, Besi Baja, Hortikultura & Ban; (5) Impor Mesin Bekas (BMTB) Permendag 24/2025 jo. 23/2026; (6) Neraca Komoditas (Sinas NK) & Kuota Tahunan; (7) Fasilitas Kepabeanan Fiskal (Kawasan Berikat, PLB, KITE); (8) Fasilitas Non-Fiskal (MITA & AEO) dan Koreksi Mandiri PMK 89/2026; (9) PKSI, e-SKA/COO & Strategi Pra-Audit H-5.  
* Klaster 02 (3): (10) Pemisahan Modal Disetor Rp2,5M vs Investasi \>Rp10M PT PMA; (11) Fasilitas Masterlist Pembebasan Bea Masuk Mesin BKPM; (12) KPPA vs PT PMA & Kewajiban Audit Laporan Keuangan.  
* Klaster 03 (3): (13) Konfirmasi RDTR vs PKKPR Darat & KKPRL Laut; (14) PBG & SLF SIMBG serta Pengecualian Tenant Gedung Bersama Pasal 13; (15) SBUJK Konstruksi, SKK Tenaga Ahli & BUJKA.  
* Klaster 04 (3): (16) Penghapusan IUI Lama & Verifikasi Sertifikat Standar di SIINas; (17) 9 Pengecualian Lokasi di Luar Kawasan Industri (SKPBKI & Lampiran III); (18) Sertifikasi TKDN Permenperin 35/2025 & Jalur Self-Declare.  
* Klaster 05 (3): (19) Penapisan AMDAL, UKL-UPL, SPPL & RKL-RPL Rinci; (20) Pemrosesan Paralel 4 Jenis Pertek & Penerbitan SLO; (21) Rintek TPS Limbah B3 vs Pertek Pengelolaan B3.  
* Klaster 06 (4): (22) Registrasi Pangan Olahan (MD/ML) & Kosmetik BPOM Tarif PP 15/2026; (23) Izin Edar Alkes Kemenkes & Sertifikat Sarana CDAKB/CPAKB; (24) Penahapan Wajib Halal BPJPH PP 40/2026 hingga Oktober 2028; (25) 132 Produk Wajib SPPT SNI/NPB & 42 Barang K3L Permendag 33/2025.  
* Klaster 07 (3): (26) Izin Distributor (STP), Waralaba (STPW) & Tanda Daftar Gudang (TDG); (27) Perwakilan Dagang Asing (KP3A & SIUP3A PMSE); (28) Pendaftaran Merek DJKI (*First-to-File*) & Tarif Baru PP 30/2026.  
* Klaster 08 (3): (29) Pendaftaran PSE Lingkup Privat Komdigi & Mitigasi Blokir; (30) Sertifikasi Perangkat Nirkabel Postel/DJID & Label QR; (31) Izin Penyelenggaraan Jasa Telekomunikasi & Informasi Geospasial.  
* Klaster 09 (3): (32) Pengesahan RPTKA via OSS pasca-UU 27/2026 & DKPTKA; (33) Alur e-Visa E23/E28 hingga e-ITAS; (34) Wajib Lapor Ketenagakerjaan (WLKP) & Suket Layak K3 Alat Berat/Pabrik.  
* Klaster 10 (3): (35) Izin Edar Pupuk & Pestisida (PP 7/2026) serta Prosedur Barantin; (36) Perizinan Pemanfaatan Ruang Laut P3K & PBPH Kehutanan; (37) Sertifikat Standar Usaha Pariwisata Permenpar 6/2025.  
* Klaster 11 (3): (38) IUP & IUJP Jasa Pertambangan (PP 39/2025 & Permen ESDM 7/2026); (39) Izin Pemanfaatan Sumber Radiasi BAPETEN Medis & Industri; (40) SIUJPT (KBLI 52311), SIUPAL (GT 175\) & Izin Angkutan B3 SPIONAM.  
* Klaster 12 (2): (41) Pendirian LPK KBLI 78421 vs LKP & Sertifikasi VIN Kemnaker; (42) SIO BUJP KBLI 80110 (BOS Polri) & Koperasi Close Loop vs Open Loop.  
* Klaster 13 (2): (43) SPRINT OJK, Paket PJP Bank Indonesia (PBI 10/2025) & Gudang SRG Bappebti; (44) Transfer Pricing (TP Doc PMK 172/2023) & Kepatuhan PP PDP 33/2026 Sebelum Januari 2027\.

### Lapisan 3: *Industry Playbook* & Studi Kasus Lintas Sektor (10 Artikel Integrasi)

1. Playbook Manufaktur PMA: Mendirikan Pabrik Baru PT PMA dari Nol hingga Produksi Komersial *(Sudah tersedia penuh di Dokumen 10\)*  
2. Playbook Impor & Rantai Pasok: Membangun Jalur Impor Komersial China–Indonesia Anti-Demurrage  
3. Playbook FMCG & F\&B Asing: Ekspor Produk Pangan, Minuman & Kosmetik Masuk Pasar Ritel Indonesia  
4. Playbook Alat Kesehatan: Mendirikan Distributor Alkes PMA & Registrasi Produk Rumah Sakit  
5. Playbook Teknologi & SaaS: Ekspansi Platform Digital Asing Memenuhi PSE, PDP & Pajak Digital  
6. Playbook Konstruksi & EPC: Kualifikasi BUJKA, SBUJK, Tenaga Ahli Asing & Impor Alat Proyek  
7. Playbook Logistik & Pelayaran: Pendirian Perusahaan *Freight Forwarding* (SIUJPT) & Pelayaran (SIUPAL)  
8. Playbook Pariwisata & Properti: Pengembangan Resor & Hotel PMA di Zona Pesisir/P3K  
9. Playbook Pertambangan & Energi: Kontraktor Jasa Pertambangan (IUJP) & Kepatuhan Lingkungan/B3  
10. Playbook Fintech & Pembayaran: Strukturisasi Izin Lembaga Keuangan di OJK SPRINT & PJP Bank Indonesia

---

## 5\. Instruksi Eksekusi untuk Antigravity

Saat membangun modul `/analisis/` pada `alkanarakonsultan.com`:

1. Buat komponen `ArticlePage` sesuai tata letak 3 Zona di Bagian 1 dan 10 komponen baku di Bagian 2\.  
2. Publikasikan 3 artikel pertama dari Dokumen `08`, `09`, dan `10` ke dalam masing-masing kategori lapisannya sebagai *benchmark* kualitas situs.  
3. Siapkan *pipeline* CMS/MDX agar 65 artikel tersisa dari peta di Bagian 4 dapat ditambahkan secara bertahap per klaster tanpa mengubah kode tata letak, dan otomatis mewarisi tag `hreflang`, `Schema.org`, serta dukungan RTL untuk rute `/ar/`.

