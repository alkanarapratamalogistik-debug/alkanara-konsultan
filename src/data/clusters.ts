import type { Locale } from '@/lib/i18n';

export interface AuthorityLink {
  label: string;
  url: string;
  portalType: 'government' | 'ecosystem';
}

export interface GeoQA {
  question: string;
  answer: string;
}

export interface ClusterData {
  code: string;
  slug: string;
  isFlagship?: boolean;
  layerTag: string;
  portals: string[];
  regulations: string[];
  title: Record<Locale, string>;
  shortDesc: string;
  coreService: string;
  technicalPoints: string;
  qaList: GeoQA[];
  officialLinks: AuthorityLink[];
  ecosystemLinks: AuthorityLink[];
  simulationSlug: string;
  simulationLabel: string;
  relatedSlugs: string[];
}

export const CLUSTERS: ClusterData[] = [
  {
    code: '00',
    slug: 'regulasi-oss-kbli-2025',
    layerTag: 'Lapisan 1–4 • Fondasi PP 28/2025',
    portals: ['OSS-RBA', 'AHU Online'],
    regulations: ['PP No. 28/2025', 'Permeninves 5/2025 jo. 7/2026', 'Peraturan BPS No. 7/2025'],
    title: {
      id: 'Fondasi Regulasi, KBLI 2025 & OSS-RBA',
      en: 'Regulatory Foundation, KBLI 2025 & OSS-RBA',
      zh: '监管基础、KBLI 2025 与 OSS-RBA',
      ar: 'الأساس التنظيمي و KBLI 2025 ونظام OSS-RBA',
      ja: '規制基盤・KBLI 2025・OSS-RBA',
      ko: '규제 기반·KBLI 2025 및 OSS-RBA',
      vi: 'Nền tảng Pháp lý, KBLI 2025 & OSS-RBA',
      es: 'Base Regulatoria, KBLI 2025 y OSS-RBA',
      pt: 'Base Regulatória, KBLI 2025 e OSS-RBA',
    },
    shortDesc: 'Kerangka 4 tingkat risiko PP 28/2025, transisi wajib KBLI 2025 (22 kategori A–V), dan fiktif positif.',
    coreService:
      'Pendampingan penyesuaian legalitas usaha terhadap PP No. 28 Tahun 2025 (pengganti PP 5/2021), peraturan pelaksana Permeninves/BKPM No. 5/2025 jo. No. 7/2026, dan transisi wajib KBLI 2025 (Peraturan BPS No. 7/2025 dengan 22 kategori A–V).',
    technicalPoints:
      'Pemetaan 4 tingkat risiko (Rendah, Menengah Rendah, Menengah Tinggi, Tinggi), pemanfaatan 3 subsistem baru OSS (Persyaratan Dasar, Fasilitas Penanaman Modal, Kemitraan), pemantauan batas waktu (SLA) serta mekanisme fiktif positif (Pasal 225), dan mitigasi sanksi administratif pengawasan (Pasal 355).',
    qaList: [
      {
        question: 'Apa perbedaan utama PP 28/2025 dibanding PP 5/2021?',
        answer:
          'PP 28/2025 memperjelas urutan 4 lapisan perizinan (Persyaratan Dasar, PB, PB-UMKU, dan izin transaksional), menetapkan kepastian batas waktu (SLA) beserta mekanisme fiktif positif di Pasal 225, serta memperluas cakupan OSS menjadi 22 sektor PBBR.',
      },
      {
        question: 'Kapan KBLI 2025 wajib digunakan di OSS dan AHU Online?',
        answer:
          'Penyesuaian KBLI 2025 (Peraturan BPS 7/2025) berlaku wajib di sistem OSS dan Ditjen AHU mulai pertengahan 2026 sehingga seluruh pendirian badan usaha baru dan perubahan KBLI harus mengikuti pengkodean terbaru.',
      },
    ],
    officialLinks: [
      { label: 'Sistem OSS-RBA (BKPM)', url: 'https://oss.go.id/', portalType: 'government' },
      {
        label: 'Pengumuman Penyesuaian KBLI 2025 (BKPM)',
        url: 'https://bkpm.go.id/id/info/pengumuman/seb-kementerian-investasi-dan-hilirisasi-kepala-bkpm-tentang-implementasi-penyesuaian-kbli',
        portalType: 'government',
      },
      { label: 'PP No. 28 Tahun 2025 (Peraturan.go.id)', url: 'https://peraturan.go.id/id/pp-no-28-tahun-2025', portalType: 'government' },
    ],
    ecosystemLinks: [
      { label: 'Program Audit Biaya 3-Lapis (ALCOP)', url: 'https://alkanaralogistik.com/alcop/', portalType: 'ecosystem' },
    ],
    simulationSlug: 'pendirian-pt-pma-dan-pabrik',
    simulationLabel: 'Simulasi Pendirian PT PMA & OSS-RBA',
    relatedSlugs: ['ekspor-impor-lartas', 'pendirian-pt-pma-modal', 'tata-ruang-pbg-slf-konstruksi'],
  },
  {
    code: '01',
    slug: 'ekspor-impor-lartas',
    isFlagship: true,
    layerTag: 'Lapisan 4 • Flagship Transaksional & Kepabeanan',
    portals: ['SINSW', 'Sinas NK', 'INATRADE', 'CEISA 4.0'],
    regulations: ['PP 28/2025 Pasal 135', 'Permendag 16/2025 jo. 18/2026', 'PMK No. 89/2026'],
    title: {
      id: 'Ekspor–Impor, Lartas, PI & Kepabeanan',
      en: 'Import–Export, Lartas, PI & Customs Compliance',
      zh: '进出口、受限商品 (Lartas)、进口配额 (PI) 与海关合规',
      ar: 'الاستيراد والتصدير، القيود الجمركية، موافقات PI والتخليص',
      ja: '輸出入・Lartas規制・輸入承認 (PI)・通関監査',
      ko: '수출입·Lartas 규제·수입승인 (PI)·통관 컴플라이언스',
      vi: 'Xuất nhập khẩu, Hàng hạn chế Lartas, Hạn ngạch PI & Hải quan',
      es: 'Importación–Exportación, Lartas, PI y Cumplimiento Aduanero',
      pt: 'Importação–Exportação, Lartas, PI e Conformidade Aduaneira',
    },
    shortDesc: 'API-U/API-P, 6 jenis Persetujuan Impor (PI), PE, Sinas NK, PKSI, COO/e-SKA, KB/KITE/AEO, dan Pra-Audit H-5.',
    coreService:
      'Layanan spesialis Alkanara Konsultan sejak 2015 yang mencakup pengurusan 6 jenis Persetujuan Impor (PI) (Kehutanan, TPT, Besi Baja, BMTB/Mesin Bekas, Hortikultura, dan Ban), Persetujuan Ekspor (PE), pengajuan kuota Neraca Komoditas (Sinas NK), Penetapan Klasifikasi Barang Sebelum Impor (PKSI), COO / e-SKA, LHVKI/LHVIU, serta integrasi fasilitas kepabeanan (Kawasan Berikat, KITE, MITA/AEO) dan Pra-Audit H-5.',
    technicalPoints:
      'Mengacu pada Permendag No. 16/2025 jo. No. 18/2026 dan PMK No. 89/2026, perubahan status API hanya satu arah (API-U ke API-P), laporan realisasi wajib tiap tanggal 15, dan koreksi pemberitahuan impor dilakukan lewat Voluntary Declaration/Payment.',
    qaList: [
      {
        question: 'Mengapa Izin Impor (PI/PE) dan Neraca Komoditas tidak ada di menu PB-UMKU OSS?',
        answer:
          'Berdasarkan Pasal 135 ayat (2) dan (3) PP 28/2025, perizinan ekspor, impor, lartas, dan neraca komoditas dikecualikan dari kategori PB-UMKU dan diproses melalui portal SINSW–INATRADE serta Sinas NK.',
      },
      {
        question: 'Apa konsekuensi telat lapor realisasi impor tanggal 15 menurut Permendag 18/2026?',
        answer:
          'Keterlambatan penyampaian laporan realisasi impor setiap tanggal 15 bulan berikutnya memicu pembekuan izin impor komoditas yang sama, meskipun masa berlaku PI sebelumnya sudah kedaluwarsa.',
      },
    ],
    officialLinks: [
      { label: 'Portal Indonesia National Single Window (INSW)', url: 'https://www.insw.go.id/', portalType: 'government' },
      { label: 'Portal INATRADE Kemendag', url: 'https://inatrade.kemendag.go.id/', portalType: 'government' },
      { label: 'Portal SIINas Kemenperin', url: 'https://siinas.kemenperin.go.id/', portalType: 'government' },
    ],
    ecosystemLinks: [
      { label: 'Eksekusi PPJK Resmi & Pra-Audit H-5 Tanjung Priok', url: 'https://alkanaralogistik.com/layanan/ppjk-izin-pi-lartas/', portalType: 'ecosystem' },
      { label: 'Cek Direktori 16.500+ HS Code & Status Lartas', url: 'https://alkanaralogistik.com/hs-code/', portalType: 'ecosystem' },
      { label: 'Kalkulator PPh 22 Impor & Simulasi Form E', url: 'https://alkanaralogistik.com/market-pulse/', portalType: 'ecosystem' },
      { label: 'Perbandingan Fasilitas Kawasan Berikat, KITE & MITA', url: 'https://alkanaralogistik.com/kepatuhan/fasilitas-kepabeanan/', portalType: 'ecosystem' },
    ],
    simulationSlug: 'impor-lartas-dan-bmtb',
    simulationLabel: 'Simulasi Impor Lartas & Mesin Bekas (BMTB)',
    relatedSlugs: ['regulasi-oss-kbli-2025', 'perindustrian-siinas-tkdn', 'bpom-alkes-halal-sni'],
  },
  {
    code: '02',
    slug: 'pendirian-pt-pma-modal',
    layerTag: 'Lapisan 2 • Sektor Penanaman Modal',
    portals: ['AHU Online', 'OSS-RBA', 'Coretax DJP'],
    regulations: ['Permeninves/BKPM 5/2025 jo. 7/2026', 'PP 28/2025'],
    title: {
      id: 'Pendirian PT PMA, Badan Usaha & Penanaman Modal',
      en: 'PT PMA Incorporation, Legal Entities & Investment',
      zh: '外商投资公司设立 (PT PMA)、企业实体与投资合规',
      ar: 'تأسيس شركة برأس مال أجنبي (PT PMA) والكيانات القانونية',
      ja: '外資系企業 (PT PMA) 設立・法人登記・投資報告',
      ko: '외자법인 (PT PMA) 설립·법인등기 및 투자 컴플라이언스',
      vi: 'Thành lập công ty vốn nước ngoài (PT PMA) & Đầu tư',
      es: 'Constitución de empresa PT PMA e Inversión Extranjera',
      pt: 'Abertura de empresa PT PMA e Investimento Estrangeiro',
    },
    shortDesc: 'Pendirian PT PMA, PT Lokal, CV, KPPA, struktur modal Rp2,5M vs >Rp10M, Masterlist BKPM, dan LKPM.',
    coreService:
      'Pendirian PT Lokal, PT PMA, CV, Yayasan, KPPA/Kantor Perwakilan, pengurusan fasilitas pembebasan bea masuk mesin (Masterlist BKPM), serta kepatuhan pelaporan LKPM triwulanan/semesteran.',
    technicalPoints:
      'Mengacu pada Permeninves/BKPM No. 5/2025 jo. No. 7/2026 (Pasal 26), terdapat pemisahan tegas antara modal ditempatkan dan disetor minimal Rp2,5 miliar per perseroan (mengendap minimal 12 bulan) dengan nilai investasi total lebih dari Rp10 miliar per KBLI 5 digit per lokasi proyek di luar tanah dan bangunan. Data LKPM kini disilangkan dengan pelaporan pajak di Coretax DJP.',
    qaList: [
      {
        question: 'Berapa syarat modal minimum pendirian PT PMA di Indonesia saat ini?',
        answer:
          'Modal ditempatkan dan disetor PT PMA minimal sebesar Rp2,5 miliar per perusahaan (mengendap 12 bulan), sementara total rencana investasi tetap harus lebih dari Rp10 miliar per KBLI 5 digit per lokasi proyek di luar tanah dan bangunan.',
      },
      {
        question: 'Apakah modal disetor Rp2,5 miliar otomatis memenuhi syarat Investor KITAS (E28)?',
        answer:
          'Tidak. Meskipun modal disetor perusahaan minimal Rp2,5 miliar, pengajuan bebas RPTKA untuk Investor KITAS (E28) tetap mensyaratkan kepemilikan saham pribadi investor minimal Rp10 miliar.',
      },
    ],
    officialLinks: [
      { label: 'Panduan Resmi LKPM OSS-RBA', url: 'https://oss.go.id/id/panduan/635970086345c7d71a8144b2', portalType: 'government' },
      {
        label: 'Panduan Masterlist Mesin Impor Baru (BKPM)',
        url: 'https://s3.oss.go.id/oss/cms/ID---Panduan-Masterlist-Mesin-Impor-Baru-IKN-9300094390d26607afa8f82f2a3f1719.pdf',
        portalType: 'government',
      },
    ],
    ecosystemLinks: [
      { label: 'Layanan Terpadu Pengiriman Mesin & Setup Pabrik PMA', url: 'https://alkanaralogistik.com/layanan/pma-factory-setup/', portalType: 'ecosystem' },
    ],
    simulationSlug: 'pendirian-pt-pma-dan-pabrik',
    simulationLabel: 'Simulasi Pendirian PT PMA & Setup Pabrik',
    relatedSlugs: ['regulasi-oss-kbli-2025', 'tata-ruang-pbg-slf-konstruksi', 'ketenagakerjaan-k3-visa-tka', 'sektor-keuangan-pajak-pdp'],
  },
  {
    code: '03',
    slug: 'tata-ruang-pbg-slf-konstruksi',
    layerTag: 'Lapisan 1 & 2 • Tata Ruang & PUPR',
    portals: ['OSS-RBA', 'SIMBG', 'Gistaru', 'LPJK/LSBU'],
    regulations: ['PP 28/2025 Pasal 13', 'SE BKPM 1.S/2026'],
    title: {
      id: 'Tata Ruang, Bangunan Gedung & Jasa Konstruksi',
      en: 'Spatial Planning (KKPR), Building (PBG/SLF) & Construction',
      zh: '空间规划 (KKPR)、建筑批准 (PBG/SLF) 与工程建设许可',
      ar: 'التخطيط المكاني (KKPR)، تراخيص البناء (PBG/SLF) والإنشاءات',
      ja: '空間計画 (KKPR)・建築許可 (PBG/SLF)・建設業認証',
      ko: '공간계획 (KKPR)·건축인허가 (PBG/SLF) 및 건설업',
      vi: 'Quy hoạch không gian (KKPR), Xây dựng (PBG/SLF) & SBUJK',
      es: 'Ordenación Territorial (KKPR), Edificación (PBG/SLF) y Construcción',
      pt: 'Ordenamento Territorial (KKPR), Construção (PBG/SLF) e Obras',
    },
    shortDesc: 'KKPR Darat & KKPRL Laut, PBG & SLF SIMBG, relaksasi gedung bersama Pasal 13, serta SBUJK/SKK/BUJKA.',
    coreService:
      'Pengurusan KKPR Darat (Konfirmasi RDTR & PKKPR), KKPRL Laut, PBG (Persetujuan Bangunan Gedung), SLF (Sertifikat Laik Fungsi), kajian Andalalin, serta sertifikasi usaha konstruksi SBUJK, SKK, dan perwakilan BUJKA.',
    technicalPoints:
      'Memanfaatkan relaksasi Pasal 13 PP 28/2025 (pengecualian syarat dasar berulang bagi tenant di gedung/kompleks bersama), pernyataan mandiri usaha mikro (SE BKPM 1.S/2026), pengajuan PBG/SLF melalui SIMBG, dan pemenuhan syarat LSBU/LPJK (PJTBU/PJSKBU, SIMPK, SMKK, SMAP) untuk SBUJK.',
    qaList: [
      {
        question: 'Berapa batas waktu (SLA) penerbitan KKPR Darat dan KKPRL Laut di PP 28/2025?',
        answer:
          'Konfirmasi KKPR untuk wilayah yang sudah memiliki RDTR terbit otomatis (1 hari), Persetujuan KKPR (PKKPR) non-RDTR memiliki SLA 25 hari kerja (PKKPR kondisi tertentu 5 hari), dan KKPRL Laut memiliki SLA 31 hari dengan mekanisme fiktif positif.',
      },
      {
        question: 'Apakah penyewa kantor atau ruko di gedung bersama wajib mengurus PBG dan SLF sendiri?',
        answer:
          'Tidak, sesuai Pasal 13 PP 28/2025, pelaku usaha perdagangan atau jasa di gedung/kompleks bersama yang pengelolanya sudah memiliki KKPR, PL, PBG, dan SLF dapat langsung melanjutkan permohonan PB/PB-UMKU tanpa mengulang persyaratan dasar tersebut.',
      },
    ],
    officialLinks: [
      { label: 'Sistem Informasi Manajemen Bangunan Gedung (SIMBG)', url: 'https://simbg.pu.go.id/', portalType: 'government' },
      { label: 'Daftar Persyaratan Dasar OSS-RBA', url: 'https://oss.go.id/id/informasi/persyaratan-dasar', portalType: 'government' },
    ],
    ecosystemLinks: [],
    simulationSlug: 'pendirian-pt-pma-dan-pabrik',
    simulationLabel: 'Simulasi Setup Pabrik & Bangunan (SIMBG)',
    relatedSlugs: ['regulasi-oss-kbli-2025', 'perindustrian-siinas-tkdn', 'lingkungan-amdal-limbah-b3'],
  },
  {
    code: '04',
    slug: 'perindustrian-siinas-tkdn',
    layerTag: 'Lapisan 2 & 3 • Sektor Perindustrian',
    portals: ['OSS-RBA', 'SIINas'],
    regulations: ['Permenperin No. 37/2025', 'Permenperin 13/2025', 'Permenperin 35/2025'],
    title: {
      id: 'Perindustrian, SIINas, Kawasan Industri & TKDN',
      en: 'Industrial Licensing, SIINas, Industrial Estates & TKDN',
      zh: '工业许可、SIINas 系统、工业园区与本地化率 (TKDN)',
      ar: 'التراخيص الصناعية، نظام SIINas، المناطق الصناعية و TKDN',
      ja: '産業許認可・SIINas・工業団地例外・国産化率 (TKDN)',
      ko: '산업 인허가·SIINas·산업단지·국산화율 (TKDN)',
      vi: 'Giấy phép Công nghiệp, SIINas, Khu công nghiệp & TKDN',
      es: 'Licencias Industriales, SIINas, Parques Industriales y TKDN',
      pt: 'Licenciamento Industrial, SIINas, Zonas Industriais e TKDN',
    },
    shortDesc: 'Legalitas pabrik Permenperin 37/2025 pengganti IUI, akun & laporan SIINas, pengecualian Kawasan Industri, dan TKDN.',
    coreService:
      'Pengurusan legalitas pabrik sesuai Permenperin No. 37 Tahun 2025 (pengganti IUI lama), pendaftaran akun dan pelaporan triwulanan SIINas (Permenperin 13/2025), pengajuan pengecualian lokasi di luar Kawasan Industri, Pertek industri, VKI/LHVKI, serta sertifikasi TKDN (Permenperin 35/2025).',
    technicalPoints:
      'Perbaikan berkas verifikasi di SIINas maksimal 2 kali dengan batas masing-masing 10 hari kerja; satu lini produksi terintegrasi dengan beberapa KBLI dapat digabung dalam satu berkas berdasarkan risiko tertinggi (Pasal 13). Pabrik yang tidak berkegiatan selama 3 tahun berturut-turut dapat dicabut izinnya (Pasal 21).',
    qaList: [
      {
        question: 'Apakah Izin Usaha Industri (IUI) masih diterbitkan saat ini?',
        answer:
          'Tidak. Permenperin No. 37 Tahun 2025 telah mencabut aturan IUI lama (Permenperin 15/2019 dan 45/2019), sehingga legalitas pabrik kini berbentuk NIB, Sertifikat Standar, atau Izin melalui OSS yang terintegrasi wajib dengan akun SIINas.',
      },
      {
        question: 'Kapan pabrik diizinkan berlokasi di luar Kawasan Industri?',
        answer:
          'Pengecualian lokasi di luar Kawasan Industri diberikan jika memenuhi 9 kriteria Permenperin 37/2025 (seperti industri kecil, menengah non-AMDAL, atau termasuk 142 entri KBLI bahan baku/lokasi khusus di Lampiran III), dengan penapisan dilakukan sebelum PKKPR terbit.',
      },
    ],
    officialLinks: [
      { label: 'JDIH BPK — Permenperin No. 37 Tahun 2025', url: 'https://peraturan.bpk.go.id/Details/333111/permenperin-no-37-tahun-2025', portalType: 'government' },
      { label: 'Portal SIINas Kemenperin', url: 'https://siinas.kemenperin.go.id/', portalType: 'government' },
    ],
    ecosystemLinks: [
      { label: 'Layanan Terpadu Pengiriman Mesin & Setup Pabrik PMA', url: 'https://alkanaralogistik.com/layanan/pma-factory-setup/', portalType: 'ecosystem' },
    ],
    simulationSlug: 'pendirian-pt-pma-dan-pabrik',
    simulationLabel: 'Simulasi Setup Pabrik Manufaktur & SIINas',
    relatedSlugs: ['regulasi-oss-kbli-2025', 'lingkungan-amdal-limbah-b3', 'ekspor-impor-lartas'],
  },
  {
    code: '05',
    slug: 'lingkungan-amdal-limbah-b3',
    layerTag: 'Lapisan 1 & 2 • Lingkungan Hidup',
    portals: ['Amdalnet', 'OSS-RBA'],
    regulations: ['PP No. 28/2025', 'PTSP KLH/BPLH'],
    title: {
      id: 'Lingkungan Hidup, Amdalnet & Limbah B3',
      en: 'Environmental Approvals (AMDAL/UKL-UPL) & B3 Waste',
      zh: '环境审批 (AMDAL/UKL-UPL)、Amdalnet 与危废管理',
      ar: 'الموافقات البيئية (AMDAL/UKL-UPL) وإدارة النفايات الخطرة',
      ja: '環境許認可 (AMDAL/UKL-UPL)・Amdalnet・有害廃棄物',
      ko: '환경영향평가 (AMDAL/UKL-UPL)·Amdalnet 및 지정폐기물',
      vi: 'Phê duyệt Môi trường (AMDAL/UKL-UPL), Amdalnet & Chất thải B3',
      es: 'Aprobaciones Ambientales (AMDAL/UKL-UPL) y Residuos B3',
      pt: 'Licenciamento Ambiental (AMDAL/UKL-UPL) e Resíduos B3',
    },
    shortDesc: 'SPPL, UKL-UPL/PKPLH, AMDAL/SKKL, RKL-RPL Rinci Kawasan Industri, Pertek paralel, SLO, dan Rintek TPS Limbah B3.',
    coreService:
      'Penapisan dan penyusunan Persetujuan Lingkungan (SPPL, UKL-UPL/PKPLH, AMDAL/SKKL, DELH/DPLH, serta RKL-RPL Rinci untuk tenant Kawasan Industri) di Amdalnet, pengurusan paralel Pertek (Air Limbah, Emisi, Pengelolaan Limbah B3, Andalalin) hingga SLO, serta Rintek TPS Limbah B3.',
    technicalPoints:
      'Sejak PP 28/2025, Pertek tidak lagi menjadi penghambat antrean karena dapat diproses paralel dengan dokumen lingkungan; perusahaan yang hanya menyimpan limbah B3 produksinya sendiri cukup menyusun Rintek TPS B3 tanpa perlu Pertek maupun SLO.',
    qaList: [
      {
        question: 'Dokumen lingkungan apa yang dibutuhkan pabrik di dalam Kawasan Industri?',
        answer:
          'Pabrik yang berlokasi di dalam Kawasan Industri yang telah memiliki AMDAL kawasan cukup menyusun RKL-RPL Rinci yang disahkan oleh pengelola kawasan melalui integrasi Amdalnet.',
      },
      {
        question: 'Apakah penyimpanan limbah B3 pabrik sendiri memerlukan Pertek dan SLO?',
        answer:
          'Tidak. Sesuai ketentuan PTSP KLH/BPLH, perusahaan yang hanya melakukan penyimpanan sementara limbah B3 hasil kegiatannya sendiri cukup menyusun Rincian Teknis (Rintek) TPS Limbah B3 yang terintegrasi dalam Persetujuan Lingkungan.',
      },
    ],
    officialLinks: [
      { label: 'Portal Amdalnet KLH/BPLH', url: 'https://amdalnet.menlhk.go.id/', portalType: 'government' },
      { label: 'PTSP KLH/BPLH — Rintek Penyimpanan Limbah B3', url: 'https://pelayananterpadu.kemenlh.go.id/berita/rincian-teknis-penyimpanan-limbah-b3', portalType: 'government' },
    ],
    ecosystemLinks: [],
    simulationSlug: 'pendirian-pt-pma-dan-pabrik',
    simulationLabel: 'Simulasi Persetujuan Lingkungan Paralel',
    relatedSlugs: ['regulasi-oss-kbli-2025', 'perindustrian-siinas-tkdn', 'tata-ruang-pbg-slf-konstruksi'],
  },
  {
    code: '06',
    slug: 'bpom-alkes-halal-sni',
    layerTag: 'Lapisan 3 • Izin Edar & Standar Produk',
    portals: ['e-BPOM', 'Regalkes', 'SIHALAL', 'SIMSTAN', 'OSS-RBA'],
    regulations: ['PP 15/2026', 'PP 40/2026', 'Permendag 33/2025'],
    title: {
      id: 'Kesehatan, BPOM, Halal, SNI Wajib & K3L',
      en: 'Health, BPOM, Halal BPJPH, Mandatory SNI & K3L',
      zh: '医疗器械、BPOM 注册、清真认证 (BPJPH)、强制 SNI 与 K3L',
      ar: 'الصحة، تسجيل BPOM، شهادة الحلال BPJPH، معيار SNI و K3L',
      ja: '医療機器・BPOM登録・BPJPHハラール・強制SNI・K3L',
      ko: '보건·BPOM 등록·BPJPH 할랄·강제 SNI 및 K3L',
      vi: 'Y tế, Đăng ký BPOM, Halal BPJPH, Tiêu chuẩn SNI & K3L',
      es: 'Salud, Registro BPOM, Halal BPJPH, SNI Obligatorio y K3L',
      pt: 'Saúde, Registo BPOM, Halal BPJPH, SNI Obrigatório e K3L',
    },
    shortDesc: 'BPOM MD/ML, Kosmetik, Alkes CDAKB/CPAKB, Halal BPJPH (PP 40/2026), 132 SPPT SNI/NPB, dan 42 barang K3L.',
    coreService:
      'Izin edar pangan olahan (BPOM MD/ML), notifikasi kosmetik & suplemen, SKI/SKE e-BPOM, izin edar Alkes & PKRT Kemenkes (beserta sertifikat sarana CDAKB/CPAKB), sertifikasi Halal BPJPH (SIHALAL), SPPT SNI Wajib & NPB (132 produk), Pengecualian SNI, serta registrasi 42 barang K3L.',
    technicalPoints:
      'Tarif PNBP registrasi pangan BPOM mengikuti PP No. 15/2026 (Rp200 ribu–Rp3 juta/item; gratis Rp0 bagi UMK); tenggat wajib halal disesuaikan oleh PP No. 40 Tahun 2026 hingga Oktober 2028 untuk kategori produk UMK, produk impor makanan/minuman, kosmetik, suplemen, dan barang gunaan.',
    qaList: [
      {
        question: 'Kapan batas akhir kewajiban sertifikat halal untuk produk impor dan kosmetik?',
        answer:
          'Melalui PP No. 40 Tahun 2026 (perubahan PP 42/2024), pemerintah menyesuaikan masa penahapan wajib bersertifikat halal bagi produk makanan/minuman impor, UMK, kosmetik, obat bahan alam, suplemen, dan barang gunaan hingga Oktober 2028.',
      },
      {
        question: 'Apa syarat utama sebelum mendaftarkan izin edar Alat Kesehatan di Regalkes Kemenkes?',
        answer:
          'Perusahaan distributor maupun produsen wajib mengantongi sertifikat pemenuhan cara distribusi/produksi yang baik (CDAKB atau CPAKB) terlebih dahulu sebelum mengajukan Nomor Izin Edar (NIE) Alkes Kelas A–D di Regalkes.',
      },
    ],
    officialLinks: [
      { label: 'Portal Registrasi Alkes Kemenkes (Regalkes)', url: 'https://regalkes.kemkes.go.id/', portalType: 'government' },
      {
        label: 'Kemenko Perekonomian — Penyesuaian Tenggat Halal PP 40/2026',
        url: 'https://www.ekon.go.id/publikasi/detail/7161/pemerintah-sesuaikan-masa-penahapan-kewajiban-bersertifikat-halal-dengan-memperhatikan-kesiapan-ekosistem-dan-pemangku-kepentingan',
        portalType: 'government',
      },
      {
        label: 'Ditjen PKTN Kemendag — Penerbitan NPB (SNI Wajib)',
        url: 'https://ditjenpktn.kemendag.go.id/secara-berkala/2023-08-22-direktorat-standardisasi-dan-pengendalian-mutu-ufaa0/pnpb',
        portalType: 'government',
      },
      {
        label: 'Ditjen PKTN Kemendag — Registrasi Barang K3L',
        url: 'https://ditjenpktn.kemendag.go.id/secara-berkala/2023-08-22-direktorat-standardisasi-dan-pengendalian-mutu-ufaa0/2026-07-09-registrasi-barang-terkait-k3l-1tw7k',
        portalType: 'government',
      },
    ],
    ecosystemLinks: [],
    simulationSlug: 'izin-edar-bpom-halal-sni',
    simulationLabel: 'Simulasi Izin Edar Produk (Merek, BPOM, Halal & SNI)',
    relatedSlugs: ['regulasi-oss-kbli-2025', 'perdagangan-ekraf-haki', 'ekspor-impor-lartas'],
  },
  {
    code: '07',
    slug: 'perdagangan-ekraf-haki',
    layerTag: 'Lapisan 2 & 4 • Perdagangan, Ekraf & DJKI',
    portals: ['OSS-RBA', 'e-Merek DJKI'],
    regulations: ['Permendag No. 33/2025', 'PP No. 30/2026'],
    title: {
      id: 'Perdagangan, Metrologi Legal, Ekraf & HAKI',
      en: 'Trade Licensing, Legal Metrology, Creative Economy & IP (DJKI)',
      zh: '商业贸易、法定计量、创意经济与知识产权 (DJKI)',
      ar: 'التجارة، المقاييس القانونية، الاقتصاد الإبداعي والملكية الفكرية',
      ja: '商業許可・計量法・クリエイティブ産業・知財登録 (DJKI)',
      ko: '상업 인허가·법정계량·창조경제 및 지식재산권 (DJKI)',
      vi: 'Thương mại, Đo lường, Kinh tế sáng tạo & Sở hữu trí tuệ (DJKI)',
      es: 'Comercio, Metrología Legal, Economía Creativa y Propiedad Intelectual',
      pt: 'Comércio, Metrologia Legal, Economia Criativa e Propriedade Intelectual',
    },
    shortDesc: 'STP Distributor, Waralaba STPW, TDG Gudang, SIUP3A/KP3A, Tera Metrologi, Ekraf, dan Merek DJKI.',
    coreService:
      'Perizinan usaha perdagangan (Permendag No. 33 Tahun 2025) mencakup Surat Tanda Pendaftaran Distributor/Agen (STP), Waralaba (STPW), Tanda Daftar Gudang (TDG), SIUP3A untuk Kantor Perwakilan Perusahaan Perdagangan Asing (KP3A Non-PMSE & PMSE), Metrologi Legal (Tera/Tera Ulang), Ekonomi Kreatif, serta pendaftaran Merek/Paten/Desain Industri di e-Merek DJKI.',
    technicalPoints:
      'Indonesia menganut prinsip first-to-file pada merek; tarif PNBP pendaftaran merek per PP No. 30 Tahun 2026 (berlaku Agustus 2026) sebesar Rp2.800.000/kelas (umum) dan Rp500.000/kelas (UMK).',
    qaList: [
      {
        question: 'Mengapa pendaftaran merek di DJKI harus dilakukan sebelum mengurus BPOM atau SNI?',
        answer:
          'Karena Indonesia menerapkan prinsip first-to-file, siapa yang pertama kali mendaftarkan merek di e-Merek DJKI adalah pemilik sahnya, sekaligus menjadi dokumen prasyarat wajib saat mengajukan SNI Wajib maupun perjanjian waralaba (STPW).',
      },
      {
        question: 'Apakah KP3A di bidang perdagangan elektronik (PMSE) wajib memiliki SIUP3A?',
        answer:
          'Ya. Berdasarkan Permeninves/BKPM No. 5/2025, baik KP3A konvensional maupun KP3A PMSE yang memenuhi kriteria transaksi atau kunjungan tertentu wajib mengurus SIUP3A melalui OSS-RBA.',
      },
    ],
    officialLinks: [
      { label: 'Direktorat Jenderal Kekayaan Intelektual (DJKI)', url: 'https://www.dgip.go.id/', portalType: 'government' },
      { label: 'Tarif PNBP Merek DJKI (PP 30/2026)', url: 'https://www.dgip.go.id/menu-utama/merek/biaya', portalType: 'government' },
    ],
    ecosystemLinks: [],
    simulationSlug: 'izin-edar-bpom-halal-sni',
    simulationLabel: 'Simulasi Merek DJKI & Izin Edar Produk',
    relatedSlugs: ['regulasi-oss-kbli-2025', 'bpom-alkes-halal-sni'],
  },
  {
    code: '08',
    slug: 'digital-pse-postel-geospasial',
    layerTag: 'Lapisan 2 & 3 • Digital, Postel & Geospasial',
    portals: ['OSS-RBA', 'PSE Komdigi', 'DJID/Postel', 'BIG'],
    regulations: ['Permenkomdigi 15/2025', 'Permenkominfo 3/2024'],
    title: {
      id: 'Digital, PSE Komdigi, Postel & Geospasial',
      en: 'Digital PSE Komdigi, Postel/DJID & Geospatial',
      zh: '数字系统 (PSE Komdigi)、无线电认证 (Postel/DJID) 与地理空间',
      ar: 'الرقمنة (PSE Komdigi)، اعتماد الاتصالات (Postel/DJID) والجيومكانية',
      ja: 'デジタル (PSE Komdigi)・無線認証 (Postel/DJID)・地理空間情報',
      ko: '디지털 (PSE Komdigi)·전파인증 (Postel/DJID) 및 공간정보',
      vi: 'Số hóa (PSE Komdigi), Chứng nhận vô tuyến (Postel/DJID) & Địa không gian',
      es: 'Digital (PSE Komdigi), Certificación Postel/DJID y Geoespacial',
      pt: 'Digital (PSE Komdigi), Certificação Postel/DJID e Geoespacial',
    },
    shortDesc: 'TDPSE Lingkup Privat, sertifikasi perangkat nirkabel Postel/DJID (7 langkah & Label QR), ISP, dan Informasi Geospasial.',
    coreService:
      'Pendaftaran PSE Lingkup Privat (TDPSE) di OSS–Komdigi, sertifikasi perangkat telekomunikasi/nirkabel Postel (DJID) sesuai Permenkominfo 3/2024, izin penyelenggaraan jasa telekomunikasi/ISP (Permenkomdigi No. 15/2025), serta sektor baru Informasi Geospasial (BIG).',
    technicalPoints:
      'Sertifikasi Postel/DJID terdiri dari 7 langkah dengan verifikasi berkas 1 hari kerja, tarif PNBP mulai Rp12 juta, masa pakai impor 3 tahun, dan kewajiban lapor foto Label QR maksimal 30 hari kerja setelah sertifikat terbit.',
    qaList: [
      {
        question: 'Apakah website dan aplikasi mobile milik satu perusahaan cukup didaftarkan dengan satu TDPSE?',
        answer:
          'Tidak. Sesuai panduan PSE Komdigi, setiap sistem elektronik yang berdiri sendiri (website dan aplikasi mobile terpisah) wajib didaftarkan masing-masing agar terhindar dari sanksi pemutusan akses.',
      },
      {
        question: 'Berapa lama batas waktu pelaporan Label QR setelah sertifikat Postel/DJID terbit?',
        answer:
          'Pemegang sertifikat Postel/DJID wajib mengunggah foto bukti penempelan Label QR pada perangkat paling lambat 30 hari kerja sejak tanggal penerbitan sertifikat.',
      },
    ],
    officialLinks: [
      { label: 'Panduan PSE Lingkup Privat Komdigi', url: 'https://pse.komdigi.go.id/panduan', portalType: 'government' },
      { label: 'Portal Peraturan.go.id — PP No. 28 Tahun 2025', url: 'https://peraturan.go.id/id/pp-no-28-tahun-2025', portalType: 'government' },
    ],
    ecosystemLinks: [],
    simulationSlug: 'digital-pse-postel-pdp',
    simulationLabel: 'Simulasi Kepatuhan Digital, Postel & UU PDP',
    relatedSlugs: ['regulasi-oss-kbli-2025', 'sektor-keuangan-pajak-pdp'],
  },
  {
    code: '09',
    slug: 'ketenagakerjaan-k3-visa-tka',
    layerTag: 'Lapisan 2, 3 & 4 • Ketenagakerjaan & TKA',
    portals: ['OSS-RBA', 'SIAPkerja', 'Teman K3', 'Molina Imigrasi'],
    regulations: ['UU No. 27/2026', 'Permenaker 8/2020 & 11/2026'],
    title: {
      id: 'Ketenagakerjaan, SLO K3 & Imigrasi TKA',
      en: 'Manpower, K3 Safety (Suket K3) & Expatriate RPTKA/KITAS',
      zh: '劳动合规、安全生产认证 (K3) 与外籍劳工准证 (RPTKA/KITAS)',
      ar: 'القوى العاملة، السلامة المهنية (K3) وتصاريح العمل والإقامة (RPTKA/KITAS)',
      ja: '労務管理・K3安全検査・外国人雇用 (RPTKA/e-ITAS)',
      ko: '노무·산업안전 (K3) 및 외국인 고용허가 (RPTKA/KITAS)',
      vi: 'Lao động, An toàn K3 & Giấy phép lao động RPTKA / Thẻ KITAS',
      es: 'Laboral, Seguridad Industrial K3 y Visados RPTKA/KITAS',
      pt: 'Trabalho, Segurança K3 e Autorização RPTKA/KITAS',
    },
    shortDesc: 'WLKP, Peraturan Perusahaan, riksa uji PJK3 / Suket K3 alat berat, serta RPTKA via OSS, e-Visa E23/E28 & e-ITAS.',
    coreService:
      'Kepatuhan WLKP di SIAPkerja/OSS, pengesahan Peraturan Perusahaan (≥10 pekerja), izin alih daya (LPTKS), riksa uji PJK3 & penerbitan Suket K3 / SIA Alat Berat dan Mesin Pabrik (forklift, crane, boiler), serta pengurusan RPTKA, e-Visa (E23 Kerja / E28 Investor), dan e-ITAS.',
    technicalPoints:
      'Sejak 23 November 2026, pengajuan RPTKA berpindah ke sistem OSS di bawah payung UU No. 27 Tahun 2026 (DKPTKA tetap US$100/posisi/bulan). Alat berat pabrik wajib lulus riksa uji sesuai Permenaker 8/2020, 38/2016, dan 11/2026.',
    qaList: [
      {
        question: 'Di mana perusahaan mengajukan pengesahan RPTKA untuk TKA sejak akhir 2026?',
        answer:
          'Sejak 23 November 2026, pengajuan pengesahan RPTKA perusahaan diproses melalui integrasi sistem OSS di bawah payung UU No. 27 Tahun 2026 dengan pembayaran DKPTKA sebesar US$100 per posisi per bulan.',
      },
      {
        question: 'Apa dokumen wajib agar forklift, crane, dan boiler pabrik lolos audit K3?',
        answer:
          'Setiap pesawat angkat-angkut dan pesawat uap/bejana tekan wajib menjalani riksa uji oleh PJK3 bersertifikat untuk memperoleh Surat Keterangan Memenuhi Syarat K3 (Suket K3 / SIA) dari Disnaker Provinsi.',
      },
    ],
    officialLinks: [
      { label: 'Sistem OSS-RBA (Integrasi RPTKA)', url: 'https://oss.go.id/', portalType: 'government' },
    ],
    ecosystemLinks: [],
    simulationSlug: 'visa-kerja-tka-dan-k3',
    simulationLabel: 'Simulasi Pengurusan TKA (RPTKA, e-Visa, e-ITAS) & K3',
    relatedSlugs: ['regulasi-oss-kbli-2025', 'pendirian-pt-pma-modal', 'perindustrian-siinas-tkdn'],
  },
  {
    code: '10',
    slug: 'pertanian-kehutanan-kelautan-pariwisata',
    layerTag: 'Lapisan 2 & 3 • Agro, Maritim & Pariwisata',
    portals: ['OSS-RBA', 'Simpel1/SIPP', 'Phyto-Req Barantin'],
    regulations: ['PP 7/2026', 'Permentan 34/2025', 'Permenpar 6/2025'],
    title: {
      id: 'Pertanian, Kehutanan, Kelautan & Pariwisata',
      en: 'Agriculture, Forestry, Marine/Fisheries & Tourism',
      zh: '农业与检验检疫、林业、海洋渔业与旅游业许可',
      ar: 'الزراعة والحجر الزراعي، الغابات، الثروة البحرية والسياحة',
      ja: '農業・林業・海洋漁業・観光業許認可',
      ko: '농업·임업·해양수산 및 관광업 인허가',
      vi: 'Nông nghiệp, Lâm nghiệp, Thủy sản & Du lịch',
      es: 'Agricultura, Silvicultura, Pesca y Turismo',
      pt: 'Agricultura, Florestas, Pescas e Turismo',
    },
    shortDesc: 'Pupuk & pestisida, karantina Barantin (AROPT/Prior Notice), PBPH kehutanan, KKPRL/SIUP/SIPI, dan LSUP pariwisata.',
    coreService:
      'Izin edar pupuk & pestisida (PP No. 7 Tahun 2026 & Permentan No. 34/2025), prosedur karantina ekspor–impor tumbuhan/PSAT (Barantin: AROPT/Phyto-Req & Prior Notice), perizinan kehutanan (PBPH), kelautan-perikanan (KKPRL, SIUP/SIPI, wilayah P3K), serta Sertifikat Standar Usaha Pariwisata (Permenpar No. 6/2025).',
    technicalPoints:
      'Pelaku usaha pariwisata risiko Menengah Tinggi/Tinggi wajib mengantongi Sertifikat Standar LSUP/LSPr maksimal 1 tahun sejak PB terverifikasi serta menyesuaikan kode KBLI 2025 (misalnya KBLI 79110 untuk Agen Perjalanan).',
    qaList: [
      {
        question: 'Apa syarat karantina wajib sebelum mengimpor produk tumbuhan dan PSAT ke Indonesia?',
        answer:
          'Importir wajib melalui Analisis Risiko (AROPT/Phyto-Req) di Barantin, melampirkan Phytosanitary Certificate negara asal, serta memastikan eksportir mengirim Prior Notice sebelum barang berangkat.',
      },
      {
        question: 'Apakah NIB saja cukup untuk mengoperasikan hotel, vila, atau biro perjalanan?',
        answer:
          'Tidak. Mengacu pada Permenpar No. 6 Tahun 2025, usaha pariwisata berisiko Menengah Tinggi dan Tinggi wajib memperoleh Sertifikat Standar terverifikasi dari LSUP/LSPr paling lambat 1 tahun sejak PB diterbitkan.',
      },
    ],
    officialLinks: [
      {
        label: 'Barantin — Prosedur Impor Tumbuhan & PSAT',
        url: 'https://karantinaindonesia.go.id/berita/prosedur-dan-syarat-impor-tumbuhan-produk-tumbuhan-dan-psat',
        portalType: 'government',
      },
      {
        label: 'KKP — PP 28/2025 Wilayah P3K & KKPRL',
        url: 'https://www.kkp.go.id/news/news-detail/pp-282025-untuk-perkuat-tata-kelola-perizinan-berbasis-risiko-di-wilayah-p3k-99vD.html',
        portalType: 'government',
      },
      {
        label: 'JDIH Kemenhut — PP 28/2025 Sektor Kehutanan',
        url: 'https://jdih.kehutanan.go.id/new2/home/portfolioDetails3/PP_28_2025.pdf/28/2025/7/1286',
        portalType: 'government',
      },
    ],
    ecosystemLinks: [],
    simulationSlug: 'impor-lartas-dan-bmtb',
    simulationLabel: 'Simulasi Impor Komoditas & Karantina',
    relatedSlugs: ['regulasi-oss-kbli-2025', 'ekspor-impor-lartas', 'tata-ruang-pbg-slf-konstruksi'],
  },
  {
    code: '11',
    slug: 'esdm-bapeten-transportasi',
    layerTag: 'Lapisan 2 & 3 • Energi, Nuklir & Transportasi',
    portals: ['OSS-RBA', 'MODI', 'BALIS 2.5', 'SIMLALA', 'SPIONAM'],
    regulations: ['PP 39/2025', 'Permen ESDM 7/2026', 'Permenhub PM 1/2026'],
    title: {
      id: 'ESDM, Ketenaganukliran & Transportasi',
      en: 'Energy & Mining (ESDM), Nuclear (BAPETEN) & Transport',
      zh: '能源矿产 (ESDM)、核辐射安全 (BAPETEN) 与物流运输许可',
      ar: 'الطاقة والتعدين (ESDM)، الطاقة النووية (BAPETEN) والنقل',
      ja: 'エネルギー・鉱業 (ESDM)・原子力 (BAPETEN)・運輸許認可',
      ko: '에너지·광업 (ESDM)·원자력 (BAPETEN) 및 운송 인허가',
      vi: 'Năng lượng (ESDM), Hạt nhân (BAPETEN) & Vận tải',
      es: 'Energía y Minería (ESDM), Nuclear (BAPETEN) y Transporte',
      pt: 'Energia e Mineração (ESDM), Nuclear (BAPETEN) e Transportes',
    },
    shortDesc: 'IUJP/IUJPTL ESDM, izin radiasi BALIS 2.5 BAPETEN, SIUJPT KBLI 52311 (PM 1/2026), SIUPAL GT 175, Angkutan B3 & Tersus.',
    coreService:
      'Perizinan jasa pertambangan (IUJP & Sertifikat Standar per PP 39/2025 & Permen ESDM 7/2026), ketenagalistrikan (IUJPTL), izin pemanfaatan sumber radiasi medis/industri (BAPETEN via BALIS 2.5), izin SIUJPT (freight forwarding), SIUPAL pelayaran, izin angkutan B3 (SPIONAM), serta Terminal Khusus (Tersus).',
    technicalPoints:
      'Berdasarkan Permenhub PM No. 1/2026, kode usaha JPT bergeser ke KBLI 52311 (modal dasar Rp1,2M, sewa kantor min. 2 tahun, ISO 9001, tenaga ahli bersertifikat, dan wajib joint venture bagi PMA). SIUPAL mensyaratkan kepemilikan kapal minimal GT 175.',
    qaList: [
      {
        question: 'Apa perubahan syarat utama izin Freight Forwarding (SIUJPT) di tahun 2026?',
        answer:
          'Mengacu pada Permenhub PM No. 1 Tahun 2026 dan KBLI 2025, kode JPT beralih ke KBLI 52311 dengan kewajiban modal dasar Rp1,2 miliar, kontrak sewa kantor minimal 2 tahun, sertifikasi ISO 9001, tenaga ahli bersertifikat, dan skema joint venture bagi PMA.',
      },
      {
        question: 'Berapa lama estimasi pengurusan izin radiasi BAPETEN untuk alat medis atau NDT industri?',
        answer:
          'Pengurusan izin pemanfaatan sumber radiasi pengion melalui OSS dan BALIS 2.5 memakan waktu sekitar 1 hingga 3 bulan, mencakup evaluasi perhitungan shielding, dokumen proteksi radiasi, dan sertifikasi Petugas Proteksi Radiasi (PPR).',
      },
    ],
    officialLinks: [
      { label: 'Sistem OSS-RBA (ESDM & Perhubungan)', url: 'https://oss.go.id/', portalType: 'government' },
    ],
    ecosystemLinks: [
      { label: 'Ekosistem PT Alkanara Pratama Logistik', url: 'https://alkanaralogistik.com/', portalType: 'ecosystem' },
    ],
    simulationSlug: 'sektor-khusus-dan-luar-oss',
    simulationLabel: 'Simulasi Sektor Khusus (Transportasi, ESDM & BAPETEN)',
    relatedSlugs: ['regulasi-oss-kbli-2025', 'ekspor-impor-lartas', 'lingkungan-amdal-limbah-b3'],
  },
  {
    code: '12',
    slug: 'pendidikan-pertahanan-koperasi',
    layerTag: 'Lapisan 2 & 3 • Sektor Khusus OSS',
    portals: ['OSS-RBA', 'VIN Kemnaker', 'BOS Polri'],
    regulations: ['Permenkop No. 4/2025'],
    title: {
      id: 'Sektor Khusus: Pendidikan, Pertahanan & Koperasi',
      en: 'Special Sectors: Education (LPK/LKP), Security (BUJP) & Cooperatives',
      zh: '特殊行业：职业培训 (LPK/LKP)、安保服务 (BUJP) 与合作社',
      ar: 'القطاعات الخاصة: التعليم والتدريب، الأمن (BUJP) والتعاونيات',
      ja: '特定業種：職業訓練 (LPK/LKP)・警備業 (BUJP)・協同組合',
      ko: '특수 업종: 직업훈련 (LPK/LKP)·보안업 (BUJP) 및 협동조합',
      vi: 'Lĩnh vực đặc thù: Đào tạo (LPK/LKP), An ninh (BUJP) & Hợp tác xã',
      es: 'Sectores Especiales: Educación (LPK/LKP), Seguridad (BUJP) y Cooperativas',
      pt: 'Setores Especiais: Educação (LPK/LKP), Segurança (BUJP) e Cooperativas',
    },
    shortDesc: 'LPK (KBLI 78421 / VIN) vs LKP, SIO BUJP (KBLI 80110 & BOS Polri skor ≥85), dan Koperasi Close Loop vs Open Loop.',
    coreService:
      'Perizinan Lembaga Pelatihan Kerja (LPK KBLI 78421 di Disnaker/VIN Kemnaker vs LKP Kemendikbudristek), Izin Operasional Badan Usaha Jasa Pengamanan (SIO BUJP di KBLI 80110 & audit BOS Polri), serta perizinan sektor Perkoperasian (Permenkop No. 4/2025).',
    technicalPoints:
      'Koperasi Simpan Pinjam dibedakan menjadi Close Loop (diawasi Kemenkop via OSS) dan Open Loop (wajib tunduk pada izin OJK); pengajuan SIO BUJP mensyaratkan kualifikasi Gada Utama dan skor audit BOS Polri minimal 85.',
    qaList: [
      {
        question: 'Apa perbedaan izin LPK dan LKP di Indonesia?',
        answer:
          'Lembaga Pelatihan Kerja (LPK, KBLI 78421) berfokus pada kompetensi vokasi kerja di bawah pembinaan Disnaker/Kemnaker dan wajib memiliki nomor VIN, sedangkan LKP berfokus pada kursus pendidikan non-formal di bawah Kementerian Pendidikan.',
      },
      {
        question: 'Bagaimana aturan izin Koperasi Simpan Pinjam Open Loop vs Close Loop?',
        answer:
          'Koperasi Close Loop (hanya melayani anggota) diawasi oleh Kementerian Koperasi melalui OSS berdasarkan Permenkop 4/2025, sedangkan Koperasi Open Loop yang menghimpun/menyalurkan dana di luar anggota wajib memperoleh izin usaha dari OJK.',
      },
    ],
    officialLinks: [
      {
        label: 'JDIH BPK — Permenkop No. 4 Tahun 2025',
        url: 'https://peraturan.bpk.go.id/Download/394249/4%20th%202025.pdf',
        portalType: 'government',
      },
    ],
    ecosystemLinks: [],
    simulationSlug: 'sektor-khusus-dan-luar-oss',
    simulationLabel: 'Simulasi Sektor Khusus & Koperasi',
    relatedSlugs: ['regulasi-oss-kbli-2025', 'sektor-keuangan-pajak-pdp'],
  },
  {
    code: '13',
    slug: 'sektor-keuangan-pajak-pdp',
    layerTag: 'Lapisan 4 • 4 Sektor Luar OSS, Pajak & UU PDP',
    portals: ['SPRINT OJK', 'Bank Indonesia', 'Bappebti', 'Coretax DJP'],
    regulations: ['PBI No. 10/2025', 'Perbappebti 2/2026', 'PMK 172/2023', 'PP PDP 33/2026'],
    title: {
      id: 'Sektor Luar OSS (OJK, BI, Bappebti) & Kepatuhan Pajak/PDP',
      en: 'Non-OSS Sectors (OJK, BI, Bappebti), Tax (TP Doc) & Data Protection (PDP)',
      zh: '非 OSS 金融监管 (OJK/BI/Bappebti)、转让定价税务与数据保护法 (PDP)',
      ar: 'القطاعات خارج OSS (OJK و BI و Bappebti)، الضرائب وحماية البيانات (PDP)',
      ja: 'OSS対象外金融 (OJK/BI/Bappebti)・移転価格税制・個人情報保護 (PDP)',
      ko: '비OSS 금융 (OJK·BI·Bappebti)·이전가격 세무 및 개인정보보호 (PDP)',
      vi: 'Lĩnh vực ngoài OSS (OJK, BI, Bappebti), Thuế TP Doc & Bảo vệ dữ liệu (PDP)',
      es: 'Sectores fuera de OSS (OJK, BI, Bappebti), Fiscalidad y Protección de Datos (PDP)',
      pt: 'Setores fora do OSS (OJK, BI, Bappebti), Impostos e Proteção de Dados (PDP)',
    },
    shortDesc: 'Izin lanjutan pasca-NIB di SPRINT OJK, Bank Indonesia (PJP), Bappebti, TP Doc bersama MUC Consulting, dan PP PDP 33/2026.',
    coreService:
      'Pendampingan lanjutan pasca-NIB untuk 4 sektor di luar OSS—keuangan/fintech/asuransi di portal satu pintu SPRINT OJK, Penyelenggara Jasa Pembayaran (PJP) di Bank Indonesia (PBI No. 10/2025: Paket Aktivitas 1A, 1B, 2, 3), dan perdagangan berjangka/Resi Gudang (Bappebti, Perbappebti No. 2/2026)—ditambah kepatuhan Transfer Pricing (TP Doc) (PMK 172/2023) bersama MUC Consulting serta kepatuhan PP PDP No. 33/2026.',
    technicalPoints:
      'Masa transisi PP PDP No. 33/2026 berakhir pada 16 Januari 2027, mewajibkan DPIA, penunjukan DPO independen untuk pemrosesan skala besar, perjanjian Prosesor Data, dan kesiapan mekanisme transfer data lintas negara.',
    qaList: [
      {
        question: 'Bagaimana alur izin perusahaan Fintech atau PJP setelah mendapat NIB dari OSS?',
        answer:
          'NIB di OSS hanya merupakan identitas dasar; izin operasional perusahaan jasa keuangan wajib diproses melalui portal SPRINT OJK, sedangkan izin sistem pembayaran diproses di Bank Indonesia sesuai pengelompokan Paket Aktivitas 1A, 1B, 2, atau 3 pada PBI No. 10/2025.',
      },
      {
        question: 'Apa kewajiban utama perusahaan terkait PP PDP No. 33 Tahun 2026 sebelum Januari 2027?',
        answer:
          'Pengendali Data Pribadi wajib menyelesaikan Penilaian Dampak Pelindungan Data (DPIA), menunjuk Pejabat Pelindungan Data Pribadi (DPO) jika memenuhi kriteria skala besar, memperbarui kontrak Prosesor Data, dan memastikan dasar hukum transfer data lintas negara sebelum 16 Januari 2027.',
      },
    ],
    officialLinks: [
      {
        label: 'OJK — Layanan Satu Pintu SPRINT',
        url: 'https://ojk.go.id/id/berita-dan-kegiatan/siaran-pers/Pages/Peresmian-dan-Sosialisasi-Implementasi-SPRINT-SIJINGGA.aspx',
        portalType: 'government',
      },
      {
        label: 'Bank Indonesia — Perizinan PJP & PIP',
        url: 'https://www.bi.go.id/id/fungsi-utama/sistem-pembayaran/perizinan/default.aspx',
        portalType: 'government',
      },
      {
        label: 'Bappebti — SE Perizinan PBK, SRG & Pasar Lelang',
        url: 'https://bappebti.go.id/resources/docs/peraturan/edaran_kepala_bappebti/edaran_kepala_bappebti_2026_07_27_m928w61e_id.pdf',
        portalType: 'government',
      },
      {
        label: 'JDIH Kemenkeu — PMK No. 172 Tahun 2023 (TP Doc)',
        url: 'https://jdih.kemenkeu.go.id/api/download/b0b74668-cf4d-456b-bb23-be5e1aeac2cb/2023pmkeuangan172.pdf',
        portalType: 'government',
      },
    ],
    ecosystemLinks: [
      { label: 'Kolaborasi Perpajakan Korporasi & TP Doc bersama MUC Consulting', url: 'https://muc.co.id/', portalType: 'ecosystem' },
    ],
    simulationSlug: 'sektor-khusus-dan-luar-oss',
    simulationLabel: 'Simulasi Sektor Keuangan Luar OSS (OJK, BI & Bappebti)',
    relatedSlugs: ['regulasi-oss-kbli-2025', 'digital-pse-postel-geospasial', 'pendirian-pt-pma-modal'],
  },
];

export function getClusterBySlug(slug: string): ClusterData | undefined {
  return CLUSTERS.find((c) => c.slug === slug);
}
