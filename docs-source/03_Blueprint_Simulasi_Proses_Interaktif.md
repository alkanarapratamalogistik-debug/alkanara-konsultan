## 1\. Tujuan Edukasi, Gaya Narasi & Pengalaman Pengguna

Seluruh halaman simulasi dirancang dengan suara narator seorang Lead Regulatory Trainer yang lugas, presisi, dan berbasis studi kasus nyata di lapangan:

1. Narasi Berbasis Skenario Nyata: Setiap simulasi tidak dimulai dari pasal hukum yang kaku, melainkan dari situasi bisnis konkret—misalnya *"Anda hendak mengimpor 10 mesin cetak tekstil bekas dari Tiongkok"* atau *"Anda mendirikan pabrik kosmetik PT PMA di Cikarang"*.  
2. Interaksi Cabang Keputusan (*Decision Points*): Pada langkah krusial, pengguna diminta memilih kondisi mereka (misalnya memilih status `API-P` vs `API-U`, atau lokasi `Dalam Kawasan Industri` vs `Luar Kawasan Industri`). Sistem langsung menyesuaikan jalur izin, batas waktu (SLA), dan dokumen yang dibutuhkan.  
3. Transparansi Portal & Dokumen Keluaran: Setiap langkah secara eksplisit menunjukkan portal resmi yang diakses (misalnya OSS-RBA, SIINas, Sinas NK, INATRADE, Amdalnet, SIMBG, CEISA 4.0) beserta wujud dokumen yang terbit.  
4. Kotak Peringatan Lapangan (*Red-Flag Alert*): Setiap tahapan menyertakan satu catatan jebakan umum yang sering menyebabkan kontainer tertahan, berkas dikembalikan, atau izin dicabut.

---

## 2\. Spesifikasi Komponen Antarmuka Simulasi (*Bento Training UI*)

Antarmuka `/simulasi/<slug>/` mengikuti sistem desain *Editorial Bento Minimalist* dengan struktur komponen berikut:

1. Header Skenario & Pemilih Jalur (*Scenario Switcher*): Bilah atas berisi judul simulasi, tingkat kompleksitas, estimasi total waktu proses, dan pemilih 6 skenario utama.  
2. Control Tower Progress Bar: Mengadopsi gaya *5-Tahap Control Tower* dari ekosistem Alkanara (`01 Persiapan Hulu` sampai `05 Rilis & Kepatuhan Berkelanjutan`). Langkah yang sedang aktif ditandai aksen Amber Gold, langkah selesai ditandai Hitam pekat, dan langkah berikutnya Abu-abu muda.  
3. Panel Kiri — Narasi Pelatihan & Titik Keputusan (60% lebar desktop):  
   * Judul langkah dan penjelasan naratif mengapa langkah ini wajib dilakukan sebelum melangkah ke tahap berikutnya.  
   * Tombol pilihan skenario (*toggle chips*) yang mengubah prasyarat dan alur secara *real-time*.  
   * Blok Catatan Mentor / Jebakan Lapangan berbingkai *hairline border* dengan ikon mikro Amber Gold.  
4. Panel Kanan — Panel Teknis, SLA & Checklist Keluaran (40% lebar desktop):  
   * Kartu ringkas berisi: Portal Resmi, Dasar Regulasi, SLA / Fiktif Positif (PP 28/2025), dan daftar centang interaktif Dokumen Syarat & Output.  
   * Tombol aksi di bagian bawah: *"Lanjut ke Tahap Berikutnya →"* dan tautan konsultasi kontekstual (*"Uji Dokumen Anda Bersama Tim Alkanara"*).

---

## 3\. Enam Skenario Simulasi *Training-Grade* Siap Pakai

Berikut adalah naskah lengkap 6 skenario simulasi yang harus dibangun di halaman `/simulasi/` untuk mencakup seluruh spektrum perizinan usaha dan ekspor–impor di Indonesia.

---

### Skenario 01 (Flagship): Simulasi Impor Komoditas Lartas & Mesin Bekas (BMTB)

Slug: `/simulasi/impor-lartas-dan-bmtb/` Fokus Edukasi: Memahami alur impor hulu-ke-hilir di bawah Permendag No. 16/2025 jo. No. 18/2026, Sinas NK, dan Pra-Audit H-5 agar bebas jalur merah dan *demurrage*.

