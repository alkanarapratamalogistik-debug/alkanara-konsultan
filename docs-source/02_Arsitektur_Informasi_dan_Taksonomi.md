# Arsitektur Informasi dan Taksonomi 14 Klaster `alkanarakonsultan.com`

Dokumen ini memetakan seluruh struktur navigasi, pembagian halaman layanan, direktori regulasi nasional, serta pemetaan 14 klaster riset ke struktur *Universal Resource Locator* (URL) pada `alkanarakonsultan.com`. Arsitektur ini memastikan tidak ada satu pun sektor perizinan di Indonesia yang tertinggal, sekaligus menjaga pengalaman pengguna tetap ringkas dan berorientasi konversi.

---

## 1\. Prinsip Arsitektur: Pemisahan Menu Konversi dan Indeks Populasi

Berdasarkan Peraturan Pemerintah No. 28 Tahun 2025 (yang menggantikan PP 5/2021), populasi perizinan berusaha di Indonesia mencakup 22 sektor Perizinan Berusaha Berbasis Risiko (PBBR)—terdiri dari 15 sektor utama dan 7 sektor tambahan—ditambah 4 sektor keuangan dan komoditas di luar ekosistem OSS (OJK, Bank Indonesia, dan Bappebti) serta izin transaksional ekspor–impor.

Menampilkan 26+ menu di navigasi utama akan membebani pengunjung. Oleh karena itu, arsitektur website memisahkan dua fungsi utama:

1. Navigasi Utama Konversi (Ringkas): Menampilkan klaster layanan prioritas tinggi dengan Ekspor–Impor, Lartas & Kepabeanan sebagai layanan *flagship*, diikuti oleh Pendirian Badan Usaha/PMA, Tata Ruang & Konstruksi, Perindustrian, Lingkungan, Produk (BPOM/Halal/SNI), TKA/K3, serta akses langsung ke Simulasi Proses dan Direktori 22+4 Sektor.  
2. Halaman Direktori Regulasi & *Programmatic SEO* (`/direktori-sektor/`): Satu halaman indeks terstruktur yang memetakan seluruh 4 lapisan hukum PP 28/2025 dan seluruh 22+4 sektor ke halaman detail masing-masing, sehingga cakupan populasi 100% lengkap untuk mesin pencari dan AI (*GEO*).

---

## 2\. Empat Lapisan Hukum PP 28/2025 sebagai Kerangka Halaman

Setiap halaman layanan dan simulasi di website wajib menjelaskan posisi izinnya dalam 4 lapisan hukum berikut agar investor lokal maupun asing memahami urutan kerja yang sah:

| Lapisan Hukum | Jenis Perizinan | Sistem Pemerintah Utama | Keterangan Operasional |
| ----- | ----- | ----- | ----- |
| Lapisan 1: Persyaratan Dasar | KKPR Darat, KKPRL Laut, Persetujuan Lingkungan (SPPL/UKL-UPL/AMDAL), PBG & SLF | OSS-RBA, Amdalnet, SIMBG, Gistaru | Pintu masuk wajib sebelum izin operasional terbit, dengan fasilitas pengecualian gedung bersama (Pasal 13\) dan pernyataan mandiri mikro (SE BKPM 1.S/2026) |
| Lapisan 2: Perizinan Berusaha (PB) | NIB, Sertifikat Standar (Terverifikasi/Mandiri), dan Izin | OSS-RBA | Diterbitkan per kode KBLI 2025 5 digit berdasarkan 4 tingkat risiko (Rendah, Menengah Rendah, Menengah Tinggi, Tinggi) |
| Lapisan 3: PB-UMKU | Izin edar (BPOM, Alkes, Pupuk), sertifikat standar produk/sarana (SNI/NPB, CDAKB, SLO K3), verifikasi teknis | OSS-RBA terhubung ke e-BPOM, Regalkes, SIINas, SIMLALA, Postel/DJID | Legalitas penunjang tahap operasional dan komersial setelah NIB terbit (Pasal 1 PP 28/2025) |
| Lapisan 4: Izin Transaksional & Non-OSS | API-U/API-P, PI, PE, LS, Neraca Komoditas, Visa/RPTKA, HAKI, serta izin OJK, BI, & Bappebti | SINSW/INSW, Sinas NK, INATRADE, CEISA 4.0, e-Merek DJKI, SPRINT OJK, BI, Bappebti | Ditegaskan oleh PP 28/2025 (Pasal 135 ayat 2–3) bahwa izin ekspor, impor, lartas, dan neraca komoditas bukan PB-UMKU, melainkan diproses di portal niaga khusus |

