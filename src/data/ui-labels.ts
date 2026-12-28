import type { Locale } from '@/lib/i18n';

export interface UiLabels {
  home: string;
  navAnalysis: string;
  heroSimLink: string;
  pillarCta: string;
  homeAllServices: {
    badge: string;
    title: string;
    subtitle: string;
    segmentsLabel: string;
  };
  footer: {
    sinceBadge: string;
    fourNosBadge: string;
    analysisLink: string;
    linkedInKonsultan: string;
    youtubeLogistik: string;
    linkedInLogistik: string;
  };
  servicesHub: {
    metaTitle: string;
    metaDesc: string;
    badge: string;
    title: string;
    subtitle: string;
    clusterPrefix: string;
  };
  clusterPage: {
    techHeading: string;
    simHeading: string;
    simDesc: string;
    openSim: string;
    foundationLink: string;
    faqBadge: string;
    faqTitle: string;
    officialHeading: string;
    officialSub: string;
    ecoHeading: string;
    ecoSub: string;
  };
  directory: {
    metaTitle: string;
    metaDesc: string;
    badge: string;
    title: string;
    subtitle: string;
    groupA: string;
    groupB: string;
    groupC: string;
    sectorUnit: string;
    clusterPrefix: string;
  };
  simHub: {
    metaTitle: string;
    metaDesc: string;
    badge: string;
    title: string;
    subtitle: string;
    scenarioPrefix: string;
  };
  simUI: {
    stepLabel: string;
    ofLabel: string;
    redFlagTitle: string;
    officialPortal: string;
    regBasis: string;
    slaLabel: string;
    checklistTitle: string;
    nextStep: string;
    finishCta: string;
    whatsappCta: string;
  };
  analisisHub: {
    metaTitle: string;
    metaDesc: string;
    badge: string;
    title: string;
    subtitle: string;
    flagshipHeading: string;
    readMore: string;
    roadmapHeading: string;
    roadmapBadge: string;
    l1Heading: string;
    l2Heading: string;
    l3Heading: string;
    liveBadge: string;
  };
  articleUI: {
    tocTitle: string;
    copyLink: string;
    copied: string;
    printPdf: string;
    relatedSim: string;
    updatedLabel: string;
    publishedLabel: string;
    geoBriefTitle: string;
    tableHeading: string;
    caseStudyBadge: string;
    scenarioLabel: string;
    rootCauseLabel: string;
    solutionLabel: string;
    resultLabel: string;
    faqHeading: string;
    refsHeading: string;
    nextArticle: string;
    simCardKicker: string;
    factChecked: string;
    deskName: string;
    portalsTitle: string;
    openCluster: string;
    openClusterDesc: string;
  };
  about: {
    metaTitle: string;
    metaDesc: string;
    badge: string;
    title: string;
    lead: string;
    bandungTitle: string;
    bandungAddr: string;
    jakartaTitle: string;
    jakartaAddr: string;
    sisterLabel: string;
    sisterDesc: string;
    taxLabel: string;
    taxDesc: string;
    academicLabel: string;
    academicTitle: string;
    academicDesc: string;
    visitLink: string;
  };
  consult: {
    metaTitle: string;
    metaDesc: string;
    badge: string;
    title: string;
    subtitle: string;
    pledgeTitle: string;
    pledgeBody: string;
    nameLabel: string;
    namePlaceholder: string;
    entityLabel: string;
    entities: string[];
    clusterLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitBtn: string;
  };
  homeEditorial: {
    badge: string;
    title: string;
    subtitle: string;
    exploreBtn: string;
    wireHeading: string;
    readArticle: string;
  };
  newsroom: {
    allFilter: string;
    l1Filter: string;
    l2Filter: string;
    l3Filter: string;
    leadBadge: string;
    topBriefs: string;
    moreBriefs: string;
    showAllBtn: string;
  };
  clusterProcess: {
    sectionBadge: string;
    sectionTitle: string;
    docsHeading: string;
    portalsLabel: string;
    regsHeading: string;
    processHeading: string;
    steps: Array<{ num: string; title: string; desc: string }>;
    consultBtn: string;
    articlesHeading: string;
  };
  navMenu: {
    allServices: string;
    groupFoundation: string;
    groupTrade: string;
    groupProduct: string;
    groupSpecial: string;
    allSims: string;
    allAnalysis: string;
    analysisL1: string;
    analysisL2: string;
    analysisL3: string;
    langTitle: string;
  };
  waFloat: {
    btnText: string;
    title: string;
    subtitle: string;
    placeholder: string;
    sendBtn: string;
    waCta: string;
    waDefault: string;
    chips: Array<{ label: string; href: string }>;
  };
  preFooter: {
    eyebrow: string;
    title: string;
    desc: string;
    primaryBtn: string;
    secondaryBtn: string;
    trustLine: string;
  };
}