1. Tahap 1 — Validasi Identitas & Status API (OSS-RBA):  
   * *Narasi Training:* "Sebelum memesan barang dari pemasok luar negeri, pastikan NIB Anda memiliki status API yang tepat. Ingat: sejak Permendag 16/2025, perubahan status API hanya bisa dilakukan satu arah dari API-U ke API-P (atau sebaliknya tidak dapat dibolak-balik sembarangan), dan API-U dilarang mengimpor mesin bekas (BMTB)."  
   * *Titik Keputusan:* Pengguna memilih `API-P (Produsen / Pengguna Langsung)` vs `API-U (Importir Umum / Dagang)`. Jika memilih `API-U` untuk mesin bekas, simulator memunculkan peringatan blokir regulasi.  
   * *Output & Portal:* NIB aktif berkode KBLI 2025 yang sesuai \+ KSWP valid (`oss.go.id`).  
2. Tahap 2 — Penetapan HS Code 8 Digit & PKSI (CEISA / INSW):  
   * *Narasi Training:* "Kesalahan menentukan HS Code menyumbang hingga 40% keterlambatan di pelabuhan. Untuk barang industri baru atau spesifikasi kompleks, ajukan Penetapan Klasifikasi Barang Sebelum Impor (PKSI) agar tidak terjadi selisih tarif dan notul bea masuk."  
   * *Output & Portal:* Daftar HS Code BTKI 8 digit, status Lartas dari `insw.go.id`, atau surat PKSI dari DJBC.  
3. Tahap 3 — Pertek Kemenperin & Kuota Neraca Komoditas (SIINas & Sinas NK):  
   * *Narasi Training:* "Berdasarkan Pasal 135 PP 28/2025, izin impor bukanlah PB-UMKU di OSS. Komoditas strategis seperti besi baja, TPT, ban, dan BMTB wajib mengantongi Pertimbangan Teknis (Pertek) di SIINas atau mengajukan Rencana Kebutuhan di Sinas NK sebelum izin terbit."  
   * *Red-Flag Alert:* "Jangan menandatangani jadwal pengapalan (*shipment*) sebelum kuota Sinas NK dan Pertek disetujui, karena barang yang terlanjur dikirim tanpa PI berisiko re-ekspor atau pemusnahan."  
4. Tahap 4 — Penerbitan Persetujuan Impor (PI) & Laporan Surveyor (INATRADE):  
   * *Narasi Training:* "Setelah Pertek masuk secara elektronik ke SINSW–INATRADE, Persetujuan Impor (PI) terbit. Khusus BMTB dan komoditas wajib verifikasi teknis (seperti TPT, besi baja, dan ban), wajib dilakukan pemeriksaan fisik oleh Surveyor di negara muat (LS) sebelum kapal berangkat—dan untuk BMTB, usia mesin dihitung dari *nameplate* fisik."  
   * *Aturan Baru Permendag 18/2026:* "Laporan Surveyor tetap dapat diterbitkan apabila kapal pengangkut sudah tiba di pelabuhan tujuan sebelum masa berlaku PI berakhir."  
5. Tahap 5 — Pra-Audit H-5, PIB & Laporan Realisasi Tanggal 15 (CEISA 4.0 & INATRADE):  
   * *Narasi Training:* "Lima hari sebelum kapal sandar (H-5), seluruh dokumen (*Invoice, Packing List, B/L, Form E/COO, LS, PI*) diaudit sebelum penarikan PIB di CEISA 4.0 agar SPPB rilis di jalur hijau. Setelah barang keluar, importir wajib lapor realisasi impor maksimal tanggal 15 bulan berikutnya."  
   * *Red-Flag Alert:* "Di bawah Permendag 18/2026, keterlambatan lapor tanggal 15 langsung memicu pembekuan izin komoditas yang sama walaupun masa berlaku PI sebelumnya sudah kedaluwarsa. Jika ada koreksi nilai atau jumlah, gunakan skema *Voluntary Declaration/Payment* sesuai PMK 89/2026."

---

### Skenario 02: Simulasi Pendirian PT PMA & *Setup* Pabrik Baru (Hulu ke Hilir)

Slug: `/simulasi/pendirian-pt-pma-dan-pabrik/` Fokus Edukasi: Memahami urutan legalitas investor asing dari akta notaris hingga pabrik siap produksi di bawah PP 28/2025, Permeninves 5/2025 jo. 7/2026, dan Permenperin 37/2025.

1. Tahap 1 — Struktur Saham, KBLI 2025 & Akta Notaris (AHU Online):  
   * *Narasi Training:* "PT PMA wajib memiliki minimal 2 pemegang saham, khusus untuk skala usaha besar, dan dilarang keras menggunakan perjanjian *nominee*. Pastikan kode usaha menggunakan KBLI 2025 (wajib sejak Juni 2026\) serta daftarkan NPWP badan melalui portal Coretax DJP."  
   * *Titik Keputusan:* Pengguna memeriksa perbedaan krusial: Modal Disetor Perusahaan minimal Rp2,5 miliar (mengendap 12 bulan) vs Total Rencana Investasi \>Rp10 miliar per KBLI 5 digit per lokasi (di luar tanah dan bangunan).  