---

## 3\. Struktur Sitemap Website (`alkanarakonsultan.com`)

Seluruh rute URL di bawah ini tersedia dalam 9 bahasa dengan pola `/<lang>/<slug>/` (contoh: `/id/layanan/ekspor-impor-lartas/`, `/en/services/export-import-lartas/`). Untuk kerapian dokumentasi, tabel berikut menggunakan jalur dasar Bahasa Indonesia:

| Kategori Halaman | Jalur URL (*Slug* Dasar `/id/`) | Fungsi Utama Halaman |
| ----- | ----- | ----- |
| Beranda | `/` | Proposisi nilai hulu-ke-hilir sejak 2015, Bento layanan utama, Dark Band 4 No's & 3 Lapis Biaya, pintu masuk Simulasi & Konsultasi |
| Hub Layanan | `/layanan/` | Indeks 14 klaster layanan perizinan dan 11 layanan spesialis CV Alkanara |
| Flagship Eksim | `/layanan/ekspor-impor-lartas/` | Layanan utama PI (Kehutanan, TPT, Besi Baja, BMTB, Hortikultura, Ban), PE, Sinas NK, SNI, PKSI, COO, dan Pra-Audit H-5 |
| Klaster 00–13 | `/layanan/<slug-klaster>/` | 14 halaman pilar mendalam sesuai pemetaan Bagian 4 dokumen ini |
| Direktori 22+4 Sektor | `/direktori-sektor/` | Matriks lengkap 22 sektor PBBR PP 28/2025 \+ 4 sektor luar OSS beserta status risiko, KBLI 2025, dan tautan ke klaster terkait |
| Hub Simulasi Training | `/simulasi/` | Pusat simulasi proses interaktif untuk edukasi klien dan tim internal (6 skenario utama \+ simulator alur keputusan) |
| Detail Simulasi | `/simulasi/<slug-skenario>/` | Halaman interaktif langkah demi langkah per skenario (lihat Dokumen 03\) |
| Pusat Pengetahuan & GEO | `/panduan-regulasi/` | Artikel analisis regulasi (PP 28/2025, KBLI 2025, Permendag 18/2026, Permenperin 37/2025, PP PDP 33/2026) dan pusat FAQ GEO |
| Tentang & Tata Kelola | `/tentang-kami/` | Profil CV Alkanara sejak April 2015, ekosistem PT Alkanara Pratama Logistik, MUC Consulting, Finder Unpad, dan pakta 4 No's Policy |
| Konsultasi | `/konsultasi/` | Formulir diagnosa kebutuhan izin (dengan pilihan peran dan sektor) \+ integrasi WhatsApp `+62 851-0433-0000` |

---

## 4\. Pemetaan Lengkap 14 Klaster Riset & Populasi Sektor ke Halaman Web

Tabel berikut menjadi acuan mutlak bagi Antigravity untuk menyinkronkan materi dari 14 klaster riset ke dalam halaman layanan dan direktori di website:

