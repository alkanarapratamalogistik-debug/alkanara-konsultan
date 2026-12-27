export interface DecisionOption {
  id: string;
  label: string;
  outcomeTitle: string;
  outcomeText: string;
  isBlocked?: boolean;
  extraSla?: string;
}

export interface SimulationStep {
  num: string;
  shortLabel: string;
  title: string;
  narrative: string;
  portalName: string;
  portalUrl: string;
  regulation: string;
  sla: string;
  redFlag: string;
  checklist: string[];
  decision?: {
    prompt: string;
    options: DecisionOption[];
  };
}

export interface SimulationScenario {
  code: string;
  slug: string;
  isFlagship?: boolean;
  title: string;
  complexity: string;
  totalTime: string;
  isoDuration: string;
  focusSummary: string;
  relatedClusterSlug: string;
  relatedClusterLabel: string;
  steps: SimulationStep[];
}

export const SIMULATIONS: SimulationScenario[] = [
  {
    code: '01',
    slug: 'impor-lartas-dan-bmtb',
    isFlagship: true,
    title: 'Simulasi Impor Komoditas Lartas & Mesin Bekas (BMTB)',
    complexity: 'Tinggi • 5 Tahap Control Tower',
    totalTime: '14–30 Hari Kerja (Pra-Pengapalan hingga SPPB)',
    isoDuration: 'P21D',
    focusSummary:
      'Alur impor hulu-ke-hilir di bawah Permendag No. 16/2025 jo. No. 18/2026, Sinas NK, dan Pra-Audit H-5 agar bebas jalur merah dan demurrage.',
    relatedClusterSlug: 'ekspor-impor-lartas',
    relatedClusterLabel: 'Klaster 01: Ekspor–Impor, Lartas & Kepabeanan',
    steps: [
      {
        num: '01',
        shortLabel: 'Validasi API',
        title: 'Tahap 1 — Validasi Identitas & Status API (OSS-RBA)',
        narrative:
          'Sebelum memesan barang dari pemasok luar negeri, pastikan NIB Anda memiliki status API yang tepat. Sejak Permendag 16/2025, perubahan status API hanya bisa dilakukan satu arah (API-U ke API-P), dan API-U dilarang mengimpor mesin bekas (BMTB).',
        portalName: 'OSS-RBA (BKPM)',
        portalUrl: 'https://oss.go.id/',
        regulation: 'Permendag 16/2025 jo. 18/2026 • PP 28/2025',
        sla: '1–3 Hari Kerja (Verifikasi KBLI 2025 & KSWP)',
        redFlag:
          'API-U (Importir Umum/Dagang) dilarang mengimpor Barang Modal Dalam Keadaan Tidak Baru (BMTB/Mesin Bekas). Gunakan API-P sebagai pengguna langsung.',
        checklist: [
          'NIB aktif dengan kode KBLI 2025 sesuai komoditas',
          'Status API-P atau API-U terverifikasi di OSS-RBA',
          'Konfirmasi Status Wajib Pajak (KSWP) valid di Coretax DJP',
        ],
        decision: {
          prompt: 'Pilih status Angka Pengenal Importir (API) perusahaan Anda:',
          options: [
            {
              id: 'api-p',
              label: 'API-P (Produsen / Pengguna Langsung)',
              outcomeTitle: 'Jalur Sah untuk Mesin Bekas (BMTB) & Bahan Baku',
              outcomeText:
                'Memenuhi syarat pengajuan Pertek Kemenperin dan Persetujuan Impor (PI) BMTB maupun bahan baku industri sendiri.',
              extraSla: 'Siap lanjut ke penentuan HS Code & PKSI',
            },
            {
              id: 'api-u',
              label: 'API-U (Importir Umum / Dagang)',
              outcomeTitle: 'Peringatan Blokir Regulasi BMTB',
              outcomeText:
                'API-U hanya diizinkan mengimpor barang baru untuk diperdagangkan. Permohonan PI mesin bekas (BMTB) dengan API-U akan ditolak otomatis.',
              isBlocked: true,
              extraSla: 'Wajib konversi ke API-P (perubahan satu arah) jika ingin impor BMTB',
            },
          ],
        },
      },
      {
        num: '02',
        shortLabel: 'HS Code & PKSI',
        title: 'Tahap 2 — Penetapan HS Code 8 Digit & PKSI (CEISA / INSW)',
        narrative:
          'Kesalahan menentukan HS Code menyumbang hingga 40% keterlambatan di pelabuhan. Untuk barang industri baru atau spesifikasi kompleks, ajukan Penetapan Klasifikasi Barang Sebelum Impor (PKSI) agar tidak terjadi selisih tarif dan notul bea masuk.',
        portalName: 'Portal INSW / SINSW',
        portalUrl: 'https://www.insw.go.id/',
        regulation: 'BTKI 2022/2026 • Ketentuan PKSI DJBC',
        sla: '1 Hari (Cek Lartas INSW) • 30 Hari (PKSI DJBC)',
        redFlag:
          'Jangan mengandalkan HS Code perkiraan dari supplier luar negeri; perbedaan 1 digit BTKI bisa mengubah status non-Lartas menjadi wajib PI & LS.',
        checklist: [
          'Daftar HS Code BTKI 8 digit tervalidasi di INSW',
          'Spesifikasi teknis, katalog, dan brosur mesin/produk',
          'Surat PKSI dari DJBC (bila spesifikasi kompleks)',
        ],
      },
      {
        num: '03',
        shortLabel: 'Pertek & Sinas NK',
        title: 'Tahap 3 — Pertek Kemenperin & Kuota Neraca Komoditas',
        narrative:
          'Berdasarkan Pasal 135 PP 28/2025, izin impor bukanlah PB-UMKU di OSS. Komoditas strategis seperti besi baja, TPT, ban, dan BMTB wajib mengantongi Pertimbangan Teknis (Pertek) di SIINas atau mengajukan Rencana Kebutuhan di Sinas NK sebelum izin terbit.',
        portalName: 'SIINas Kemenperin & Sinas NK',
        portalUrl: 'https://siinas.kemenperin.go.id/',
        regulation: 'PP 28/2025 Pasal 135 • Permenperin Sektoral',
        sla: '5–14 Hari Kerja (Verifikasi Pertek & Kuota NK)',
        redFlag:
          'Jangan menandatangani jadwal pengapalan (shipment) sebelum kuota Sinas NK dan Pertek disetujui, karena barang yang terlanjur dikirim tanpa PI berisiko re-ekspor atau pemusnahan.',
        checklist: [
          'Akun SIINas aktif & laporan triwulan terakhir patuh',
          'Rencana Kebutuhan tahunan di Sinas NK (untuk komoditas wajib NK)',
          'Pertimbangan Teknis (Pertek) Kemenperin terbit elektronik',
        ],
      },
      {
        num: '04',
        shortLabel: 'PI & Surveyor (LS)',
        title: 'Tahap 4 — Penerbitan Persetujuan Impor (PI) & Laporan Surveyor',
        narrative:
          'Setelah Pertek masuk secara elektronik ke SINSW–INATRADE, Persetujuan Impor (PI) terbit. Khusus BMTB dan komoditas wajib verifikasi teknis (TPT, besi baja, ban), wajib dilakukan pemeriksaan fisik oleh Surveyor di negara muat (LS) sebelum kapal berangkat.',
        portalName: 'INATRADE Kemendag & SINSW',
        portalUrl: 'https://inatrade.kemendag.go.id/',
        regulation: 'Permendag No. 18/2026 (Relaksasi LS)',
        sla: '3–5 Hari Kerja (PI) • 5–7 Hari (Verifikasi LS Negara Muat)',
        redFlag:
          'Untuk BMTB, usia mesin dihitung dari nameplate fisik, bukan tahun invoice. Per Permendag 18/2026, LS tetap dapat diterbitkan apabila kapal sudah tiba di pelabuhan tujuan sebelum masa berlaku PI berakhir.',
        checklist: [
          'Persetujuan Impor (PI) aktif di INATRADE & terhubung SINSW',
          'Foto nameplate fisik mesin (usia sesuai batas regulasi)',
          'Laporan Surveyor (LS) dari KSO Sucofindo/Surveyor Indonesia di negara muat',
        ],
      },
      {
        num: '05',
        shortLabel: 'Pra-Audit H-5 & PIB',
        title: 'Tahap 5 — Pra-Audit H-5, PIB & Laporan Realisasi Tanggal 15',
        narrative:
          'Lima hari sebelum kapal sandar (H-5), seluruh dokumen (Invoice, Packing List, B/L, Form E/COO, LS, PI) diaudit sebelum penarikan PIB di CEISA 4.0 agar SPPB rilis di jalur hijau. Setelah barang keluar, importir wajib lapor realisasi impor maksimal tanggal 15 bulan berikutnya.',
        portalName: 'CEISA 4.0 & INATRADE',
        portalUrl: 'https://www.insw.go.id/',
        regulation: 'Permendag 18/2026 • PMK No. 89/2026',
        sla: 'H-5 Pra-Audit • Lapor Realisasi Maks. Tanggal 15',
        redFlag:
          'Di bawah Permendag 18/2026, keterlambatan lapor tanggal 15 langsung memicu pembekuan izin komoditas yang sama walaupun masa berlaku PI sebelumnya sudah kedaluwarsa. Gunakan Voluntary Declaration/Payment (PMK 89/2026) bila ada koreksi.',
        checklist: [
          'Audit kesesuaian Invoice, Packing List, B/L, COO/Form E, LS & PI (H-5)',
          'Penarikan PIB & pembayaran e-Billing MPN G3 (0% markup)',
          'SPPB terbit & jadwal laporan realisasi tanggal 15 bulan berikutnya tercatat',
        ],
      },
    ],
  },
  {
    code: '02',
    slug: 'pendirian-pt-pma-dan-pabrik',
    title: 'Simulasi Pendirian PT PMA & Setup Pabrik Baru (Hulu ke Hilir)',
    complexity: 'Tinggi • 5 Tahap Control Tower',
    totalTime: '3–6 Bulan (Akta hingga SIINas & SLF)',
    isoDuration: 'P120D',
    focusSummary:
      'Urutan legalitas investor asing dari akta notaris hingga pabrik siap produksi di bawah PP 28/2025, Permeninves 5/2025 jo. 7/2026, dan Permenperin 37/2025.',
    relatedClusterSlug: 'pendirian-pt-pma-modal',
    relatedClusterLabel: 'Klaster 02: Pendirian PT PMA & Penanaman Modal',
    steps: [
      {
        num: '01',
        shortLabel: 'Akta & Modal PMA',
        title: 'Tahap 1 — Struktur Saham, KBLI 2025 & Akta Notaris (AHU Online)',
        narrative:
          'PT PMA wajib memiliki minimal 2 pemegang saham, khusus untuk skala usaha besar, dan dilarang keras menggunakan perjanjian nominee. Pastikan kode usaha menggunakan KBLI 2025 serta daftarkan NPWP badan melalui portal Coretax DJP.',
        portalName: 'AHU Online & Coretax DJP',
        portalUrl: 'https://oss.go.id/',
        regulation: 'Permeninves/BKPM 5/2025 jo. 7/2026 (Pasal 26)',
        sla: '3–7 Hari Kerja (Akta, SK Kemenkum & NPWP Coretax)',
        redFlag:
          'Modal ditempatkan dan disetor minimal Rp2,5 miliar per perusahaan (mengendap 12 bulan), tetapi komitmen rencana investasi tetap wajib >Rp10 miliar per KBLI 5 digit per lokasi di luar tanah & bangunan.',
        checklist: [
          'Minimal 2 pemegang saham (tanpa perjanjian nominee)',
          'Kode usaha KBLI 2025 5 digit (Peraturan BPS 7/2025)',
          'Modal disetor min. Rp2,5M + rencana investasi >Rp10M/KBLI/lokasi',
        ],
      },
      {
        num: '02',
        shortLabel: 'Lokasi & KKPR',
        title: 'Tahap 2 — Penapisan Lokasi: Kawasan Industri vs Pengecualian & KKPR',
        narrative:
          'Untuk proyek manufaktur, hukum Indonesia mewajibkan pabrik berlokasi di dalam Kawasan Industri. Pengecualian di luar kawasan hanya diberikan jika memenuhi 9 kriteria Permenperin 37/2025 (termasuk 142 entri KBLI bahan baku/lokasi khusus di Lampiran III).',
        portalName: 'OSS-RBA & Gistaru',
        portalUrl: 'https://oss.go.id/id/informasi/persyaratan-dasar',
        regulation: 'Permenperin 37/2025 • PP 28/2025',
        sla: '1 Hari (KKPR RDTR) • 25 Hari Kerja (PKKPR Non-RDTR, Fiktif Positif)',
        redFlag:
          'Jangan membeli atau menyewa lahan pabrik di luar Kawasan Industri sebelum lulus penapisan 9 kriteria pengecualian Permenperin 37/2025 dan validasi RDTR.',
        checklist: [
          'Bukti penguasaan lahan/sewa & koordinat poligon SHP',
          'Surat keterangan pengelola Kawasan Industri atau bukti 9 kriteria pengecualian',
          'Konfirmasi KKPR atau PKKPR terbit dari OSS-RBA',
        ],
        decision: {
          prompt: 'Pilih lokasi rencana pabrik PT PMA Anda:',
          options: [
            {
              id: 'dalam-ki',
              label: 'Di Dalam Kawasan Industri',
              outcomeTitle: 'Jalur Cepat (Fast-Track KKPR & RKL-RPL Rinci)',
              outcomeText:
                'Memenuhi syarat wajib lokasi industri dan cukup menyusun RKL-RPL Rinci yang disahkan pengelola kawasan melalui Amdalnet.',
              extraSla: 'Memangkas waktu persetujuan lingkungan secara signifikan',
            },
            {
              id: 'luar-ki',
              label: 'Di Luar Kawasan Industri',
              outcomeTitle: 'Wajib Lolos Penapisan 9 Kriteria Permenperin 37/2025',
              outcomeText:
                'Harus membuktikan kriteria pengecualian (mis. KBLI Lampiran III bahan baku/lokasi khusus atau industri menengah non-AMDAL) sebelum PKKPR terbit.',
              extraSla: 'Penapisan tata ruang & PKKPR 25 hari kerja',
            },
          ],
        },
      },
      {
        num: '03',
        shortLabel: 'Amdalnet & Pertek',
        title: 'Tahap 3 — Persetujuan Lingkungan & Pertek Paralel (Amdalnet)',
        narrative:
          'Sejak PP 28/2025, Pertek Air Limbah, Emisi, dan Andalalin dapat diproses paralel dengan UKL-UPL atau AMDAL di Amdalnet—sedangkan penyimpanan limbah B3 produksi sendiri cukup menyusun Rintek TPS B3 tanpa Pertek.',
        portalName: 'Amdalnet KLH/BPLH',
        portalUrl: 'https://amdalnet.menlhk.go.id/',
        regulation: 'PP No. 28/2025 • PTSP KLH/BPLH',
        sla: '14–90 Hari Kerja (RKL-RPL Rinci / UKL-UPL / AMDAL paralel)',
        redFlag:
          'Pabrik yang hanya menyimpan sementara limbah B3 hasil produksinya sendiri tidak perlu mengurus Pertek maupun SLO Limbah B3; cukup Rintek TPS B3.',
        checklist: [
          'Penapisan SPPL / UKL-UPL (PKPLH) / AMDAL (SKKL) / RKL-RPL Rinci',
          'Pengajuan paralel Pertek Air Limbah, Emisi & Andalalin (jika wajib)',
          'Dokumen Rintek TPS Limbah B3 terintegrasi',
        ],
      },
      {
        num: '04',
        shortLabel: 'PBG & Masterlist',
        title: 'Tahap 4 — Konstruksi (PBG SIMBG) & Fasilitas Impor Mesin (Masterlist)',
        narrative:
          'Sebelum membangun atau merenovasi pabrik, wajib terbit PBG melalui SIMBG. Pada fase konstruksi inilah Anda dapat mengajukan fasilitas Masterlist BKPM melalui OSS untuk pembebasan bea masuk impor mesin dan peralatan produksi baru.',
        portalName: 'SIMBG & Subsistem Fasilitas OSS',
        portalUrl: 'https://simbg.pu.go.id/',
        regulation: 'PP 28/2025 • Panduan Masterlist BKPM',
        sla: '28 Hari Kerja (PBG) • 14 Hari Kerja (Masterlist Mesin Baru)',
        redFlag:
          'Fasilitas pembebasan bea masuk Masterlist BKPM hanya berlaku untuk mesin dan peralatan baru yang diimpor pada fase konstruksi/pengembangan, bukan mesin bekas.',
        checklist: [
          'Persetujuan Bangunan Gedung (PBG) terbit di SIMBG',
          'Daftar mesin baru (Masterlist BKPM) disetujui sebelum pengapalan',
          'Pemenuhan K3 konstruksi',
        ],
      },
      {
        num: '05',
        shortLabel: 'SIINas, SLF & LKPM',
        title: 'Tahap 5 — Verifikasi SIINas, SLF & Pelaporan Berkelanjutan',
        narrative:
          'IUI lama sudah dicabut oleh Permenperin 37/2025. Pabrik baru wajib memiliki akun SIINas, memperoleh SLF bangunan, memverifikasi Sertifikat Standar/Izin (batas perbaikan maks. 2 kali @10 hari kerja), serta melaporkan LKPM & SIINas setiap triwulan.',
        portalName: 'SIINas, SIMBG & LKPM OSS',
        portalUrl: 'https://siinas.kemenperin.go.id/',
        regulation: 'Permenperin 37/2025 Pasal 13 & 21 • LKPM OSS',
        sla: '10 Hari Kerja/Siklus Verifikasi • Lapor Triwulan',
        redFlag:
          'Batas perbaikan berkas verifikasi SIINas maksimal 2 kali @10 hari kerja, dan pabrik yang tidak berkegiatan selama 3 tahun berturut-turut dapat dicabut izinnya (Pasal 21).',
        checklist: [
          'Sertifikat Laik Fungsi (SLF) terbit di SIMBG',
          'Akun SIINas aktif & Sertifikat Standar/Izin terverifikasi',
          'Jadwal pelaporan LKPM triwulan (sinkron Coretax) & laporan SIINas aktif',
        ],
      },
    ],
  },
  {
    code: '03',
    slug: 'izin-edar-bpom-halal-sni',
    title: 'Simulasi Izin Edar Produk Konsumen (Merek, BPOM, Halal & SNI)',
    complexity: 'Menengah–Tinggi • 5 Tahap Control Tower',
    totalTime: '1–4 Bulan (Merek hingga Izin Edar & NPB)',
    isoDuration: 'P60D',
    focusSummary:
      'Urutan wajib bagi eksportir atau produsen pangan, kosmetik, alat kesehatan, dan barang wajib SNI agar produk tidak gagal edar.',
    relatedClusterSlug: 'bpom-alkes-halal-sni',
    relatedClusterLabel: 'Klaster 06: Kesehatan, BPOM, Halal, SNI Wajib & K3L',
    steps: [
      {
        num: '01',
        shortLabel: 'Merek DJKI',
        title: 'Tahap 1 — Prioritas Pendaftaran Merek (First-to-File) di DJKI',
        narrative:
          'Kesalahan tersering pemilik merek asing maupun lokal adalah mengurus BPOM atau SPPT SNI sebelum mendaftarkan merek di DJKI. Indonesia menganut sistem first-to-file: siapa cepat mendaftar, dialah pemilik sahnya.',
        portalName: 'e-Merek DJKI',
        portalUrl: 'https://www.dgip.go.id/menu-utama/merek/biaya',
        regulation: 'PP No. 30 Tahun 2026 (Tarif PNBP Merek)',
        sla: '1 Hari (Bukti Penerimaan Permohonan) • ~9 Bulan (Sertifikat)',
        redFlag:
          'Tarif PNBP merek per PP 30/2026 (berlaku Agt 2026) sebesar Rp2,8 juta/kelas (umum) dan Rp500 ribu/kelas (UMK). Bukti permohonan merek wajib ada sebelum mengurus SNI atau waralaba.',
        checklist: [
          'Penelusuran kemiripan merek di Pangkalan Data DJKI',
          'Penentuan kelas barang/jasa (Nice Classification)',
          'Bukti permohonan/sertifikat merek DJKI terbit',
        ],
      },
      {
        num: '02',
        shortLabel: 'Sarana Produksi',
        title: 'Tahap 2 — Sertifikasi Sarana Produksi / Distribusi',
        narrative:
          'Sebelum produk didaftarkan untuk nomor izin edar, sarana pabrik atau gudang importir harus terverifikasi sesuai standar cara produksi atau distribusi yang baik.',
        portalName: 'e-BPOM / Regalkes Kemenkes',
        portalUrl: 'https://regalkes.kemkes.go.id/',
        regulation: 'CPPOB / GMP • CDAKB / CPAKB Kemenkes',
        sla: '14–30 Hari Kerja (Audit Sarana)',
        redFlag:
          'Jangan mendaftarkan Nomor Izin Edar (NIE) Alkes di Regalkes sebelum mengantongi sertifikat CDAKB (distributor) atau CPAKB (produsen).',
        checklist: [
          'Denah fasilitas & SOP sanitasi/distribusi',
          'Sertifikat CPPOB/GMP atau CDAKB/CPAKB terbit',
        ],
        decision: {
          prompt: 'Pilih kategori produk yang akan diedarkan:',
          options: [
            {
              id: 'pangan-kosmetik',
              label: 'Pangan Olahan / Kosmetik (BPOM)',
              outcomeTitle: 'Audit Sarana CPPOB / GMP & Balai POM',
              outcomeText:
                'Memerlukan rekomendasi sarana dari Balai POM setempat atau dokumen GMP/CFS terlegalisasi Apostille untuk produk impor.',
              extraSla: 'Lanjut ke registrasi e-BPOM MD/ML',
            },
            {
              id: 'alkes-pkrt',
              label: 'Alat Kesehatan / PKRT (Kemenkes)',
              outcomeTitle: 'Wajib Sertifikat CDAKB / CPAKB Terlebih Dahulu',
              outcomeText:
                'Permohonan NIE Alat Kesehatan Kelas A–D di Regalkes hanya dapat diproses setelah sertifikat CDAKB/CPAKB terbit.',
              extraSla: 'Lanjut ke registrasi Regalkes Kemenkes',
            },
          ],
        },
      },
      {
        num: '03',
        shortLabel: 'e-BPOM / Regalkes',
        title: 'Tahap 3 — Registrasi Izin Edar Produk (e-BPOM / Regalkes)',
        narrative:
          'Ajukan registrasi produk pangan olahan MD/ML (berlaku 5 tahun; PNBP per PP 15/2026 Rp200 ribu–Rp3 juta/item, gratis Rp0 untuk UMK) atau notifikasi kosmetik. Untuk barang impor, setiap pengapalan wajib disertai SKI di e-BPOM.',
        portalName: 'e-BPOM & Regalkes',
        portalUrl: 'https://regalkes.kemkes.go.id/',
        regulation: 'PP No. 15 Tahun 2026 (PNBP BPOM)',
        sla: '15–45 Hari Kerja (Evaluasi Izin Edar)',
        redFlag:
          'Setiap pengapalan produk impor BPOM wajib memiliki Surat Keterangan Impor (SKI) per shipment sebelum barang tiba di pelabuhan.',
        checklist: [
          'Formula komposisi, hasil uji lab, dan rancangan label Bahasa Indonesia',
          'Nomor Izin Edar (NIE) MD/ML atau Notifikasi Kosmetik terbit',
          'Pengajuan SKI e-BPOM untuk setiap pengapalan impor',
        ],
      },
      {
        num: '04',
        shortLabel: 'Halal BPJPH',
        title: 'Tahap 4 — Kepatuhan Wajib Halal (SIHALAL BPJPH & PP 40/2026)',
        narrative:
          'Periksa kategori produk Anda terhadap penyesuaian tenggat wajib halal berdasarkan PP No. 40 Tahun 2026. Produk makanan/minuman non-UMK dalam negeri wajib bersertifikat halal, sementara kategori UMK, impor, kosmetik, suplemen, dan barang gunaan mendapat penyesuaian hingga Oktober 2028.',
        portalName: 'SIHALAL BPJPH',
        portalUrl: 'https://www.ekon.go.id/publikasi/detail/7161/pemerintah-sesuaikan-masa-penahapan-kewajiban-bersertifikat-halal-dengan-memperhatikan-kesiapan-ekosistem-dan-pemangku-kepentingan',
        regulation: 'PP No. 40 Tahun 2026 (Perubahan PP 42/2024)',
        sla: '21–45 Hari Kerja (Audit LPH & Fatwa / Registrasi LN)',
        redFlag:
          'Sertifikat halal luar negeri dari lembaga halal mitra (HCB) tidak otomatis berlaku di Indonesia—wajib diregistrasikan ulang di sistem SIHALAL BPJPH.',
        checklist: [
          'Penentuan jalur Self-Declare (UMK) atau Reguler (LPH)',
          'Dokumen Sistem Jaminan Produk Halal (SJPH)',
          'Sertifikat Halal BPJPH atau Nomor Registrasi Halal LN terbit',
        ],
      },
      {
        num: '05',
        shortLabel: 'SNI, NPB & K3L',
        title: 'Tahap 5 — SPPT SNI Wajib, NPB & Registrasi K3L (Permendag 33/2025)',
        narrative:
          'Jika produk termasuk dalam 132 produk wajib SNI (ban, baja, mainan, kabel, elektronik rumah tangga), wajib melewati audit LSPro terakreditasi KAN dan mengurus NPB di OSS (SLA 3 hari kerja). Untuk 42 barang K3L, wajib registrasi nomor K3L sebelum barang beredar.',
        portalName: 'Ditjen PKTN Kemendag & OSS',
        portalUrl: 'https://ditjenpktn.kemendag.go.id/secara-berkala/2023-08-22-direktorat-standardisasi-dan-pengendalian-mutu-ufaa0/pnpb',
        regulation: 'Permendag No. 33/2025 • 132 SNI Wajib & 42 K3L',
        sla: '3 Hari Kerja (NPB setelah SPPT SNI terbit)',
        redFlag:
          'Barang wajib SNI yang diimpor tanpa Nomor Pendaftaran Barang (NPB) tidak akan mendapat persetujuan pengeluaran di CEISA 4.0.',
        checklist: [
          'Audit pabrik (dalam/luar negeri) & uji lab LSPro terakreditasi KAN',
          'SPPT SNI & NPB terbit melalui OSS-RBA',
          'Registrasi nomor K3L (bila masuk daftar 42 barang K3L)',
        ],
      },
    ],
  },
  {
    code: '04',
    slug: 'visa-kerja-tka-dan-k3',
    title: 'Simulasi Pengurusan TKA (RPTKA, e-Visa & e-ITAS) dan K3 Pabrik',
    complexity: 'Menengah • 5 Tahap Control Tower',
    totalTime: '14–30 Hari Kerja',
    isoDuration: 'P21D',
    focusSummary:
      'Perubahan pengajuan RPTKA ke sistem OSS (November 2026), UU No. 27/2026, perbedaan Visa Kerja vs Investor, dan riksa uji alat berat pabrik.',
    relatedClusterSlug: 'ketenagakerjaan-k3-visa-tka',
    relatedClusterLabel: 'Klaster 09: Ketenagakerjaan, SLO K3 & Imigrasi TKA',
    steps: [
      {
        num: '01',
        shortLabel: 'WLKP & Pendamping',
        title: 'Tahap 1 — Kepatuhan Awal Perusahaan (WLKP & TKI Pendamping)',
        narrative:
          'Sebelum mempekerjakan tenaga kerja asing maupun lokal, perusahaan wajib melapor Wajib Lapor Ketenagakerjaan di Perusahaan (WLKP) di SIAPkerja/OSS serta menunjuk Tenaga Kerja Indonesia Pendamping untuk program alih pengetahuan.',
        portalName: 'SIAPkerja & OSS-RBA',
        portalUrl: 'https://oss.go.id/',
        regulation: 'UU No. 27 Tahun 2026 • Peraturan Perusahaan',
        sla: '1–3 Hari Kerja (Pelaporan WLKP)',
        redFlag:
          'Pengajuan RPTKA akan tertahan otomatis apabila status WLKP perusahaan tidak aktif atau belum diperbarui pada periode Desember.',
        checklist: [
          'Bukti lapor WLKP aktif di SIAPkerja/OSS',
          'Surat penunjukan Tenaga Kerja Indonesia Pendamping',
          'Peraturan Perusahaan disahkan (jika pekerja ≥10 orang)',
        ],
      },
      {
        num: '02',
        shortLabel: 'RPTKA via OSS',
        title: 'Tahap 2 — Pengajuan RPTKA via OSS & Pembayaran DKPTKA',
        narrative:
          'Sejak 23 November 2026, pengesahan RPTKA berpindah ke sistem OSS di bawah payung UU No. 27 Tahun 2026. Setelah RPTKA disetujui, perusahaan wajib melunasi DKPTKA sebesar US$100 per posisi per bulan di muka.',
        portalName: 'OSS-RBA (Integrasi RPTKA)',
        portalUrl: 'https://oss.go.id/',
        regulation: 'UU No. 27 Tahun 2026 (Berlaku 23 Nov 2026)',
        sla: '4–7 Hari Kerja (Pengesahan RPTKA)',
        redFlag:
          'Pastikan jabatan TKA sesuai dengan struktur organisasi dan tidak termasuk dalam daftar jabatan tertutup bagi tenaga kerja asing.',
        checklist: [
          'Draf RPTKA & kontrak kerja TKA terunggah di OSS',
          'Pembayaran billing DKPTKA US$100/posisi/bulan',
          'Pengesahan RPTKA terbit elektronik',
        ],
      },
      {
        num: '03',
        shortLabel: 'e-Visa E23 vs E28',
        title: 'Tahap 3 — Pilihan Visa: Pekerja (e-Visa E23) vs Investor (e-Visa E28)',
        narrative:
          'Pemilihan indeks visa menentukan kewajiban RPTKA dan syarat kepemilikan saham pribadi bagi pemegang saham maupun direksi asing di PT PMA.',
        portalName: 'Molina Imigrasi',
        portalUrl: 'https://oss.go.id/',
        regulation: 'Aturan Keimigrasian & Permeninves 5/2025',
        sla: '5–7 Hari Kerja (Penerbitan e-Visa)',
        redFlag:
          'Jebakan klasik PT PMA: meskipun modal disetor perusahaan turun menjadi Rp2,5 miliar, syarat bebas RPTKA untuk Investor KITAS (E28) tetap mewajibkan kepemilikan saham pribadi minimal Rp10 miliar.',
        checklist: [
          'Paspor berlaku minimal 18 bulan',
          'RPTKA terbit (untuk E23) atau bukti saham ≥Rp10M (untuk E28 bebas RPTKA)',
        ],
        decision: {
          prompt: 'Pilih profil pemohon visa asing di perusahaan Anda:',
          options: [
            {
              id: 'e23-kerja',
              label: 'Direktur / Ahli Teknik (e-Visa Kerja E23)',
              outcomeTitle: 'Wajib RPTKA & DKPTKA US$100/bulan',
              outcomeText:
                'Cocok untuk tenaga ahli teknik pabrik maupun direksi dengan kepemilikan saham di bawah Rp10 miliar.',
              extraSla: 'Diproses setelah RPTKA & DKPTKA lunas',
            },
            {
              id: 'e28-investor',
              label: 'Pemegang Saham Investor (e-Visa E28)',
              outcomeTitle: 'Bebas RPTKA Hanya Jika Saham Pribadi ≥Rp10 Miliar',
              outcomeText:
                'Jika saham pribadi di akta & AHU kurang dari Rp10 miliar, investor tidak bisa bebas RPTKA dan wajib beralih ke skema E23.',
              isBlocked: true,
              extraSla: 'Cek nilai kepemilikan saham di Akta & SK AHU',
            },
          ],
        },
      },
      {
        num: '04',
        shortLabel: 'e-ITAS & Lapor',
        title: 'Tahap 4 — Penerbitan e-ITAS & Pelaporan Keberadaan TKA',
        narrative:
          'Setelah RPTKA dan DKPTKA tervalidasi melalui integrasi API Kemenaker–Imigrasi, e-Visa terbit. Setibanya di Indonesia dan melakukan biometrik di kantor imigrasi, terbit e-ITAS (izin tinggal elektronik pengganti kartu fisik).',
        portalName: 'Molina Imigrasi & Dukcapil',
        portalUrl: 'https://oss.go.id/',
        regulation: 'UU Keimigrasian',
        sla: '3–7 Hari Kerja (Pasca-Kedatangan & Biometrik)',
        redFlag:
          'Jangan lupa mengurus SKTT (Surat Keterangan Tempat Tinggal) di Dukcapil dan pelaporan keberadaan TKA setelah e-ITAS terbit.',
        checklist: [
          'e-Visa E23/E28 digunakan masuk wilayah Indonesia',
          'Foto & biometrik di kantor imigrasi domisili',
          'e-ITAS & SKTT diterbitkan',
        ],
      },
      {
        num: '05',
        shortLabel: 'Suket K3 Alat',
        title: 'Tahap 5 — Kepatuhan K3 Alat Produksi & Alat Berat (Suket K3 / SIA)',
        narrative:
          'Untuk operasional pabrik atau proyek yang memakai forklift, crane, excavator, boiler, atau bejana tekan, wajib dilakukan pemeriksaan oleh PJK3 bersertifikat hingga terbit Surat Keterangan Memenuhi Syarat K3 (Suket K3 / SIA) dari Disnaker Provinsi.',
        portalName: 'Teman K3 & Disnaker Provinsi',
        portalUrl: 'https://oss.go.id/',
        regulation: 'Permenaker 8/2020 • 38/2016 • 11/2026',
        sla: '7–14 Hari Kerja (Riksa Uji PJK3 & Terbit Suket K3)',
        redFlag:
          'Operator forklift/crane juga wajib memiliki SIO (Surat Izin Operator) aktif, bukan hanya sertifikat kelayakan alatnya.',
        checklist: [
          'Pemeriksaan & pengujian teknis oleh PJK3 bersertifikat',
          'Suket K3 / SIA Alat Berat & Mesin terbit dari Disnaker Provinsi',
          'SIO Operator aktif',
        ],
      },
    ],
  },
  {
    code: '05',
    slug: 'digital-pse-postel-pdp',
    title: 'Simulasi Kepatuhan Digital, Perangkat Nirkabel & UU PDP',
    complexity: 'Menengah • 4 Tahap Control Tower',
    totalTime: '2–6 Minggu',
    isoDuration: 'P30D',
    focusSummary:
      'Panduan bagi perusahaan teknologi, e-commerce, dan importir perangkat elektronik agar aman dari pemutusan akses Komdigi dan sanksi UU PDP.',
    relatedClusterSlug: 'digital-pse-postel-geospasial',
    relatedClusterLabel: 'Klaster 08: Digital, PSE Komdigi, Postel & Geospasial',
    steps: [
      {
        num: '01',
        shortLabel: 'KBLI Digital',
        title: 'Tahap 1 — Penentuan KBLI Digital & NIB (OSS-RBA)',
        narrative:
          'Pastikan KBLI portal web, aplikasi mobile, atau perdagangan perangkat telekomunikasi telah tercantum di NIB dengan kode KBLI 2025 yang tepat.',
        portalName: 'OSS-RBA (BKPM)',
        portalUrl: 'https://oss.go.id/',
        regulation: 'PP 28/2025 • KBLI 2025',
        sla: '1–2 Hari Kerja',
        redFlag:
          'Platform e-commerce / marketplace wajib menggunakan KBLI portal web komersial (63122) yang memiliki persyaratan khusus PB-UMKU dan TDPSE.',
        checklist: [
          'NIB aktif dengan KBLI digital/perdagangan elektronik',
          'Struktur entitas PT Lokal / PT PMA atau KP3A PMSE valid',
        ],
      },
      {
        num: '02',
        shortLabel: 'TDPSE Komdigi',
        title: 'Tahap 2 — Pendaftaran PSE Lingkup Privat (TDPSE Komdigi)',
        narrative:
          'Platform digital domestik maupun asing yang melayani pasar Indonesia wajib mendaftar PSE Lingkup Privat via OSS–Komdigi (gratis). Website dan aplikasi mobile yang berdiri terpisah harus memiliki pendaftaran masing-masing.',
        portalName: 'PSE Komdigi',
        portalUrl: 'https://pse.komdigi.go.id/panduan',
        regulation: 'PP 28/2025 • Panduan PSE Komdigi',
        sla: '1–3 Hari Kerja (TDPSE Terbit)',
        redFlag:
          'Kelalaian mendaftarkan setiap sistem elektronik (web dan app terpisah) berisiko pemutusan akses langsung (blocking) tanpa peringatan bertahap.',
        checklist: [
          'Daftar sistem elektronik terpisah untuk website dan aplikasi mobile',
          'Tanda Daftar PSE (TDPSE) terbit untuk seluruh platform aktif',
        ],
      },
      {
        num: '03',
        shortLabel: 'Postel / DJID',
        title: 'Tahap 3 — Sertifikasi Perangkat Telekomunikasi / Nirkabel (Postel DJID)',
        narrative:
          'Setiap perangkat nirkabel yang diimpor atau diproduksi wajib lulus 7 langkah sertifikasi Postel (DJID) sesuai Permenkominfo 3/2024: uji lab terakreditasi, verifikasi berkas (1 hari kerja), pembayaran PNBP (mulai Rp12 juta), hingga unggah foto Label QR.',
        portalName: 'DJID / Postel Komdigi',
        portalUrl: 'https://pse.komdigi.go.id/panduan',
        regulation: 'Permenkominfo No. 3 Tahun 2024',
        sla: '1 Hari (Verifikasi Berkas) • 14–21 Hari (Uji Lab & Sertifikat)',
        redFlag:
          'Pemegang sertifikat Postel/DJID wajib mengunggah foto bukti penempelan Label QR pada perangkat paling lambat 30 hari kerja sejak sertifikat terbit.',
        checklist: [
          'Laporan hasil uji (LHU) lab dalam/luar negeri terakreditasi',
          'Sertifikat Postel/DJID terbit (berlaku impor 3 tahun)',
          'Unggah foto Label QR maksimal 30 hari kerja pasca-terbit',
        ],
        decision: {
          prompt: 'Apakah perangkat elektronik memiliki fitur Bluetooth / Wi-Fi / Seluler?',
          options: [
            {
              id: 'wireless',
              label: 'Ya — Memiliki Fitur Nirkabel / RF',
              outcomeTitle: 'Wajib 7 Langkah Sertifikasi Postel/DJID',
              outcomeText:
                'Wajib lulus uji spektrum/EMC, membayar PNBP mulai Rp12 juta, memiliki sertifikat DJID sebelum impor, dan melaporkan Label QR dalam 30 hari kerja.',
              extraSla: 'Berlaku untuk impor selama 3 tahun',
            },
            {
              id: 'non-wireless',
              label: 'Tidak — Non-Nirkabel (Kabel / Pasif)',
              outcomeTitle: 'Bebas Postel, Cek Kewajiban SNI & K3L',
              outcomeText:
                'Tidak memerlukan sertifikat Postel/DJID, namun tetap periksa apakah masuk daftar 132 SNI Wajib atau 42 barang K3L.',
              extraSla: 'Cek daftar Lartas HS Code di INSW',
            },
          ],
        },
      },
      {
        num: '04',
        shortLabel: 'UU PDP 33/2026',
        title: 'Tahap 4 — Kepatuhan Perlindungan Data Pribadi (PP PDP No. 33/2026)',
        narrative:
          'Menjelang berakhirnya masa transisi 16 Januari 2027, Pengendali Data Pribadi wajib melakukan Penilaian Dampak Pelindungan Data (DPIA), menunjuk DPO independen untuk pemrosesan skala besar, serta menyiapkan mekanisme transfer data lintas negara.',
        portalName: 'Kepatuhan Internal & Lembaga PDP',
        portalUrl: 'https://peraturan.go.id/id/pp-no-28-tahun-2025',
        regulation: 'PP PDP No. 33 Tahun 2026 (Transisi s.d. 16 Jan 2027)',
        sla: '2–4 Minggu (Audit DPIA & Kontrak Prosesor)',
        redFlag:
          'Denda administratif pelanggaran UU PDP dapat mencapai hingga 2% dari pendapatan tahunan, serta kewajiban notifikasi insiden kebocoran data 3×24 jam.',
        checklist: [
          'Penyusunan Data Protection Impact Assessment (DPIA)',
          'Penunjukan Data Protection Officer (DPO) independen',
          'Pembaruan Data Processing Agreement (DPA) & transfer lintas negara',
        ],
      },
    ],
  },
  {
    code: '06',
    slug: 'sektor-khusus-dan-luar-oss',
    title: 'Simulasi Sektor Khusus (Transportasi, ESDM/Bapeten & Keuangan Luar OSS)',
    complexity: 'Tinggi • Multi-Otoritas',
    totalTime: '1–4 Bulan (Sesuai Otoritas Sektoral)',
    isoDuration: 'P60D',
    focusSummary:
      'Perbedaan alur izin sektor berisiko tinggi (SIUJPT, Angkutan B3, ESDM, BAPETEN) dan 4 sektor keuangan/komoditi di luar OSS (OJK, BI, Bappebti).',
    relatedClusterSlug: 'sektor-keuangan-pajak-pdp',
    relatedClusterLabel: 'Klaster 13: Sektor Luar OSS (OJK, BI & Bappebti)',
    steps: [
      {
        num: '01',
        shortLabel: 'Fondasi NIB',
        title: 'Tahap 1 — Penerbitan Identitas Dasar NIB di OSS-RBA',
        narrative:
          'Seluruh pelaku usaha—termasuk perbankan, fintech, freight forwarding, pertambangan, dan fasilitas radiasi—tetap memulai dari penerbitan NIB di OSS-RBA dengan kode KBLI 2025 yang tepat.',
        portalName: 'OSS-RBA (BKPM)',
        portalUrl: 'https://oss.go.id/',
        regulation: 'PP No. 28 Tahun 2025',
        sla: '1–2 Hari Kerja',
        redFlag:
          'NIB untuk sektor keuangan (OJK, BI, Bappebti) bukan izin operasional; perusahaan dilarang menghimpun dana atau bertransaksi komersial sebelum izin otoritas sektoral terbit.',
        checklist: [
          'Akta pendirian & SK Kemenkum sesuai bidang khusus',
          'NIB terbit dari OSS-RBA sebagai identitas dasar',
        ],
      },
      {
        num: '02',
        shortLabel: 'Jalur Otoritas',
        title: 'Tahap 2 — Pemilihan Jalur Otoritas Khusus (Transportasi, ESDM, atau Luar OSS)',
        narrative:
          'Setelah NIB terbit, proses perizinan bercabang menuju portal teknis kementerian atau otoritas independen di luar sistem OSS.',
        portalName: 'SPRINT OJK / Bank Indonesia / Bappebti / Kemenhub / BALIS',
        portalUrl: 'https://ojk.go.id/id/berita-dan-kegiatan/siaran-pers/Pages/Peresmian-dan-Sosialisasi-Implementasi-SPRINT-SIJINGGA.aspx',
        regulation: 'PM 1/2026 • PP 39/2025 • PBI 10/2025 • Perbappebti 2/2026',
        sla: '30–90 Hari Kerja',
        redFlag:
          'Setiap jalur memiliki syarat modal dasar, jaminan lingkungan, atau paket aktivitas yang berbeda dan tidak bisa saling menggantikan.',
        checklist: [
          'Penentuan jalur otoritas yang tepat sesuai KBLI 2025',
          'Pemenuhan modal disetor / jaminan / sertifikasi teknis khusus',
        ],
        decision: {
          prompt: 'Pilih jalur sektor khusus yang akan Anda jalankan:',
          options: [
            {
              id: 'jalur-a-transport',
              label: 'Jalur A: Transportasi SIUJPT (KBLI 52311) & Angkutan B3',
              outcomeTitle: 'Syarat Baru Permenhub PM 1/2026 & SPIONAM',
              outcomeText:
                'SIUJPT beralih ke KBLI 52311: modal dasar Rp1,2M, sewa kantor min. 2 tahun, ISO 9001, tenaga ahli bersertifikat, dan wajib joint venture bagi PMA. Angkutan B3 wajib rekomendasi KLH/BPLH (dana jaminan min. Rp5M) sebelum KPS di SPIONAM.',
              extraSla: 'Estimasi 30–45 hari kerja',
            },
            {
              id: 'jalur-b-esdm-bapeten',
              label: 'Jalur B: Jasa Tambang ESDM & Radiasi BAPETEN',
              outcomeTitle: 'IUJP (PP 39/2025) & BALIS 2.5 (1–3 Bulan)',
              outcomeText:
                'Jasa pelaksanaan tambang wajib IUJP (konsultasi cukup Sertifikat Standar). Alat radiasi medis/NDT industri wajib izin BAPETEN (BALIS 2.5) dengan perhitungan shielding & Petugas Proteksi Radiasi (PPR).',
              extraSla: 'Estimasi 1–3 bulan',
            },
            {
              id: 'jalur-c-luar-oss',
              label: 'Jalur C: Keuangan OJK, Bank Indonesia & Bappebti (Luar OSS)',
              outcomeTitle: 'Portal SPRINT OJK, PBI 10/2025 BI & Perbappebti 2/2026',
              outcomeText:
                'Fintech/keuangan/Koperasi Open Loop diproses di SPRINT OJK; sistem pembayaran (PJP) mengikuti Paket Aktivitas 1A/1B/2/3 di Bank Indonesia; perdagangan berjangka & Resi Gudang tunduk pada Bappebti (wajib 6 standar SNI gudang).',
              extraSla: 'Estimasi 60–120 hari kerja',
            },
          ],
        },
      },
      {
        num: '03',
        shortLabel: 'Otorisasi & Audit',
        title: 'Tahap 3 — Terbit Izin Otoritas Khusus & Kepatuhan Pelaporan Berkala',
        narrative:
          'Setelah verifikasi teknis, fit-and-proper test, atau audit lapangan selesai, otoritas menerbitkan izin operasional resmi. Perusahaan wajib menjaga kepatuhan pelaporan berkala (OJK/BI/MODI/BALIS/SPIONAM) serta audit pajak/TP Doc.',
        portalName: 'Portal Pengawasan Sektoral Terkait',
        portalUrl: 'https://www.bi.go.id/id/fungsi-utama/sistem-pembayaran/perizinan/default.aspx',
        regulation: 'Kepatuhan Sektoral & PMK 172/2023 (TP Doc)',
        sla: 'Berkelanjutan (Bulanan / Triwulanan)',
        redFlag:
          'Perubahan pemegang saham, direksi, atau paket aktivitas pada izin OJK dan Bank Indonesia wajib dilaporkan dan mendapat persetujuan sebelum efektif.',
        checklist: [
          'Izin operasional sektoral resmi terbit di luar/terintegrasi OSS',
          'Sistem pelaporan kepatuhan berkala & TP Doc (jika transaksi afiliasi) aktif',
        ],
      },
    ],
  },
];

export function getSimulationBySlug(slug: string): SimulationScenario | undefined {
  return SIMULATIONS.find((s) => s.slug === slug);
}