2. Tahap 2 — Penapisan Lokasi: Kawasan Industri vs Pengecualian & KKPR (OSS-RBA):  
   * *Narasi Training:* "Untuk proyek manufaktur, hukum Indonesia mewajibkan pabrik berlokasi di dalam Kawasan Industri. Pengecualian di luar kawasan hanya diberikan jika memenuhi 9 kriteria Permenperin 37/2025 (termasuk 142 entri KBLI bahan baku/lokasi khusus di Lampiran III), dan penapisan tersebut diverifikasi sebelum PKKPR terbit."  
   * *SLA PP 28/2025:* Konfirmasi KKPR ber-RDTR terbit otomatis (1 hari), PKKPR non-RDTR memiliki SLA 25 hari kerja dengan mekanisme fiktif positif.  
3. Tahap 3 — Persetujuan Lingkungan & Pertek Paralel (Amdalnet):  
   * *Narasi Training:* "Jika pabrik berada di dalam Kawasan Industri yang sudah memiliki AMDAL kawasan, Anda cukup menyusun RKL-RPL Rinci yang jauh lebih cepat. Sejak PP 28/2025, Pertek Air Limbah, Emisi, dan Andalalin dapat diproses paralel dengan UKL-UPL atau AMDAL—sedangkan penyimpanan limbah B3 sendiri cukup memakai Rintek TPS B3 tanpa Pertek."  
4. Tahap 4 — Konstruksi (PBG SIMBG) & Fasilitas Impor Mesin (Masterlist BKPM):  
   * *Narasi Training:* "Sebelum membangun atau merenovasi pabrik, wajib terbit PBG melalui SIMBG. Pada fase konstruksi inilah Anda dapat mengajukan fasilitas Masterlist BKPM melalui OSS untuk pembebasan bea masuk impor mesin dan peralatan produksi baru."  
5. Tahap 5 — Verifikasi SIINas, SLF & Pelaporan Berkelanjutan (SIINas, SIMBG & LKPM):  
   * *Narasi Training:* "IUI lama sudah dicabut oleh Permenperin 37/2025. Pabrik baru wajib memiliki akun SIINas, memperoleh SLF bangunan, memverifikasi Sertifikat Standar/Izin (batas perbaikan maksimal 2 kali @10 hari kerja), serta melaporkan LKPM setiap triwulan (disilangkan dengan data Coretax) dan laporan industri triwulanan SIINas. Pabrik yang tidak berproduksi 3 tahun berturut-turut berisiko dicabut izinnya."

---

### Skenario 03: Simulasi Izin Edar Produk Konsumen (Merek, BPOM, Halal & SNI)

Slug: `/simulasi/izin-edar-bpom-halal-sni/` Fokus Edukasi: Menunjukkan urutan wajib bagi eksportir atau produsen pangan, kosmetik, alat kesehatan, dan barang wajib SNI agar produk tidak gagal edar.

1. Tahap 1 — Prioritas Pendaftaran Merek (*First-to-File*) di e-Merek DJKI:  
   * *Narasi Training:* "Kesalahan tersering pemilik merek asing maupun lokal adalah mengurus BPOM atau SPPT SNI sebelum mendaftarkan merek di DJKI. Indonesia menganut sistem *first-to-file*: siapa cepat mendaftar, dialah pemilik sahnya. Siapkan tarif PNBP terbaru per PP 30/2026 (Rp2,8 juta/kelas umum; Rp500 ribu/kelas UMK)."  
2. Tahap 2 — Sertifikasi Sarana Produksi/Distribusi:  
   * *Titik Keputusan:* Pengguna memilih kategori produk: `Pangan / Kosmetik` (wajib audit sarana CPPOB/GMP atau rekomendasi sarana Balai POM) vs `Alat Kesehatan / PKRT` (wajib sertifikat CDAKB atau CPAKB terlebih dahulu sebelum mendaftar di Regalkes Kemenkes).  
3. Tahap 3 — Registrasi Izin Edar Produk (e-BPOM / Regalkes):  
   * *Narasi Training:* "Ajukan registrasi produk pangan olahan MD/ML (berlaku 5 tahun; PNBP per PP 15/2026 mulai Rp200 ribu–Rp3 juta/item, gratis Rp0 untuk UMK) atau notifikasi kosmetik. Untuk barang impor, setiap pengapalan wajib disertai SKI (Surat Keterangan Impor) di e-BPOM."  