| Kode Klaster | Judul Halaman Layanan & *Slug* Dasar (`/id/layanan/...`) | Cakupan Populasi Sektor (PP 28/2025 & Luar OSS) | Sistem & Regulasi Kunci |
| ----- | ----- | ----- | ----- |
| Klaster 00 | Fondasi Regulasi, KBLI 2025 & OSS-RBA — `/layanan/regulasi-oss-kbli-2025/` | Kerangka umum 4 tingkat risiko, transisi wajib KBLI 2025 (22 kategori A–V), 3 subsistem baru OSS, SLA & fiktif positif, sanksi Pasal 355 | OSS-RBA, AHU Online, PP 28/2025, Permeninves 5/2025 jo. 7/2026, PerBPS 7/2025 |
| Klaster 01 *(Flagship)* | Ekspor–Impor, Lartas, PI & Kepabeanan — `/layanan/ekspor-impor-lartas/` | API-U/API-P, PI (Kehutanan, TPT, Besi Baja, BMTB, Hortikultura, Ban), PE, Sinas NK, PKSI, COO/e-SKA, LHVKI/LHVIU, KB/KITE/MITA/AEO, Pra-Audit H-5 | SINSW/INSW, Sinas NK, INATRADE, CEISA 4.0, Permendag 16/2025 jo. 18/2026, PMK 89/2026 |
| Klaster 02 | Pendirian PT PMA, Badan Usaha & Penanaman Modal — `/layanan/pendirian-pt-pma-modal/` | Pendirian PT, PT PMA (modal disetor Rp2,5M vs investasi \>Rp10M), CV, KPPA, Sektor Penanaman Modal, Masterlist BKPM, pelaporan LKPM | AHU Online, OSS-RBA, Coretax DJP, Permeninves 5/2025 jo. 7/2026 |
| Klaster 03 | Tata Ruang, Bangunan Gedung & Jasa Konstruksi — `/layanan/tata-ruang-pbg-slf-konstruksi/` | Persyaratan Dasar (KKPR Darat, KKPRL Laut, PBG, SLF, pengecualian Pasal 13), Sektor Pekerjaan Umum & Perumahan Rakyat (SBUJK, SKK, BUJKA) | OSS-RBA, SIMBG, Gistaru, LPJK/LSBU, SIMPK |
| Klaster 04 | Perindustrian, SIINas, Kawasan Industri & TKDN — `/layanan/perindustrian-siinas-tkdn/` | Sektor Perindustrian (NIB \+ Sertifikat Standar/Izin pengganti IUI lama), akun & laporan triwulan SIINas, pengecualian Kawasan Industri, TKDN | OSS-RBA, SIINas, Permenperin 37/2025, Permenperin 13/2025, Permenperin 35/2025 |
| Klaster 05 | Lingkungan Hidup, Amdalnet & Limbah B3 — `/layanan/lingkungan-amdal-limbah-b3/` | Persyaratan Dasar (SPPL, UKL-UPL/PKPLH, AMDAL/SKKL, RKL-RPL Rinci), Sektor Lingkungan Hidup, Pertek paralel, SLO, Rintek TPS Limbah B3 | Amdalnet, OSS-RBA, PP 28/2025 |
| Klaster 06 | Kesehatan, BPOM, Halal, SNI Wajib & K3L — `/layanan/bpom-alkes-halal-sni/` | Sektor Kesehatan (RS, Klinik, Alkes/PKRT, CDAKB/CPAKB), Sektor Obat & Makanan (BPOM MD/ML, Kosmetik, SKI), Halal BPJPH, 132 SPPT SNI/NPB, 42 barang K3L | OSS-RBA, e-BPOM, Regalkes, SIHALAL, SIMSTAN, PP 15/2026, PP 40/2026, Permendag 33/2025 |
| Klaster 07 | Perdagangan, Metrologi Legal, Ekraf & HAKI — `/layanan/perdagangan-ekraf-haki/` | Sektor Perdagangan & Metrologi Legal (STP Distributor, STPW Waralaba, SIUP3A/KP3A, TDG Gudang, Tera), Sektor Ekonomi Kreatif, HAKI Merek/Paten | OSS-RBA, e-Merek DJKI, Permendag 33/2025, PP 30/2026 |
| Klaster 08 | Digital, PSE Komdigi, Postel & Geospasial — `/layanan/digital-pse-postel-geospasial/` | Sektor Pos, Telekomunikasi & Penyiaran (Postel/DJID, ISP), Sektor PSE (TDPSE Privat, Sertifikat Elektronik), Sektor Informasi Geospasial | OSS-RBA, PSE Komdigi, DJID/Postel, BIG, Permenkomdigi 15/2025, Permenkominfo 3/2024 |
| Klaster 09 | Ketenagakerjaan, SLO K3 & Imigrasi TKA — `/layanan/ketenagakerjaan-k3-visa-tka/` | Sektor Ketenagakerjaan (WLKP, Peraturan Perusahaan, LPTKS, Riksa Uji PJK3 / Suket K3 Alat Berat), Keimigrasian TKA (RPTKA via OSS, e-Visa E23/E28, e-ITAS) | OSS-RBA, SIAPkerja, Teman K3, Molina Imigrasi, UU 27/2026, Permenaker 8/2020 & 11/2026 |
| Klaster 10 | Pertanian, Kehutanan, Kelautan & Pariwisata — `/layanan/pertanian-kehutanan-kelautan-pariwisata/` | Sektor Pertanian (Pupuk, Pestisida, Barantin/PSAT), Sektor Kehutanan (PBPH), Sektor Kelautan & Perikanan (KKPRL, SIUP/SIPI), Sektor Pariwisata (LSUP) | OSS-RBA, Simpel1/SIPP, Phyto-Req Barantin, PP 7/2026, Permentan 34/2025, Permenpar 6/2025 |
| Klaster 11 | ESDM, Ketenaganukliran & Transportasi — `/layanan/esdm-bapeten-transportasi/` | Sektor ESDM (IUP, IUJP, IUJPTL), Sektor Ketenaganukliran (BAPETEN radiasi medis/NDT), Sektor Transportasi (SIUJPT KBLI 52311, SIUPAL GT 175, Angkutan B3, Andalalin, Tersus) | OSS-RBA, MODI, BALIS 2.5, SIMLALA, SPIONAM, MaritimHUB, PP 39/2025, Permen ESDM 7/2026, Permenhub PM 1/2026 |
| Klaster 12 | Sektor Khusus: Pendidikan, Pertahanan & Koperasi — `/layanan/pendidikan-pertahanan-koperasi/` | Sektor Pendidikan & Kebudayaan (LPK KBLI 78421, LKP), Sektor Pertahanan & Keamanan (BUJP KBLI 80110, industri pertahanan), Sektor Perkoperasian (*Close Loop* vs *Open Loop*) | OSS-RBA, VIN Kemnaker, BOS Polri, Permenkop 4/2025 |
| Klaster 13 | Sektor Luar OSS (OJK, BI, Bappebti) & Kepatuhan Pajak/PDP — `/layanan/sektor-keuangan-pajak-pdp/` | 4 Sektor Luar OSS: Keuangan/Fintech/Koperasi Open Loop (OJK), Sistem Pembayaran/PJP (BI), Berjangka/SRG/Pasar Lelang (Bappebti); plus TP Doc & UU PDP | SPRINT OJK, Bank Indonesia (PBI 10/2025), Bappebti (Perbappebti 2/2026), Coretax (PMK 172/2023), PP PDP 33/2026 |

