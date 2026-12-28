export type ArticleLayer = 1 | 2 | 3;

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ArticleData {
  slug: string;
  layer: ArticleLayer;
  layerLabel: string;
  clusterCode: string;
  clusterSlug: string;
  title: string;
  standfirst: string;
  reviewer: string;
  publishedDate: string;
  updatedDate: string;
  readTime: string;
  regulationBasis: string[];
  executiveBrief: {
    directAnswer: string;
    keyTakeaways: string[];
  };
  macroStats: Array<{ value: string; label: string }>;
  comparisonTable: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  sections: ArticleSection[];
  caseStudy: {
    title: string;
    scenario: string;
    rootCause: string;
    solutionSteps: string[];
    result: string;
  };
  faqs: Array<{ question: string; answer: string }>;
  officialLinks: Array<{ label: string; url: string }>;
  relatedSimulationSlug: string;
  relatedSimulationLabel: string;
  nextArticleSlug: string;
  nextArticleTitle: string;
}

export interface RoadmapArticleItem {
  num: number;
  layer: ArticleLayer;
  clusterCode: string;
  title: string;
  publishedSlug?: string;
}

import EXTRA_ARTICLES_RAW from './articles-extra.json';

const EXTRA_ARTICLES = EXTRA_ARTICLES_RAW as unknown as ArticleData[];