4. Tahap 4 — Kepatuhan Wajib Halal (SIHALAL BPJPH & PP 40/2026):  
   * *Narasi Training:* "Periksa kategori produk Anda terhadap penyesuaian tenggat wajib halal berdasarkan PP No. 40 Tahun 2026\. Produk makanan/minuman non-UMK dalam negeri wajib bersertifikat halal, sementara kategori makanan/minuman UMK, produk impor, kosmetik, suplemen, dan barang gunaan mendapat penyesuaian masa penahapan hingga Oktober 2028\. Sertifikat halal luar negeri dari lembaga mitra juga wajib diregistrasikan ulang di SIHALAL."  
5. Tahap 5 — SPPT SNI Wajib, NPB & Registrasi K3L (Permendag 33/2025):  
   * *Narasi Training:* "Jika produk Anda termasuk dalam 132 produk wajib SNI (seperti ban, baja, mainan, kabel, elektronik rumah tangga), wajib melewati audit LSPro terakreditasi KAN dan mengurus NPB di OSS (SLA 3 hari kerja). Jika termasuk 42 barang K3L, wajib registrasi nomor K3L sebelum barang beredar atau masuk dokumen PIB."

---

### Skenario 04: Simulasi Pengurusan TKA (RPTKA, e-Visa & e-ITAS) dan K3 Pabrik

Slug: `/simulasi/visa-kerja-tka-dan-k3/` Fokus Edukasi: Memahami perubahan pengajuan RPTKA ke sistem OSS (November 2026), UU No. 27/2026, perbedaan Visa Kerja vs Investor, dan kewajiban riksa uji alat berat pabrik.

1. Tahap 1 — Kepatuhan Awal Perusahaan (WLKP & Tenaga Pendamping):  
   * *Narasi Training:* "Sebelum mempekerjakan tenaga kerja asing maupun lokal, perusahaan wajib melapor WLKP di SIAPkerja/OSS (30 hari setelah berdiri dan pembaruan setiap Desember) serta menunjuk Tenaga Kerja Indonesia Pendamping untuk program alih pengetahuan."  
2. Tahap 2 — Pengajuan RPTKA via OSS & Pembayaran DKPTKA:  
   * *Narasi Training:* "Sejak 23 November 2026, pengesahan RPTKA berpindah ke sistem OSS dengan payung UU No. 27 Tahun 2026\. Setelah RPTKA disetujui, perusahaan wajib melunasi DKPTKA sebesar US\$100 per posisi per bulan di muka."  
3. Tahap 3 — Pilihan Visa: Pekerja (e-Visa E23) vs Investor (e-Visa E28):  
   * *Titik Keputusan:* Pengguna memilih `Direktur/Ahli Teknik (E23)` vs `Pemegang Saham Investor (E28)`.  
   * *Red-Flag Alert:* "Jebakan klasik PT PMA: meskipun modal disetor perusahaan turun menjadi Rp2,5 miliar, syarat bebas RPTKA untuk Investor KITAS (E28) tetap mewajibkan kepemilikan saham pribadi minimal Rp10 miliar."  
4. Tahap 4 — Penerbitan e-ITAS & Pelaporan Keberadaan TKA:  
   * *Narasi Training:* "Setelah RPTKA dan DKPTKA tervalidasi melalui integrasi API Kemenaker–Imigrasi, e-Visa terbit. Setibanya di Indonesia dan melakukan biometrik di kantor imigrasi, terbit e-ITAS (izin tinggal elektronik pengganti kartu fisik)."  
5. Tahap 5 — Kepatuhan K3 Alat Produksi & Alat Berat (Suket K3 / SIA):  
   * *Narasi Training:* "Untuk operasional pabrik atau proyek yang memakai *forklift, crane, excavator, boiler*, atau bejana tekan, wajib dilakukan pemeriksaan oleh PJK3 bersertifikat hingga terbit Surat Keterangan Memenuhi Syarat K3 (Suket K3 / SIA) dari Disnaker Provinsi sesuai Permenaker 8/2020, 38/2016, dan 11/2026."

---

### Skenario 05: Simulasi Kepatuhan Digital, Perangkat Nirkabel & UU PDP

Slug: `/simulasi/digital-pse-postel-pdp/` Fokus Edukasi: Memandu perusahaan teknologi, *e-commerce*, dan importir perangkat elektronik agar aman dari pemutusan akses Komdigi dan sanksi UU PDP.