---

## 5\. Checklist Kelengkapan Populasi 22 Sektor PP 28/2025 \+ 4 Sektor Non-OSS

Untuk verifikasi akhir sebelum *deployment*, Antigravity wajib memastikan seluruh 26 kelompok sektor berikut muncul dan dapat diklik di halaman `/direktori-sektor/`:

1. 15 Sektor Utama PP 28/2025: Kelautan dan Perikanan (Klaster 10), Pertanian (Klaster 10), Kehutanan (Klaster 10), ESDM (Klaster 11), Ketenaganukliran (Klaster 11), Perindustrian (Klaster 04), Perdagangan & Metrologi Legal (Klaster 07), Pekerjaan Umum & Perumahan Rakyat (Klaster 03), Transportasi (Klaster 11), Kesehatan (Klaster 06), Obat dan Makanan (Klaster 06), Pendidikan dan Kebudayaan (Klaster 12), Pariwisata (Klaster 10), Keagamaan / Penyelenggaraan Perjalanan Ibadah (terindeks di direktori), serta Pos, Telekomunikasi, Penyiaran & Sistem Elektronik (Klaster 08).  
2. 7 Sektor Tambahan PP 28/2025 (Pasal 5 ayat 2): Penanaman Modal (Klaster 02), Lingkungan Hidup (Klaster 05), Ketenagakerjaan (Klaster 09), Pertahanan dan Keamanan (Klaster 12), Perkoperasian (Klaster 12), Ekonomi Kreatif (Klaster 07), dan Informasi Geospasial (Klaster 08).  
3. 4 Sektor di Luar OSS: Sektor Keuangan/Fintech/Asuransi di bawah OJK (Klaster 13), Sistem Pembayaran/Valas di bawah Bank Indonesia (Klaster 13), Perdagangan Berjangka Komoditi di bawah Bappebti (Klaster 13), serta Sistem Resi Gudang & Pasar Lelang Komoditas di bawah Bappebti (Klaster 13).