export const ARTICLES: ArticleData[] = [
  {
    slug: 'bedah-tuntas-pp-28-2025-dan-transisi-kbli-2025',
    layer: 1,
    layerLabel: 'Lapisan 1 · Makro & Fondasi Regulasi',
    clusterCode: '00',
    clusterSlug: 'regulasi-oss-kbli-2025',
    title: 'Bedah Tuntas PP No. 28 Tahun 2025 & Transisi Wajib KBLI 2025: Peta Baru Perizinan Berusaha Berbasis Risiko di OSS-RBA',
    standfirst:
      'Bagaimana PP No. 28 Tahun 2025 memperluas cakupan OSS menjadi 22 sektor PBBR + 4 sektor non-OSS, mengunci SLA melalui mekanisme fiktif positif, dan mewajibkan konversi KBLI 2025 sejak 15 Juni 2026.',
    reviewer: 'Tim Analisis Regulasi Alkanara Konsultan (Sejak 2015)',
    publishedDate: '2026-06-20',
    updatedDate: '2026-12-20',
    readTime: '14 Menit Baca',
    regulationBasis: [
      'PP No. 28 Tahun 2025',
      'Permeninves/BKPM No. 5/2025 jo. No. 7/2026',
      'Peraturan BPS No. 7/2025 jo. No. 6/2026',
      'SE BKPM No. 1.S/2026',
    ],
    executiveBrief: {
      directAnswer:
        'Peraturan Pemerintah Nomor 28 Tahun 2025 resmi mencabut PP Nomor 5 Tahun 2021 dan berlaku penuh di sistem OSS-RBA sejak 5 Oktober 2025, memperluas cakupan Perizinan Berusaha Berbasis Risiko dari 16 menjadi 22 sektor ditambah 4 sektor di luar OSS. Sejak 15 Juni 2026, seluruh permohonan baru maupun perubahan data usaha di OSS dan AHU Online wajib mengonversi kode usaha ke KBLI 2025 yang terdiri atas 22 kategori (A–V).',
      keyTakeaways: [
        'Memperjelas urutan 4 Lapisan Hukum: Persyaratan Dasar, PB, PB-UMKU, dan Izin Transaksional/Non-OSS.',
        'Mengunci Service Level Agreement (SLA) dengan mekanisme fiktif positif (Pasal 225) untuk KKPR Darat (25 hari kerja) dan KKPRL Laut (31 hari).',
        'Memberikan pengecualian Persyaratan Dasar bagi penyewa gedung/kawasan bersama (Pasal 13) dan pernyataan mandiri mikro (Pasal 32).',
        'Menetapkan 6 jenjang sanksi administratif terpadu melalui OSS (Pasal 355).',
      ],
    },
    macroStats: [
      { value: '22+4', label: 'Sektor PBBR & Non-OSS' },
      { value: '22', label: 'Kategori KBLI 2025 (A–V)' },
      { value: '25 Hari', label: 'SLA PKKPR (Fiktif Positif)' },
      { value: '6 Jenjang', label: 'Sanksi Administratif Ps. 355' },
    ],
    comparisonTable: {
      caption: 'Perbandingan Rezim Lama (PP 5/2021) vs Rezim Baru (PP 28/2025 & KBLI 2025)',
      headers: ['Parameter Regulasi', 'Rezim Lama (PP 5/2021 & KBLI 2020)', 'Rezim Baru (PP 28/2025 & KBLI 2025)', 'Dampak Operasional Utama'],
      rows: [
        ['Cakupan Sektor PBBR', '16 sektor utama', '22 sektor PBBR + 4 sektor non-OSS (OJK, BI, Bappebti, Komoditas)', 'Masuknya Ekraf, Ketenagakerjaan, Geospasial, PSE, Koperasi, dan Lingkungan Hidup ke OSS'],
        ['Klasifikasi KBLI', 'KBLI 2020', 'KBLI 2025 (22 Kategori A–V, mengacu ISIC Rev. 5)', 'Wajib konversi untuk setiap pendirian baru atau perubahan akta/OSS sejak 15 Juni 2026'],
        ['Kepastian Waktu (SLA)', 'Banyak izin tidak memiliki tenggat otomatis', 'SLA eksplisit dan mekanisme Fiktif Positif (Pasal 225)', 'Penilaian KKPR Darat (25 hari kerja) terbit otomatis jika melewati batas waktu'],
        ['Sanksi Pelanggaran', 'Tersebar di aturan sektoral dan BKPM lama', '6 jenjang sanksi administratif (Pasal 355) via OSS', 'Mulai dari peringatan hingga pencabutan NIB, Persyaratan Dasar, PB, dan PB-UMKU'],
      ],
    },
    sections: [
      {
        id: 'mengapa-pp-28-2025',
        heading: '1. Mengapa PP No. 28 Tahun 2025 Mengubah Lanskap Perizinan Nasional',
        paragraphs: [
          'Ditetapkan dan diundangkan pada 5 Juni 2025, PP No. 28 Tahun 2025 mengakhiri era PP No. 5 Tahun 2021 yang selama empat tahun kerap menghadapi kebuntuan di tingkat teknis kementerian dan pemerintah daerah. Masa transisi selama empat bulan berakhir pada 5 Oktober 2025, bertepatan dengan berlakunya Permeninves/BKPM No. 5 Tahun 2025 (diperbarui melalui No. 7 Tahun 2026).',
          'Inti reformasi PP 28/2025 adalah: matriks empat tingkat risikonya sama, tetapi kepastian alur dan batas waktunya dikunci secara elektronik melalui mekanisme fiktif positif dan penyempurnaan sistem bagi usaha mikro lewat SE BKPM No. 1.S Tahun 2026.',
        ],
      },
      {
        id: 'arsitektur-4-lapisan',
        heading: '2. Arsitektur 4 Lapisan Hukum & Pemisahan Tahapan Usaha',
        paragraphs: [
          'Pasal 2 dan Pasal 4 PP 28/2025 memisahkan perizinan ke dalam 4 lapisan berurutan dan membedakan tegas antara tahap persiapan (memulai usaha) dan tahap operasional/komersial (menjalankan usaha):',
        ],
        bullets: [
          'Lapisan 1 — Persyaratan Dasar: KKPR Darat/KKPRL Laut, Persetujuan Lingkungan (Amdalnet), serta PBG & SLF (SIMBG).',
          'Lapisan 2 — Perizinan Berusaha (PB): NIB, Sertifikat Standar (Mandiri / Terverifikasi), dan Izin berdasarkan 4 tingkat risiko.',
          'Lapisan 3 — PB-UMKU: Izin spesifik produk/alat setelah PB terbit (e-BPOM, Regalkes, Postel/DJID, Suket K3).',
          'Lapisan 4 — Izin Transaksional & Non-OSS: PI/PE/Neraca Komoditas di SINSW–INATRADE, Merek DJKI, serta OJK/BI/Bappebti.',
        ],
      },
      {
        id: 'perluasan-22-sektor',
        heading: '3. Perluasan 22 Sektor PBBR, 4 Sektor Non-OSS, dan 3 Subsistem Baru OSS',
        paragraphs: [
          'PP 28/2025 memperluas cakupan OSS dari 16 menjadi 22 sektor PBBR (15 sektor utama + 7 sektor tambahan Pasal 5 ayat 2), sembari tetap mengakui 4 sektor di luar OSS (OJK, Bank Indonesia, Bappebti Berjangka, dan Bappebti SRG/Pasar Lelang).',
          'Untuk menopang integrasi tersebut, Sistem OSS diperluas dengan tiga subsistem baru sehingga penapisan Persyaratan Dasar, verifikasi kementerian teknis, dan fasilitas penanaman modal berjalan dalam satu ekosistem terhubung.',
        ],
      },
      {
        id: 'transisi-kbli-2025',
        heading: '4. Transisi Wajib KBLI 2025: Dampak Peraturan BPS No. 7/2025',
        paragraphs: [
          'Diterbitkan melalui Peraturan BPS No. 7/2025 (disesuaikan Peraturan BPS No. 6/2026) dengan acuan ISIC Revisi 5, KBLI 2025 membagi klasifikasi usaha ke dalam 22 kategori (A–V). Sejak 15 Juni 2026, setiap pendirian baru atau perubahan akta wajib memakai kode KBLI 2025 5 digit.',
          'Waspadai pemecahan kode (split code): misalnya freight forwarding (SIUJPT) bergeser dari 52291 ke 52311, dan jasa pengamanan (BUJP) bergeser dari 80100 ke 80110.',
        ],
      },
      {
        id: 'terobosan-pasal-13-225',
        heading: '5. Terobosan Praktis: Pasal 13 Gedung Bersama, Pasal 32 UMK & Fiktif Positif',
        paragraphs: [
          'Penyewa unit kantor, coworking space, atau pabrik di dalam gedung/kawasan bersama yang pengelolanya sudah memiliki KKPR, PL, PBG, dan SLF induk bebas dari pengurusan ulang Persyaratan Dasar (Pasal 13). Usaha mikro risiko rendah cukup menyampaikan pernyataan mandiri lokasi (Pasal 32), dan keterlambatan pertimbangan teknis KKPR melewati SLA (25 hari kerja darat; 31 hari laut) diselesaikan lewat fiktif positif (Pasal 225).',
        ],
      },
      {
        id: 'pengawasan-pasal-355',
        heading: '6. Pengawasan & Sanksi Administratif Berjenjang (Pasal 355)',
        paragraphs: [
          'Pasal 355 menetapkan enam jenjang sanksi administratif elektronik via OSS: (1) peringatan tertulis, (2) penghentian sementara kegiatan, (3) denda administratif, (4) daya paksa polisional, (5) pencabutan lisensi/sertifikasi tertentu, hingga (6) pencabutan Persyaratan Dasar, PB/NIB, dan PB-UMKU.',
        ],
      },
    ],
    caseStudy: {
      title: 'Kesalahan Konversi KBLI 2025 & Pengecualian Pasal 13 pada Perusahaan Jasa Logistik PMA',
      scenario:
        'PT PMA jasa pengurusan transportasi dan pergudangan yang berdiri pada 2023 memperluas lini usaha di pertengahan 2026 dengan menyewa kantor baru di Jakarta dan menambah gudang di Cikarang.',
      rootCause:
        'Tim internal mengajukan KBLI lama (52291) di OSS tanpa memperbarui akta notaris ke KBLI 2025 serta mengajukan PKKPR mandiri padahal gedung perkantoran sudah memiliki izin induk.',
      solutionSteps: [
        'Menyesuaikan akta di AHU Online ke kode KBLI 2025 (52311) dengan rencana investasi >Rp10 miliar per KBLI.',
        'Memanfaatkan Pasal 13 PP 28/2025 menggunakan KKPR, PL, PBG, dan SLF induk pengelola gedung Jakarta.',
        'Menyusun RKL-RPL Rinci di Amdalnet yang disahkan pengelola Kawasan Industri Cikarang.',
      ],
      result:
        'Validasi OSS tuntas tanpa penolakan berulang dan antrean tata ruang 25 hari kerja terpangkas menjadi verifikasi gedung bersama.',
    },
    faqs: [
      {
        question: 'Apakah NIB dan izin usaha yang terbit sebelum PP 28/2025 dan KBLI 2025 otomatis hangus?',
        answer:
          'Tidak. Sesuai Pasal 549 huruf b dan Pasal 550 huruf a PP 28/2025, perizinan berusaha yang terbit sebelum 5 Juni 2025 maupun sebelum 15 Juni 2026 tetap berlaku. Penyesuaian KBLI 2025 wajib dilakukan saat mengubah akta, menambah KBLI baru, atau memperluas lokasi proyek.',
      },
      {
        question: 'Apakah seluruh kantor cabang atau penyewa gedung perkantoran bebas dari pengurusan KKPR dan PBG?',
        answer:
          'Hanya jika pengelola gedung sudah memiliki KKPR, Persetujuan Lingkungan, PBG, dan SLF yang sah dan masih berlaku (Pasal 13 PP 28/2025). Minta salinan izin induk tersebut sebelum menandatangani kontrak sewa.',
      },
      {
        question: 'Mengapa Sertifikat Standar di OSS masih bertanda "belum terverifikasi" meskipun NIB sudah terbit?',
        answer:
          'Pada usaha risiko Menengah Tinggi, status "belum terverifikasi" hanya sah untuk tahap persiapan atau konstruksi. Kegiatan komersial baru diizinkan setelah verifikasi standar teknis di portal kementerian terkait selesai.',
      },
      {
        question: 'Di mana posisi izin impor (PI) dan registrasi produk BPOM dalam struktur PP 28/2025?',
        answer:
          'Registrasi produk BPOM, Alkes, dan Postel masuk lapisan PB-UMKU via OSS. Sebaliknya, Persetujuan Impor (PI), PE, dan Neraca Komoditas diproses di SINSW–Sinas NK–INATRADE sesuai Permendag 16/2025 jo. 18/2026.',
      },
    ],
    officialLinks: [
      { label: 'Portal Resmi OSS-RBA (BKPM)', url: 'https://oss.go.id/' },
      { label: 'JDIH BPK RI — PP No. 28 Tahun 2025', url: 'https://peraturan.bpk.go.id/Details/319773/pp-no-28-tahun-2025' },
      { label: 'JDIH BKPM — Permeninves 5/2025 & 7/2026', url: 'https://jdih.bkpm.go.id/' },
      { label: 'BPS RI — Rilis KBLI 2025 (PerBPS 7/2025)', url: 'https://www.bps.go.id/id/news/2025/12/19/828/bps-rilis-klasifikasi-baku-lapangan-usaha-indonesia--kbli--2025.html' },
    ],
    relatedSimulationSlug: 'pendirian-pt-pma-dan-pabrik',
    relatedSimulationLabel: 'Simulasi Pendirian PT PMA, KBLI 2025 & OSS-RBA',
    nextArticleSlug: 'bedah-tuntas-izin-impor-api-pi-insw',
    nextArticleTitle: 'Lapisan 2: Bedah Tuntas Izin Impor, API-U vs API-P, PI & SINSW–CEISA 4.0',
  },
  {
    slug: 'bedah-tuntas-izin-impor-api-pi-insw',
    layer: 2,
    layerLabel: 'Lapisan 2 · Analisis Subjek Tunggal A-to-Z (Klaster 01)',
    clusterCode: '01',
    clusterSlug: 'ekspor-impor-lartas',
    title: 'Bedah Tuntas Izin Impor, API-U vs API-P, Persetujuan Impor (PI) & Orkestrasi SINSW–CEISA 4.0',
    standfirst:
      'Memahami tiga lapisan legalitas impor, jebakan perubahan satu arah API-U ke API-P, 6 komoditas PI strategis termasuk mesin bekas (BMTB), kewajiban lapor tanggal 15, dan Pra-Audit H-5.',
    reviewer: 'Tim Analisis Kepabeanan & Tata Niaga Alkanara Konsultan (Sejak 2015)',
    publishedDate: '2026-07-05',
    updatedDate: '2026-12-20',
    readTime: '16 Menit Baca',
    regulationBasis: [
      'Permendag No. 16/2025 jo. No. 18/2026',
      'Permendag No. 24/2025 jo. No. 23/2026 (BMTB)',
      'PMK No. 89 Tahun 2026',
      'PP No. 28 Tahun 2025 Pasal 135',
    ],
    executiveBrief: {
      directAnswer:
        'Di bawah Permendag No. 16 Tahun 2025 sebagaimana diubah dengan Permendag No. 18 Tahun 2026, legalitas impor terbagi menjadi tiga lapisan: NIB sebagai API-U/API-P, Perizinan Berusaha Impor (IT, IP, PI) di SINSW–INATRADE (bukan PB-UMKU OSS), dan Laporan Surveyor (LS). Perubahan status hanya berlaku satu arah dari API-U ke API-P, dan laporan realisasi wajib disampaikan tiap tanggal 15 meski nihil.',
      keyTakeaways: [
        'Salah klasifikasi HS Code menyumbang ~40% penyebab delay dan memicu penumpukan progresif Pelindo 400%–700%.',
        'Impor mesin bekas (BMTB) eksklusif bagi API-P dan tertutup bagi API-U.',
        'Keterlambatan laporan realisasi tanggal 15 memicu pembekuan izin lintas periode di Permendag 18/2026.',
        'PMK 89/2026 menyediakan Voluntary Declaration & Voluntary Payment sebelum audit bea cukai.',
      ],
    },
    macroStats: [
      { value: '15+5 Hari', label: 'SLA Pemeriksaan & Terbit PI' },
      { value: 'Tgl 15', label: 'Batas Lapor Realisasi Bulanan' },
      { value: '40%', label: 'Delay Akibat Salah HS Code' },
      { value: '400–700%', label: 'Risiko Penumpukan Progresif' },
    ],
    comparisonTable: {
      caption: 'Peta 6 Kelompok Komoditas Persetujuan Impor (PI) Strategis',
      headers: ['Kelompok Komoditas', 'Syarat Teknis & Sistem', 'Titik Kritis Verifikasi Lapangan'],
      rows: [
        ['PI Kehutanan', 'Rekomendasi KLHK, SVLK/Due Diligence, COO', 'Kesesuaian HS Code 8 digit kayu olahan'],
        ['PI TPT (Tekstil)', 'Akun SIINas aktif, Pertek / Sinas NK', 'Komposisi serat kain & kapasitas mesin pabrik'],
        ['PI Besi & Baja', 'Pertek / Sinas NK, Mill Test Certificate (MTC), SNI', 'Kecocokan pelabuhan bongkar & spesifikasi MTC dengan PIB'],
        ['PI BMTB (Mesin Bekas)', 'Khusus API-P, Pertek, Nameplate, LS negara muat', 'Plafon usia Kelompok A/B/C wajib sesuai lampiran Permendag 24/2025'],
        ['PI Hortikultura', 'RIPH Kementan, Sinas NK, Cold Storage', 'Kuota musiman & Prior Notice Karantina Barantin'],
        ['PI Ban', 'Pertek / Sinas NK, Daftar ukuran & tipe, SNI Wajib', 'Akurasi ukuran dan peruntukan kendaraan (penumpang/niaga/alat berat)'],
      ],
    },
    sections: [
      {
        id: 'tiga-lapisan-impor',
        heading: '1. Tiga Lapisan Legalitas Impor yang Sering Tertukar',
        paragraphs: [
          'Pasal 3 ayat (1) Permendag 16/2025 melekatkan fungsi API pada NIB, namun NIB hanyalah lapisan pertama. Untuk barang Lartas, importir wajib mengantongi IT/IP/PI (Lapisan 2) dan Laporan Surveyor di negara muat (Lapisan 3) sebelum kapal berangkat.',
        ],
      },
      {
        id: 'jebakan-api-u-vs-api-p',
        heading: '2. Jebakan API-U vs API-P & Aturan Perubahan Satu Arah',
        paragraphs: [
          'Perubahan status API di OSS hanya bisa satu arah dari API-U (dagang) ke API-P (produsen), tidak bisa dibalik. Barang yang diimpor dengan API-P dilarang diperjualbelikan, dan impor mesin bekas (BMTB) hanya terbuka bagi pemilik API-P.',
        ],
      },
      {
        id: 'orkestrasi-sinsw-inatrade',
        heading: '3. Mengapa Izin Impor Diproses di SINSW–INATRADE, Bukan PB-UMKU OSS',
        paragraphs: [
          'Sesuai Pasal 135 PP 28/2025, izin impor dan neraca komoditas bukan PB-UMKU OSS. Alur datanya bergerak dari OSS-RBA (NIB & KSWP valid) ke SIINas/Kementan/KLHK (Pertek), masuk SINSW/Sinas NK, terbit PI di INATRADE, dan otomatis ditarik CEISA 4.0 saat pengajuan PIB.',
        ],
      },
      {
        id: 'laporan-tgl-15-relaksasi-ls',
        heading: '4. Kewajiban Laporan Tanggal 15, Relaksasi LS 2026 & Sanksi Permendag 18/2026',
        paragraphs: [
          'Pemegang IT/IP/PI wajib menyampaikan laporan realisasi setiap tanggal 15 bulan berikutnya (termasuk nihil). Permendag 18/2026 mempertegas sanksi pembekuan izin lintas periode bila lalai melapor, sekaligus memberi relaksasi penerbitan LS bila kapal sudah tiba sebelum masa berlaku PI berakhir.',
        ],
      },
      {
        id: 'fasilitas-koreksi-pra-audit',
        heading: '5. Sinergi Fasilitas Kepabeanan, Koreksi Mandiri (PMK 89/2026) & Pra-Audit H-5',
        paragraphs: [
          'Manfaatkan Kawasan Berikat, KITE, MITA/AEO, mekanisme Voluntary Declaration/Payment di bawah PMK 89/2026 (efektif 9 Februari 2027), serta protokol Pra-Audit H-5 (mencocokkan Invoice, Packing List, B/L, Form E, LS, dan PI sebelum kapal sandar) bersama PT Alkanara Pratama Logistik.',
        ],
      },
    ],
    caseStudy: {
      title: 'Penyelamatan Impor Mesin Produksi & Bahan Baku Tekstil dari Ancaman Demurrage',
      scenario:
        'Pabrik PMA di Karawang memesan lini mesin bekas berusia 17 tahun dan bahan baku tekstil (TPT) dari Tiongkok, hampir memberangkatkan kapal hanya dengan NIB (API-P).',
      rootCause:
        'Mesin BMTB belum melalui pemeriksaan LS di negara muat, akun SIINas belum aktif untuk Pertek TPT, dan deskripsi invoice berisiko memicu jalur merah serta penumpukan progresif 400%–700%.',
      solutionSteps: [
        'Menahan jadwal pengapalan (hold shipment) sambil memverifikasi HS Code kelompok usia BMTB dan mengurus Pertek SIINas & PI di INATRADE.',
        'Mengkoordinasikan inspeksi Surveyor di Tiongkok berbasis foto nameplate fisik hingga LS terbit.',
        'Menjalankan Pra-Audit Dokumen H-5 dan validasi Form E (ACFTA) sebelum penarikan PIB di CEISA 4.0.',
      ],
      result:
        'Seluruh kontainer lolos jalur hijau, memperoleh tarif preferensi Form E, dan gate-out dalam masa free time tanpa demurrage.',
    },
    faqs: [
      {
        question: 'Bisakah perusahaan dagang (API-U) mengimpor mesin bekas untuk dijual kembali?',
        answer:
          'Tidak bisa. Sesuai Permendag 24/2025 jo. 23/2026, impor BMTB hanya diizinkan bagi pemilik API-P (pemakai langsung, rekondisi, atau remanufakturing) dan dilarang diperjualbelikan.',
      },
      {
        question: 'Apa yang terjadi jika lupa menyampaikan laporan realisasi impor tanggal 15 saat tidak ada pengiriman?',
        answer:
          'Laporan wajib disampaikan meski nihil. Kelalaian memicu peringatan hingga pembekuan izin impor komoditas serupa di periode berikutnya (Permendag 18/2026).',
      },
      {
        question: 'Mengapa pengajuan PI sering ditolak di SINSW meskipun kuota di INATRADE terlihat tersedia?',
        answer:
          'Penyebab tersering adalah status KSWP di DJP tidak valid (Pasal 9 Permendag 16/2025), akun SIINas belum aktif/lapor triwulan, atau KBLI di NIB belum dikonversi ke KBLI 2025.',
      },
      {
        question: 'Kapan waktu paling aman melakukan koreksi nilai atau jumlah pemberitahuan impor secara mandiri?',
        answer:
          'Gunakan skema Voluntary Declaration & Voluntary Payment sesuai PMK 89/2026 sebelum terjadinya penetapan pejabat bea cukai atau sebelum dimulainya audit kepabeanan.',
      },
    ],
    officialLinks: [
      { label: 'Portal Indonesia National Single Window (INSW)', url: 'https://www.insw.go.id/' },
      { label: 'Sistem INATRADE Kemendag', url: 'https://inatrade.kemendag.go.id/' },
      { label: 'Portal SIINas Kemenperin', url: 'https://siinas.kemenperin.go.id/' },
      { label: 'Direktorat Jenderal Bea dan Cukai (CEISA 4.0)', url: 'https://www.beacukai.go.id/' },
    ],
    relatedSimulationSlug: 'impor-lartas-dan-bmtb',
    relatedSimulationLabel: 'Simulasi Impor Lartas & Mesin Bekas (BMTB)',
    nextArticleSlug: 'playbook-mendirikan-pabrik-manufaktur-pt-pma',
    nextArticleTitle: 'Lapisan 3: Industry Playbook 2026 — Mendirikan Pabrik Manufaktur PT PMA A-to-Z',
  },
  {
    slug: 'playbook-mendirikan-pabrik-manufaktur-pt-pma',
    layer: 3,
    layerLabel: 'Lapisan 3 · Industry Playbook & Studi Kasus Lintas Sektor',
    clusterCode: '02',
    clusterSlug: 'pendirian-pt-pma-modal',
    title: 'Industry Playbook 2026: Panduan A-to-Z Mendirikan Pabrik Manufaktur PT PMA di Indonesia dari Nol hingga Produksi Komersial',
    standfirst:
      'Peta jalan lengkap enam tahap mendirikan pabrik PT PMA di 8 portal pemerintah—dari rekayasa modal Rp2,5M vs >Rp10M, penapisan Kawasan Industri, Amdalnet, Masterlist, hingga SIINas & RPTKA via OSS.',
    reviewer: 'Tim Setup Investasi, Industri & TKA Alkanara Konsultan (Sejak 2015)',
    publishedDate: '2026-08-10',
    updatedDate: '2026-12-20',
    readTime: '18 Menit Baca',
    regulationBasis: [
      'PP No. 28 Tahun 2025',
      'Permeninves/BKPM No. 5/2025 jo. No. 7/2026',
      'Permenperin No. 37/2025 & No. 13/2025',
      'Permen LH/BPLH No. 22/2025 & UU No. 27/2026',
    ],
    executiveBrief: {
      directAnswer:
        'Mendirikan pabrik manufaktur PT PMA pada 2026 menuntut orkestrasi berurutan di delapan portal pemerintah (AHU, OSS-RBA, Gistaru, Amdalnet, SIMBG, SIINas, SINSW–INATRADE, dan Molina). Modal disetor PT PMA turun menjadi minimal Rp2,5 miliar (mengendap 12 bulan), namun total rencana investasi tetap harus >Rp10 miliar di luar tanah dan bangunan per KBLI 5 digit per lokasi, serta wajib berlokasi di Kawasan Industri kecuali memenuhi 9 pengecualian.',
      keyTakeaways: [
        'IUI lama dicabut oleh Permenperin 37/2025 dan digantikan NIB + Sertifikat Standar/Izin terintegrasi SIINas.',
        'Pabrik di dalam Kawasan Industri cukup menyusun RKL-RPL Rinci yang memangkas waktu perizinan lingkungan.',
        'Pengesahan RPTKA tenaga ahli asing diproses via OSS sejak 23 November 2026 (DKPTKA US$100/bulan).',
        'Pasca-produksi wajib lapor LKPM triwulanan (sinkron Coretax) dan laporan data industri SIINas triwulanan.',
      ],
    },
    macroStats: [
      { value: 'Rp2,5M', label: 'Modal Disetor Min. (12 Bln)' },
      { value: '>Rp10M', label: 'Rencana Investasi / KBLI' },
      { value: '8 Portal', label: 'Integrasi Lintas Sistem' },
      { value: 'US$100', label: 'DKPTKA / Posisi / Bulan' },
    ],
    comparisonTable: {
      caption: 'Peta Parameter Proyek Pabrik Manufaktur PT PMA 2026',
      headers: ['Komponen Proyek', 'Ketentuan / Angka Resmi', 'Portal & Dasar Hukum'],
      rows: [
        ['Modal Disetor vs Investasi', 'Disetor min. Rp2,5M (12 bln); Total investasi >Rp10M/KBLI di luar tanah/bangunan', 'OSS-RBA & AHU (Permeninves 5/2025 jo. 7/2026)'],
        ['Kewajiban Lokasi Pabrik', 'Wajib di Kawasan Industri (KI); atau 9 pengecualian (maks. 5 hari kerja)', 'OSS–SIINas (PP 20/2024 jo. Permenperin 37/2025)'],
        ['Persetujuan Tata Ruang', 'Konfirmasi RDTR (1 hari); PKKPR Darat (25 hari kerja, fiktif positif)', 'OSS–Gistaru (PP 28/2025 Pasal 225)'],
        ['Lingkungan & Pertek Paralel', 'RKL-RPL Rinci (KI); atau UKL-UPL/AMDAL + Pertek paralel (19–33 hari)', 'Amdalnet (Permen LH 22/2025 & PP 28/2025)'],
        ['Bangunan & SIINas', 'PBG + SLF (5 thn); Verifikasi SIINas maks. 2x perbaikan @ 10 hari kerja', 'SIMBG & SIINas (Permenperin 37/2025)'],
        ['Tenaga Kerja Asing (TKA)', 'RPTKA via OSS (23 Nov 2026), DKPTKA US$100/bln, e-Visa E23/E28 ke e-ITAS', 'OSS–TKA & Imigrasi (UU No. 27/2026)'],
      ],
    },
    sections: [
      {
        id: 'tahap-1-badan-usaha',
        heading: 'Tahap 1: Strukturisasi Badan Usaha, KBLI 2025 & Rekayasa Modal (Minggu 1–3)',
        paragraphs: [
          'PT PMA wajib memiliki minimal 2 pemegang saham, dilarang menggunakan nominee, dan sejak 15 Juni 2026 wajib memakai KBLI 2025. Tetapkan NIB sebagai API-P, pastikan modal disetor minimal Rp2,5 miliar mengendap 12 bulan, dan susun rencana investasi >Rp10 miliar per KBLI di luar tanah dan bangunan.',
        ],
      },
      {
        id: 'tahap-2-lokasi-kkpr',
        heading: 'Tahap 2: Penapisan Lokasi, Kawasan Industri & Tata Ruang KKPR (Minggu 3–6)',
        paragraphs: [
          'Pabrik wajib berada di dalam Kawasan Industri kecuali memenuhi 9 kriteria pengecualian Permenperin 37/2025 (termasuk 142 entri KBLI Lampiran III). Penapisan pengecualian dilakukan sebelum proses KKPR (1 hari untuk RDTR, 25 hari kerja fiktif positif untuk PKKPR non-RDTR).',
        ],
      },
      {
        id: 'tahap-3-lingkungan-bangunan',
        heading: 'Tahap 3: Persetujuan Lingkungan Paralel (Amdalnet) & Bangunan (SIMBG) (Bulan 2–5)',
        paragraphs: [
          'Pabrik di dalam Kawasan Industri cukup menyusun RKL-RPL Rinci. Untuk lokasi mandiri, Pertek BMAL, Emisi, dan Andalalin diproses paralel dengan UKL-UPL/AMDAL—sedangkan penyimpanan limbah B3 sendiri cukup Rintek TPS B3. Konstruksi wajib mengantongi PBG sebelum bangun dan SLF sebelum operasi.',
        ],
      },
      {
        id: 'tahap-4-pengadaan-mesin',
        heading: 'Tahap 4: Pengadaan Mesin Impor (Masterlist BKPM / BMTB) & Pra-Audit H-5 (Bulan 3–6)',
        paragraphs: [
          'Mesin baru dapat memanfaatkan fasilitas pembebasan bea masuk Masterlist BKPM via OSS, sedangkan mesin bekas mengikuti jalur BMTB (API-P, Pertek, PI, dan LS negara muat). Seluruh pengiriman mesin wajib melewati Pra-Audit Dokumen H-5.',
        ],
      },
      {
        id: 'tahap-5-siinas-k3-tka',
        heading: 'Tahap 5: Verifikasi SIINas (Pengganti IUI), Riksa Uji K3 & Tenaga Ahli TKA (Bulan 5–7)',
        paragraphs: [
          'Aktifkan akun SIINas untuk verifikasi Sertifikat Standar/Izin (batas perbaikan 2x @10 hari kerja), selesaikan riksa uji K3 alat produksi/boiler/forklift bersama PJK3, serta ajukan RPTKA tenaga ahli asing melalui OSS (UU 27/2026) menuju e-Visa E23 dan e-ITAS.',
        ],
      },
      {
        id: 'tahap-6-kepatuhan-berkelanjutan',
        heading: 'Tahap 6: Kepatuhan Berkelanjutan Pasca-Produksi (Bulan 7 & Seterusnya)',
        paragraphs: [
          'Jaga jadwal pelaporan LKPM triwulanan (sinkron dengan Coretax DJP), laporan data industri SIINas triwulanan (10 Apr, 10 Jul, 10 Okt, 10 Jan), RKL-RPL 6 bulanan, WLKP Desember, dan kepatuhan PP PDP 33/2026 sebelum 16 Januari 2027. Pabrik non-aktif 3 tahun berturut-turut berisiko dicabut izinnya (Pasal 21 Permenperin 37/2025).',
        ],
      },
    ],
    caseStudy: {
      title: 'Setup Pabrik Kemasan Plastik PMA Tiongkok dari Akta hingga Line Commissioning',
      scenario:
        'Grup manufaktur kemasan Tiongkok menanamkan investasi Rp18 miliar di Jawa Barat membawa 6 mesin injection molding baru dan 2 insinyur instalasi.',
      rootCause:
        'Investor awalnya berniat menyewa gudang lama di luar Kawasan Industri dan mengira modal disetor Rp2,5 miliar cukup untuk langsung mengimpor mesin.',
      solutionSteps: [
        'Menetapkan modal disetor Rp2,5M dengan KBLI 2025 API-P dan rencana investasi >Rp10M pada mesin & instalasi.',
        'Mengarahkan sewa bangunan siap pakai di dalam Kawasan Industri Cikarang/Karawang untuk RKL-RPL Rinci cepat.',
        'Mengajukan Masterlist BKPM untuk 6 mesin baru, Pra-Audit H-5 + Form E, serta RPTKA via OSS untuk 2 insinyur E23.',
      ],
      result:
        'Verifikasi SIINas dan line commissioning selesai tepat waktu tanpa penolakan tata ruang maupun penahanan kontainer di Tanjung Priok.',
    },
    faqs: [
      {
        question: 'Jika modal disetor PT PMA sekarang cukup Rp2,5 miliar, apakah pabrik tidak perlu lagi komitmen investasi Rp10 miliar?',
        answer:
          'Tetap wajib. Permeninves 5/2025 jo. 7/2026 hanya menurunkan modal disetor awal menjadi minimal Rp2,5 miliar (mengendap 12 bulan), sedangkan nilai rencana investasi total tetap harus >Rp10 miliar per KBLI 5 digit per lokasi di luar tanah dan bangunan.',
      },
      {
        question: 'Apakah pabrik manufaktur baru boleh menyewa ruko atau gudang di luar Kawasan Industri?',
        answer:
          'Pada prinsipnya tidak, kecuali memenuhi salah satu dari 9 kriteria pengecualian di Pasal 16–17 Permenperin 37/2025 yang diverifikasi melalui OSS maksimal 5 hari kerja.',
      },
      {
        question: 'Apakah Izin Usaha Industri (IUI) masih diterbitkan untuk pabrik baru?',
        answer:
          'Tidak. Sejak Permenperin 37/2025 berlaku, IUI lama tidak lagi diterbitkan dan digantikan oleh NIB + Sertifikat Standar terverifikasi atau Izin melalui integrasi OSS–SIINas.',
      },
      {
        question: 'Berapa lama batas waktu pengajuan RPTKA bagi tenaga ahli pabrik asal luar negeri?',
        answer:
          'Sejak 23 November 2026, RPTKA diproses via OSS dengan biaya DKPTKA US$100/posisi/bulan. Sebaiknya diajukan minimal 3–4 minggu sebelum jadwal kedatangan mesin.',
      },
    ],
    officialLinks: [
      { label: 'Portal OSS-RBA & Masterlist BKPM', url: 'https://oss.go.id/' },
      { label: 'Sistem Informasi Industri Nasional (SIINas)', url: 'https://siinas.kemenperin.go.id/' },
      { label: 'Portal Amdalnet KLH/BPLH', url: 'https://amdalnet.menlhk.go.id/' },
      { label: 'Portal SIMBG (PBG & SLF)', url: 'https://simbg.pu.go.id/' },
      { label: 'JDIH BPK — Permenperin No. 37 Tahun 2025', url: 'https://peraturan.bpk.go.id/Details/333111/permenperin-no-37-tahun-2025' },
    ],
    relatedSimulationSlug: 'pendirian-pt-pma-dan-pabrik',
    relatedSimulationLabel: 'Simulasi Setup Pabrik Baru PT PMA (5 Tahap Control Tower)',
    nextArticleSlug: 'bedah-tuntas-pp-28-2025-dan-transisi-kbli-2025',
    nextArticleTitle: 'Lapisan 1: Bedah Tuntas PP No. 28 Tahun 2025 & Transisi Wajib KBLI 2025',
  },
  ...EXTRA_ARTICLES,
];