1. Tahap 1 — Penentuan KBLI Digital & NIB (OSS-RBA):  
   * *Narasi Training:* "Pastikan KBLI portal web, aplikasi *mobile*, atau perdagangan perangkat telekomunikasi telah tercantum di NIB."  
2. Tahap 2 — Pendaftaran PSE Lingkup Privat (TDPSE Komdigi):  
   * *Narasi Training:* "Platform digital domestik maupun asing yang melayani pasar Indonesia wajib mendaftar PSE Lingkup Privat via OSS–Komdigi (gratis). Catatan penting: website dan aplikasi *mobile* yang berdiri sebagai sistem terpisah harus memiliki pendaftaran masing-masing. Kelalaian mendaftar berisiko pemutusan akses langsung tanpa peringatan bertahap."  
3. Tahap 3 — Sertifikasi Perangkat Telekomunikasi / Nirkabel (Postel DJID):  
   * *Titik Keputusan:* Pengguna memilih `Perangkat Memiliki Fitur Bluetooth / Wi-Fi / Seluler` vs `Non-Nirkabel`.  
   * *Narasi Training:* "Setiap perangkat nirkabel yang diimpor atau diproduksi wajib lulus 7 langkah sertifikasi Postel (DJID) sesuai Permenkominfo 3/2024: uji lab terakreditasi, verifikasi berkas (1 hari kerja), pembayaran PNBP (mulai Rp12 juta), terbit sertifikat (berlaku untuk impor 3 tahun), hingga kewajiban unggah foto Label QR maksimal 30 hari kerja setelah sertifikat terbit."  
4. Tahap 4 — Kepatuhan Perlindungan Data Pribadi (PP PDP No. 33/2026):  
   * *Narasi Training:* "Menjelang berakhirnya masa transisi 16 Januari 2027, Pengendali Data Pribadi wajib melakukan Penilaian Dampak Pelindungan Data (DPIA), menunjuk DPO independen untuk pemrosesan skala besar, memperbarui perjanjian dengan Prosesor Data, serta menyiapkan mekanisme sah untuk transfer data lintas negara."

---

### Skenario 06: Simulasi Sektor Khusus (Transportasi Logistik, ESDM/Bapeten & Keuangan Luar OSS)

Slug: `/simulasi/sektor-khusus-dan-luar-oss/` Fokus Edukasi: Menunjukkan perbedaan alur izin sektor berisiko tinggi dan 4 sektor keuangan/komoditas yang proses izin operasionalnya berada di luar OSS.

1. Tahap 1 — Fondasi NIB di OSS-RBA: Seluruh pelaku usaha—termasuk perbankan, *fintech*, *freight forwarding*, pertambangan, dan fasilitas radiasi—tetap memulai dari penerbitan NIB di OSS-RBA.  
2. Tahap 2 — Pemilihan Jalur Otoritas Khusus:  
   * Jalur A (Transportasi SIUJPT & Angkutan B3 — Kemenhub): Untuk usaha *freight forwarding* (SIUJPT), KBLI 2025 bergeser menjadi KBLI 52311 dengan syarat modal dasar Rp1,2 miliar, sewa kantor min. 2 tahun, ISO 9001, tenaga ahli bersertifikat, dan wajib *joint venture* bagi PMA (Permenhub PM 1/2026). Untuk angkutan B3, wajib mengantongi rekomendasi KLH/BPLH (dana jaminan min. Rp5 miliar) sebelum mengajukan KPS di SPIONAM.  
   * Jalur B (ESDM & BAPETEN): Jasa pelaksanaan pertambangan wajib IUJP sesuai PP 39/2025 dan Permen ESDM 7/2026 (konsultasi cukup Sertifikat Standar). Pemanfaatan alat radiasi medis atau NDT industri wajib izin BAPETEN (BALIS 2.5) dengan perhitungan *shielding* dan Petugas Proteksi Radiasi (PPR) dalam estimasi 1–3 bulan.  
   * Jalur C (OJK, Bank Indonesia & Bappebti — Luar OSS): Sektor keuangan/*fintech*/Koperasi *Open Loop* wajib mengajukan izin melalui portal satu pintu SPRINT OJK; penyelenggara sistem pembayaran wajib mengikuti paket aktivitas baru PBI No. 10/2025 (Paket 1A, 1B, 2, dan 3\) di Bank Indonesia; sedangkan perdagangan berjangka dan gudang Resi Gudang tunduk pada otorisasi Bappebti (termasuk wajib 6 standar SNI gudang per Perbappebti No. 2/2026).