export const UI_LABELS: Record<Locale, UiLabels> = {
  id: {
    home: 'Beranda',
    navAnalysis: 'Analisis',
    heroSimLink: "Atau coba Simulasi Alur Izin Mandiri",
    pillarCta: "Lihat Cakupan Jasa & Dokumen",
    homeAllServices: {
      badge: "Cakupan Lengkap • 14 Klaster Jasa (00–13)",
      title: "Seluruh Jasa Pengurusan Dokumen Perizinan yang Kami Tangani.",
      subtitle: "Selain 4 layanan prioritas di atas, tim Alkanara Konsultan mendampingi penyusunan berkas dan pengurusan izin resmi untuk seluruh 14 klaster regulasi berikut. Klik klaster untuk melihat cakupan dokumen.",
      segmentsLabel: "Mewakili Seluruh 22 Sektor PP 28/2025 & 4 Sektor Non-OSS (Klik Sektor):",
    },
    footer: {
      sinceBadge: 'Sejak April 2015',
      fourNosBadge: "4 No's Policy",
      analysisLink: 'Analisis Regulasi (68 Artikel)',
      linkedInKonsultan: 'LinkedIn Alkanara Konsultan',
      youtubeLogistik: 'YouTube Alkanara Logistik',
      linkedInLogistik: 'LinkedIn Alkanara Logistik',
    },
    servicesHub: {
      metaTitle: 'Layanan — 14 Klaster Regulasi | Alkanara Konsultan',
      metaDesc: 'Indeks lengkap 14 klaster layanan perizinan berusaha PP 28/2025, KBLI 2025, Ekspor-Impor Lartas, PT PMA, BPOM, Halal, SNI, hingga sektor keuangan luar OSS.',
      badge: '14 Klaster Layanan • PP 28/2025 & Non-OSS',
      title: "Jasa Pendampingan & 14 Klaster Pengurusan Izin",
      subtitle: "Kami menyiapkan berkas, menyinkronkan portal pemerintah (OSS-RBA, AHU, SINSW, CEISA 4.0), dan mengawal hingga dokumen izin resmi Anda terbit—dengan struktur 3-lapis biaya transparan tanpa markup PNBP.",
      clusterPrefix: 'Klaster',
    },
    clusterPage: {
      techHeading: 'Parameter Teknis & Pembaruan Regulasi',
      simHeading: 'Simulasi Proses Interaktif',
      simDesc: 'Uji alur perizinan langkah demi langkah beserta persyaratan dokumen dan portal pemerintah sebelum mengajukan permohonan resmi.',
      openSim: 'Buka Simulasi',
      foundationLink: 'Fondasi Klaster 00 (PP 28/2025)',
      faqBadge: 'Tanya Jawab Teknis (GEO FAQ)',
      faqTitle: 'Pertanyaan Kunci & Jawaban Langsung',
      officialHeading: 'Tautan Otoritas Resmi Pemerintah',
      officialSub: 'Rujukan portal resmi dan dasar hukum terverifikasi:',
      ecoHeading: 'Ekosistem & Klaster Terkait',
      ecoSub: 'Eksekusi logistik, kepabeanan, pajak & klaster lanjutan:',
    },
    directory: {
      metaTitle: 'Direktori 22+4 Sektor — PP 28/2025 | Alkanara Konsultan',
      metaDesc: 'Indeks lengkap 22 sektor Perizinan Berusaha Berbasis Risiko (PBBR) PP No. 28 Tahun 2025 (15 sektor utama + 7 sektor tambahan) dan 4 sektor di luar OSS (OJK, BI, Bappebti).',
      badge: 'Populasi 100% Lengkap • 22 Sektor PP 28/2025 + 4 Non-OSS',
      title: 'Direktori Regulasi 22+4 Sektor Indonesia',
      subtitle: "Pemetaan menyeluruh 15 sektor utama, 7 sektor tambahan PBBR (PP No. 28/2025), dan 4 sektor di luar OSS. Tim Alkanara Konsultan menangani penyusunan dokumen hingga pengajuan lintas portal untuk setiap sektor—klik sektor untuk melihat cakupan pengurusan.",
      groupA: 'A. 15 Sektor Utama PP No. 28 Tahun 2025',
      groupB: 'B. 7 Sektor Tambahan PP 28/2025 (Pasal 5 Ayat 2)',
      groupC: 'C. 4 Sektor di Luar Ekosistem OSS (OJK, Bank Indonesia & Bappebti)',
      sectorUnit: 'Sektor',
      clusterPrefix: 'Klaster',
    },
    simHub: {
      metaTitle: 'Simulasi — Bento Training UI | Alkanara Konsultan',
      metaDesc: 'Pusat simulasi proses perizinan usaha Indonesia berstandar Lead Regulatory Trainer: Impor Lartas & BMTB, Pendirian PT PMA & Pabrik, BPOM/Halal/SNI, TKA/K3, Digital/PDP, dan Sektor Khusus.',
      badge: '6 Skenario Training-Grade • Control Tower UI',
      title: 'Pusat Simulasi Proses Perizinan Interaktif',
      subtitle: 'Uji alur perizinan langkah demi langkah beserta cabang keputusan, portal resmi pemerintah, batas waktu (SLA), dan jebakan lapangan (Red-Flag Alert) sebelum pengajuan resmi.',
      scenarioPrefix: 'Skenario',
    },
    simUI: {
      stepLabel: 'Tahap',
      ofLabel: 'dari',
      redFlagTitle: 'Catatan Mentor & Jebakan Lapangan (Red-Flag Alert)',
      officialPortal: 'Portal Resmi',
      regBasis: 'Dasar Regulasi',
      slaLabel: 'SLA / Fiktif Positif',
      checklistTitle: 'Checklist Dokumen & Output',
      nextStep: 'Lanjut ke Tahap Berikutnya',
      finishCta: "Lanjut ke Pendampingan Pengurusan Dokumen",
      whatsappCta: "Diskusikan Pengurusan Izin via WhatsApp (+62 851-0433-0000)",
    },
    analisisHub: {
      metaTitle: 'Pusat Analisis & Wawasan Regulasi (68 Artikel A-to-Z) | Alkanara Konsultan',
      metaDesc: 'Portal analisis regulasi Think-Tank & Newsroom Grade: 3 artikel flagship Lapisan 1–3 dan peta populasi lengkap 68 artikel A-to-Z PP 28/2025, KBLI 2025, Impor PI, dan Setup Pabrik PMA.',
      badge: 'Newsroom & Think-Tank Grade • 3 Lapisan • 68 Artikel A-to-Z',
      title: 'Pusat Analisis & Wawasan Regulasi',
      subtitle: "Kajian teknis regulasi 2025–2026 dari meja kerja praktisi perizinan Alkanara Konsultan—disusun dari pengalaman nyata penyusunan dokumen dan pengurusan izin di lapangan bagi korporasi dan PT PMA.",
      flagshipHeading: 'Artikel Analisis Unggulan (Terbit Penuh)',
      readMore: 'Baca Analisis Lengkap',
      roadmapHeading: 'Peta Populasi Lengkap: 68 Artikel Analisis A-to-Z',
      roadmapBadge: '14 Lapisan 1 • 44 Lapisan 2 • 10 Lapisan 3',
      l1Heading: 'Lapisan 1: Makro & Fondasi Regulasi (14 Artikel Pilar)',
      l2Heading: 'Lapisan 2: Analisis Subjek Tunggal A-to-Z (44 Artikel Spesifik)',
      l3Heading: 'Lapisan 3: Industry Playbook & Studi Kasus Lintas Sektor (10 Playbook)',
      liveBadge: 'Terbit',
    },
    articleUI: {
      tocTitle: 'Daftar Isi Artikel',
      copyLink: 'Salin Tautan',
      copied: 'Tautan Disalin',
      printPdf: 'Cetak / PDF',
      relatedSim: 'Simulasi Terkait',
      updatedLabel: 'Pembaruan',
      publishedLabel: 'Terbit',
      geoBriefTitle: 'Ringkasan Eksekutif & Jawaban Langsung (GEO Executive Brief)',
      tableHeading: 'Parameter & Perbandingan Regulasi',
      caseStudyBadge: 'STUDI KASUS LAPANGAN',
      scenarioLabel: 'Skenario',
      rootCauseLabel: 'Akar Masalah',
      solutionLabel: 'Solusi Orkestrasi Lintas Portal',
      resultLabel: 'Hasil Terukur',
      faqHeading: 'Tanya Jawab Teknis (GEO FAQ)',
      refsHeading: 'Referensi Dasar Hukum & Portal Resmi',
      nextArticle: 'Analisis Lapisan Berikutnya',
      simCardKicker: 'Simulasi Interaktif',
      factChecked: 'Terverifikasi Editorial',
      deskName: "Tim Praktisi Perizinan & Kepabeanan Alkanara Konsultan (Sejak 2015)",
      portalsTitle: 'Portal Pemerintah Terkait',
      openCluster: 'Buka Layanan Klaster',
      openClusterDesc: "Butuh pendampingan pembuatan berkas dan pengurusan izin resmi di klaster ini? Tim Alkanara Konsultan menangani audit pra-pengajuan hingga dokumen izin terbit.",
    },
    about: {
      metaTitle: 'Tentang Kami — Alkanara Konsultan',
      metaDesc: 'Profil resmi Alkanara Konsultan berdiri sejak April 2015 di Bandung, bagian dari ekosistem PT Alkanara Pratama Logistik, MUC Consulting, dan Finder U-CoE Unpad.',
      badge: 'Berdiri April 2015 • Bandung & Jakarta Utara',
      title: 'Alkanara Konsultan',
      lead: "Konsultan pendampingan penyusunan dan pengurusan dokumen perizinan berusaha sejak April 2015—bagian dari ekosistem terpadu PT Alkanara Pratama Logistik (alkanaralogistik.com). Tim kami menyiapkan berkas teknis, mengajukan di portal pemerintah (AHU, OSS-RBA, SINSW, SIINas, e-BPOM), dan mengawal hingga izin resmi terbit bagi korporasi lokal maupun PT PMA.",
      bandungTitle: 'Kantor Pusat Bandung',
      bandungAddr: 'Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Kota Bandung (terhubung dengan HQ Logistik di Jl. Kosar No. 150, Ujung Berung, Bandung 40619).',
      jakartaTitle: 'Operasional Jakarta Utara',
      jakartaAddr: 'Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, Jakarta Utara (Operasional Pelabuhan Tanjung Priok & Bandara Soekarno-Hatta).',
      sisterLabel: 'Sister Company',
      sisterDesc: 'Eksekusi fisik Sea/Air Freight, PPJK resmi, dan Control Tower Pra-Audit H-5 di Tanjung Priok dan Bandara Soekarno-Hatta.',
      taxLabel: 'Mitra Pajak & Hukum',
      taxDesc: 'Dukungan perpajakan korporasi, sinkronisasi Coretax DJP, serta penyusunan Transfer Pricing Documentation (PMK 172/2023).',
      academicLabel: 'Kolaborasi Akademik',
      academicTitle: 'Finder U-CoE Universitas Padjadjaran',
      academicDesc: 'Kolaborasi riset kebijakan industri, tata kelola rantai pasok, dan kajian regulasi berbasis bukti bersama Universitas Padjadjaran.',
      visitLink: 'Kunjungi',
    },
    consult: {
      metaTitle: 'Konsultasi | Alkanara Konsultan',
      metaDesc: 'Formulir diagnosa kebutuhan izin usaha PP 28/2025, PT PMA, atau Ekspor-Impor Lartas terhubung langsung ke WhatsApp resmi Alkanara (+62 851-0433-0000).',
      badge: 'Respon Cepat • WhatsApp +62 851-0433-0000',
      title: 'Diagnosa Kebutuhan Izin & Konsultasi',
      subtitle: 'Pilih profil entitas dan klaster layanan Anda. Sistem akan menyusun ringkasan teknis untuk langsung dikirim ke tim konsultan Alkanara Konsultan melalui WhatsApp resmi.',
      pledgeTitle: 'Komitmen Layanan',
      pledgeBody: "4 No's Policy (anti-suap standar korporasi & BUMN) dan Struktur 3 Lapis Biaya transparan (PNBP at-cost tanpa markup).",
      nameLabel: 'Nama & Perusahaan',
      namePlaceholder: 'Contoh: Budi / PT Nusantara Manufaktur',
      entityLabel: 'Status Badan Usaha',
      entities: ['PT PMA (Penanaman Modal Asing)', 'PT Lokal / PMDN', 'CV / Perorangan / Koperasi', 'Perwakilan Asing (KPPA / KP3A / BUJKA)'],
      clusterLabel: 'Klaster Layanan Utama',
      notesLabel: 'Ringkasan Kebutuhan / Kode HS / KBLI (Opsional)',
      notesPlaceholder: 'Contoh: Impor mesin bekas BMTB dari Jepang, atau pendirian pabrik PMA di Jawa Barat...',
      submitBtn: 'Kirim ke WhatsApp (+62 851-0433-0000)',
    },
    homeEditorial: {
          "badge": "Pusat Analisis & Editorial",
          "title": "Wawasan Regulasi, Playbook Industri & Studi Kasus.",
          "subtitle": "61+ kajian mendalam dari meja kerja praktisi perizinan Alkanara Konsultan untuk membantu direksi dan tim legal mengambil keputusan kepatuhan yang tepat.",
          "exploreBtn": "Explore Semua Analisis",
          "wireHeading": "Sorotan Artikel Analisis Lainnya",
          "readArticle": "Baca Artikel"
    },
    newsroom: {
          "allFilter": "Semua Artikel",
          "l1Filter": "Lapisan 1: Makro & Fondasi",
          "l2Filter": "Lapisan 2: Subjek Tunggal",
          "l3Filter": "Lapisan 3: Industry Playbook",
          "leadBadge": "Sorotan Utama",
          "topBriefs": "Ringkasan Utama",
          "moreBriefs": "Arsip Kajian & Berita Regulasi Terbaru",
          "showAllBtn": "Tampilkan Semua Artikel"
    },
    clusterProcess: {
          "sectionBadge": "Cakupan Peraturan & Alur Kerja",
          "sectionTitle": "Dasar Regulasi, Portal & Proses Pengurusan Dokumen",
          "docsHeading": "Dasar Peraturan & Sistem Terkait",
          "portalsLabel": "Portal Pemerintah yang Ditangani",
          "regsHeading": "Dasar Hukum Utama",
          "processHeading": "4 Tahap Proses Pendampingan Alkanara Konsultan",
          "steps": [
                {
                      "num": "01",
                      "title": "Pra-Penapisan & Audit Berkas",
                      "desc": "Verifikasi KBLI 2025, HS Code, status tata ruang/modal, dan kelengkapan dokumen awal perusahaan."
                },
                {
                      "num": "02",
                      "title": "Penyusunan & Sinkronisasi Dossier",
                      "desc": "Penyiapan berkas teknis, akta, pertek, dan surat pernyataan sesuai standar portal kementerian terkait."
                },
                {
                      "num": "03",
                      "title": "Pengajuan & Pengawalan Verifikasi",
                      "desc": "Submit permohonan lintas portal resmi serta pengawalan klarifikasi teknis hingga persetujuan terbit."
                },
                {
                      "num": "04",
                      "title": "Serah Terima Izin & Kepatuhan Lanjutan",
                      "desc": "Penyerahan dokumen izin resmi beserta panduan pelaporan berkala (LKPM/realisasi/SLA)."
                }
          ],
          "consultBtn": "Ajukan Pengurusan Klaster Ini",
          "articlesHeading": "Artikel Analisis & Playbook Terkait Klaster Ini"
    },
    navMenu: {
          "allServices": "Lihat Semua 14 Klaster Layanan",
          "groupFoundation": "Fondasi, Badan Usaha & Lokasi",
          "groupTrade": "Ekspor–Impor, Industri & Lingkungan",
          "groupProduct": "Produk, Perdagangan, Digital & SDM",
          "groupSpecial": "Sektor Strategis, HAKI & Non-OSS",
          "allSims": "Semua 6 Skenario Simulasi",
          "allAnalysis": "Pusat Berita & 61+ Artikel Analisis",
          "analysisL1": "Lapisan 1: Makro & Fondasi Regulasi",
          "analysisL2": "Lapisan 2: Analisis Subjek Tunggal",
          "analysisL3": "Lapisan 3: Industry Playbook",
          "langTitle": "Bahasa / Language"
    },
    waFloat: {
          "btnText": "Tanya / WA",
          "title": "Asisten Perizinan Alkanara",
          "subtitle": "Tanyakan KBLI 2025, PT PMA, Izin Impor PI/Lartas, atau langsung ke WhatsApp.",
          "placeholder": "Tulis kebutuhan izin Anda (mis. PT PMA / PI)...",
          "sendBtn": "Tanya",
          "waCta": "Hubungi Kami via WhatsApp →",
          "waDefault": "Halo Tim Alkanara Konsultan, kami ingin berkonsultasi mengenai pendampingan pengurusan dokumen perizinan usaha.",
          "chips": [
                {
                      "label": "PT PMA & NIB",
                      "href": "/layanan/pendirian-pt-pma-modal/"
                },
                {
                      "label": "Izin Impor PI/Lartas",
                      "href": "/layanan/ekspor-impor-lartas/"
                },
                {
                      "label": "BPOM / Halal / SNI",
                      "href": "/layanan/bpom-alkes-halal-sni/"
                },
                {
                      "label": "Simulasi Izin",
                      "href": "/simulasi/"
                },
                {
                      "label": "Form Scoping",
                      "href": "/konsultasi/"
                }
          ]
    },
    preFooter: {
      eyebrow: "PENDAMPINGAN PENUH PENGURUSAN IZIN",
      title: "Butuh Tim Profesional Mengurus Perizinan Perusahaan Anda Hingga Terbit?",
      desc: "Mulai dengan sesi scoping 30 menit gratis untuk pemetaan KBLI 2025, audit kesiapan dokumen, estimasi SLA, dan proposal Rencana Anggaran Biaya 3-Lapis (PNBP at-cost 0% markup).",
      primaryBtn: "Minta Proposal & Scoping Izin",
      secondaryBtn: 'Hubungi Kami via WhatsApp',
      trustLine: "Kantor Pusat Bandung & Operasional Jakarta Utara • Struktur 3-Lapis Biaya • Kebijakan 4 No's Anti-Suap • Ekosistem Alkanara Logistik",
    },
  },
  en: {
    home: 'Home',
    navAnalysis: 'Analysis',
    heroSimLink: "Or try the Self-Serve Permit Simulator",
    pillarCta: "View Service Scope & Documents",
    homeAllServices: {
      badge: "Full Scope • All 14 Service Clusters (00–13)",
      title: "Every Business Licensing & Permit Service We Handle.",
      subtitle: "Beyond the 4 priority pillars above, Alkanara Konsultan prepares dossiers and manages official filings across all 14 regulatory clusters below. Click any cluster to view deliverables.",
      segmentsLabel: "Covering All 22 PP 28/2025 Sectors & 4 Non-OSS Sectors (Click Sector):",
    },
    footer: {
      sinceBadge: 'Since April 2015',
      fourNosBadge: "4 No's Policy",
      analysisLink: 'Regulatory Analysis (68 Articles)',
      linkedInKonsultan: 'LinkedIn Alkanara Konsultan',
      youtubeLogistik: 'YouTube Alkanara Logistik',
      linkedInLogistik: 'LinkedIn Alkanara Logistik',
    },
    servicesHub: {
      metaTitle: 'Services — 14 Regulatory Clusters | Alkanara Konsultan',
      metaDesc: 'Complete index of 14 Indonesian business licensing clusters under PP 28/2025, KBLI 2025, Import-Export Lartas, PT PMA, BPOM, Halal, SNI, and non-OSS financial sectors.',
      badge: '14 Service Clusters • PP 28/2025 & Non-OSS',
      title: "Done-For-You Licensing & 14 Permit Filing Clusters",
      subtitle: "We prepare your dossiers, synchronize government portals (OSS-RBA, AHU, SINSW, CEISA 4.0), and follow through until your official permits are issued—under a transparent 3-tier fee model with 0% PNBP markup.",
      clusterPrefix: 'Cluster',
    },
    clusterPage: {
      techHeading: 'Technical Parameters & Regulatory Updates',
      simHeading: 'Interactive Process Simulation',
      simDesc: 'Test the step-by-step licensing workflow, required documents, and government portals before submitting an official application.',
      openSim: 'Launch Simulation',
      foundationLink: 'Cluster 00 Foundation (PP 28/2025)',
      faqBadge: 'Technical Q&A (GEO FAQ)',
      faqTitle: 'Key Questions & Direct Answers',
      officialHeading: 'Official Government Authority Links',
      officialSub: 'Verified government portals and statutory references:',
      ecoHeading: 'Ecosystem & Related Clusters',
      ecoSub: 'Logistics execution, customs, tax & next-stage clusters:',
    },
    directory: {
      metaTitle: '22+4 Sector Directory — PP 28/2025 | Alkanara Konsultan',
      metaDesc: 'Complete index of 22 Risk-Based Business Licensing (PBBR) sectors under PP No. 28/2025 (15 primary + 7 additional) and 4 non-OSS sectors (OJK, BI, Bappebti).',
      badge: '100% Complete Coverage • 22 PP 28/2025 Sectors + 4 Non-OSS',
      title: 'Indonesian 22+4 Sector Regulatory Directory',
      subtitle: "Complete mapping of 15 primary and 7 additional PBBR sectors (PP No. 28/2025) plus 4 non-OSS financial sectors. Alkanara Konsultan handles document preparation and cross-portal filing for every sector—click any sector to view service scope.",
      groupA: 'A. 15 Primary Sectors under PP No. 28/2025',
      groupB: 'B. 7 Additional Sectors under PP 28/2025 (Article 5(2))',
      groupC: 'C. 4 Non-OSS Sectors (OJK, Bank Indonesia & Bappebti)',
      sectorUnit: 'Sectors',
      clusterPrefix: 'Cluster',
    },
    simHub: {
      metaTitle: 'Simulations — Bento Training UI | Alkanara Konsultan',
      metaDesc: 'Lead Regulatory Trainer interactive licensing simulations: Lartas & BMTB Imports, PT PMA & Factory Setup, BPOM/Halal/SNI, Expat KITAS/K3, Digital/PDP, and Special Sectors.',
      badge: '6 Training-Grade Scenarios • Control Tower UI',
      title: 'Interactive Licensing Process Simulator',
      subtitle: 'Walk through each licensing stage with real-time decision branches, official government portals, SLAs, and field Red-Flag Alerts before official filing.',
      scenarioPrefix: 'Scenario',
    },
    simUI: {
      stepLabel: 'Stage',
      ofLabel: 'of',
      redFlagTitle: 'Mentor Note & Field Red-Flag Alert',
      officialPortal: 'Official Portal',
      regBasis: 'Regulatory Basis',
      slaLabel: 'SLA / Positive Fictitious',
      checklistTitle: 'Document & Output Checklist',
      nextStep: 'Continue to Next Stage',
      finishCta: "Proceed to Guided Document Preparation & Filing",
      whatsappCta: "Discuss Permit Handling via WhatsApp (+62 851-0433-0000)",
    },
    analisisHub: {
      metaTitle: 'Regulatory Analysis & Insights (68 A-to-Z Articles) | Alkanara Konsultan',
      metaDesc: 'Newsroom & Think-Tank regulatory analysis hub: 3 flagship Layer 1–3 articles and full 68-article A-to-Z roadmap on PP 28/2025, KBLI 2025, Import PI, and PT PMA Factory Setup.',
      badge: 'Newsroom & Think-Tank Grade • 3 Layers • 68 A-to-Z Articles',
      title: 'Regulatory Analysis & Insights Hub',
      subtitle: "2025–2026 regulatory briefs authored by Alkanara Konsultan’s active licensing practitioners—grounded in hands-on dossier preparation and cross-portal permit filings for local corporations and PT PMA.",
      flagshipHeading: 'Featured Analysis Articles (Full Text)',
      readMore: 'Read Full Analysis',
      roadmapHeading: 'Complete Population Map: 68 A-to-Z Analysis Articles',
      roadmapBadge: '14 Layer 1 • 44 Layer 2 • 10 Layer 3',
      l1Heading: 'Layer 1: Macro & Regulatory Foundation (14 Pillar Articles)',
      l2Heading: 'Layer 2: A-to-Z Single-Subject Deep Dives (44 Articles)',
      l3Heading: 'Layer 3: Cross-Sector Industry Playbooks (10 Playbooks)',
      liveBadge: 'Live',
    },
    articleUI: {
      tocTitle: 'Article Contents',
      copyLink: 'Copy Link',
      copied: 'Link Copied',
      printPdf: 'Print / PDF',
      relatedSim: 'Related Simulation',
      updatedLabel: 'Updated',
      publishedLabel: 'Published',
      geoBriefTitle: 'Executive Summary & Direct Answer (GEO Brief)',
      tableHeading: 'Regulatory Parameters & Comparison',
      caseStudyBadge: 'FIELD CASE STUDY',
      scenarioLabel: 'Scenario',
      rootCauseLabel: 'Root Cause',
      solutionLabel: 'Cross-Portal Orchestration Solution',
      resultLabel: 'Measurable Outcome',
      faqHeading: 'Technical Q&A (GEO FAQ)',
      refsHeading: 'Legal References & Official Portals',
      nextArticle: 'Next Layer Analysis',
      simCardKicker: 'Interactive Simulation',
      factChecked: 'Editorially Verified',
      deskName: "Alkanara Konsultan Licensing & Customs Practitioners (Since 2015)",
      portalsTitle: 'Related Government Portals',
      openCluster: 'Open Cluster Services',
      openClusterDesc: "Need hands-on document preparation and official permit filing in this cluster? Alkanara Konsultan manages pre-submission audits through permit issuance.",
    },
    about: {
      metaTitle: 'About Us — Alkanara Konsultan',
      metaDesc: 'Official profile of Alkanara Konsultan, founded April 2015 in Bandung, part of the PT Alkanara Pratama Logistik, MUC Consulting, and Finder U-CoE Unpad ecosystem.',
      badge: 'Founded April 2015 • Bandung & North Jakarta',
      title: 'Alkanara Konsultan',
      lead: "Active Indonesian business licensing and regulatory document-preparation consultancy since April 2015 within the integrated PT Alkanara Pratama Logistik (alkanaralogistik.com) ecosystem. Our team drafts technical dossiers, executes cross-portal filings (AHU, OSS-RBA, SINSW, SIINas, e-BPOM), and secures operational permits for local enterprises and PT PMA.",
      bandungTitle: 'Bandung Head Office',
      bandungAddr: 'Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Bandung (linked with Logistics HQ Jl. Kosar No. 150, Ujung Berung, Bandung 40619).',
      jakartaTitle: 'North Jakarta Operations',
      jakartaAddr: 'Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, North Jakarta (Tanjung Priok Port & Soekarno-Hatta Airport Operations).',
      sisterLabel: 'Sister Company',
      sisterDesc: 'Physical Sea/Air Freight execution, licensed customs brokerage (PPJK), and H-5 Pre-Audit Control Tower at Tanjung Priok and Soekarno-Hatta.',
      taxLabel: 'Tax & Legal Partner',
      taxDesc: 'Corporate tax advisory, Coretax DJP synchronization, and Transfer Pricing Documentation (PMK 172/2023).',
      academicLabel: 'Academic Collaboration',
      academicTitle: 'Finder U-CoE Universitas Padjadjaran',
      academicDesc: 'Evidence-based industrial policy, supply-chain governance, and regulatory research collaboration with Universitas Padjadjaran.',
      visitLink: 'Visit',
    },
    consult: {
      metaTitle: 'Consultation | Alkanara Konsultan',
      metaDesc: 'Diagnostic form for PP 28/2025 business licensing, PT PMA, or Lartas Import-Export connected directly to official Alkanara WhatsApp (+62 851-0433-0000).',
      badge: 'Fast Response • WhatsApp +62 851-0433-0000',
      title: 'Licensing Diagnostic & Consultation',
      subtitle: 'Select your entity profile and primary service cluster. Our system formats a technical brief for direct submission to Alkanara Konsultan consultants via WhatsApp.',
      pledgeTitle: 'Service Commitment',
      pledgeBody: "4 No's Policy (corporate & SOE anti-bribery standard) and transparent 3-Tier Fee Structure (official PNBP at-cost with 0% markup).",
      nameLabel: 'Name & Company',
      namePlaceholder: 'e.g. Alex / PT Nusantara Manufacturing',
      entityLabel: 'Entity Status',
      entities: ['PT PMA (Foreign-Owned Company)', 'Local PT / PMDN', 'CV / Individual / Cooperative', 'Foreign Representative (KPPA / KP3A / BUJKA)'],
      clusterLabel: 'Primary Service Cluster',
      notesLabel: 'Summary of Needs / HS Code / KBLI (Optional)',
      notesPlaceholder: 'e.g. Importing used machinery (BMTB) from Japan, or setting up a PMA factory in West Java...',
      submitBtn: 'Send via WhatsApp (+62 851-0433-0000)',
    },
    homeEditorial: {
          "badge": "Editorial & Regulatory Desk",
          "title": "Regulatory Briefs, Industry Playbooks & Field Case Studies.",
          "subtitle": "61+ in-depth briefs authored by Alkanara Konsultan’s licensing practitioners to help executives and legal teams navigate compliance.",
          "exploreBtn": "Explore All Analysis",
          "wireHeading": "More Regulatory Briefs",
          "readArticle": "Read Brief"
    },
    newsroom: {
          "allFilter": "All Briefs",
          "l1Filter": "Layer 1: Macro & Foundation",
          "l2Filter": "Layer 2: Single Subject",
          "l3Filter": "Layer 3: Industry Playbooks",
          "leadBadge": "Lead Story",
          "topBriefs": "Top Briefs",
          "moreBriefs": "Latest Regulatory News & Briefs",
          "showAllBtn": "Show All Articles"
    },
    clusterProcess: {
          "sectionBadge": "Regulations & Execution Workflow",
          "sectionTitle": "Legal Basis, Government Portals & 4-Stage Filing Process",
          "docsHeading": "Applicable Regulations & Portals",
          "portalsLabel": "Government Portals Handled",
          "regsHeading": "Primary Legal Basis",
          "processHeading": "4-Stage Alkanara Konsultan Execution Process",
          "steps": [
                {
                      "num": "01",
                      "title": "Pre-Screening & Document Audit",
                      "desc": "Verify KBLI 2025, HS Codes, spatial/capital eligibility, and initial corporate documents."
                },
                {
                      "num": "02",
                      "title": "Dossier Drafting & Alignment",
                      "desc": "Prepare technical filings, deeds, technical considerations (Pertek), and declarations."
                },
                {
                      "num": "03",
                      "title": "Cross-Portal Submission & Follow-Up",
                      "desc": "Submit applications across official portals and manage ministerial verification through approval."
                },
                {
                      "num": "04",
                      "title": "Permit Handover & Ongoing Compliance",
                      "desc": "Deliver issued official permits with post-issuance reporting guidance (LKPM/realization/SLA)."
                }
          ],
          "consultBtn": "Request Handling for This Cluster",
          "articlesHeading": "Related Analysis & Playbooks for This Cluster"
    },
    navMenu: {
          "allServices": "View All 14 Service Clusters",
          "groupFoundation": "Foundation, Entities & Spatial",
          "groupTrade": "Trade, Manufacturing & Environment",
          "groupProduct": "Products, Commerce, Digital & HR",
          "groupSpecial": "Strategic Sectors, IP & Non-OSS",
          "allSims": "All 6 Simulation Scenarios",
          "allAnalysis": "Newsroom & 61+ Analysis Articles",
          "analysisL1": "Layer 1: Macro & Regulatory Foundation",
          "analysisL2": "Layer 2: Single-Subject Briefs",
          "analysisL3": "Layer 3: Industry Playbooks",
          "langTitle": "Language"
    },
    waFloat: {
          "btnText": "Ask / WA",
          "title": "Alkanara Licensing Desk",
          "subtitle": "Ask about KBLI 2025, PT PMA, Import Permits (PI/Lartas), or chat on WhatsApp.",
          "placeholder": "Briefly describe your permit need...",
          "sendBtn": "Ask",
          "waCta": "Chat with Us on WhatsApp →",
          "waDefault": "Hello Alkanara Konsultan team, we would like to consult on business licensing and permit preparation.",
          "chips": [
                {
                      "label": "PT PMA & NIB",
                      "href": "/layanan/pendirian-pt-pma-modal/"
                },
                {
                      "label": "Import PI/Lartas",
                      "href": "/layanan/ekspor-impor-lartas/"
                },
                {
                      "label": "BPOM / Halal / SNI",
                      "href": "/layanan/bpom-alkes-halal-sni/"
                },
                {
                      "label": "Permit Simulator",
                      "href": "/simulasi/"
                },
                {
                      "label": "Scope Form",
                      "href": "/konsultasi/"
                }
          ]
    },
    preFooter: {
      eyebrow: "FULL-SERVICE PERMIT EXECUTION",
      title: "Need a Dedicated Team to Prepare, File & Secure Your Permits?",
      desc: "Start with a complimentary 30-minute scoping session to map KBLI 2025, audit document readiness, estimate SLA timelines, and receive a formal 3-tier fee proposal (0% markup on state PNBP fees).",
      primaryBtn: "Request Scope & Fee Proposal",
      secondaryBtn: 'Contact Us via WhatsApp',
      trustLine: "Bandung HQ & North Jakarta Operations • 3-Tier Fee Transparency • 4 No's Anti-Bribery Policy • Alkanara Logistics Ecosystem",
    },
  },
  zh: {
    home: '首页',
    navAnalysis: '深度分析',
    heroSimLink: "或先体验自助许可流程模拟器",
    pillarCta: "查看代办范围与文件清单",
    homeAllServices: {
      badge: "全范围覆盖 • 14 大许可代办集群 (00–13)",
      title: "我们承接的全部企业证照与许可代办服务。",
      subtitle: "除上述 4 项核心优先业务外，Alkanara Konsultan 团队全面承接以下全部 14 个监管集群的文件编制与官方申报代办。点击任意集群查看具体办理清单。",
      segmentsLabel: "全面覆盖 22 个 PP 28/2025 行业及 4 个非 OSS 金融行业（点击行业）：",
    },
    footer: {
      sinceBadge: '始于 2015年4月',
      fourNosBadge: '四不反腐准则',
      analysisLink: '监管深度分析 (68篇)',
      linkedInKonsultan: 'LinkedIn Alkanara Konsultan',
      youtubeLogistik: 'YouTube Alkanara Logistik',
      linkedInLogistik: 'LinkedIn Alkanara Logistik',
    },
    servicesHub: {
      metaTitle: '核心服务 — 14大监管服务集群 | Alkanara Konsultan',
      metaDesc: '完整索引印尼 PP 28/2025、KBLI 2025、进出口受限商品 (Lartas)、PT PMA、BPOM、清真认证、SNI 及非 OSS 金融监管的 14 大许可集群。',
      badge: '14大服务集群 • PP 28/2025 与非 OSS',
      title: "全流程许可代办与 14 大监管申报集群",
      subtitle: "我们为您起草全套文件、协同申报政府门户（OSS-RBA、AHU、SINSW、CEISA 4.0）并跟进至官方证照签发——实行三层透明收费，政府规费 0% 加价。",
      clusterPrefix: '集群',
    },
    clusterPage: {
      techHeading: '技术参数与最新法规动态',
      simHeading: '交互式许可流程模拟',
      simDesc: '在正式提交申请前，逐步模拟审批流程、所需文件及政府门户要求。',
      openSim: '启动流程模拟',
      foundationLink: '集群 00 基础架构 (PP 28/2025)',
      faqBadge: '技术问答 (GEO FAQ)',
      faqTitle: '核心问题与直接解答',
      officialHeading: '政府官方权威链接',
      officialSub: '经核验的官方门户与法规依据：',
      ecoHeading: '生态协同与关联集群',
      ecoSub: '物流清关、税务合规与后续集群：',
    },
    directory: {
      metaTitle: '22+4 行业许可目录 — PP 28/2025 | Alkanara Konsultan',
      metaDesc: '完整收录印尼 PP 28/2025 全部 22 个风险分级行业（15个主行业 + 7个新增行业）及 4 个非 OSS 金融与商品监管行业。',
      badge: '100% 完整覆盖 • 22个 PP 28/2025 行业 + 4个非 OSS',
      title: '印尼 22+4 行业监管目录',
      subtitle: "全面覆盖印尼 PP 28/2025 的 15 个主要行业、7 个新增行业及 4 个非 OSS 金融行业。Alkanara Konsultan 为每个行业提供从文件编制到跨门户申报的代办服务——点击任意行业查看服务范围。",
      groupA: 'A. PP 28/2025 15个主要行业',
      groupB: 'B. PP 28/2025 7个新增行业（第5条第2款）',
      groupC: 'C. 4个非 OSS 监管行业（OJK、印尼央行 BI 与 Bappebti）',
      sectorUnit: '个行业',
      clusterPrefix: '集群',
    },
    simHub: {
      metaTitle: '流程模拟 — Bento 培训交互界面 | Alkanara Konsultan',
      metaDesc: '印尼商业许可与进出口流程培训级交互模拟器：受限进口与二手机械 (BMTB)、PT PMA 建厂、BPOM/清真/SNI、外籍签证、数字合规及特殊行业。',
      badge: '6大培训级场景 • Control Tower 界面',
      title: '交互式许可流程模拟中心',
      subtitle: '通过实时决策分支、政府官方门户、法定审批时限 (SLA) 与现场红线预警，提前演练每一步许可流程。',
      scenarioPrefix: '场景',
    },
    simUI: {
      stepLabel: '阶段',
      ofLabel: '/',
      redFlagTitle: '导师提示与现场风险预警 (Red-Flag Alert)',
      officialPortal: '官方门户',
      regBasis: '法规依据',
      slaLabel: '审批时限 / 默示批准',
      checklistTitle: '文件与产出清单',
      nextStep: '进入下一阶段',
      finishCta: "继续预约专业文件编制与许可代办",
      whatsappCta: "通过 WhatsApp 沟通代办方案 (+62 851-0433-0000)",
    },
    analisisHub: {
      metaTitle: '监管分析与洞察中心 (68篇 A-to-Z 指南) | Alkanara Konsultan',
      metaDesc: '智库级印尼法规分析门户：包含 3 篇旗舰深度文章及覆盖 PP 28/2025、KBLI 2025、进口配额与建厂的 68 篇 A-to-Z 全景图谱。',
      badge: '新闻室与智库标准 • 3大层级 • 68篇 A-to-Z 文章',
      title: '监管分析与政策洞察中心',
      subtitle: "由 Alkanara Konsultan 一线执业许可顾问撰写的 2025–2026 监管实务解析——源于为本土企业及外资公司 (PT PMA) 实际代办文件与跨系统申报的现场经验。",
      flagshipHeading: '精选深度分析文章（全文已发布）',
      readMore: '阅读全文分析',
      roadmapHeading: '完整专题图谱：68 篇 A-to-Z 监管分析',
      roadmapBadge: '14篇 第一层 • 44篇 第二层 • 10篇 第三层',
      l1Heading: '第一层：宏观与法规基础（14篇支柱文章）',
      l2Heading: '第二层：A-to-Z 单一主题精解（44篇专题）',
      l3Heading: '第三层：跨行业实战手册与案例（10篇指南）',
      liveBadge: '已发布',
    },
    articleUI: {
      tocTitle: '文章目录',
      copyLink: '复制链接',
      copied: '链接已复制',
      printPdf: '打印 / PDF',
      relatedSim: '关联流程模拟',
      updatedLabel: '更新于',
      publishedLabel: '发布于',
      geoBriefTitle: '执行摘要与直接回答 (GEO Brief)',
      tableHeading: '核心参数与法规对比',
      caseStudyBadge: '实战案例复盘',
      scenarioLabel: '业务场景',
      rootCauseLabel: '核心症结',
      solutionLabel: '跨门户协同方案',
      resultLabel: '量化成果',
      faqHeading: '技术问答 (GEO FAQ)',
      refsHeading: '法规依据与官方门户',
      nextArticle: '下一层级深度分析',
      simCardKicker: '交互式模拟',
      factChecked: '编辑部核验',
      deskName: "Alkanara Konsultan 许可与关务执业团队（始于 2015 年）",
      portalsTitle: '相关政府门户',
      openCluster: '进入集群服务',
      openClusterDesc: "需要本集群的申请文件编制与官方许可代办服务？Alkanara Konsultan 团队全程负责申报前核查直至证照签发。",
    },
    about: {
      metaTitle: '关于我们 — Alkanara Konsultan',
      metaDesc: 'Alkanara Konsultan 成立于 2015 年 4 月，总部位于万隆，隶属 PT Alkanara Pratama Logistik、MUC Consulting 及巴查查兰大学 Finder U-CoE 协同生态。',
      badge: '始于 2015年4月 • 万隆与雅加达北区',
      title: 'Alkanara Konsultan',
      lead: "自 2015 年 4 月起专注于印尼商业许可文件编制与申报代办的顾问机构，隶属 PT Alkanara Pratama Logistik (alkanaralogistik.com) 一体化生态。我们为本土企业及外资公司 (PT PMA) 起草技术文件、对接 AHU/OSS-RBA/SINSW/SIINas/e-BPOM 申报并全程跟进至获批。",
      bandungTitle: '万隆总部',
      bandungAddr: 'Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Kota Bandung（直连物流总部 Jl. Kosar No. 150, Bandung 40619）。',
      jakartaTitle: '雅加达北区运营中心',
      jakartaAddr: 'Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, Jakarta Utara（丹戎不碌港与苏加诺-哈达机场现场清关）。',
      sisterLabel: '姊妹公司',
      sisterDesc: '提供海空运国际物流、持牌报关行 (PPJK) 及丹戎不碌港到港前 H-5 预审计服务。',
      taxLabel: '税务与法律伙伴',
      taxDesc: '企业税务咨询、Coretax DJP 数据同步及转让定价文档 (TP Doc, PMK 172/2023)。',
      academicLabel: '学术研究合作',
      academicTitle: '巴查查兰大学 Finder U-CoE',
      academicDesc: '与印尼巴查查兰大学开展产业政策、供应链治理与循证监管研究合作。',
      visitLink: '访问',
    },
    consult: {
      metaTitle: '在线咨询 | Alkanara Konsultan',
      metaDesc: 'PP 28/2025 商业许可、PT PMA 设立及进出口 Lartas 合规诊断表单，直连官方 WhatsApp (+62 851-0433-0000)。',
      badge: '快速响应 • WhatsApp +62 851-0433-0000',
      title: '许可需求诊断与顾问咨询',
      subtitle: '选择您的企业主体类型与核心服务集群，系统将自动生成技术摘要并直连 Alkanara Konsultan 官方 WhatsApp。',
      pledgeTitle: '服务承诺',
      pledgeBody: '严格执行四不反腐准则（符合跨国企业与国企审计标准）及三层透明费用结构（政府规费按实代缴、零加价）。',
      nameLabel: '姓名与公司名称',
      namePlaceholder: '例如：张伟 / PT Nusantara 制造',
      entityLabel: '企业主体类型',
      entities: ['外商投资公司 (PT PMA)', '本地有限责任公司 (PT Lokal)', '合伙企业 / 个人 / 合作社', '外国代表处 (KPPA / KP3A / BUJKA)'],
      clusterLabel: '核心服务集群',
      notesLabel: '需求简述 / HS 编码 / KBLI（选填）',
      notesPlaceholder: '例如：从中国进口二手机械 (BMTB)，或在西爪哇设立 PMA 工厂...',
      submitBtn: '发送至 WhatsApp (+62 851-0433-0000)',
    },
    homeEditorial: {
          "badge": "政策研究与深度专栏",
          "title": "印尼法规解析、行业实操手册与实战案例。",
          "subtitle": "由 Alkanara Konsultan 一线许可顾问撰写的 61+ 篇深度研究报告，助力企业高管与法务团队精准决策。",
          "exploreBtn": "浏览全部深度分析",
          "wireHeading": "更多法规快讯与专题",
          "readArticle": "阅读全文"
    },
    newsroom: {
          "allFilter": "全部文章",
          "l1Filter": "第1层：宏观与基础法规",
          "l2Filter": "第2层：单一主题深度解析",
          "l3Filter": "第3层：行业实操手册",
          "leadBadge": "头条深度",
          "topBriefs": "重点快讯",
          "moreBriefs": "最新法规动态与专题报道",
          "showAllBtn": "展开全部文章"
    },
    clusterProcess: {
          "sectionBadge": "法规依据与办理流程",
          "sectionTitle": "适用法规、政府门户与四步代办流程",
          "docsHeading": "适用法规与对接系统",
          "portalsLabel": "代办对接的政府门户",
          "regsHeading": "主要法律依据",
          "processHeading": "Alkanara Konsultan 四步专业代办流程",
          "steps": [
                {
                      "num": "01",
                      "title": "预审评估与文件核查",
                      "desc": "核验 KBLI 2025、HS 编码、空间规划/资本要求及企业基础文件。"
                },
                {
                      "num": "02",
                      "title": "申报文件编制与对齐",
                      "desc": "按各部委门户标准起草技术申请书、公证契约、技术意见书 (Pertek) 及声明函。"
                },
                {
                      "num": "03",
                      "title": "跨门户申报与审核跟进",
                      "desc": "在官方系统提交申请并全程跟进技术澄清与审批，直至获批签发。"
                },
                {
                      "num": "04",
                      "title": "证照交付与后续合规",
                      "desc": "交付官方正式证照，并附带后续定期申报指引（LKPM/进口实绩/SLA）。"
                }
          ],
          "consultBtn": "申请本集群许可代办",
          "articlesHeading": "本集群相关深度分析与实操手册"
    },
    navMenu: {
          "allServices": "查看全部 14 个许可服务集群",
          "groupFoundation": "基础法规、外资设厂与空间规划",
          "groupTrade": "进出口贸易、工业与环境",
          "groupProduct": "产品合规、商业、数字与用工",
          "groupSpecial": "战略行业、知识产权与非 OSS 金融",
          "allSims": "全部 6 个流程模拟场景",
          "allAnalysis": "新闻中心与 61+ 深度分析文章",
          "analysisL1": "第1层：宏观与基础法规",
          "analysisL2": "第2层：单一主题深度解析",
          "analysisL3": "第3层：行业实操手册",
          "langTitle": "语言选择"
    },
    waFloat: {
          "btnText": "咨询 / WA",
          "title": "Alkanara 许可顾问助手",
          "subtitle": "咨询 KBLI 2025、PT PMA、进口批文 (PI/Lartas) 或直接联系 WhatsApp。",
          "placeholder": "简述您的许可代办需求...",
          "sendBtn": "咨询",
          "waCta": "通过 WhatsApp 联系我们 →",
          "waDefault": "您好 Alkanara Konsultan 团队，我们希望咨询印尼企业证照与许可代办服务。",
          "chips": [
                {
                      "label": "PT PMA & NIB",
                      "href": "/layanan/pendirian-pt-pma-modal/"
                },
                {
                      "label": "进口批文 PI",
                      "href": "/layanan/ekspor-impor-lartas/"
                },
                {
                      "label": "BPOM / 清真 / SNI",
                      "href": "/layanan/bpom-alkes-halal-sni/"
                },
                {
                      "label": "流程模拟",
                      "href": "/simulasi/"
                },
                {
                      "label": "需求评估",
                      "href": "/konsultasi/"
                }
          ]
    },
    preFooter: {
      eyebrow: "全流程许可代办服务",
      title: "需要专业团队为您准备文件、提交申报并办妥公司证照吗？",
      desc: "立即预约 30 分钟免费评估，获取 KBLI 2025 映射、文件完备性核查、办理周期预估及三层透明报价方案（政府规费实报实销 0% 加价）。",
      primaryBtn: "申请代办评估与报价方案",
      secondaryBtn: '通过 WhatsApp 联系我们',
      trustLine: '万隆总部与雅加达北区运营 • 三层透明费用结构 • 四不反腐准则 • Alkanara 物流生态协同',
    },
  },
  ar: {
    home: 'الرئيسية',
    navAnalysis: 'التحليلات',
    heroSimLink: "أو جرّب محاكي مسار التراخيص الذاتي",
    pillarCta: "عرض نطاق الخدمة والمستندات",
    homeAllServices: {
      badge: "نطاق شامل • جميع المجموعات التنظيمية الـ 14 (00–13)",
      title: "جميع خدمات إعداد وتخليص التراخيص التي نتولاها.",
      subtitle: "بالإضافة إلى الركائز الأربع ذات الأولوية أعلاه، يتولى فريق Alkanara Konsultan إعداد الملفات واستخراج التراخيص الرسمية عبر جميع المجموعات الـ 14 التالية. انقر على أي مجموعة لعرض التفاصيل.",
      segmentsLabel: "تغطية جميع القطاعات الـ 22 في PP 28/2025 والقطاعات الـ 4 خارج OSS (انقر على القطاع):",
    },
    footer: {
      sinceBadge: 'منذ أبريل 2015',
      fourNosBadge: 'سياسة اللاءات الأربع',
      analysisLink: 'التحليلات التنظيمية (68 مقالاً)',
      linkedInKonsultan: 'لينكدإن Alkanara Konsultan',
      youtubeLogistik: 'يوتيوب Alkanara Logistik',
      linkedInLogistik: 'لينكدإن Alkanara Logistik',
    },
    servicesHub: {
      metaTitle: 'الخدمات — 14 مجموعة تنظيمية | Alkanara Konsultan',
      metaDesc: 'دليل شامل لـ 14 مجموعة تراخيص أعمال في إندونيسيا بموجب PP 28/2025 و KBLI 2025 والاستيراد والتصدير وتأسيس PT PMA و BPOM والحلال.',
      badge: '14 مجموعة خدمات • PP 28/2025 وخارج OSS',
      title: "خدمات المرافقة وإصدار التراخيص (14 مجموعة تنظيمية)",
      subtitle: "نتولى إعداد الملفات، ومزامنة البوابات الحكومية (OSS-RBA وAHU وSINSW وCEISA 4.0)، والمتابعة حتى صدور التراخيص الرسمية—بهيكل رسوم شفاف من 3 طبقات ودون أي زيادة على الرسوم الحكومية.",
      clusterPrefix: 'المجموعة',
    },
    clusterPage: {
      techHeading: 'المعايير التقنية والتحديثات التنظيمية',
      simHeading: 'محاكاة الإجراءات التفاعلية',
      simDesc: 'اختبر مسار التراخيص خطوة بخطوة مع المستندات المطلوبة والبوابات الحكومية قبل التقديم الرسمي.',
      openSim: 'بدء المحاكاة',
      foundationLink: 'أساس المجموعة 00 (PP 28/2025)',
      faqBadge: 'الأسئلة التقنية (GEO FAQ)',
      faqTitle: 'الأسئلة الرئيسية والإجابات المباشرة',
      officialHeading: 'روابط الجهات الحكومية الرسمية',
      officialSub: 'بوابات حكومية ومراجع قانونية موثقة:',
      ecoHeading: 'المنظومة والمجموعات ذات الصلة',
      ecoSub: 'التنفيذ اللوجستي والجمارك والضرائب والمجموعات المرتبطة:',
    },
    directory: {
      metaTitle: 'دليل 22+4 قطاعاً — PP 28/2025 | Alkanara Konsultan',
      metaDesc: 'فهرس كامل لـ 22 قطاعاً في نظام التراخيص القائم على المخاطر PP 28/2025 و 4 قطاعات مالية خارج OSS (OJK و BI و Bappebti).',
      badge: 'تغطية شاملة 100% • 22 قطاعاً PP 28/2025 + 4 خارج OSS',
      title: 'دليل القطاعات التنظيمية 22+4 في إندونيسيا',
      subtitle: "تغطية شاملة لـ 15 قطاعاً رئيسياً و7 قطاعات إضافية (PP 28/2025) بالإضافة إلى 4 قطاعات مالية خارج OSS. تتولى Alkanara Konsultan إعداد المستندات وتقديم الطلبات لكل قطاع—انقر على أي قطاع لعرض نطاق الخدمة.",
      groupA: 'أ. 15 قطاعاً أساسياً بموجب PP 28/2025',
      groupB: 'ب. 7 قطاعات إضافية (المادة 5 فقرة 2)',
      groupC: 'ج. 4 قطاعات خارج نظام OSS (هيئة OJK وبنك إندونيسيا و Bappebti)',
      sectorUnit: 'قطاعاً',
      clusterPrefix: 'المجموعة',
    },
    simHub: {
      metaTitle: 'المحاكاة التفاعلية — واجهة التدريب | Alkanara Konsultan',
      metaDesc: 'مركز المحاكاة التفاعلية لتراخيص الأعمال في إندونيسيا: استيراد Lartas والآلات المستعملة، تأسيس PT PMA والمصانع، BPOM والحلال، وتأشيرات العمل.',
      badge: '6 سيناريوهات تدريبية • لوحة التحكم',
      title: 'مركز محاكاة إجراءات التراخيص التفاعلي',
      subtitle: 'تتبع مسار التراخيص خطوة بخطوة مع نقاط القرار الفورية والبوابات الرسمية والمهل الزمنية وتنبيهات المخاطر الميدانية.',
      scenarioPrefix: 'سيناريو',
    },
    simUI: {
      stepLabel: 'المرحلة',
      ofLabel: 'من',
      redFlagTitle: 'ملاحظة الخبير وتنبيه المخاطر الميدانية',
      officialPortal: 'البوابة الرسمية',
      regBasis: 'الأساس التنظيمي',
      slaLabel: 'المدة النظامية / الموافقة التلقائية',
      checklistTitle: 'قائمة المستندات والمخرجات',
      nextStep: 'الانتقال إلى المرحلة التالية',
      finishCta: "المتابعة إلى خدمة إعداد وتقديم المستندات",
      whatsappCta: "ناقش تخليص التراخيص عبر واتساب (+62 851-0433-0000)",
    },
    analisisHub: {
      metaTitle: 'مركز التحليلات التنظيمية (68 مقالاً) | Alkanara Konsultan',
      metaDesc: 'مركز الدراسات والتحليلات التنظيمية: 3 مقالات رئيسية وخارطة طريق لـ 68 مقالاً حول PP 28/2025 و KBLI 2025 والاستيراد وتأسيس المصانع.',
      badge: 'معيار غرف الأخبار ومراكز الفكر • 3 طبقات • 68 مقالاً',
      title: 'مركز التحليلات والرؤى التنظيمية',
      subtitle: "دراسات تنظيمية لعامي 2025–2026 من إعداد ممارسي التراخيص في Alkanara Konsultan—مستندة إلى الخبرة العملية في تجهيز الملفات واستخراج التراخيص للشركات المحلية وشركات PT PMA.",
      flagshipHeading: 'المقالات التحليلية الرئيسية (منشورة بالكامل)',
      readMore: 'قراءة التحليل الكامل',
      roadmapHeading: 'الخارطة الشاملة: 68 مقالاً تحليلياً من الألف إلى الياء',
      roadmapBadge: '14 الطبقة الأولى • 44 الطبقة الثانية • 10 الطبقة الثالثة',
      l1Heading: 'الطبقة الأولى: الأساس الكلي والتنظيمي (14 مقالاً رئيسياً)',
      l2Heading: 'الطبقة الثانية: تحليلات متخصصة لموضوع واحد (44 مقالاً)',
      l3Heading: 'الطبقة الثالثة: أدلة القطاعات ودراسات الحالة (10 أدلة)',
      liveBadge: 'منشور',
    },
    articleUI: {
      tocTitle: 'محتويات المقال',
      copyLink: 'نسخ الرابط',
      copied: 'تم نسخ الرابط',
      printPdf: 'طباعة / PDF',
      relatedSim: 'المحاكاة المرتبطة',
      updatedLabel: 'تحديث',
      publishedLabel: 'نُشر في',
      geoBriefTitle: 'الملخص التنفيذي والإجابة المباشرة (GEO Brief)',
      tableHeading: 'المعايير والمقارنة التنظيمية',
      caseStudyBadge: 'دراسة حالة ميدانية',
      scenarioLabel: 'السيناريو',
      rootCauseLabel: 'السبب الجذري',
      solutionLabel: 'الحل المتكامل عبر البوابات',
      resultLabel: 'النتائج المحققة',
      faqHeading: 'الأسئلة التقنية (GEO FAQ)',
      refsHeading: 'المراجع القانونية والبوابات الرسمية',
      nextArticle: 'تحليل الطبقة التالية',
      simCardKicker: 'محاكاة تفاعلية',
      factChecked: 'مُراجع تحريرياً',
      deskName: "فريق ممارسي التراخيص والجمارك في Alkanara Konsultan (منذ 2015)",
      portalsTitle: 'البوابات الحكومية ذات الصلة',
      openCluster: 'فتح خدمات المجموعة',
      openClusterDesc: "هل تحتاج إلى مرافقة في إعداد الملفات واستخراج التراخيص الرسمية في هذه المجموعة؟ يتولى فريق Alkanara Konsultan التدقيق المسبق وحتى صدور الترخيص.",
    },
    about: {
      metaTitle: 'من نحن — Alkanara Konsultan',
      metaDesc: 'الملف الرسمي لـ Alkanara Konsultan التي تأسست في أبريل 2015 في باندونغ ضمن منظومة PT Alkanara Pratama Logistik و MUC Consulting.',
      badge: 'تأسست أبريل 2015 • باندونغ وشمال جاكرتا',
      title: 'Alkanara Konsultan',
      lead: "مكتب استشاري متخصص في إعداد وتقديم معاملات تراخيص الأعمال في إندونيسيا منذ أبريل 2015 ضمن منظومة PT Alkanara Pratama Logistik (alkanaralogistik.com). نعد الملفات الفنية ونقدم الطلبات عبر AHU وOSS-RBA وSINSW وSIINas وe-BPOM حتى صدور التراخيص.",
      bandungTitle: 'المقر الرئيسي في باندونغ',
      bandungAddr: 'Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Bandung (مرتبط بمقر اللوجستيات Jl. Kosar No. 150, 40619).',
      jakartaTitle: 'العمليات في شمال جاكرتا',
      jakartaAddr: 'Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, North Jakarta (عمليات ميناء تانجونغ بريوك ومطار سوكارنو هاتا).',
      sisterLabel: 'الشركة الشقيقة',
      sisterDesc: 'التنفيذ اللوجستي البحري والجوي، التخليص الجمركي المرخص (PPJK)، والتدقيق المسبق H-5 في الميناء.',
      taxLabel: 'شريك الضرائب والقانون',
      taxDesc: 'الاستشارات الضريبية للشركات، مزامنة Coretax DJP، ووثائق التسعير التحويلي (PMK 172/2023).',
      academicLabel: 'التعاون الأكاديمي',
      academicTitle: 'Finder U-CoE جامعة بادجادجاران',
      academicDesc: 'أبحاث السياسات الصناعية وحوكمة سلاسل الإمداد والأنظمة المبنية على الأدلة بالتعاون مع جامعة بادجادجاران.',
      visitLink: 'زيارة',
    },
    consult: {
      metaTitle: 'استشارة | Alkanara Konsultan',
      metaDesc: 'نموذج تشخيص احتياجات التراخيص بموجب PP 28/2025 وتأسيس PT PMA والاستيراد مرتبط مباشرة بواتساب Alkanara الرسمي (+62 851-0433-0000).',
      badge: 'استجابة سريعة • واتساب +62 851-0433-0000',
      title: 'تشخيص التراخيص والاستشارة',
      subtitle: 'اختر ملف الكيان ومجموعة الخدمات الرئيسية ليقوم النظام بإعداد ملخص تقني وإرساله مباشرة عبر واتساب.',
      pledgeTitle: 'التزام الخدمة',
      pledgeBody: 'سياسة اللاءات الأربع لمكافحة الرشوة وهيكل رسوم شفاف من 3 طبقات دون أي هامش إضافي على الرسوم الحكومية.',
      nameLabel: 'الاسم واسم الشركة',
      namePlaceholder: 'مثال: أحمد / PT Nusantara',
      entityLabel: 'نوع الكيان القانوني',
      entities: ['شركة برأس مال أجنبي (PT PMA)', 'شركة محلية (PT Lokal)', 'شراكة / فرد / تعاونية', 'مكتب تمثيل أجنبي (KPPA / KP3A / BUJKA)'],
      clusterLabel: 'مجموعة الخدمات الرئيسية',
      notesLabel: 'ملخص الاحتياجات / رمز HS / KBLI (اختياري)',
      notesPlaceholder: 'مثال: استيراد آلات أو تأسيس مصنع PT PMA في جاوة الغربية...',
      submitBtn: 'إرسال عبر واتساب (+62 851-0433-0000)',
    },
    homeEditorial: {
          "badge": "مركز التحليل والنشرات التنظيمية",
          "title": "دراسات تنظيمية، أدلة قطاعات ودراسات حالة ميدانية.",
          "subtitle": "أكثر من 61 دراسة معمقة من إعداد ممارسي التراخيص في Alkanara Konsultan لدعم قرارات الامتثال المؤسسي.",
          "exploreBtn": "استكشف جميع التحليلات",
          "wireHeading": "مقالات تحليلية أخرى",
          "readArticle": "اقرأ المقال"
    },
    newsroom: {
          "allFilter": "جميع المقالات",
          "l1Filter": "الطبقة 1: الإطار العام",
          "l2Filter": "الطبقة 2: موضوعات متخصصة",
          "l3Filter": "الطبقة 3: أدلة القطاعات",
          "leadBadge": "التحليل الرئيسي",
          "topBriefs": "أبرز الموجزات",
          "moreBriefs": "أحدث التقارير والتحليلات التنظيمية",
          "showAllBtn": "عرض جميع المقالات"
    },
    clusterProcess: {
          "sectionBadge": "اللوائح ومسار التنفيذ",
          "sectionTitle": "الأساس القانوني، البوابات الحكومية ومراحل الإنجاز الـ 4",
          "docsHeading": "اللوائح والأنظمة ذات الصلة",
          "portalsLabel": "البوابات الحكومية المشمولة",
          "regsHeading": "الأساس القانوني الرئيسي",
          "processHeading": "مراحل المرافقة الأربع لدى Alkanara Konsultan",
          "steps": [
                {
                      "num": "01",
                      "title": "الفحص المسبق وتدقيق الملفات",
                      "desc": "التحقق من رموز KBLI 2025 وHS Code والأهلية المكانية والمستندات الأساسية."
                },
                {
                      "num": "02",
                      "title": "إعداد ومواءمة الملف الفني",
                      "desc": "تجهيز الطلبات الفنية والعقود والموافقات الفنية وفق متطلبات الوزارات."
                },
                {
                      "num": "03",
                      "title": "التقديم عبر البوابات والمتابعة",
                      "desc": "رفع الطلبات ومتابعة المراجعات الفنية حتى صدور الموافقة الرسمية."
                },
                {
                      "num": "04",
                      "title": "تسليم التراخيص والامتثال اللاحق",
                      "desc": "تسليم التراخيص الرسمية مع إرشادات التقارير الدورية (LKPM والالتزامات)."
                }
          ],
          "consultBtn": "اطلب تخليص هذه المجموعة",
          "articlesHeading": "تحليلات وأدلة مرتبطة بهذه المجموعة"
    },
    navMenu: {
          "allServices": "عرض جميع مجموعات الخدمات الـ 14",
          "groupFoundation": "الأساس والشركات والتخطيط المكاني",
          "groupTrade": "التجارة والتصنيع والبيئة",
          "groupProduct": "المنتجات والتجارة والرقمنة والعمالة",
          "groupSpecial": "القطاعات الاستراتيجية والملكية الفكرية",
          "allSims": "جميع سيناريوهات المحاكاة الـ 6",
          "allAnalysis": "غرفة الأخبار وأكثر من 61 مقالاً تحليلياً",
          "analysisL1": "الطبقة 1: الإطار التنظيمي العام",
          "analysisL2": "الطبقة 2: تحليلات متخصصة",
          "analysisL3": "الطبقة 3: أدلة القطاعات",
          "langTitle": "اللغة"
    },
    waFloat: {
          "btnText": "استفسار / WA",
          "title": "مساعد التراخيص — Alkanara",
          "subtitle": "استفسر عن KBLI 2025 وPT PMA وتراخيص الاستيراد أو تواصل مباشرة عبر واتساب.",
          "placeholder": "اكتب باختصار احتياجك للترخيص...",
          "sendBtn": "اسأل",
          "waCta": "تواصل معنا عبر واتساب →",
          "waDefault": "مرحباً فريق Alkanara Konsultan، نرغب في الاستشارة حول إعداد واستخراج تراخيص الأعمال.",
          "chips": [
                {
                      "label": "PT PMA و NIB",
                      "href": "/layanan/pendirian-pt-pma-modal/"
                },
                {
                      "label": "تراخيص الاستيراد",
                      "href": "/layanan/ekspor-impor-lartas/"
                },
                {
                      "label": "BPOM / حلال / SNI",
                      "href": "/layanan/bpom-alkes-halal-sni/"
                },
                {
                      "label": "محاكاة التراخيص",
                      "href": "/simulasi/"
                },
                {
                      "label": "نموذج التقييم",
                      "href": "/konsultasi/"
                }
          ]
    },
    preFooter: {
      eyebrow: "تنفيذ متكامل لمعاملات التراخيص",
      title: "هل تحتاج إلى فريق متخصص لإعداد ملفات شركتك واستخراج تراخيصها بالكامل؟",
      desc: "ابدأ بجلسة تقييم مجانية لمدة 30 دقيقة لتحديد رموز KBLI 2025، وفحص جاهزية المستندات، وتقدير المدة الزمنية، واستلام عرض أسعار شفاف من 3 طبقات (رسوم حكومية دون زيادة).",
      primaryBtn: "اطلب نطاق العمل وعرض الأسعار",
      secondaryBtn: 'تواصل معنا عبر واتساب',
      trustLine: 'المقر الرئيسي باندونغ وعمليات شمال جاكرتا • شفافية 3 طبقات للرسوم • سياسة اللاءات الأربع • منظومة Alkanara',
    },
  },
  ja: {
    home: 'ホーム',
    navAnalysis: '規制分析',
    heroSimLink: "セルフ許認可シミュレーターを試す",
    pillarCta: "代行範囲と必要書類を見る",
    homeAllServices: {
      badge: "全対応範囲 • 全14許認可クラスター (00–13)",
      title: "当社が対応する全事業許認可・書類作成代行サービス。",
      subtitle: "上記の主要4分野に加え、Alkanara Konsultanは以下14クラスターすべての申請書類作成から許認可取得まで一貫代行します。各クラスターをクリックして詳細をご確認ください。",
      segmentsLabel: "PP 28/2025 全22業種および非OSS 4業種を完全網羅（業種をクリック）：",
    },
    footer: {
      sinceBadge: '2015年4月設立',
      fourNosBadge: '4 No’s 腐敗防止方針',
      analysisLink: '規制分析 (全68本)',
      linkedInKonsultan: 'LinkedIn Alkanara Konsultan',
      youtubeLogistik: 'YouTube Alkanara Logistik',
      linkedInLogistik: 'LinkedIn Alkanara Logistik',
    },
    servicesHub: {
      metaTitle: 'サービス — 14の規制クラスター | Alkanara Konsultan',
      metaDesc: 'PP 28/2025、KBLI 2025、輸出入Lartas規制、PT PMA設立、BPOM、ハラール、SNI、OSS対象外金融分野を網羅する14の許認可クラスター一覧。',
      badge: '14サービス・クラスター • PP 28/2025 & 非OSS',
      title: "許認可取得の申請代行・14クラスター別サービス一覧",
      subtitle: "申請書類の作成から政府ポータル（OSS-RBA・AHU・SINSW・CEISA 4.0）での申請・審査フォローまで一貫代行。政府実費（PNBP）上乗せ0%の透明な3層料金体系です。",
      clusterPrefix: 'クラスター',
    },
    clusterPage: {
      techHeading: '技術パラメータ・最新規制アップデート',
      simHeading: 'インタラクティブ許認可シミュレーション',
      simDesc: '本申請の前に、ステップごとの申請手順・必要書類・政府ポータルを事前に検証できます。',
      openSim: 'シミュレーションを開始',
      foundationLink: 'クラスター00 基礎規制 (PP 28/2025)',
      faqBadge: '技術Q&A (GEO FAQ)',
      faqTitle: '主要な質問と直接回答',
      officialHeading: '政府公式ポータルリンク',
      officialSub: '検証済みの公式ポータル・法令根拠：',
      ecoHeading: 'エコシステム・関連クラスター',
      ecoSub: '物流通関・税務・後続クラスターとの連携：',
    },
    directory: {
      metaTitle: '22+4業種ディレクトリ — PP 28/2025 | Alkanara Konsultan',
      metaDesc: 'インドネシアPP 28/2025リスクベース許認可の全22業種（主要15業種＋追加7業種）およびOSS対象外金融4業種の完全インデックス。',
      badge: '100%網羅 • PP 28/2025 全22業種 + 非OSS 4業種',
      title: 'インドネシア 22+4業種 規制ディレクトリ',
      subtitle: "PP 28/2025に基づく主要15業種・追加7業種および非OSS金融4業種を完全網羅。Alkanara Konsultanが各業種の書類作成・ポータル申請を代行します。業種をクリックして対応範囲をご確認ください。",
      groupA: 'A. PP 28/2025 主要15業種',
      groupB: 'B. PP 28/2025 追加7業種（第5条第2項）',
      groupC: 'C. OSS対象外4業種（OJK・インドネシア銀行・Bappebti）',
      sectorUnit: '業種',
      clusterPrefix: 'クラスター',
    },
    simHub: {
      metaTitle: 'シミュレーション — Bento Training UI | Alkanara Konsultan',
      metaDesc: 'インドネシア許認可・通関プロセスの実践型シミュレーター（Lartas/BMTB輸入、PT PMA工場設立、BPOM/ハラール/SNI、TKAビザ、デジタル/PDP、特殊業種）。',
      badge: '6つの実践シナリオ • Control Tower UI',
      title: 'インタラクティブ許認可プロセス・シミュレーター',
      subtitle: '判断分岐、政府公式ポータル、標準処理期間 (SLA)、実務上の注意点 (Red-Flag Alert) を段階的に確認できます。',
      scenarioPrefix: 'シナリオ',
    },
    simUI: {
      stepLabel: 'ステップ',
      ofLabel: '/',
      redFlagTitle: '実務指導メモ・現場リスク警告 (Red-Flag Alert)',
      officialPortal: '公式ポータル',
      regBasis: '法令根拠',
      slaLabel: '処理期間 (SLA) / みなし承認',
      checklistTitle: '必要書類・成果物チェックリスト',
      nextStep: '次のステップへ進む',
      finishCta: "書類作成・申請代行の相談へ進む",
      whatsappCta: "WhatsAppで申請代行を相談する (+62 851-0433-0000)",
    },
    analisisHub: {
      metaTitle: '規制分析・インサイトセンター (全68本) | Alkanara Konsultan',
      metaDesc: 'シンクタンク品質のインドネシア規制分析ハブ：第1〜3層の主要解説3本と、PP 28/2025・KBLI 2025・輸入承認・PMA工場設立を網羅する全68本のロードマップ。',
      badge: 'シンクタンク基準 • 3階層 • 全68本ロードマップ',
      title: '規制分析・政策インサイトセンター',
      subtitle: "2025–2026年規制に関する実務ブリーフ。Alkanara Konsultanの許認可実務チームが、現地法人・外資法人（PT PMA）の書類作成および申請代行の現場経験に基づき執筆しています。",
      flagshipHeading: '主要分析記事（全文公開中）',
      readMore: '詳細分析を読む',
      roadmapHeading: '全68本 A-to-Z 規制分析マップ',
      roadmapBadge: '第1層 14本 • 第2層 44本 • 第3層 10本',
      l1Heading: '第1層：マクロ・規制基盤（主要14本）',
      l2Heading: '第2層：テーマ別A-to-Z詳細解説（44本）',
      l3Heading: '第3層：業界別プレイブック・実務事例（10本）',
      liveBadge: '公開中',
    },
    articleUI: {
      tocTitle: '記事目次',
      copyLink: 'リンクをコピー',
      copied: 'コピーしました',
      printPdf: '印刷 / PDF保存',
      relatedSim: '関連シミュレーション',
      updatedLabel: '更新日',
      publishedLabel: '公開日',
      geoBriefTitle: 'エグゼクティブサマリー・直接回答 (GEO Brief)',
      tableHeading: '規制パラメータ・比較表',
      caseStudyBadge: '実務ケーススタディ',
      scenarioLabel: '案件シナリオ',
      rootCauseLabel: '課題の根本原因',
      solutionLabel: 'ポータル横断ソリューション',
      resultLabel: '定量的な成果',
      faqHeading: '技術Q&A (GEO FAQ)',
      refsHeading: '法令根拠・公式ポータル',
      nextArticle: '次の階層の分析記事',
      simCardKicker: 'インタラクティブ模擬体験',
      factChecked: '編集部検証済み',
      deskName: "Alkanara Konsultan 許認可・通関実務チーム（2015年創業）",
      portalsTitle: '関連政府ポータル',
      openCluster: '該当クラスターを見る',
      openClusterDesc: "このクラスターの書類作成・公式申請代行をご希望ですか？Alkanara Konsultanが事前精査から許可証発行まで一貫対応します。",
    },
    about: {
      metaTitle: '会社概要 — Alkanara Konsultan',
      metaDesc: '2015年4月バンドン設立。PT Alkanara Pratama Logistik、MUC Consulting、パジャジャラン大学 Finder U-CoE と連携する規制・許認可専門ファーム。',
      badge: '2015年4月設立 • バンドン本社 & 北ジャカルタ',
      title: 'Alkanara Konsultan',
      lead: "2015年4月創業、PT Alkanara Pratama Logistik（alkanaralogistik.com）グループの事業許認可・書類作成コンサルタント。技術書類の作成からAHU・OSS-RBA・SINSW・SIINas・e-BPOMへの申請、許可証取得まで現地法人・PT PMAを伴走支援します。",
      bandungTitle: 'バンドン本社',
      bandungAddr: 'Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Bandung（物流HQ Jl. Kosar No. 150, 40619 と連携）。',
      jakartaTitle: '北ジャカルタ拠点',
      jakartaAddr: 'Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, North Jakarta（タンジュンプリオク港・スカルノハッタ空港対応）。',
      sisterLabel: '姉妹会社',
      sisterDesc: '海上・航空輸送、公認通関業者 (PPJK)、タンジュンプリオク港入港5日前事前監査 (H-5 Pre-Audit) を実行。',
      taxLabel: '税務・法務パートナー',
      taxDesc: '法人税務、Coretax DJP 連携、移転価格文書化 (TP Doc, PMK 172/2023) を支援。',
      academicLabel: '産学連携',
      academicTitle: 'パジャジャラン大学 Finder U-CoE',
      academicDesc: '産業政策・サプライチェーンガバナンスに関する共同研究を推進。',
      visitLink: '公式サイト',
    },
    consult: {
      metaTitle: 'ご相談・診断 | Alkanara Konsultan',
      metaDesc: 'PP 28/2025 許認可、PT PMA 設立、輸出入Lartas規制の診断フォーム。公式 WhatsApp (+62 851-0433-0000) へ直結。',
      badge: '迅速対応 • WhatsApp +62 851-0433-0000',
      title: '許認可診断・オンライン相談',
      subtitle: '法人形態と主要クラスターを選択すると、技術サマリーを自動作成し公式 WhatsApp へ直接送信できます。',
      pledgeTitle: 'サービス規範',
      pledgeBody: '4 No’s 腐敗防止方針および透明な3層料金体系（政府手数料は実費・上乗せ0%）を徹底しています。',
      nameLabel: 'お名前・貴社名',
      namePlaceholder: '例：田中 / PT Nusantara Manufacturing',
      entityLabel: '法人形態',
      entities: ['外資系企業 (PT PMA)', '内資法人 (PT Lokal)', 'CV・個人・協同組合', '駐在員事務所 (KPPA / KP3A / BUJKA)'],
      clusterLabel: '主なご相談クラスター',
      notesLabel: 'ご相談概要・HSコード・KBLI（任意）',
      notesPlaceholder: '例：日本からの工作機械輸入 (BMTB)、西ジャワでのPMA工場設立など...',
      submitBtn: 'WhatsApp で送信 (+62 851-0433-0000)',
    },
    homeEditorial: {
          "badge": "規制分析・エディトリアル",
          "title": "インドネシア規制ブリーフ・業界プレイブック・実務事例。",
          "subtitle": "Alkanara Konsultanの許認可実務チームが執筆した61本以上の詳細分析レポートで、経営陣・法務の意思決定を支援します。",
          "exploreBtn": "すべての分析を見る",
          "wireHeading": "その他の注目レポート",
          "readArticle": "記事を読む"
    },
    newsroom: {
          "allFilter": "すべての記事",
          "l1Filter": "第1層：マクロ・基盤規制",
          "l2Filter": "第2層：個別テーマ解説",
          "l3Filter": "第3層：業界プレイブック",
          "leadBadge": "トップ特集",
          "topBriefs": "主要ブリーフ",
          "moreBriefs": "最新の規制ニュース・分析一覧",
          "showAllBtn": "すべての記事を表示"
    },
    clusterProcess: {
          "sectionBadge": "関連法規・申請プロセス",
          "sectionTitle": "根拠法令・政府ポータル・4段階の申請代行プロセス",
          "docsHeading": "適用法令・対象ポータル",
          "portalsLabel": "対応する政府ポータル",
          "regsHeading": "主な法的根拠",
          "processHeading": "Alkanara Konsultanの4段階代行プロセス",
          "steps": [
                {
                      "num": "01",
                      "title": "事前スクリーニング・書類精査",
                      "desc": "KBLI 2025、HSコード、立地・資本要件および既存書類の適合性を確認します。"
                },
                {
                      "num": "02",
                      "title": "申請書類の作成・整合性調整",
                      "desc": "各省庁の基準に沿った技術書類、定款、技術意見書（Pertek）等を作成します。"
                },
                {
                      "num": "03",
                      "title": "ポータル申請・審査フォロー",
                      "desc": "公式ポータルへ提出し、技術審査や照会対応を発行まで一貫して管理します。"
                },
                {
                      "num": "04",
                      "title": "許可証の納品・継続コンプライアンス",
                      "desc": "取得した公式許可証を納品し、定期報告（LKPM・実績報告等）をご案内します。"
                }
          ],
          "consultBtn": "このクラスターの代行を相談する",
          "articlesHeading": "このクラスターに関連する分析記事・プレイブック"
    },
    navMenu: {
          "allServices": "全14サービスクラスターを見る",
          "groupFoundation": "基盤法規・法人設立・空間許認可",
          "groupTrade": "輸出入・製造業・環境許認可",
          "groupProduct": "製品認証・商業・デジタル・労務",
          "groupSpecial": "戦略分野・知財・非OSS金融",
          "allSims": "全6シミュレーションシナリオ",
          "allAnalysis": "ニュースルーム・61本以上の分析記事",
          "analysisL1": "第1層：マクロ・基盤規制",
          "analysisL2": "第2層：個別テーマ解説",
          "analysisL3": "第3層：業界プレイブック",
          "langTitle": "言語"
    },
    waFloat: {
          "btnText": "相談 / WA",
          "title": "Alkanara 許認可デスク",
          "subtitle": "KBLI 2025、PT PMA、輸入許可(PI/Lartas)のご質問やWhatsApp直接相談はこちら。",
          "placeholder": "ご希望の許認可をご入力ください...",
          "sendBtn": "相談",
          "waCta": "WhatsAppで相談する →",
          "waDefault": "Alkanara Konsultanご担当者様、インドネシアの事業許認可・書類作成代行について相談希望です。",
          "chips": [
                {
                      "label": "PT PMA・NIB",
                      "href": "/layanan/pendirian-pt-pma-modal/"
                },
                {
                      "label": "輸入承認 PI",
                      "href": "/layanan/ekspor-impor-lartas/"
                },
                {
                      "label": "BPOM・ハラール・SNI",
                      "href": "/layanan/bpom-alkes-halal-sni/"
                },
                {
                      "label": "シミュレーター",
                      "href": "/simulasi/"
                },
                {
                      "label": "お見積り依頼",
                      "href": "/konsultasi/"
                }
          ]
    },
    preFooter: {
      eyebrow: "許認可の書類作成から取得まで一括代行",
      title: "貴社の許認可書類の作成・申請・取得を専任チームに任せませんか？",
      desc: "まずは30分の無料スコーピング面談で、KBLI 2025マッピング、書類準備状況の確認、取得期間の見積り、および政府実費上乗せ0%の3層料金お見積書をご案内します。",
      primaryBtn: "代行範囲・お見積りを依頼する",
      secondaryBtn: 'WhatsApp で問い合わせる',
      trustLine: 'バンドン本社・北ジャカルタ拠点 • 3層透明料金体系 • 4 No’s 腐敗防止方針 • Alkanara 物流エコシステム',
    },
  },
  ko: {
    home: '홈',
    navAnalysis: '규제 분석',
    heroSimLink: "또는 셀프 인허가 시뮬레이터 체험하기",
    pillarCta: "대행 범위 및 구비서류 보기",
    homeAllServices: {
      badge: "전체 서비스 범위 • 14개 인허가 클러스터 (00–13)",
      title: "당사가 전담 대행하는 모든 사업 인허가 및 서류 작성 서비스.",
      subtitle: "위 4대 핵심 분야 외에도 Alkanara Konsultan는 아래 14개 규제 클러스터 전체의 서류 작성 및 공식 허가 접수를 대행합니다. 클러스터를 클릭하여 상세 범위를 확인하세요.",
      segmentsLabel: "PP 28/2025 22개 업종 및 비OSS 4개 업종 전체 지원 (업종 클릭):",
    },
    footer: {
      sinceBadge: '2015년 4월 설립',
      fourNosBadge: '4 No’s 반부패 정책',
      analysisLink: '규제 분석 (68개 아티클)',
      linkedInKonsultan: 'LinkedIn Alkanara Konsultan',
      youtubeLogistik: 'YouTube Alkanara Logistik',
      linkedInLogistik: 'LinkedIn Alkanara Logistik',
    },
    servicesHub: {
      metaTitle: '서비스 — 14개 규제 클러스터 | Alkanara Konsultan',
      metaDesc: '인도네시아 PP 28/2025, KBLI 2025, 수출입 Lartas, 외자법인(PT PMA), BPOM, 할랄, SNI 및 비OSS 금융 분야 14개 인허가 클러스터 전체 안내.',
      badge: '14개 서비스 클러스터 • PP 28/2025 & 비OSS',
      title: "인허가 서류 작성·신청 대행 및 14개 규제 클러스터",
      subtitle: "당사는 신청 서류 작성, 정부 포털(OSS-RBA, AHU, SINSW, CEISA 4.0) 접수 및 심사 대응을 대행하여 공식 허가 발급까지 완료하며, 정부 공과금(PNBP) 추가 비용 없는 투명한 3단계 요금제를 적용합니다.",
      clusterPrefix: '클러스터',
    },
    clusterPage: {
      techHeading: '기술 파라미터 및 최신 규제 업데이트',
      simHeading: '인터랙티브 인허가 시뮬레이션',
      simDesc: '정식 신청 전 단계별 인허가 절차, 구비 서류 및 정부 포털 요구사항을 미리 시뮬레이션하세요.',
      openSim: '시뮬레이션 시작',
      foundationLink: '클러스터 00 기초 규제 (PP 28/2025)',
      faqBadge: '기술 Q&A (GEO FAQ)',
      faqTitle: '핵심 질문 및 직접 답변',
      officialHeading: '정부 공식 기관 링크',
      officialSub: '검증된 정부 포털 및 법령 근거:',
      ecoHeading: '생태계 및 연관 클러스터',
      ecoSub: '물류·통관, 세무 및 후속 클러스터 연계:',
    },
    directory: {
      metaTitle: '22+4 업종 디렉토리 — PP 28/2025 | Alkanara Konsultan',
      metaDesc: '인도네시아 PP 28/2025 위험기반 인허가(PBBR) 전체 22개 업종 및 비OSS 금융 4개 업종 완벽 색인.',
      badge: '100% 전체 수록 • PP 28/2025 22개 업종 + 비OSS 4개',
      title: '인도네시아 22+4 업종 규제 디렉토리',
      subtitle: "PP 28/2025 15개 주요 업종·7개 추가 업종 및 비OSS 4개 금융 업종 전체 매핑. Alkanara Konsultan가 모든 업종의 서류 작성 및 포털 접수를 대행합니다. 업종을 클릭하여 대행 범위를 확인하세요.",
      groupA: 'A. PP 28/2025 15개 주요 업종',
      groupB: 'B. PP 28/2025 7개 추가 업종 (제5조 2항)',
      groupC: 'C. OSS 외부 4개 업종 (OJK·인도네시아 중앙은행·Bappebti)',
      sectorUnit: '개 업종',
      clusterPrefix: '클러스터',
    },
    simHub: {
      metaTitle: '시뮬레이션 — Bento Training UI | Alkanara Konsultan',
      metaDesc: '인도네시아 사업 인허가 및 수출입 실무 시뮬레이터: Lartas·중고기계(BMTB) 수입, PT PMA 공장 설립, BPOM/할랄/SNI, 취업비자, 디지털/PDP, 특수 업종.',
      badge: '6개 실무 교육 시나리오 • Control Tower UI',
      title: '인터랙티브 인허가 프로세스 시뮬레이터',
      subtitle: '의사결정 분기, 정부 포털, 법정 처리기한(SLA) 및 현장 리스크 경고(Red-Flag Alert)를 단계별로 체험하세요.',
      scenarioPrefix: '시나리오',
    },
    simUI: {
      stepLabel: '단계',
      ofLabel: '/',
      redFlagTitle: '전문가 노트 및 현장 리스크 경고 (Red-Flag Alert)',
      officialPortal: '공식 포털',
      regBasis: '법적 근거',
      slaLabel: '처리기한 (SLA) / 간주승인',
      checklistTitle: '서류 및 산출물 체크리스트',
      nextStep: '다음 단계로 이동',
      finishCta: "전문 서류 작성 및 인허가 대행 진행하기",
      whatsappCta: "WhatsApp으로 인허가 대행 상담하기 (+62 851-0433-0000)",
    },
    analisisHub: {
      metaTitle: '규제 분석 및 인사이트 센터 (68개 아티클) | Alkanara Konsultan',
      metaDesc: '싱크탱크급 인도네시아 규제 분석 허브: 3개 핵심 아티클 및 PP 28/2025, KBLI 2025, 수입승인, PMA 공장 설립을 망라한 68개 로드맵.',
      badge: '뉴스룸 & 싱크탱크 기준 • 3계층 • 68개 아티클',
      title: '규제 분석 및 인사이트 센터',
      subtitle: "Alkanara Konsultan 현업 인허가 실무진이 작성한 2025–2026 규제 분석 브리핑—현지 법인 및 외자법인(PT PMA)의 실제 서류 작성·포털 접수 실무 경험을 바탕으로 제공합니다.",
      flagshipHeading: '주요 심층 분석 아티클 (전문 공개)',
      readMore: '전체 분석 읽기',
      roadmapHeading: '전체 68개 A-to-Z 규제 분석 로드맵',
      roadmapBadge: '1계층 14개 • 2계층 44개 • 3계층 10개',
      l1Heading: '1계층: 거시 및 규제 기반 (14개 핵심 아티클)',
      l2Heading: '2계층: A-to-Z 단일 주제 심층 분석 (44개)',
      l3Heading: '3계층: 산업별 실무 플레이북 (10개)',
      liveBadge: '공개됨',
    },
    articleUI: {
      tocTitle: '목차',
      copyLink: '링크 복사',
      copied: '복사 완료',
      printPdf: '인쇄 / PDF',
      relatedSim: '연관 시뮬레이션',
      updatedLabel: '업데이트',
      publishedLabel: '발행일',
      geoBriefTitle: '핵심 요약 및 직접 답변 (GEO Brief)',
      tableHeading: '규제 파라미터 및 비교',
      caseStudyBadge: '현장 케이스 스터디',
      scenarioLabel: '시나리오',
      rootCauseLabel: '핵심 원인',
      solutionLabel: '포털 통합 해결 방안',
      resultLabel: '정량적 성과',
      faqHeading: '기술 Q&A (GEO FAQ)',
      refsHeading: '법적 근거 및 공식 포털',
      nextArticle: '다음 계층 분석 보기',
      simCardKicker: '인터랙티브 시뮬레이션',
      factChecked: '에디토리얼 검증 완료',
      deskName: "Alkanara Konsultan 인허가·통관 실무팀 (2015년 설립)",
      portalsTitle: '관련 정부 포털',
      openCluster: '해당 클러스터 서비스 보기',
      openClusterDesc: "이 클러스터의 신청 서류 작성과 공식 인허가 대행이 필요하신가요? Alkanara Konsultan가 사전 검토부터 허가 발급까지 전담 관리합니다.",
    },
    about: {
      metaTitle: '회사소개 — Alkanara Konsultan',
      metaDesc: '2015년 4월 반둥 설립. PT Alkanara Pratama Logistik, MUC Consulting 및 파자자란 대학교 Finder U-CoE와 함께하는 규제·인허가 전문 컨설팅.',
      badge: '2015년 4월 설립 • 반둥 본사 & 북자카르타',
      title: 'Alkanara Konsultan',
      lead: "2015년 4월 설립된 인도네시아 사업 인허가 서류 작성 및 신청 대행 컨설팅사로, PT Alkanara Pratama Logistik(alkanaralogistik.com) 통합 생태계의 일원입니다. 현지 기업과 외자법인(PT PMA)을 위해 기술 서류 작성 및 AHU·OSS-RBA·SINSW·SIINas·e-BPOM 접수를 수행합니다.",
      bandungTitle: '반둥 본사',
      bandungAddr: 'Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Bandung (물류 본사 Jl. Kosar No. 150, 40619 연계).',
      jakartaTitle: '북자카르타 운영센터',
      jakartaAddr: 'Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, North Jakarta (탄중 프리옥 항만 및 수카르노 하타 공항 지원).',
      sisterLabel: '자매 회사',
      sisterDesc: '해상/항공 물류, 공식 통관사(PPJK), 입항 5일 전 H-5 사전 통관 감사 실행.',
      taxLabel: '세무·법률 파트너',
      taxDesc: '법인 세무 자문, Coretax DJP 연동 및 이전가격 문서화(TP Doc, PMK 172/2023) 지원.',
      academicLabel: '산학 연구 협력',
      academicTitle: '파자자란 대학교 Finder U-CoE',
      academicDesc: '파자자란 대학교와 산업 정책 및 공급망 거버넌스 공동 연구 수행.',
      visitLink: '방문하기',
    },
    consult: {
      metaTitle: '상담 신청 | Alkanara Konsultan',
      metaDesc: 'PP 28/2025 사업 인허가, PT PMA 설립 및 수출입 Lartas 진단 폼. 공식 WhatsApp (+62 851-0433-0000)으로 즉시 연결됩니다.',
      badge: '신속 응답 • WhatsApp +62 851-0433-0000',
      title: '인허가 진단 및 전문가 상담',
      subtitle: '법인 형태와 주요 서비스 클러스터를 선택하시면 기술 요약본이 생성되어 WhatsApp으로 즉시 전송됩니다.',
      pledgeTitle: '서비스 원칙',
      pledgeBody: '4 No’s 반부패 원칙 및 정부 수수료 실비 정산(마크업 0%) 기반의 3단계 투명 비용 구조를 준수합니다.',
      nameLabel: '성함 및 회사명',
      namePlaceholder: '예: 김민수 / PT Nusantara 제조',
      entityLabel: '법인 형태',
      entities: ['외자법인 (PT PMA)', '내국법인 (PT Lokal)', 'CV / 개인 / 협동조합', '외국기업 대표사무소 (KPPA / KP3A / BUJKA)'],
      clusterLabel: '주요 서비스 클러스터',
      notesLabel: '요청 사항 / HS 코드 / KBLI (선택)',
      notesPlaceholder: '예: 한국발 중고기계(BMTB) 수입 또는 서부자바 PMA 공장 설립...',
      submitBtn: 'WhatsApp으로 전송 (+62 851-0433-0000)',
    },
    homeEditorial: {
          "badge": "규제 분석 및 에디토리얼",
          "title": "인도네시아 규제 브리핑, 산업 플레이북 및 현장 사례.",
          "subtitle": "Alkanara Konsultan 인허가 실무팀이 작성한 61편 이상의 심층 분석 리포트로 경영진과 법무팀의 컴플라이언스 의사결정을 지원합니다.",
          "exploreBtn": "전체 분석 탐색하기",
          "wireHeading": "주요 분석 리포트 더보기",
          "readArticle": "기사 읽기"
    },
    newsroom: {
          "allFilter": "전체 기사",
          "l1Filter": "1단계: 거시 및 기반 규제",
          "l2Filter": "2단계: 단일 주제 심층 분석",
          "l3Filter": "3단계: 산업별 플레이북",
          "leadBadge": "주요 특집",
          "topBriefs": "핵심 브리핑",
          "moreBriefs": "최신 규제 뉴스 및 분석 아카이브",
          "showAllBtn": "전체 기사 보기"
    },
    clusterProcess: {
          "sectionBadge": "관련 법규 및 진행 절차",
          "sectionTitle": "법적 근거, 정부 포털 및 4단계 대행 프로세스",
          "docsHeading": "적용 법규 및 연계 포털",
          "portalsLabel": "대행 처리 정부 포털",
          "regsHeading": "주요 법적 근거",
          "processHeading": "Alkanara Konsultan 4단계 인허가 대행 절차",
          "steps": [
                {
                      "num": "01",
                      "title": "사전 스크리닝 및 서류 검토",
                      "desc": "KBLI 2025, HS 코드, 입지·자본 요건 및 기초 법인 서류를 정밀 검토합니다."
                },
                {
                      "num": "02",
                      "title": "신청 서류 작성 및 정합성 확보",
                      "desc": "관계 부처 기준에 맞춰 기술 서류, 정관, 기술검토서(Pertek) 등을 작성합니다."
                },
                {
                      "num": "03",
                      "title": "포털 접수 및 심사 밀착 대응",
                      "desc": "공식 포털에 접수하고 기술 보완 및 승인 단계까지 전 과정을 추적 관리합니다."
                },
                {
                      "num": "04",
                      "title": "허가증 인도 및 사후 컴플라이언스",
                      "desc": "공식 허가증을 인도하고 정기 보고(LKPM·수입실적 등) 가이드를 제공합니다."
                }
          ],
          "consultBtn": "이 클러스터 대행 신청하기",
          "articlesHeading": "이 클러스터 관련 분석 기사 및 플레이북"
    },
    navMenu: {
          "allServices": "전체 14개 서비스 클러스터 보기",
          "groupFoundation": "기반 규제·법인 설립·입지 인허가",
          "groupTrade": "수출입·제조업·환경 인허가",
          "groupProduct": "제품 인증·유통·디지털·노무",
          "groupSpecial": "전략 산업·지식재산·비OSS 금융",
          "allSims": "전체 6개 시뮬레이션 시나리오",
          "allAnalysis": "뉴스룸 및 61+ 심층 분석 기사",
          "analysisL1": "1단계: 거시 및 기반 규제",
          "analysisL2": "2단계: 단일 주제 심층 분석",
          "analysisL3": "3단계: 산업별 플레이북",
          "langTitle": "언어"
    },
    waFloat: {
          "btnText": "문의 / WA",
          "title": "Alkanara 인허가 데스크",
          "subtitle": "KBLI 2025, PT PMA, 수입승인(PI/Lartas) 문의 또는 WhatsApp 바로 상담.",
          "placeholder": "필요한 인허가 내용을 입력하세요...",
          "sendBtn": "문의",
          "waCta": "WhatsApp으로 상담하기 →",
          "waDefault": "안녕하세요 Alkanara Konsultan 팀, 인도네시아 사업 인허가 및 서류 대행 상담을 요청드립니다.",
          "chips": [
                {
                      "label": "PT PMA & NIB",
                      "href": "/layanan/pendirian-pt-pma-modal/"
                },
                {
                      "label": "수입승인 PI",
                      "href": "/layanan/ekspor-impor-lartas/"
                },
                {
                      "label": "BPOM / 할랄 / SNI",
                      "href": "/layanan/bpom-alkes-halal-sni/"
                },
                {
                      "label": "시뮬레이터",
                      "href": "/simulasi/"
                },
                {
                      "label": "견적 문의",
                      "href": "/konsultasi/"
                }
          ]
    },
    preFooter: {
      eyebrow: "인허가 서류 작성 및 발급 전담 대행",
      title: "기업 인허가 서류 준비부터 최종 발급까지 전담 팀의 지원이 필요하신가요?",
      desc: "30분 무료 스코핑 세션을 통해 KBLI 2025 매핑, 서류 준비 상태 점검, 예상 소요 기간(SLA) 및 정부 공과금 실비(추가비용 0%) 3단계 견적서를 받아보세요.",
      primaryBtn: "대행 범위 및 견적서 요청",
      secondaryBtn: 'WhatsApp으로 문의하기',
      trustLine: '반둥 본사 및 북자카르타 운영 • 3단계 투명 비용 • 4 No’s 반부패 정책 • Alkanara 물류 생태계',
    },
  },
  vi: {
    home: 'Trang chủ',
    navAnalysis: 'Phân tích',
    heroSimLink: "Hoặc thử Công cụ Mô phỏng Quy trình Giấy phép",
    pillarCta: "Xem Phạm vi Dịch vụ & Hồ sơ",
    homeAllServices: {
      badge: "Phạm vi Đầy đủ • Tất cả 14 Cụm Dịch vụ (00–13)",
      title: "Toàn bộ Dịch vụ Soạn hồ sơ & Xin cấp Giấy phép Chúng tôi Thực hiện.",
      subtitle: "Ngoài 4 trụ cột ưu tiên trên, đội ngũ Alkanara Konsultan trực tiếp soạn thảo hồ sơ và thực hiện thủ tục cấp phép cho toàn bộ 14 cụm quy định dưới đây. Nhấp vào từng cụm để xem chi tiết.",
      segmentsLabel: "Đại diện Đầy đủ 22 Ngành PP 28/2025 & 4 Ngành Ngoài OSS (Nhấp vào Ngành):",
    },
    footer: {
      sinceBadge: 'Từ tháng 4/2015',
      fourNosBadge: "Chính sách 4 Không",
      analysisLink: 'Phân tích Pháp lý (68 Bài viết)',
      linkedInKonsultan: 'LinkedIn Alkanara Konsultan',
      youtubeLogistik: 'YouTube Alkanara Logistik',
      linkedInLogistik: 'LinkedIn Alkanara Logistik',
    },
    servicesHub: {
      metaTitle: 'Dịch vụ — 14 Cụm Quy định | Alkanara Konsultan',
      metaDesc: 'Danh mục đầy đủ 14 cụm giấy phép kinh doanh tại Indonesia theo PP 28/2025, KBLI 2025, Xuất nhập khẩu Lartas, PT PMA, BPOM, Halal, SNI và lĩnh vực ngoài OSS.',
      badge: '14 Cụm Dịch vụ • PP 28/2025 & Ngoài OSS',
      title: "Dịch vụ Soạn hồ sơ & 14 Cụm Thủ tục Cấp phép",
      subtitle: "Chúng tôi trực tiếp soạn thảo hồ sơ, đồng bộ nộp đơn trên cổng chính phủ (OSS-RBA, AHU, SINSW, CEISA 4.0) và theo dõi đến khi giấy phép chính thức được cấp—biểu phí 3 tầng minh bạch, 0% kê giá lệ phí nhà nước.",
      clusterPrefix: 'Cụm',
    },
    clusterPage: {
      techHeading: 'Thông số Kỹ thuật & Cập nhật Quy định',
      simHeading: 'Mô phỏng Quy trình Tương tác',
      simDesc: 'Kiểm tra từng bước quy trình cấp phép, hồ sơ yêu cầu và cổng chính phủ trước khi nộp đơn chính thức.',
      openSim: 'Mở Mô phỏng',
      foundationLink: 'Nền tảng Cụm 00 (PP 28/2025)',
      faqBadge: 'Hỏi đáp Kỹ thuật (GEO FAQ)',
      faqTitle: 'Câu hỏi Trọng tâm & Trả lời Trực tiếp',
      officialHeading: 'Liên kết Cơ quan Chính phủ Chính thức',
      officialSub: 'Cổng chính phủ và căn cứ pháp lý đã xác minh:',
      ecoHeading: 'Hệ sinh thái & Cụm Liên quan',
      ecoSub: 'Thực thi logistics, hải quan, thuế & các cụm kế tiếp:',
    },
    directory: {
      metaTitle: 'Danh mục 22+4 Ngành — PP 28/2025 | Alkanara Konsultan',
      metaDesc: 'Danh mục đầy đủ 22 ngành cấp phép theo mức độ rủi ro PP 28/2025 và 4 lĩnh vực tài chính ngoài OSS (OJK, Ngân hàng Trung ương BI, Bappebti).',
      badge: 'Bao phủ 100% • 22 Ngành PP 28/2025 + 4 Ngoài OSS',
      title: 'Danh mục Quy định 22+4 Ngành Indonesia',
      subtitle: "Lập bản đồ đầy đủ 15 ngành chính, 7 ngành bổ sung PBBR (PP 28/2025) và 4 ngành tài chính ngoài OSS. Alkanara Konsultan đảm nhận chuẩn bị hồ sơ và nộp đa cổng cho từng ngành—nhấp vào ngành để xem phạm vi xử lý.",
      groupA: 'A. 15 Ngành Chính theo Nghị định PP 28/2025',
      groupB: 'B. 7 Ngành Bổ sung (Điều 5 Khoản 2)',
      groupC: 'C. 4 Lĩnh vực Ngoài Hệ thống OSS (OJK, BI & Bappebti)',
      sectorUnit: 'Ngành',
      clusterPrefix: 'Cụm',
    },
    simHub: {
      metaTitle: 'Mô phỏng — Bento Training UI | Alkanara Konsultan',
      metaDesc: 'Trung tâm mô phỏng quy trình cấp phép Indonesia: Nhập khẩu Lartas & BMTB, Thành lập PT PMA & Nhà máy, BPOM/Halal/SNI, Visa TKA/K3, Số hóa/PDP và Ngành đặc thù.',
      badge: '6 Kịch bản Thực chiến • Control Tower UI',
      title: 'Trung tâm Mô phỏng Quy trình Cấp phép Tương tác',
      subtitle: 'Trải nghiệm từng bước quy trình cấp phép với nhánh quyết định, cổng chính phủ, thời hạn SLA và cảnh báo rủi ro thực địa.',
      scenarioPrefix: 'Kịch bản',
    },
    simUI: {
      stepLabel: 'Giai đoạn',
      ofLabel: '/',
      redFlagTitle: 'Lưu ý Chuyên gia & Cảnh báo Rủi ro (Red-Flag Alert)',
      officialPortal: 'Cổng Chính phủ',
      regBasis: 'Căn cứ Pháp lý',
      slaLabel: 'Thời hạn SLA / Mặc nhiên Chấp thuận',
      checklistTitle: 'Danh mục Hồ sơ & Kết quả',
      nextStep: 'Tiếp tục Giai đoạn Sau',
      finishCta: "Chuyển sang Dịch vụ Soạn thảo & Nộp hồ sơ",
      whatsappCta: "Trao đổi Xử lý Giấy phép qua WhatsApp (+62 851-0433-0000)",
    },
    analisisHub: {
      metaTitle: 'Trung tâm Phân tích Pháp lý (68 Bài viết) | Alkanara Konsultan',
      metaDesc: 'Cổng phân tích quy định Indonesia chuẩn Think-Tank: 3 bài viết trọng tâm Tầng 1–3 và lộ trình 68 bài viết A-to-Z về PP 28/2025, KBLI 2025, Nhập khẩu & Nhà máy PMA.',
      badge: 'Chuẩn Tòa soạn & Think-Tank • 3 Tầng • 68 Bài A-to-Z',
      title: 'Trung tâm Phân tích & Góc nhìn Pháp lý',
      subtitle: "Báo cáo chuyên sâu quy định 2025–2026 từ đội ngũ hành nghề cấp phép của Alkanara Konsultan—được đúc kết từ kinh nghiệm thực tế soạn hồ sơ và xử lý thủ tục cho doanh nghiệp nội địa và PT PMA.",
      flagshipHeading: 'Bài viết Phân tích Tiêu biểu (Toàn văn)',
      readMore: 'Đọc Toàn văn Phân tích',
      roadmapHeading: 'Bản đồ Toàn diện: 68 Bài viết Phân tích A-to-Z',
      roadmapBadge: '14 Tầng 1 • 44 Tầng 2 • 10 Tầng 3',
      l1Heading: 'Tầng 1: Vĩ mô & Nền tảng Pháp lý (14 Bài Trụ cột)',
      l2Heading: 'Tầng 2: Phân tích Chuyên sâu Đơn chủ đề A-to-Z (44 Bài)',
      l3Heading: 'Tầng 3: Cẩm nang Ngành & Tình huống Liên ngành (10 Cẩm nang)',
      liveBadge: 'Đã đăng',
    },
    articleUI: {
      tocTitle: 'Mục lục Bài viết',
      copyLink: 'Sao chép Liên kết',
      copied: 'Đã sao chép',
      printPdf: 'In / Lưu PDF',
      relatedSim: 'Mô phỏng Liên quan',
      updatedLabel: 'Cập nhật',
      publishedLabel: 'Xuất bản',
      geoBriefTitle: 'Tóm tắt Điều hành & Trả lời Trực tiếp (GEO Brief)',
      tableHeading: 'Thông số & So sánh Quy định',
      caseStudyBadge: 'TÌNH HUỐNG THỰC TẾ',
      scenarioLabel: 'Bối cảnh',
      rootCauseLabel: 'Nguyên nhân Gốc rễ',
      solutionLabel: 'Giải pháp Điều phối Liên cổng',
      resultLabel: 'Kết quả Đo lường',
      faqHeading: 'Hỏi đáp Kỹ thuật (GEO FAQ)',
      refsHeading: 'Căn cứ Pháp lý & Cổng Chính thức',
      nextArticle: 'Phân tích Tầng Tiếp theo',
      simCardKicker: 'Mô phỏng Tương tác',
      factChecked: 'Đã Kiểm chứng Biên tập',
      deskName: "Đội ngũ Chuyên gia Pháp lý & Hải quan Alkanara Konsultan (Từ 2015)",
      portalsTitle: 'Cổng Chính phủ Liên quan',
      openCluster: 'Mở Dịch vụ Cụm',
      openClusterDesc: "Cần hỗ trợ soạn thảo hồ sơ và làm thủ tục cấp phép chính thức trong cụm này? Alkanara Konsultan đồng hành từ rà soát trước nộp đơn đến khi nhận giấy phép.",
    },
    about: {
      metaTitle: 'Về chúng tôi — Alkanara Konsultan',
      metaDesc: 'Hồ sơ chính thức của Alkanara Konsultan thành lập tháng 4/2015 tại Bandung, thuộc hệ sinh thái PT Alkanara Pratama Logistik, MUC Consulting & Finder U-CoE Unpad.',
      badge: 'Thành lập 04/2015 • Bandung & Bắc Jakarta',
      title: 'Alkanara Konsultan',
      lead: "Đơn vị tư vấn đồng hành soạn thảo và thực hiện thủ tục giấy phép kinh doanh tại Indonesia từ tháng 4/2015 trong hệ sinh thái PT Alkanara Pratama Logistik (alkanaralogistik.com). Chúng tôi soạn hồ sơ kỹ thuật, nộp qua AHU, OSS-RBA, SINSW, SIINas, e-BPOM đến khi ra giấy phép cho doanh nghiệp nội địa và PT PMA.",
      bandungTitle: 'Trụ sở Chính Bandung',
      bandungAddr: 'Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Bandung (kết nối HQ Logistics Jl. Kosar No. 150, 40619).',
      jakartaTitle: 'Văn phòng Vận hành Bắc Jakarta',
      jakartaAddr: 'Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, North Jakarta (Cảng Tanjung Priok & Sân bay Soekarno-Hatta).',
      sisterLabel: 'Công ty Liên kết',
      sisterDesc: 'Vận tải biển/hàng không, đại lý hải quan PPJK và Tiền kiểm H-5 trước khi tàu cập cảng Tanjung Priok.',
      taxLabel: 'Đối tác Thuế & Pháp lý',
      taxDesc: 'Tư vấn thuế doanh nghiệp, đồng bộ Coretax DJP và hồ sơ Giá giao dịch liên kết (TP Doc, PMK 172/2023).',
      academicLabel: 'Hợp tác Học thuật',
      academicTitle: 'Finder U-CoE Đại học Padjadjaran',
      academicDesc: 'Nghiên cứu chính sách công nghiệp và quản trị chuỗi cung ứng dựa trên bằng chứng cùng Đại học Padjadjaran.',
      visitLink: 'Truy cập',
    },
    consult: {
      metaTitle: 'Tư vấn | Alkanara Konsultan',
      metaDesc: 'Biểu mẫu chẩn đoán nhu cầu giấy phép PP 28/2025, PT PMA hoặc Xuất nhập khẩu kết nối trực tiếp WhatsApp chính thức (+62 851-0433-0000).',
      badge: 'Phản hồi nhanh • WhatsApp +62 851-0433-0000',
      title: 'Chẩn đoán Nhu cầu Giấy phép & Tư vấn',
      subtitle: 'Chọn loại hình doanh nghiệp và cụm dịch vụ chính. Hệ thống sẽ tạo tóm tắt kỹ thuật để gửi trực tiếp qua WhatsApp.',
      pledgeTitle: 'Cam kết Dịch vụ',
      pledgeBody: 'Chính sách 4 Không (chống hối lộ chuẩn doanh nghiệp) và Cơ cấu Phí 3 Tầng minh bạch (lệ phí nhà nước nguyên giá, không phụ thu).',
      nameLabel: 'Họ tên & Doanh nghiệp',
      namePlaceholder: 'VD: Nguyễn Minh / PT Nusantara Manufacturing',
      entityLabel: 'Loại hình Doanh nghiệp',
      entities: ['Công ty Vốn Nước ngoài (PT PMA)', 'Công ty Nội địa (PT Lokal)', 'CV / Cá nhân / Hợp tác xã', 'Văn phòng Đại diện (KPPA / KP3A / BUJKA)'],
      clusterLabel: 'Cụm Dịch vụ Chính',
      notesLabel: 'Tóm tắt Nhu cầu / Mã HS / KBLI (Tùy chọn)',
      notesPlaceholder: 'VD: Nhập khẩu máy móc đã qua sử dụng (BMTB) hoặc thành lập nhà máy PMA tại Tây Java...',
      submitBtn: 'Gửi qua WhatsApp (+62 851-0433-0000)',
    },
    homeEditorial: {
          "badge": "Phân tích & Chuyên mục Pháp lý",
          "title": "Báo cáo Pháp lý, Cẩm nang Ngành & Tình huống Thực tế.",
          "subtitle": "Hơn 61 bài phân tích chuyên sâu từ đội ngũ hành nghề của Alkanara Konsultan giúp ban lãnh đạo và pháp chế ra quyết định tuân thủ chính xác.",
          "exploreBtn": "Khám phá Tất cả Phân tích",
          "wireHeading": "Các Bài Phân tích Nổi bật Khác",
          "readArticle": "Đọc bài viết"
    },
    newsroom: {
          "allFilter": "Tất cả Bài viết",
          "l1Filter": "Tầng 1: Vĩ mô & Nền tảng",
          "l2Filter": "Tầng 2: Chuyên đề Chuyên sâu",
          "l3Filter": "Tầng 3: Cẩm nang Ngành",
          "leadBadge": "Tiêu điểm Chính",
          "topBriefs": "Tin Tổng hợp",
          "moreBriefs": "Bản tin & Phân tích Quy định Mới nhất",
          "showAllBtn": "Hiển thị Tất cả Bài viết"
    },
    clusterProcess: {
          "sectionBadge": "Quy định & Quy trình Thực hiện",
          "sectionTitle": "Cơ sở Pháp lý, Cổng Chính phủ & Quy trình 4 Bước",
          "docsHeading": "Quy định Áp dụng & Cổng Liên kết",
          "portalsLabel": "Cổng Chính phủ Trực tiếp Xử lý",
          "regsHeading": "Cơ sở Pháp lý Chính",
          "processHeading": "Quy trình Đồng hành 4 Bước tại Alkanara Konsultan",
          "steps": [
                {
                      "num": "01",
                      "title": "Sàng lọc & Kiểm tra Hồ sơ",
                      "desc": "Xác minh mã KBLI 2025, mã HS, điều kiện quy hoạch/vốn và hồ sơ pháp nhân ban đầu."
                },
                {
                      "num": "02",
                      "title": "Soạn thảo & Đồng bộ Hồ sơ",
                      "desc": "Chuẩn bị hồ sơ kỹ thuật, điều lệ, văn bản kỹ thuật (Pertek) theo chuẩn từng bộ ngành."
                },
                {
                      "num": "03",
                      "title": "Nộp Đa cổng & Bám sát Thẩm định",
                      "desc": "Nộp hồ sơ trên cổng chính phủ và xử lý giải trình kỹ thuật cho đến khi cấp phép."
                },
                {
                      "num": "04",
                      "title": "Bàn giao Giấy phép & Tuân thủ Định kỳ",
                      "desc": "Bàn giao giấy phép chính thức kèm hướng dẫn báo cáo định kỳ (LKPM/nhập khẩu)."
                }
          ],
          "consultBtn": "Yêu cầu Xử lý Cụm Này",
          "articlesHeading": "Bài Phân tích & Cẩm nang Liên quan Cụm Này"
    },
    navMenu: {
          "allServices": "Xem Tất cả 14 Cụm Dịch vụ",
          "groupFoundation": "Nền tảng, Pháp nhân & Quy hoạch",
          "groupTrade": "Xuất nhập khẩu, Công nghiệp & Môi trường",
          "groupProduct": "Sản phẩm, Thương mại, Số & Nhân sự",
          "groupSpecial": "Ngành Chiến lược, SHTT & Ngoài OSS",
          "allSims": "Tất cả 6 Kịch bản Mô phỏng",
          "allAnalysis": "Tòa soạn & 61+ Bài Phân tích",
          "analysisL1": "Tầng 1: Vĩ mô & Nền tảng",
          "analysisL2": "Tầng 2: Chuyên đề Chuyên sâu",
          "analysisL3": "Tầng 3: Cẩm nang Ngành",
          "langTitle": "Ngôn ngữ"
    },
    waFloat: {
          "btnText": "Hỏi / WA",
          "title": "Trợ lý Pháp lý Alkanara",
          "subtitle": "Hỏi về KBLI 2025, PT PMA, Giấy phép nhập khẩu (PI/Lartas) hoặc nhắn WhatsApp.",
          "placeholder": "Nhập nhanh nhu cầu giấy phép...",
          "sendBtn": "Gửi",
          "waCta": "Liên hệ qua WhatsApp →",
          "waDefault": "Xin chào đội ngũ Alkanara Konsultan, chúng tôi muốn tư vấn dịch vụ làm hồ sơ giấy phép kinh doanh.",
          "chips": [
                {
                      "label": "PT PMA & NIB",
                      "href": "/layanan/pendirian-pt-pma-modal/"
                },
                {
                      "label": "Nhập khẩu PI/Lartas",
                      "href": "/layanan/ekspor-impor-lartas/"
                },
                {
                      "label": "BPOM / Halal / SNI",
                      "href": "/layanan/bpom-alkes-halal-sni/"
                },
                {
                      "label": "Mô phỏng",
                      "href": "/simulasi/"
                },
                {
                      "label": "Biểu mẫu Tư vấn",
                      "href": "/konsultasi/"
                }
          ]
    },
    preFooter: {
      eyebrow: "THỰC HIỆN TRỌN GÓI HỒ SƠ PHÁP LÝ",
      title: "Cần Đội ngũ Chuyên trách Soạn hồ sơ & Xin cấp Giấy phép cho Doanh nghiệp?",
      desc: "Bắt đầu với phiên tư vấn 30 phút miễn phí để xác định mã KBLI 2025, rà soát hồ sơ sẵn có, dự kiến thời gian SLA và nhận báo giá 3 tầng minh bạch (0% kê giá lệ phí nhà nước).",
      primaryBtn: "Yêu cầu Phạm vi & Báo giá Dịch vụ",
      secondaryBtn: 'Liên hệ qua WhatsApp',
      trustLine: 'Trụ sở Bandung & Văn phòng Bắc Jakarta • Phí 3 Tầng Minh bạch • Chính sách 4 Không • Hệ sinh thái Alkanara',
    },
  },
  es: {
    home: 'Inicio',
    navAnalysis: 'Análisis',
    heroSimLink: "O pruebe el Simulador de Permisos",
    pillarCta: "Ver Alcance y Documentos",
    homeAllServices: {
      badge: "Alcance Completo • Los 14 Clústeres de Servicio (00–13)",
      title: "Todos los Servicios de Gestión de Licencias que Realizamos.",
      subtitle: "Además de los 4 pilares prioritarios anteriores, Alkanara Konsultan prepara expedientes y tramita permisos oficiales en los 14 clústeres regulatorios siguientes. Haga clic en cualquier clúster para ver el detalle.",
      segmentsLabel: "Cobertura de los 22 Sectores PP 28/2025 y 4 Sectores Fuera de OSS (Clic en Sector):",
    },
    footer: {
      sinceBadge: 'Desde abril de 2015',
      fourNosBadge: "Política de 4 No's",
      analysisLink: 'Análisis Regulatorio (68 Artículos)',
      linkedInKonsultan: 'LinkedIn Alkanara Konsultan',
      youtubeLogistik: 'YouTube Alkanara Logistik',
      linkedInLogistik: 'LinkedIn Alkanara Logistik',
    },
    servicesHub: {
      metaTitle: 'Servicios — 14 Clústeres Regulatorios | Alkanara Konsultan',
      metaDesc: 'Índice completo de los 14 clústeres de licencias empresariales en Indonesia bajo PP 28/2025, KBLI 2025, Importación-Exportación, PT PMA, BPOM, Halal y SNI.',
      badge: '14 Clústeres de Servicio • PP 28/2025 y No-OSS',
      title: "Gestión de Permisos y 14 Clústeres de Tramitación",
      subtitle: "Preparamos su expediente, sincronizamos los portales oficiales (OSS-RBA, AHU, SINSW, CEISA 4.0) y gestionamos cada etapa hasta la emisión oficial del permiso, con tarifas transparentes de 3 niveles sin recargo en tasas estatales.",
      clusterPrefix: 'Clúster',
    },
    clusterPage: {
      techHeading: 'Parámetros Técnicos y Actualización Normativa',
      simHeading: 'Simulación Interactiva de Procesos',
      simDesc: 'Pruebe el flujo paso a paso, los requisitos documentales y los portales oficiales antes de presentar su solicitud.',
      openSim: 'Abrir Simulación',
      foundationLink: 'Base Clúster 00 (PP 28/2025)',
      faqBadge: 'Preguntas Técnicas (GEO FAQ)',
      faqTitle: 'Preguntas Clave y Respuestas Directas',
      officialHeading: 'Enlaces Oficiales del Gobierno',
      officialSub: 'Portales oficiales y referencias legales verificadas:',
      ecoHeading: 'Ecosistema y Clústeres Relacionados',
      ecoSub: 'Logística, aduanas, fiscalidad y clústeres vinculados:',
    },
    directory: {
      metaTitle: 'Directorio 22+4 Sectores — PP 28/2025 | Alkanara Konsultan',
      metaDesc: 'Índice completo de los 22 sectores PBBR bajo PP 28/2025 y 4 sectores financieros fuera de OSS (OJK, Banco de Indonesia, Bappebti).',
      badge: 'Cobertura 100% • 22 Sectores PP 28/2025 + 4 No-OSS',
      title: 'Directorio Regulatorio 22+4 Sectores de Indonesia',
      subtitle: "Mapeo completo de 15 sectores principales, 7 adicionales PBBR (PP 28/2025) y 4 sectores financieros fuera de OSS. Alkanara Konsultan gestiona la preparación documental y tramitación para cada sector; haga clic para ver el alcance.",
      groupA: 'A. 15 Sectores Principales bajo PP No. 28/2025',
      groupB: 'B. 7 Sectores Adicionales (Artículo 5.2)',
      groupC: 'C. 4 Sectores Fuera de OSS (OJK, Banco de Indonesia y Bappebti)',
      sectorUnit: 'Sectores',
      clusterPrefix: 'Clúster',
    },
    simHub: {
      metaTitle: 'Simulaciones — Bento Training UI | Alkanara Konsultan',
      metaDesc: 'Simulador interactivo de licencias en Indonesia: Importación Lartas y BMTB, Constitución PT PMA y Fábrica, BPOM/Halal/SNI, Visados TKA/K3 y Sectores Especiales.',
      badge: '6 Escenarios Prácticos • Control Tower UI',
      title: 'Centro de Simulación Interactiva de Licencias',
      subtitle: 'Recorra cada etapa con ramificaciones de decisión, portales oficiales, plazos SLA y alertas de riesgo en campo.',
      scenarioPrefix: 'Escenario',
    },
    simUI: {
      stepLabel: 'Etapa',
      ofLabel: 'de',
      redFlagTitle: 'Nota del Mentor y Alerta de Riesgo (Red-Flag)',
      officialPortal: 'Portal Oficial',
      regBasis: 'Base Regulatoria',
      slaLabel: 'SLA / Silencio Positivo',
      checklistTitle: 'Lista de Documentos y Resultados',
      nextStep: 'Continuar a la Siguiente Etapa',
      finishCta: "Continuar a Gestión y Preparación Documental",
      whatsappCta: "Consultar Tramitación por WhatsApp (+62 851-0433-0000)",
    },
    analisisHub: {
      metaTitle: 'Centro de Análisis Regulatorio (68 Artículos) | Alkanara Konsultan',
      metaDesc: 'Portal editorial de análisis regulatorio en Indonesia: 3 artículos principales y mapa completo de 68 artículos A-to-Z sobre PP 28/2025, KBLI 2025 e Importación.',
      badge: 'Estándar Newsroom & Think-Tank • 3 Capas • 68 Artículos',
      title: 'Centro de Análisis e Inteligencia Regulatoria',
      subtitle: "Análisis regulatorios 2025–2026 redactados por el equipo de practicantes de Alkanara Konsultan, basados en la gestión real de expedientes y tramitación de licencias para corporaciones locales y PT PMA.",
      flagshipHeading: 'Artículos Destacados (Texto Completo)',
      readMore: 'Leer Análisis Completo',
      roadmapHeading: 'Mapa Completo: 68 Artículos de Análisis A-to-Z',
      roadmapBadge: '14 Capa 1 • 44 Capa 2 • 10 Capa 3',
      l1Heading: 'Capa 1: Marco Macro y Fundamentos (14 Artículos Pilar)',
      l2Heading: 'Capa 2: Análisis Específicos A-to-Z (44 Artículos)',
      l3Heading: 'Capa 3: Playbooks Sectoriales y Casos (10 Guías)',
      liveBadge: 'Publicado',
    },
    articleUI: {
      tocTitle: 'Índice del Artículo',
      copyLink: 'Copiar Enlace',
      copied: 'Enlace Copiado',
      printPdf: 'Imprimir / PDF',
      relatedSim: 'Simulación Relacionada',
      updatedLabel: 'Actualizado',
      publishedLabel: 'Publicado',
      geoBriefTitle: 'Resumen Ejecutivo y Respuesta Directa (GEO Brief)',
      tableHeading: 'Parámetros y Comparativa Regulatoria',
      caseStudyBadge: 'CASO DE ESTUDIO EN CAMPO',
      scenarioLabel: 'Escenario',
      rootCauseLabel: 'Causa Raíz',
      solutionLabel: 'Solución Multi-Portal',
      resultLabel: 'Resultado Medible',
      faqHeading: 'Preguntas Técnicas (GEO FAQ)',
      refsHeading: 'Referencias Legales y Portales Oficiales',
      nextArticle: 'Análisis de la Siguiente Capa',
      simCardKicker: 'Simulación Interactiva',
      factChecked: 'Verificado Editorialmente',
      deskName: "Equipo de Licencias y Aduanas Alkanara Konsultan (Desde 2015)",
      portalsTitle: 'Portales Gubernamentales Relacionados',
      openCluster: 'Abrir Servicios del Clúster',
      openClusterDesc: "¿Necesita acompañamiento en la preparación de documentos y tramitación oficial en este clúster? Alkanara Konsultan gestiona desde la auditoría previa hasta la emisión del permiso.",
    },
    about: {
      metaTitle: 'Nosotros — Alkanara Konsultan',
      metaDesc: 'Perfil oficial de Alkanara Konsultan, fundada en abril de 2015 en Bandung, parte del ecosistema PT Alkanara Pratama Logistik, MUC Consulting y Finder U-CoE Unpad.',
      badge: 'Desde abril de 2015 • Bandung y Yakarta Norte',
      title: 'Alkanara Konsultan',
      lead: "Consultora especializada en preparación y tramitación de documentos de licencias empresariales desde abril de 2015 dentro del ecosistema PT Alkanara Pratama Logistik (alkanaralogistik.com). Redactamos expedientes técnicos y gestionamos solicitudes en AHU, OSS-RBA, SINSW, SIINas y e-BPOM para empresas locales y PT PMA.",
      bandungTitle: 'Sede Central Bandung',
      bandungAddr: 'Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Bandung (conectada con HQ Logística Jl. Kosar No. 150, 40619).',
      jakartaTitle: 'Operaciones Yakarta Norte',
      jakartaAddr: 'Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, Yakarta Norte (Puerto Tanjung Priok y Aeropuerto Soekarno-Hatta).',
      sisterLabel: 'Empresa Hermana',
      sisterDesc: 'Ejecución de carga marítima/aérea, agente aduanal PPJK y pre-auditoría H-5 en Tanjung Priok.',
      taxLabel: 'Socio Fiscal y Legal',
      taxDesc: 'Asesoría fiscal corporativa, sincronización Coretax DJP y precios de transferencia (PMK 172/2023).',
      academicLabel: 'Colaboración Académica',
      academicTitle: 'Finder U-CoE Universidad Padjadjaran',
      academicDesc: 'Investigación conjunta en política industrial y gobernanza de cadenas de suministro.',
      visitLink: 'Visitar',
    },
    consult: {
      metaTitle: 'Consultoría | Alkanara Konsultan',
      metaDesc: 'Formulario de diagnóstico para licencias PP 28/2025, PT PMA o Importación-Exportación conectado directamente al WhatsApp oficial (+62 851-0433-0000).',
      badge: 'Respuesta Rápida • WhatsApp +62 851-0433-0000',
      title: 'Diagnóstico de Licencias y Consultoría',
      subtitle: 'Seleccione su tipo de entidad y clúster de servicio para enviar un resumen técnico directo por WhatsApp.',
      pledgeTitle: 'Compromiso de Servicio',
      pledgeBody: "Política de 4 No's (estándar anticorrupción corporativo) y estructura transparente de 3 niveles de tarifas sin recargos sobre tasas oficiales.",
      nameLabel: 'Nombre y Empresa',
      namePlaceholder: 'Ej.: Carlos / PT Nusantara Manufacturing',
      entityLabel: 'Tipo de Entidad',
      entities: ['Empresa Extranjera (PT PMA)', 'PT Local / PMDN', 'CV / Individual / Cooperativa', 'Representación Extranjera (KPPA / KP3A / BUJKA)'],
      clusterLabel: 'Clúster de Servicio Principal',
      notesLabel: 'Resumen / Código HS / KBLI (Opcional)',
      notesPlaceholder: 'Ej.: Importación de maquinaria usada (BMTB) o apertura de fábrica PMA en Java Occidental...',
      submitBtn: 'Enviar por WhatsApp (+62 851-0433-0000)',
    },
    homeEditorial: {
          "badge": "Centro Editorial y Regulatorio",
          "title": "Análisis Regulatorios, Playbooks Sectoriales y Casos Prácticos.",
          "subtitle": "Más de 61 informes técnicos redactados por especialistas de Alkanara Konsultan para respaldar decisiones de cumplimiento directivo.",
          "exploreBtn": "Explorar Todos los Análisis",
          "wireHeading": "Más Informes Regulatorios",
          "readArticle": "Leer Artículo"
    },
    newsroom: {
          "allFilter": "Todos",
          "l1Filter": "Capa 1: Marco General",
          "l2Filter": "Capa 2: Tema Específico",
          "l3Filter": "Capa 3: Playbooks Sectoriales",
          "leadBadge": "Nota Principal",
          "topBriefs": "Destacados",
          "moreBriefs": "Últimos Informes y Noticias Regulatorias",
          "showAllBtn": "Mostrar Todos los Artículos"
    },
    clusterProcess: {
          "sectionBadge": "Normativa y Flujo de Gestión",
          "sectionTitle": "Base Legal, Portales Oficiales y Proceso en 4 Etapas",
          "docsHeading": "Regulaciones Aplicables y Portales",
          "portalsLabel": "Portales Gubernamentales Gestionados",
          "regsHeading": "Marco Legal Principal",
          "processHeading": "Proceso de Gestión en 4 Etapas de Alkanara Konsultan",
          "steps": [
                {
                      "num": "01",
                      "title": "Pre-evaluación y Auditoría Documental",
                      "desc": "Verificación de KBLI 2025, códigos HS, elegibilidad espacial/capital y documentos base."
                },
                {
                      "num": "02",
                      "title": "Redacción y Alineación de Expediente",
                      "desc": "Preparación de expedientes técnicos, escrituras, Pertek y declaraciones oficiales."
                },
                {
                      "num": "03",
                      "title": "Presentación en Portales y Seguimiento",
                      "desc": "Ingreso de solicitudes y gestión de observaciones técnicas hasta la emisión oficial."
                },
                {
                      "num": "04",
                      "title": "Entrega de Licencias y Cumplimiento",
                      "desc": "Entrega del permiso emitido con guía de reportes periódicos (LKPM y realización)."
                }
          ],
          "consultBtn": "Solicitar Gestión para Este Clúster",
          "articlesHeading": "Análisis y Playbooks Relacionados con Este Clúster"
    },
    navMenu: {
          "allServices": "Ver los 14 Clústeres de Servicio",
          "groupFoundation": "Base Legal, Sociedades y Territorio",
          "groupTrade": "Comercio Exterior, Industria y Ambiente",
          "groupProduct": "Productos, Comercio, Digital y RRHH",
          "groupSpecial": "Sectores Estratégicos, PI y No-OSS",
          "allSims": "Los 6 Escenarios de Simulación",
          "allAnalysis": "Sala de Noticias y 61+ Análisis",
          "analysisL1": "Capa 1: Marco General",
          "analysisL2": "Capa 2: Temas Específicos",
          "analysisL3": "Capa 3: Playbooks Sectoriales",
          "langTitle": "Idioma"
    },
    waFloat: {
          "btnText": "Consulta / WA",
          "title": "Mesa de Licencias Alkanara",
          "subtitle": "Consulte sobre KBLI 2025, PT PMA, Permisos de Importación (PI) o WhatsApp.",
          "placeholder": "Describa su permiso o trámite...",
          "sendBtn": "Enviar",
          "waCta": "Chatear por WhatsApp →",
          "waDefault": "Hola equipo de Alkanara Konsultan, deseamos consultar sobre la gestión de licencias empresariales.",
          "chips": [
                {
                      "label": "PT PMA y NIB",
                      "href": "/layanan/pendirian-pt-pma-modal/"
                },
                {
                      "label": "Importación PI",
                      "href": "/layanan/ekspor-impor-lartas/"
                },
                {
                      "label": "BPOM / Halal / SNI",
                      "href": "/layanan/bpom-alkes-halal-sni/"
                },
                {
                      "label": "Simulador",
                      "href": "/simulasi/"
                },
                {
                      "label": "Solicitar Alcance",
                      "href": "/konsultasi/"
                }
          ]
    },
    preFooter: {
      eyebrow: "GESTIÓN INTEGRAL DE PERMISOS",
      title: "¿Necesita un Equipo Dedicado para Preparar, Tramitar y Obtener sus Licencias?",
      desc: "Inicie con una sesión de alcance gratuita de 30 minutos para mapear KBLI 2025, auditar su documentación, estimar plazos SLA y recibir una propuesta formal en 3 niveles (0% margen en tasas PNBP).",
      primaryBtn: "Solicitar Alcance y Cotización",
      secondaryBtn: 'Contáctenos por WhatsApp',
      trustLine: "Sede Bandung y Yakarta Norte • Estructura de Tarifas en 3 Niveles • Política de 4 No's • Ecosistema Alkanara",
    },
  },
  pt: {
    home: 'Início',
    navAnalysis: 'Análise',
    heroSimLink: "Ou experimente o Simulador de Licenças",
    pillarCta: "Ver Escopo e Documentos",
    homeAllServices: {
      badge: "Escopo Completo • Todos os 14 Clusters de Serviço (00–13)",
      title: "Todos os Serviços de Licenciamento e Documentação que Executamos.",
      subtitle: "Além dos 4 pilares prioritários acima, a Alkanara Konsultan elabora dossiês e protocola licenças oficiais em todos os 14 clusters regulatórios abaixo. Clique em qualquer cluster para ver os detalhes.",
      segmentsLabel: "Cobrindo Todos os 22 Setores PP 28/2025 e 4 Setores Fora do OSS (Clique no Setor):",
    },
    footer: {
      sinceBadge: 'Desde abril de 2015',
      fourNosBadge: "Política dos 4 Nãos",
      analysisLink: 'Análise Regulatória (68 Artigos)',
      linkedInKonsultan: 'LinkedIn Alkanara Konsultan',
      youtubeLogistik: 'YouTube Alkanara Logistik',
      linkedInLogistik: 'LinkedIn Alkanara Logistik',
    },
    servicesHub: {
      metaTitle: 'Serviços — 14 Clusters Regulatórios | Alkanara Konsultan',
      metaDesc: 'Índice completo dos 14 clusters de licenciamento empresarial na Indonésia sob PP 28/2025, KBLI 2025, Importação-Exportação, PT PMA, BPOM, Halal e SNI.',
      badge: '14 Clusters de Serviço • PP 28/2025 e Não-OSS',
      title: "Assessoria de Licenciamento e 14 Clusters de Protocolo",
      subtitle: "Preparamos sua documentação, sincronizamos os portais governamentais (OSS-RBA, AHU, SINSW, CEISA 4.0) e acompanhamos até a emissão oficial da licença—com modelo transparente em 3 camadas e 0% de ágio nas taxas estatais.",
      clusterPrefix: 'Cluster',
    },
    clusterPage: {
      techHeading: 'Parâmetros Técnicos e Atualizações Regulatórias',
      simHeading: 'Simulação Interativa de Processos',
      simDesc: 'Teste o fluxo passo a passo, os documentos exigidos e os portais oficiais antes de submeter o pedido.',
      openSim: 'Iniciar Simulação',
      foundationLink: 'Base Cluster 00 (PP 28/2025)',
      faqBadge: 'Perguntas Técnicas (GEO FAQ)',
      faqTitle: 'Questões-Chave e Respostas Diretas',
      officialHeading: 'Links Oficiais do Governo',
      officialSub: 'Portais governamentais e bases legais verificadas:',
      ecoHeading: 'Ecossistema e Clusters Relacionados',
      ecoSub: 'Execução logística, aduaneira, fiscal e clusters seguintes:',
    },
    directory: {
      metaTitle: 'Diretório 22+4 Setores — PP 28/2025 | Alkanara Konsultan',
      metaDesc: 'Índice completo dos 22 setores PBBR sob PP 28/2025 e 4 setores financeiros fora do OSS (OJK, Banco da Indonésia, Bappebti).',
      badge: 'Cobertura 100% • 22 Setores PP 28/2025 + 4 Não-OSS',
      title: 'Diretório Regulatório 22+4 Setores da Indonésia',
      subtitle: "Mapeamento completo dos 15 setores principais, 7 adicionais PBBR (PP 28/2025) e 4 setores financeiros fora do OSS. A Alkanara Konsultan cuida da preparação documental e protocolo em cada setor—clique para ver o escopo.",
      groupA: 'A. 15 Setores Principais sob PP N.º 28/2025',
      groupB: 'B. 7 Setores Adicionais (Artigo 5.º, n.º 2)',
      groupC: 'C. 4 Setores Fora do OSS (OJK, Banco da Indonésia e Bappebti)',
      sectorUnit: 'Setores',
      clusterPrefix: 'Cluster',
    },
    simHub: {
      metaTitle: 'Simulações — Bento Training UI | Alkanara Konsultan',
      metaDesc: 'Simulador interativo de licenciamento na Indonésia: Importação Lartas e BMTB, Abertura PT PMA e Fábrica, BPOM/Halal/SNI, Vistos TKA/K3 e Setores Especiais.',
      badge: '6 Cenários Práticos • Control Tower UI',
      title: 'Centro de Simulação Interativa de Licenças',
      subtitle: 'Percorra cada etapa com decisões em tempo real, portais oficiais, prazos SLA e alertas de risco operacional.',
      scenarioPrefix: 'Cenário',
    },
    simUI: {
      stepLabel: 'Etapa',
      ofLabel: 'de',
      redFlagTitle: 'Nota do Mentor e Alerta de Risco (Red-Flag)',
      officialPortal: 'Portal Oficial',
      regBasis: 'Base Regulatória',
      slaLabel: 'SLA / Deferimento Tácito',
      checklistTitle: 'Checklist de Documentos e Resultados',
      nextStep: 'Avançar para a Próxima Etapa',
      finishCta: "Avançar para Preparação e Protocolo Documental",
      whatsappCta: "Tratar do Licenciamento via WhatsApp (+62 851-0433-0000)",
    },
    analisisHub: {
      metaTitle: 'Centro de Análise Regulatória (68 Artigos) | Alkanara Konsultan',
      metaDesc: 'Portal editorial de análise regulatória na Indonésia: 3 artigos principais e roteiro completo de 68 artigos A-to-Z sobre PP 28/2025, KBLI 2025 e Importação.',
      badge: 'Padrão Newsroom & Think-Tank • 3 Camadas • 68 Artigos',
      title: 'Centro de Análise e Inteligência Regulatória',
      subtitle: "Estudos regulatórios 2025–2026 elaborados pelos especialistas atuantes da Alkanara Konsultan, baseados na experiência prática de montagem de dossiês e protocolo de licenças para empresas locais e PT PMA.",
      flagshipHeading: 'Artigos em Destaque (Texto Integral)',
      readMore: 'Ler Análise Completa',
      roadmapHeading: 'Mapa Completo: 68 Artigos de Análise A-to-Z',
      roadmapBadge: '14 Camada 1 • 44 Camada 2 • 10 Camada 3',
      l1Heading: 'Camada 1: Macro e Fundamentos (14 Artigos Pilar)',
      l2Heading: 'Camada 2: Análises Específicas A-to-Z (44 Artigos)',
      l3Heading: 'Camada 3: Playbooks Setoriais e Casos (10 Guias)',
      liveBadge: 'Publicado',
    },
    articleUI: {
      tocTitle: 'Índice do Artigo',
      copyLink: 'Copiar Ligação',
      copied: 'Ligação Copiada',
      printPdf: 'Imprimir / PDF',
      relatedSim: 'Simulação Relacionada',
      updatedLabel: 'Atualizado',
      publishedLabel: 'Publicado',
      geoBriefTitle: 'Resumo Executivo e Resposta Direta (GEO Brief)',
      tableHeading: 'Parâmetros e Comparação Regulatória',
      caseStudyBadge: 'ESTUDO DE CASO NO TERRENO',
      scenarioLabel: 'Cenário',
      rootCauseLabel: 'Causa Raiz',
      solutionLabel: 'Solução Multi-Portal',
      resultLabel: 'Resultado Mensurável',
      faqHeading: 'Questões Técnicas (GEO FAQ)',
      refsHeading: 'Referências Legais e Portais Oficiais',
      nextArticle: 'Análise da Camada Seguinte',
      simCardKicker: 'Simulação Interativa',
      factChecked: 'Verificado Editorialmente',
      deskName: "Especialistas em Licenças e Aduana Alkanara Konsultan (Desde 2015)",
      portalsTitle: 'Portais Governamentais Relacionados',
      openCluster: 'Abrir Serviços do Cluster',
      openClusterDesc: "Precisa de assessoria para elaborar documentos e protocolar licenças oficiais neste cluster? A Alkanara Konsultan conduz da auditoria prévia até a emissão da licença.",
    },
    about: {
      metaTitle: 'Sobre Nós — Alkanara Konsultan',
      metaDesc: 'Perfil oficial da Alkanara Konsultan, fundada em abril de 2015 em Bandung, parte do ecossistema PT Alkanara Pratama Logistik, MUC Consulting e Finder U-CoE Unpad.',
      badge: 'Desde abril de 2015 • Bandung e Jacarta Norte',
      title: 'Alkanara Konsultan',
      lead: "Consultoria especializada na elaboração e protocolo de documentos de licenciamento empresarial desde abril de 2015 no ecossistema PT Alkanara Pratama Logistik (alkanaralogistik.com). Preparamos dossiês técnicos e protocolamos no AHU, OSS-RBA, SINSW, SIINas e e-BPOM para empresas locais e PT PMA.",
      bandungTitle: 'Sede em Bandung',
      bandungAddr: 'Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Bandung (ligada ao HQ Logístico Jl. Kosar No. 150, 40619).',
      jakartaTitle: 'Operações Jacarta Norte',
      jakartaAddr: 'Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, Jacarta Norte (Porto Tanjung Priok e Aeroporto Soekarno-Hatta).',
      sisterLabel: 'Empresa Irmã',
      sisterDesc: 'Carga marítima/aérea, despachante oficial PPJK e pré-auditoria H-5 em Tanjung Priok.',
      taxLabel: 'Parceiro Fiscal e Jurídico',
      taxDesc: 'Consultoria fiscal corporativa, sincronização Coretax DJP e preços de transferência (PMK 172/2023).',
      academicLabel: 'Colaboração Académica',
      academicTitle: 'Finder U-CoE Universidade Padjadjaran',
      academicDesc: 'Investigação conjunta em política industrial e governação de cadeias de abastecimento.',
      visitLink: 'Visitar',
    },
    consult: {
      metaTitle: 'Consultoria | Alkanara Konsultan',
      metaDesc: 'Formulário de diagnóstico para licenças PP 28/2025, PT PMA ou Importação-Exportação ligado diretamente ao WhatsApp oficial (+62 851-0433-0000).',
      badge: 'Resposta Rápida • WhatsApp +62 851-0433-0000',
      title: 'Diagnóstico de Licenças e Consultoria',
      subtitle: 'Selecione o perfil da entidade e o cluster principal para gerar um resumo técnico direto para o WhatsApp.',
      pledgeTitle: 'Compromisso de Serviço',
      pledgeBody: "Política dos 4 Nãos (padrão anticorrupção corporativo) e estrutura transparente de 3 níveis de honorários sem acréscimos sobre taxas oficiais.",
      nameLabel: 'Nome e Empresa',
      namePlaceholder: 'Ex.: João / PT Nusantara Manufacturing',
      entityLabel: 'Tipo de Entidade',
      entities: ['Empresa Estrangeira (PT PMA)', 'PT Local / PMDN', 'CV / Individual / Cooperativa', 'Representação Estrangeira (KPPA / KP3A / BUJKA)'],
      clusterLabel: 'Cluster de Serviço Principal',
      notesLabel: 'Resumo / Código HS / KBLI (Opcional)',
      notesPlaceholder: 'Ex.: Importação de maquinaria usada (BMTB) ou abertura de fábrica PMA em Java Ocidental...',
      submitBtn: 'Enviar via WhatsApp (+62 851-0433-0000)',
    },
    homeEditorial: {
          "badge": "Editorial & Inteligência Regulatória",
          "title": "Estudos Regulatórios, Playbooks Setoriais e Casos Práticos.",
          "subtitle": "Mais de 61 estudos aprofundados elaborados pelos especialistas da Alkanara Konsultan para orientar decisões de conformidade.",
          "exploreBtn": "Explorar Todas as Análises",
          "wireHeading": "Mais Estudos Regulatórios",
          "readArticle": "Ler Artigo"
    },
    newsroom: {
          "allFilter": "Todos",
          "l1Filter": "Camada 1: Macro & Base",
          "l2Filter": "Camada 2: Tema Específico",
          "l3Filter": "Camada 3: Playbooks Setoriais",
          "leadBadge": "Manchete Principal",
          "topBriefs": "Destaques",
          "moreBriefs": "Últimas Análises e Notícias Regulatórias",
          "showAllBtn": "Mostrar Todos os Artigos"
    },
    clusterProcess: {
          "sectionBadge": "Regulamentação e Fluxo de Trabalho",
          "sectionTitle": "Base Legal, Portais Oficiais e Processo em 4 Etapas",
          "docsHeading": "Normas Aplicáveis e Portais",
          "portalsLabel": "Portais Governamentais Gerenciados",
          "regsHeading": "Base Legal Principal",
          "processHeading": "Processo de Execução em 4 Etapas da Alkanara Konsultan",
          "steps": [
                {
                      "num": "01",
                      "title": "Pré-triagem e Auditoria Documental",
                      "desc": "Verificação de KBLI 2025, códigos HS, elegibilidade territorial/capital e documentos iniciais."
                },
                {
                      "num": "02",
                      "title": "Elaboração e Alinhamento de Dossiê",
                      "desc": "Preparação de dossiês técnicos, atos societários, pareceres (Pertek) e declarações."
                },
                {
                      "num": "03",
                      "title": "Protocolo nos Portais e Acompanhamento",
                      "desc": "Submissão nos portais oficiais e gestão de exigências técnicas até a emissão."
                },
                {
                      "num": "04",
                      "title": "Entrega das Licenças e Conformidade",
                      "desc": "Entrega das licenças emitidas com orientação de relatórios periódicos (LKPM e afins)."
                }
          ],
          "consultBtn": "Solicitar Gestão Deste Cluster",
          "articlesHeading": "Análises e Playbooks Relacionados a Este Cluster"
    },
    navMenu: {
          "allServices": "Ver Todos os 14 Clusters de Serviço",
          "groupFoundation": "Base Legal, Empresas e Território",
          "groupTrade": "Comércio Exterior, Indústria e Ambiente",
          "groupProduct": "Produtos, Comércio, Digital e RH",
          "groupSpecial": "Setores Estratégicos, PI e Não-OSS",
          "allSims": "Todos os 6 Cenários de Simulação",
          "allAnalysis": "Redação e 61+ Análises",
          "analysisL1": "Camada 1: Macro & Base",
          "analysisL2": "Camada 2: Temas Específicos",
          "analysisL3": "Camada 3: Playbooks Setoriais",
          "langTitle": "Idioma"
    },
    waFloat: {
          "btnText": "Dúvidas / WA",
          "title": "Central de Licenças Alkanara",
          "subtitle": "Tire dúvidas sobre KBLI 2025, PT PMA, Licenças de Importação ou WhatsApp.",
          "placeholder": "Descreva brevemente sua licença...",
          "sendBtn": "Enviar",
          "waCta": "Falar no WhatsApp →",
          "waDefault": "Olá equipe Alkanara Konsultan, gostaríamos de consultar sobre assessoria em licenciamento empresarial.",
          "chips": [
                {
                      "label": "PT PMA e NIB",
                      "href": "/layanan/pendirian-pt-pma-modal/"
                },
                {
                      "label": "Importação PI",
                      "href": "/layanan/ekspor-impor-lartas/"
                },
                {
                      "label": "BPOM / Halal / SNI",
                      "href": "/layanan/bpom-alkes-halal-sni/"
                },
                {
                      "label": "Simulador",
                      "href": "/simulasi/"
                },
                {
                      "label": "Solicitar Escopo",
                      "href": "/konsultasi/"
                }
          ]
    },
    preFooter: {
      eyebrow: "EXECUÇÃO COMPLETA DE LICENCIAMENTO",
      title: "Precisa de uma Equipe Dedicada para Preparar, Protocolar e Obter suas Licenças?",
      desc: "Comece com uma sessão gratuita de 30 minutos para mapear KBLI 2025, auditar seus documentos, estimar prazos SLA e receber uma proposta formal em 3 camadas (0% de ágio nas taxas PNBP).",
      primaryBtn: "Solicitar Escopo e Orçamento",
      secondaryBtn: 'Fale Connosco via WhatsApp',
      trustLine: 'Sede Bandung e Jacarta Norte • Transparência em 3 Níveis • Política dos 4 Nãos • Ecossistema Alkanara',
    },
  },
};