export const ALL_EXTRA_ARTICLES = EXTRA_ARTICLES;

export const ARTICLE_ROADMAP_68: RoadmapArticleItem[] = [
  // Lapisan 1 (14 Artikel Pilar)
  { num: 1, layer: 1, clusterCode: '00', title: 'Bedah Tuntas PP No. 28 Tahun 2025 & Transisi Wajib KBLI 2025', publishedSlug: 'bedah-tuntas-pp-28-2025-dan-transisi-kbli-2025' },
  { num: 2, layer: 1, clusterCode: '01', title: 'Peta Besar Tata Niaga Ekspor–Impor, INSW, Sinas NK & CEISA 4.0', publishedSlug: 'peta-besar-ekspor-impor-insw-sinas-nk-ceisa' },
  { num: 3, layer: 1, clusterCode: '02', title: 'Lanskap Penanaman Modal Asing (PT PMA) & Sinkronisasi LKPM–Coretax', publishedSlug: 'lanskap-pt-pma-dan-sinkronisasi-lkpm-coretax' },
  { num: 4, layer: 1, clusterCode: '03', title: 'Arsitektur Persyaratan Dasar Tata Ruang (KKPR/KKPRL) & Bangunan (PBG/SLF)', publishedSlug: 'arsitektur-tata-ruang-kkpr-pbg-slf-konstruksi' },
  { num: 5, layer: 1, clusterCode: '04', title: 'Reformasi Sektor Perindustrian Pasca-Permenperin 37/2025 & SIINas', publishedSlug: 'reformasi-perindustrian-permenperin-37-2025-dan-siinas' },
  { num: 6, layer: 1, clusterCode: '05', title: 'Sistem Integrasi Persetujuan Lingkungan di Amdalnet & Pengelolaan B3', publishedSlug: 'sistem-integrasi-persetujuan-lingkungan-amdalnet-dan-b3' },
  { num: 7, layer: 1, clusterCode: '06', title: 'Peta Kepatuhan Produk Konsumen: BPOM, Alkes, Halal 2028, SNI & K3L', publishedSlug: 'peta-kepatuhan-produk-konsumen-bpom-alkes-halal-sni-k3l' },
  { num: 8, layer: 1, clusterCode: '07', title: 'Regulasi Distribusi Perdagangan, Metrologi Legal & Perlindungan HAKI', publishedSlug: 'regulasi-perdagangan-metrologi-legal-ekraf-dan-haki' },
  { num: 9, layer: 1, clusterCode: '08', title: 'Tata Kelola Ekonomi Digital: PSE Komdigi, Postel/DJID & Geospasial', publishedSlug: 'tata-kelola-ekonomi-digital-pse-komdigi-postel-geospasial' },
  { num: 10, layer: 1, clusterCode: '09', title: 'Kepatuhan Ketenagakerjaan, Riksa Uji K3 Pabrik & Imigrasi TKA (UU 27/2026)', publishedSlug: 'kepatuhan-ketenagakerjaan-riksa-uji-k3-dan-imigrasi-tka' },
  { num: 11, layer: 1, clusterCode: '10', title: 'Perizinan Berbasis Risiko Sektor Sumber Daya Alam, Karantina & Pariwisata', publishedSlug: 'perizinan-sektor-pertanian-kehutanan-kelautan-pariwisata' },
  { num: 12, layer: 1, clusterCode: '11', title: 'Regulasi Sektor Strategis: Pertambangan ESDM, Radiasi BAPETEN & Logistik Maritim', publishedSlug: 'regulasi-sektor-strategis-esdm-bapeten-transportasi' },
  { num: 13, layer: 1, clusterCode: '12', title: 'Tata Kelola Sektor Khusus: Lembaga Vokasi (LPK), BUJP Polri & Koperasi', publishedSlug: 'tata-kelola-sektor-khusus-lpk-bujp-koperasi' },
  { num: 14, layer: 1, clusterCode: '13', title: 'Ekosistem Perizinan di Luar OSS (OJK, BI, Bappebti), TP Doc & PP PDP 33/2026', publishedSlug: 'ekosistem-luar-oss-ojk-bi-bappebti-tp-doc-dan-pp-pdp' },

  // Lapisan 2 (44 Artikel Subjek Tunggal A-to-Z)
  { num: 15, layer: 2, clusterCode: '00', title: 'Fiktif Positif & SLA Perizinan PP 28/2025', publishedSlug: 'fiktif-positif-sla-dan-sanksi-pasal-355-pp-28-2025' },
  { num: 16, layer: 2, clusterCode: '00', title: 'Mekanisme Pengawasan & Sanksi Administratif Pasal 355', publishedSlug: 'fiktif-positif-sla-dan-sanksi-pasal-355-pp-28-2025' },
  { num: 17, layer: 2, clusterCode: '01', title: 'API-U vs API-P, Persetujuan Impor (PI) & Kewajiban Lapor Tanggal 15 Permendag 18/2026', publishedSlug: 'bedah-tuntas-izin-impor-api-pi-insw' },
  { num: 18, layer: 2, clusterCode: '01', title: 'Persetujuan Impor (PI) Kehutanan, TPT, Besi Baja, Hortikultura & Ban', publishedSlug: 'persetujuan-impor-pi-kehutanan-tpt-baja-hortikultura-ban' },
  { num: 19, layer: 2, clusterCode: '01', title: 'Impor Mesin Bekas (BMTB) Permendag 24/2025 jo. 23/2026', publishedSlug: 'impor-mesin-bekas-bmtb-permendag-24-2025-23-2026' },
  { num: 20, layer: 2, clusterCode: '01', title: 'Neraca Komoditas (Sinas NK) & Kuota Tahunan', publishedSlug: 'neraca-komoditas-sinas-nk-dan-kuota-impor' },
  { num: 21, layer: 2, clusterCode: '01', title: 'Fasilitas Kepabeanan Fiskal (Kawasan Berikat, PLB, KITE)', publishedSlug: 'fasilitas-kepabeanan-fiskal-kb-plb-kite-dan-mita-aeo' },
  { num: 22, layer: 2, clusterCode: '01', title: 'Fasilitas Non-Fiskal (MITA & AEO) dan Koreksi Mandiri PMK 89/2026', publishedSlug: 'fasilitas-kepabeanan-fiskal-kb-plb-kite-dan-mita-aeo' },
  { num: 23, layer: 2, clusterCode: '01', title: 'PKSI, e-SKA/COO & Strategi Pra-Audit H-5', publishedSlug: 'pksi-eska-coo-lhvki-dan-pra-audit-h5' },
  { num: 24, layer: 2, clusterCode: '02', title: 'Pemisahan Modal Disetor Rp2,5M vs Investasi >Rp10M PT PMA', publishedSlug: 'pemisahan-modal-disetor-dan-investasi-pt-pma' },
  { num: 25, layer: 2, clusterCode: '02', title: 'Fasilitas Masterlist Pembebasan Bea Masuk Mesin BKPM', publishedSlug: 'fasilitas-masterlist-mesin-bkpm-dan-kppa' },
  { num: 26, layer: 2, clusterCode: '02', title: 'KPPA vs PT PMA & Kewajiban Audit Laporan Keuangan', publishedSlug: 'pemisahan-modal-disetor-dan-investasi-pt-pma' },
  { num: 27, layer: 2, clusterCode: '03', title: 'Konfirmasi RDTR vs PKKPR Darat & KKPRL Laut', publishedSlug: 'konfirmasi-rdtr-pkkpr-darat-dan-kkprl-laut' },
  { num: 28, layer: 2, clusterCode: '03', title: 'PBG & SLF SIMBG serta Pengecualian Tenant Gedung Bersama Pasal 13', publishedSlug: 'pbg-slf-simbg-dan-pengecualian-gedung-bersama' },
  { num: 29, layer: 2, clusterCode: '03', title: 'SBUJK Konstruksi, SKK Tenaga Ahli & BUJKA', publishedSlug: 'sbujk-konstruksi-skk-tenaga-ahli-dan-bujka' },
  { num: 30, layer: 2, clusterCode: '04', title: 'Penghapusan IUI Lama & Verifikasi Sertifikat Standar di SIINas', publishedSlug: 'pengecualian-lokasi-di-luar-kawasan-industri' },
  { num: 31, layer: 2, clusterCode: '04', title: '9 Pengecualian Lokasi di Luar Kawasan Industri (SKPBKI & Lampiran III)', publishedSlug: 'pengecualian-lokasi-di-luar-kawasan-industri' },
  { num: 32, layer: 2, clusterCode: '04', title: 'Sertifikasi TKDN Permenperin 35/2025 & Jalur Self-Declare', publishedSlug: 'sertifikasi-tkdn-permenperin-35-2025' },
  { num: 33, layer: 2, clusterCode: '05', title: 'Penapisan AMDAL, UKL-UPL, SPPL & RKL-RPL Rinci', publishedSlug: 'penapisan-amdal-ukl-upl-sppl-rkl-rpl-rinci' },
  { num: 34, layer: 2, clusterCode: '05', title: 'Pemrosesan Paralel 4 Jenis Pertek & Penerbitan SLO', publishedSlug: 'pertek-paralel-slo-dan-rintek-limbah-b3' },
  { num: 35, layer: 2, clusterCode: '05', title: 'Rintek TPS Limbah B3 vs Pertek Pengelolaan B3', publishedSlug: 'pertek-paralel-slo-dan-rintek-limbah-b3' },
  { num: 36, layer: 2, clusterCode: '06', title: 'Registrasi Pangan Olahan (MD/ML) & Kosmetik BPOM Tarif PP 15/2026', publishedSlug: 'registrasi-pangan-olahan-md-ml-dan-kosmetik-bpom-pp-15-2026' },
  { num: 37, layer: 2, clusterCode: '06', title: 'Izin Edar Alkes Kemenkes & Sertifikat Sarana CDAKB/CPAKB', publishedSlug: 'izin-edar-alkes-kemenkes-dan-sertifikat-cdakb-cpakb' },
  { num: 38, layer: 2, clusterCode: '06', title: 'Penahapan Wajib Halal BPJPH PP 40/2026 hingga Oktober 2028', publishedSlug: 'penahapan-wajib-halal-bpjph-pp-40-2026-hingga-2028' },
  { num: 39, layer: 2, clusterCode: '06', title: '132 Produk Wajib SPPT SNI/NPB & 42 Barang K3L Permendag 33/2025', publishedSlug: '132-produk-wajib-sni-npb-dan-42-barang-k3l-permendag-33-2025' },
  { num: 40, layer: 2, clusterCode: '07', title: 'Izin Distributor (STP), Waralaba (STPW) & Tanda Daftar Gudang (TDG)', publishedSlug: 'izin-distributor-stp-waralaba-stpw-dan-tdg-gudang' },
  { num: 41, layer: 2, clusterCode: '07', title: 'Perwakilan Dagang Asing (KP3A & SIUP3A PMSE)', publishedSlug: 'perwakilan-dagang-asing-kp3a-dan-siup3a-pmse' },
  { num: 42, layer: 2, clusterCode: '07', title: 'Pendaftaran Merek DJKI (First-to-File) & Tarif Baru PP 30/2026', publishedSlug: 'izin-distributor-stp-waralaba-stpw-dan-tdg-gudang' },
  { num: 43, layer: 2, clusterCode: '08', title: 'Pendaftaran PSE Lingkup Privat Komdigi & Mitigasi Blokir', publishedSlug: 'pendaftaran-pse-lingkup-privat-komdigi-dan-mitigasi-blokir' },
  { num: 44, layer: 2, clusterCode: '08', title: 'Sertifikasi Perangkat Nirkabel Postel/DJID & Label QR', publishedSlug: 'sertifikasi-perangkat-nirkabel-postel-djid-dan-label-qr' },
  { num: 45, layer: 2, clusterCode: '08', title: 'Izin Penyelenggaraan Jasa Telekomunikasi & Informasi Geospasial', publishedSlug: 'izin-jasa-telekomunikasi-dan-informasi-geospasial-big' },
  { num: 46, layer: 2, clusterCode: '09', title: 'Pengesahan RPTKA via OSS pasca-UU 27/2026 & DKPTKA', publishedSlug: 'pengesahan-rptka-via-oss-uu-27-2026-dan-dkptka' },
  { num: 47, layer: 2, clusterCode: '09', title: 'Alur e-Visa E23/E28 hingga e-ITAS', publishedSlug: 'alur-evisa-e23-e28-hingga-eitas-aktif' },
  { num: 48, layer: 2, clusterCode: '09', title: 'Wajib Lapor Ketenagakerjaan (WLKP) & Suket Layak K3 Alat Berat/Pabrik', publishedSlug: 'wajib-lapor-ketenagakerjaan-wlkp-dan-suket-k3' },
  { num: 49, layer: 2, clusterCode: '10', title: 'Izin Edar Pupuk & Pestisida (PP 7/2026) serta Prosedur Barantin', publishedSlug: 'izin-edar-pupuk-pestisida-pp-7-2026-dan-barantin' },
  { num: 50, layer: 2, clusterCode: '10', title: 'Perizinan Pemanfaatan Ruang Laut P3K & PBPH Kehutanan', publishedSlug: 'ruang-laut-p3k-kehutanan-pbph-dan-usaha-pariwisata' },
  { num: 51, layer: 2, clusterCode: '10', title: 'Sertifikat Standar Usaha Pariwisata Permenpar 6/2025', publishedSlug: 'ruang-laut-p3k-kehutanan-pbph-dan-usaha-pariwisata' },
  { num: 52, layer: 2, clusterCode: '11', title: 'IUP & IUJP Jasa Pertambangan (PP 39/2025 & Permen ESDM 7/2026)', publishedSlug: 'iup-dan-iujp-jasa-pertambangan-pp-39-2025' },
  { num: 53, layer: 2, clusterCode: '11', title: 'Izin Pemanfaatan Sumber Radiasi BAPETEN Medis & Industri', publishedSlug: 'izin-bapeten-medis-dan-industri' },
  { num: 54, layer: 2, clusterCode: '11', title: 'SIUJPT (KBLI 52311), SIUPAL (GT 175) & Izin Angkutan B3 SPIONAM', publishedSlug: 'siujpt-kbli-52311-siupal-gt-175-angkutan-b3' },
  { num: 55, layer: 2, clusterCode: '12', title: 'Pendirian LPK KBLI 78421 vs LKP & Sertifikasi VIN Kemnaker', publishedSlug: 'pendirian-lpk-kbli-78421-vs-lkp-dan-vin-kemnaker' },
  { num: 56, layer: 2, clusterCode: '12', title: 'SIO BUJP KBLI 80110 (BOS Polri) & Koperasi Close Loop vs Open Loop', publishedSlug: 'sio-bujp-kbli-80110-bos-polri-dan-koperasi-close-open-loop' },
  { num: 57, layer: 2, clusterCode: '13', title: 'SPRINT OJK, Paket PJP Bank Indonesia (PBI 10/2025) & Gudang SRG Bappebti', publishedSlug: 'perizinan-sprint-ojk-paket-pjp-bi-dan-gudang-srg-bappebti' },
  { num: 58, layer: 2, clusterCode: '13', title: 'Transfer Pricing (TP Doc PMK 172/2023) & Kepatuhan PP PDP 33/2026 Sebelum Januari 2027', publishedSlug: 'transfer-pricing-tp-doc-pmk-172-2023-dan-pp-pdp-33-2026' },

  // Lapisan 3 (10 Industry Playbook)
  { num: 59, layer: 3, clusterCode: '02', title: 'Playbook Manufaktur PMA: Mendirikan Pabrik Baru PT PMA dari Nol hingga Produksi Komersial', publishedSlug: 'playbook-mendirikan-pabrik-manufaktur-pt-pma' },
  { num: 60, layer: 3, clusterCode: '01', title: 'Playbook Impor & Rantai Pasok: Jalur Impor Komersial China–Indonesia Anti-Demurrage', publishedSlug: 'playbook-impor-rantai-pasok-china-indonesia-anti-demurrage' },
  { num: 61, layer: 3, clusterCode: '06', title: 'Playbook FMCG & F&B Asing: Ekspor Produk Pangan, Minuman & Kosmetik ke Indonesia', publishedSlug: 'playbook-fmcg-fb-asing-bpom-halal-sni-impor' },
  { num: 62, layer: 3, clusterCode: '06', title: 'Playbook Alat Kesehatan: Mendirikan Distributor Alkes PMA & Registrasi Produk Rumah Sakit', publishedSlug: 'playbook-alat-kesehatan-pma-cdakb-regalkes-distribusi' },
  { num: 63, layer: 3, clusterCode: '08', title: 'Playbook Teknologi & SaaS: Ekspansi Platform Digital Asing (PSE, PDP & Pajak Digital)', publishedSlug: 'playbook-teknologi-saas-asing-pse-pdp-rptka' },
  { num: 64, layer: 3, clusterCode: '03', title: 'Playbook Konstruksi & EPC: Kualifikasi BUJKA, SBUJK, Tenaga Ahli Asing & Impor Alat Proyek', publishedSlug: 'playbook-konstruksi-epc-bujka-sbujk-impor-alat-proyek' },
  { num: 65, layer: 3, clusterCode: '11', title: 'Playbook Logistik & Pelayaran: Pendirian Freight Forwarding (SIUJPT) & Pelayaran (SIUPAL)', publishedSlug: 'playbook-logistik-dan-pelayaran-siujpt-siupal-angkutan-b3' },
  { num: 66, layer: 3, clusterCode: '10', title: 'Playbook Pariwisata & Properti: Pengembangan Resor & Hotel PMA di Zona Pesisir/P3K', publishedSlug: 'playbook-pariwisata-dan-properti-resor-p3k-kkprl-dan-lsup' },
  { num: 67, layer: 3, clusterCode: '11', title: 'Playbook Pertambangan & Energi: Kontraktor Jasa Pertambangan (IUJP) & Kepatuhan Lingkungan/B3', publishedSlug: 'playbook-pertambangan-dan-energi-iujp-esdm-lingkungan-dan-b3' },
  { num: 68, layer: 3, clusterCode: '13', title: 'Playbook Fintech & Pembayaran: Strukturisasi Izin di OJK SPRINT & PJP Bank Indonesia', publishedSlug: 'playbook-fintech-dan-pembayaran-ojk-sprint-dan-pjp-bank-indonesia' },
];

export function getArticleBySlug(slug: string): ArticleData | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
