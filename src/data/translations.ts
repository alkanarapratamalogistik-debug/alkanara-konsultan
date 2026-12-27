import type { Locale } from '@/lib/i18n';

export interface HomeTranslation {
  metaTitle: string;
  metaDescription: string;
  nav: {
    services: string;
    flagship: string;
    directory: string;
    simulation: string;
    about: string;
    consult: string;
    moreLangs: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stat1Val: string;
    stat1Label: string;
    stat2Val: string;
    stat2Label: string;
    stat3Val: string;
    stat3Label: string;
    stat4Val: string;
    stat4Label: string;
  };
  pillars: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{
      num: string;
      tag: string;
      title: string;
      desc: string;
      href: string;
    }>;
  };
  layers: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{
      step: string;
      title: string;
      systems: string;
      desc: string;
    }>;
  };
  darkBand: {
    badge: string;
    title: string;
    subtitle: string;
    cards: Array<{
      code: string;
      title: string;
      desc: string;
    }>;
  };
  ecosystem: {
    badge: string;
    title: string;
    subtitle: string;
    cta: string;
  };
  footer: {
    tagline: string;
    bandungTitle: string;
    bandungAddr: string;
    jakartaTitle: string;
    jakartaAddr: string;
    contactTitle: string;
    ecosystemTitle: string;
    navTitle: string;
    copyright: string;
  };
}

const ID_TRANSLATION: HomeTranslation = {
  metaTitle: 'Alkanara Konsultan (CV Alkanara) — Konsultan Perizinan Usaha, PT PMA & Ekspor-Impor Indonesia',
  metaDescription:
    'Pilar legalitas & kepatuhan regulasi PP 28/2025, KBLI 2025, PT PMA, API-U/API-P, Persetujuan Impor (PI), BPOM, Halal, dan SNI sejak April 2015 di Bandung & Jakarta.',
  nav: {
    services: 'Layanan',
    flagship: 'Ekspor–Impor',
    directory: 'Direktori 22+4 Sektor',
    simulation: 'Simulasi',
    about: 'Tentang Kami',
    consult: 'Konsultasi',
    moreLangs: '+5',
  },
  hero: {
    badge: 'Sejak April 2015 • PP 28/2025 & KBLI 2025',
    title: 'Navigasi Regulasi & Perizinan Usaha Indonesia, Tanpa Celah.',
    subtitle:
      'Orkestrasi hulu-ke-hilir dari akta PT PMA, NIB OSS-RBA, hingga Persetujuan Impor SINSW & CEISA 4.0 dalam satu tata kelola terverifikasi.',
    ctaPrimary: 'Mulai Simulasi Izin',
    ctaSecondary: 'Konsultasi WhatsApp',
    stat1Val: '2015',
    stat1Label: 'Berdiri di Bandung',
    stat2Val: '22+4',
    stat2Label: 'Sektor PP 28/2025 & Non-OSS',
    stat3Val: '14',
    stat3Label: 'Klaster Regulasi Terpadu',
    stat4Val: '5',
    stat4Label: 'Portal Pemerintah Terorkestrasi',
  },
  pillars: {
    badge: 'Layanan Prioritas',
    title: 'Dari Pendirian PT PMA hingga Izin Impor Lartas & Pabrik.',
    subtitle:
      'Memisahkan jalur konversi prioritas dengan cakupan lengkap 22 sektor PBBR dan 4 sektor keuangan di luar OSS.',
    items: [
      {
        num: '01',
        tag: 'Flagship • SINSW & CEISA 4.0',
        title: 'Ekspor–Impor, Lartas, PI & Kepabeanan',
        desc: 'API-U/API-P, Persetujuan Impor (BMTB, Besi Baja, TPT, Kehutanan, Ban), PE, Sinas NK, COO/e-SKA, dan Pra-Audit H-5.',
        href: '/layanan/ekspor-impor-lartas/',
      },
      {
        num: '02',
        tag: 'AHU Online & OSS-RBA',
        title: 'Pendirian PT PMA, Badan Usaha & Modal',
        desc: 'Strukturisasi modal disetor Rp2,5M vs komitmen investasi >Rp10M, KBLI 2025, KPPA, Masterlist BKPM, dan LKPM.',
        href: '/layanan/pendirian-pt-pma-modal/',
      },
      {
        num: '03',
        tag: 'SIMBG, Amdalnet & SIINas',
        title: 'Setup Pabrik, PBG/SLF, AMDAL & SIINas',
        desc: 'KKPR Darat/Laut, Persetujuan Lingkungan paralel, PBG/SLF gedung bersama Pasal 13, hingga verifikasi SIINas & TKDN.',
        href: '/layanan/perindustrian-siinas-tkdn/',
      },
      {
        num: '04',
        tag: 'e-BPOM, SIHALAL & Molina',
        title: 'Izin Edar BPOM, Halal, SNI & Visa TKA',
        desc: 'Registrasi produk MD/ML, Halal BPJPH, 132 SPPT SNI wajib, Postel/DJID, serta RPTKA & e-ITAS tenaga ahli asing.',
        href: '/layanan/bpom-alkes-halal-sni/',
      },
    ],
  },
  layers: {
    badge: 'Kerangka Hukum PP 28/2025',
    title: 'Empat Lapisan Legalitas Usaha yang Wajib Berurutan.',
    subtitle:
      'Setiap izin dipetakan sesuai struktur resmi PP No. 28 Tahun 2025 agar proses lapangan tidak tertahan di portal pemerintah.',
    items: [
      {
        step: 'Lapisan 01',
        title: 'Persyaratan Dasar',
        systems: 'OSS-RBA • Amdalnet • SIMBG • Gistaru',
        desc: 'KKPR Darat/Laut, Persetujuan Lingkungan (SPPL/UKL-UPL/AMDAL), serta PBG & SLF termasuk pengecualian Pasal 13.',
      },
      {
        step: 'Lapisan 02',
        title: 'Perizinan Berusaha (PB)',
        systems: 'OSS-RBA • KBLI 2025 (5 Digit)',
        desc: 'Penerbitan NIB, Sertifikat Standar Mandiri/Terverifikasi, dan Izin berdasarkan 4 tingkat risiko usaha.',
      },
      {
        step: 'Lapisan 03',
        title: 'PB-UMKU Operasional',
        systems: 'e-BPOM • Regalkes • SIINas • DJID',
        desc: 'Izin edar, sertifikat standar produk/sarana, SNI/NPB, dan SLO K3 setelah NIB terbit (Pasal 1 PP 28/2025).',
      },
      {
        step: 'Lapisan 04',
        title: 'Izin Transaksional & Non-OSS',
        systems: 'SINSW • INATRADE • CEISA 4.0 • OJK/BI',
        desc: 'API-U/P, PI, PE, Neraca Komoditas (Pasal 135), RPTKA/e-ITAS, HAKI DJKI, serta izin OJK, BI & Bappebti.',
      },
    ],
  },
  darkBand: {
    badge: 'Standar Tata Kelola CV Alkanara',
    title: 'Mengapa Korporasi & PMA Mempercayai Alkanara Konsultan.',
    subtitle:
      'Dibangun di atas disiplin kepatuhan sejak April 2015, memadukan kejelasan biaya, audit pra-pengajuan, dan integritas anti-suap.',
    cards: [
      {
        code: '01',
        title: '4 No’s Policy (Anti-Suap)',
        desc: 'Tanpa gratifikasi, tanpa suap, tanpa komisi gelap, dan tanpa jalan pintas ilegal—aman untuk audit korporasi & BUMN.',
      },
      {
        code: '02',
        title: 'Struktur 3 Lapis Biaya',
        desc: 'Pemisahan transparan antara PNBP/tarif resmi negara, biaya pihak ketiga tersertifikasi, dan jasa profesional konsultan.',
      },
      {
        code: '03',
        title: 'Orkestrasi 5 Portal Utama',
        desc: 'Sinkronisasi data antara AHU Online, OSS-RBA, SINSW/INATRADE, CEISA 4.0, dan portal teknis sektoral tanpa duplikasi.',
      },
      {
        code: '04',
        title: 'Pra-Audit H-5 Kepabeanan',
        desc: 'Verifikasi HS Code, Lartas, PI, dan dokumen pengapalan 5 hari sebelum kedatangan kapal bersama PT Alkanara Pratama Logistik.',
      },
    ],
  },
  ecosystem: {
    badge: 'Ekosistem Terpadu',
    title: 'Satu Ekosistem dari Legalitas hingga Pengiriman Pelabuhan.',
    subtitle:
      'CV Alkanara terhubung langsung dengan sister company PT Alkanara Pratama Logistik (alkanaralogistik.com), mitra pajak & hukum MUC Consulting, serta kolaborasi riset Finder U-CoE Universitas Padjadjaran.',
    cta: 'Jelajahi 22+4 Direktori Sektor',
  },
  footer: {
    tagline: 'Pilar legalitas & kepatuhan regulasi dalam ekosistem PT Alkanara Pratama Logistik sejak April 2015.',
    bandungTitle: 'Kantor Pusat Bandung',
    bandungAddr: 'Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Kota Bandung (terhubung HQ Logistik Jl. Kosar No. 150, Ujung Berung 40619)',
    jakartaTitle: 'Operasional Jakarta',
    jakartaAddr: 'Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, Jakarta Utara (Operasional Pelabuhan Tanjung Priok & Bandara Soetta)',
    contactTitle: 'Kontak Resmi',
    ecosystemTitle: 'Ekosistem & Mitra',
    navTitle: 'Navigasi Utama',
    copyright: '© 2026 CV Alkanara (Alkanara Konsultan). Seluruh hak cipta dilindungi.',
  },
};

const EN_TRANSLATION: HomeTranslation = {
  metaTitle: 'Alkanara Konsultan (CV Alkanara) — Indonesia Business Licensing, PT PMA & Import-Export Advisory',
  metaDescription:
    'End-to-end Indonesian regulatory compliance under PP 28/2025, KBLI 2025, PT PMA Setup, API-U/P, Import Approval (PI), BPOM, Halal, and SNI since April 2015.',
  nav: {
    services: 'Services',
    flagship: 'Import–Export',
    directory: '22+4 Sector Directory',
    simulation: 'Simulations',
    about: 'About Us',
    consult: 'Consult',
    moreLangs: '+5',
  },
  hero: {
    badge: 'Since April 2015 • PP 28/2025 & KBLI 2025',
    title: 'Indonesian Business Licensing & Trade Compliance, Engineered.',
    subtitle:
      'End-to-end orchestration from Foreign-Owned Company (PT PMA) setup and OSS-RBA NIB to SINSW Import Approvals (PI) and CEISA 4.0 clearance.',
    ctaPrimary: 'Launch Permit Simulator',
    ctaSecondary: 'WhatsApp Consultation',
    stat1Val: '2015',
    stat1Label: 'Founded in Bandung',
    stat2Val: '22+4',
    stat2Label: 'PP 28/2025 & Non-OSS Sectors',
    stat3Val: '14',
    stat3Label: 'Regulatory Clusters',
    stat4Val: '5',
    stat4Label: 'Government Portals Synced',
  },
  pillars: {
    badge: 'Priority Practice',
    title: 'From PT PMA Incorporation to Lartas Import & Factory Setup.',
    subtitle:
      'Streamlined conversion pathways backed by full coverage of all 22 PBBR sectors and 4 non-OSS financial sectors.',
    items: [
      {
        num: '01',
        tag: 'Flagship • SINSW & CEISA 4.0',
        title: 'Import–Export, Lartas, PI & Customs',
        desc: 'Import License (API-U/P), Import Approval (PI for BMTB, Steel, Textiles, Forestry, Tires), PE, Sinas NK, COO, and H-5 Pre-Audit.',
        href: '/layanan/ekspor-impor-lartas/',
      },
      {
        num: '02',
        tag: 'AHU Online & OSS-RBA',
        title: 'Foreign-Owned Company (PT PMA) Setup',
        desc: 'Paid-up capital IDR 2.5B vs >IDR 10B investment commitment, KBLI 2025 mapping, KPPA, BKPM Masterlist, and LKPM.',
        href: '/layanan/pendirian-pt-pma-modal/',
      },
      {
        num: '03',
        tag: 'SIMBG, Amdalnet & SIINas',
        title: 'Factory Setup, PBG/SLF, AMDAL & SIINas',
        desc: 'Spatial KKPR, parallel environmental approvals, Article 13 shared-building exemptions, SIINas verification, and TKDN.',
        href: '/layanan/perindustrian-siinas-tkdn/',
      },
      {
        num: '04',
        tag: 'e-BPOM, SIHALAL & Molina',
        title: 'BPOM, BPJPH Halal, SNI & Work/Investor KITAS',
        desc: 'BPOM MD/ML registration, mandatory Halal certification, 132 mandatory SNI standards, Postel/DJID, and RPTKA/e-ITAS.',
        href: '/layanan/bpom-alkes-halal-sni/',
      },
    ],
  },
  layers: {
    badge: 'PP 28/2025 Legal Framework',
    title: 'Four Sequential Layers of Indonesian Business Legality.',
    subtitle:
      'Every permit is mapped to Government Regulation No. 28/2025 so operations never stall across government portals.',
    items: [
      {
        step: 'Layer 01',
        title: 'Basic Requirements',
        systems: 'OSS-RBA • Amdalnet • SIMBG • Gistaru',
        desc: 'Land/Marine KKPR, Environmental Approval (SPPL/UKL-UPL/AMDAL), and Building Approvals (PBG & SLF).',
      },
      {
        step: 'Layer 02',
        title: 'Business Licensing (PB)',
        systems: 'OSS-RBA • 5-Digit KBLI 2025',
        desc: 'NIB issuance, Self-Declared or Verified Standard Certificates, and Risk-Based Licenses across 4 risk tiers.',
      },
      {
        step: 'Layer 03',
        title: 'Operational PB-UMKU',
        systems: 'e-BPOM • Regalkes • SIINas • DJID',
        desc: 'Product distribution permits, facility certifications, SNI/NPB, and K3 safety clearances post-NIB.',
      },
      {
        step: 'Layer 04',
        title: 'Transactional & Non-OSS',
        systems: 'SINSW • INATRADE • CEISA 4.0 • OJK/BI',
        desc: 'API-U/P, PI, PE, Commodity Balance (Art. 135), RPTKA/e-ITAS, IP/DJKI, plus OJK, Bank Indonesia & Bappebti.',
      },
    ],
  },
  darkBand: {
    badge: 'CV Alkanara Governance',
    title: 'Why Global Investors & Enterprises Trust Alkanara.',
    subtitle:
      'Built on strict compliance discipline since April 2015—combining transparent pricing, pre-submission audits, and zero-bribery governance.',
    cards: [
      {
        code: '01',
        title: '4 No’s Policy (Anti-Bribery)',
        desc: 'No gratuities, no bribery, no kickbacks, and no illegal shortcuts—fully auditable for MNCs and state-owned enterprises.',
      },
      {
        code: '02',
        title: '3-Tier Fee Transparency',
        desc: 'Clear separation between official state fees (PNBP), certified third-party lab/notary costs, and advisory fees.',
      },
      {
        code: '03',
        title: '5-Portal Orchestration',
        desc: 'Synchronized filings across AHU Online, OSS-RBA, SINSW/INATRADE, CEISA 4.0, and sectoral technical portals.',
      },
      {
        code: '04',
        title: 'H-5 Customs Pre-Audit',
        desc: 'HS Code, Lartas, PI quota, and shipping document verification 5 days before vessel arrival with Alkanara Logistics.',
      },
    ],
  },
  ecosystem: {
    badge: 'Integrated Ecosystem',
    title: 'One Ecosystem from Incorporation to Port Clearance.',
    subtitle:
      'CV Alkanara operates alongside sister company PT Alkanara Pratama Logistik (alkanaralogistik.com), tax & legal partner MUC Consulting, and academic research partner Finder U-CoE Universitas Padjadjaran.',
    cta: 'Explore 22+4 Sector Directory',
  },
  footer: {
    tagline: 'Regulatory & licensing advisory pillar within the PT Alkanara Pratama Logistik ecosystem since April 2015.',
    bandungTitle: 'Bandung Head Office',
    bandungAddr: 'Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Bandung (linked with Logistics HQ Jl. Kosar No. 150, 40619)',
    jakartaTitle: 'Jakarta Operations',
    jakartaAddr: 'Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, North Jakarta (Tanjung Priok Port & Soekarno-Hatta Operations)',
    contactTitle: 'Official Contact',
    ecosystemTitle: 'Ecosystem & Partners',
    navTitle: 'Main Navigation',
    copyright: '© 2026 CV Alkanara (Alkanara Konsultan). All rights reserved.',
  },
};

function createLocalizedTranslation(
  locale: Exclude<Locale, 'id' | 'en'>,
  overrides: Partial<HomeTranslation> & {
    metaTitle: string;
    metaDescription: string;
    nav: HomeTranslation['nav'];
    hero: HomeTranslation['hero'];
    pillarsTitle: string;
    pillarsSubtitle: string;
    pillarTitles: [string, string, string, string];
    layersTitle: string;
    darkBandTitle: string;
    ecosystemTitle: string;
    ecosystemCta: string;
  }
): HomeTranslation {
  return {
    ...EN_TRANSLATION,
    metaTitle: overrides.metaTitle,
    metaDescription: overrides.metaDescription,
    nav: overrides.nav,
    hero: overrides.hero,
    pillars: {
      ...EN_TRANSLATION.pillars,
      title: overrides.pillarsTitle,
      subtitle: overrides.pillarsSubtitle,
      items: EN_TRANSLATION.pillars.items.map((item, idx) => ({
        ...item,
        title: overrides.pillarTitles[idx] || item.title,
      })),
    },
    layers: {
      ...EN_TRANSLATION.layers,
      title: overrides.layersTitle,
    },
    darkBand: {
      ...EN_TRANSLATION.darkBand,
      title: overrides.darkBandTitle,
    },
    ecosystem: {
      ...EN_TRANSLATION.ecosystem,
      title: overrides.ecosystemTitle,
      cta: overrides.ecosystemCta,
    },
  };
}

export const TRANSLATIONS: Record<Locale, HomeTranslation> = {
  id: ID_TRANSLATION,
  en: EN_TRANSLATION,
  zh: createLocalizedTranslation('zh', {
    metaTitle: 'Alkanara Konsultan — 印尼外商投资公司设立 (PT PMA)、进口许可 (PI) 与合规顾问',
    metaDescription: '自2015年4月起专注印尼 PP 28/2025、KBLI 2025、PT PMA 设立、API-U/P、进口配额批文 (PI)、建厂环评及 BPOM/清真认证。',
    nav: {
      services: '核心服务',
      flagship: '进出口与清关',
      directory: '22+4 行业目录',
      simulation: '流程模拟',
      about: '关于我们',
      consult: '立即咨询',
      moreLangs: '+5',
    },
    hero: {
      badge: '始于 2015年4月 • PP 28/2025 与 KBLI 2025',
      title: '印尼商业许可与进出口合规，全链路精准落地。',
      subtitle: '从外商投资公司设立 (PT PMA)、OSS-RBA 企业识别号 (NIB) 到 SINSW 进口配额批文 (PI) 与 CEISA 4.0 清关的一体化合规治理。',
      ctaPrimary: '启动许可流程模拟',
      ctaSecondary: 'WhatsApp 在线咨询',
      stat1Val: '2015',
      stat1Label: '成立于万隆',
      stat2Val: '22+4',
      stat2Label: 'PP 28/2025 与非 OSS 行业',
      stat3Val: '14',
      stat3Label: '综合监管服务集群',
      stat4Val: '5',
      stat4Label: '政府门户协同联动',
    },
    pillarsTitle: '从外商投资公司设立 (PT PMA) 到进口批文与建厂许可。',
    pillarsSubtitle: '覆盖印尼 PP 28/2025 全部 22 个风险行业与 4 个金融非 OSS 监管板块。',
    pillarTitles: [
      '印尼进口许可证 (API-U/P) 与进口配额批文 (PI)',
      '外商投资公司设立 (PT PMA) 与 KBLI 2025',
      '印尼建厂指南、建筑批准 (PBG/SLF) 与环评许可',
      'BPOM 药监局注册、BPJPH 清真认证、SNI 与 RPTKA/KITAS',
    ],
    layersTitle: '印尼 PP 28/2025 四层法定许可架构。',
    darkBandTitle: '为什么跨国企业与外资工厂信赖 Alkanara。',
    ecosystemTitle: '从公司合规设立到港口清关交付的一体化生态。',
    ecosystemCta: '浏览 22+4 行业许可目录',
  }),
  ar: createLocalizedTranslation('ar', {
    metaTitle: 'Alkanara Konsultan — تأسيس شركات PT PMA وتراخيص الاستيراد والامتثال في إندونيسيا',
    metaDescription: 'استشارات التراخيص التجارية في إندونيسيا وفق لائحة PP 28/2025، تأسيس PT PMA، رخصة الاستيراد API-U/P، هيئة BPOM وشهادة الحلال BPJPH منذ أبريل 2015.',
    nav: {
      services: 'الخدمات',
      flagship: 'الاستيراد والتصدير',
      directory: 'دليل 22+4 قطاعاً',
      simulation: 'المحاكاة',
      about: 'من نحن',
      consult: 'استشارة',
      moreLangs: '+5',
    },
    hero: {
      badge: 'منذ أبريل 2015 • PP 28/2025 و KBLI 2025',
      title: 'حوكمة التراخيص التجارية والامتثال الجمركي في إندونيسيا.',
      subtitle: 'تنسيق متكامل من تأسيس شركة برأس مال أجنبي (PT PMA) ورقم التعريف التجاري (NIB) إلى موافقات الاستيراد (PI) والتخليص عبر CEISA 4.0.',
      ctaPrimary: 'ابدأ محاكاة التراخيص',
      ctaSecondary: 'استشارة عبر واتساب',
      stat1Val: '2015',
      stat1Label: 'تأسست في باندونغ',
      stat2Val: '22+4',
      stat2Label: 'قطاعات PP 28/2025',
      stat3Val: '14',
      stat3Label: 'مجموعة تنظيمية متكاملة',
      stat4Val: '5',
      stat4Label: 'بوابات حكومية مترابطة',
    },
    pillarsTitle: 'من تأسيس شركة برأس مال أجنبي (PT PMA) إلى رخص الاستيراد والمصانع.',
    pillarsSubtitle: 'تغطية شاملة لجميع القطاعات الـ 22 في نظام OSS-RBA والقطاعات المالية الـ 4 خارجه.',
    pillarTitles: [
      'رخصة الاستيراد (API-U/P) وموافقة الاستيراد (PI)',
      'تأسيس شركة برأس مال أجنبي (PT PMA) و KBLI 2025',
      'تراخيص المصانع والبناء (PBG/SLF) والموافقة البيئية',
      'تسجيل المنتجات (BPOM)، شهادة الحلال (BPJPH)، SNI و KITAS',
    ],
    layersTitle: 'الطبقات القانونية الأربع للتراخيص بموجب PP 28/2025.',
    darkBandTitle: 'لماذا تثق الشركات والمستثمرون الدوليون في Alkanara.',
    ecosystemTitle: 'منظومة موحدة من التأسيس القانوني حتى التخليص في الميناء.',
    ecosystemCta: 'استكشف دليل 22+4 قطاعاً',
  }),
  ja: createLocalizedTranslation('ja', {
    metaTitle: 'Alkanara Konsultan — インドネシア外資系企業 (PT PMA) 設立・輸入許可・規制コンプライアンス',
    metaDescription: '2015年4月設立。インドネシアPP 28/2025、KBLI 2025、PT PMA設立（払込資本金25億ルピア）、輸入許可(API-U/P・PI)、BPOM・ハラール認証を支援。',
    nav: {
      services: 'サービス',
      flagship: '輸出入・通関',
      directory: '22+4業種ディレクトリ',
      simulation: 'シミュレーション',
      about: '会社概要',
      consult: 'ご相談',
      moreLangs: '+5',
    },
    hero: {
      badge: '2015年4月設立 • PP 28/2025 & KBLI 2025対応',
      title: 'インドネシアの許認可と輸出入規制を、一気通貫で確実に。',
      subtitle: '外資系企業 (PT PMA) 設立・NIB取得から、SINSW輸入承認 (PI)・CEISA 4.0通関まで5つの政府ポータルを統合管理します。',
      ctaPrimary: '許認可シミュレーターへ',
      ctaSecondary: 'WhatsAppで相談',
      stat1Val: '2015',
      stat1Label: 'バンドンにて創業',
      stat2Val: '22+4',
      stat2Label: 'PP 28/2025・非OSS業種',
      stat3Val: '14',
      stat3Label: '規制クラスター網羅',
      stat4Val: '5',
      stat4Label: '連携政府ポータル',
    },
    pillarsTitle: '外資系企業 (PT PMA) 設立から輸入承認・工場建設許認可まで。',
    pillarsSubtitle: 'OSS-RBAの22業種および金融系非OSSの4業種を完全カバーするコンプライアンス体制。',
    pillarTitles: [
      '輸入許可 (API-U/P) および輸入承認 (PI)・通関監査',
      '外資系企業 (PT PMA) 設立・払込資本金25億ルピア設計',
      '工場建設許認可 (PBG/SLF)・環境評価 (AMDAL)・SIINas',
      'BPOM製品登録・BPJPHハラール認証・SNI・RPTKA/KITAS',
    ],
    layersTitle: 'PP 28/2025に基づく4階層の許認可アーキテクチャ。',
    darkBandTitle: '日系企業・外資メーカーが Alkanara を選ぶ理由。',
    ecosystemTitle: '法人設立から港湾通関・物流までの一貫エコシステム。',
    ecosystemCta: '22+4業種ディレクトリを見る',
  }),
  ko: createLocalizedTranslation('ko', {
    metaTitle: 'Alkanara Konsultan — 인도네시아 외자법인 (PT PMA) 설립·수입허가·인허가 컨설팅',
    metaDescription: '2015년 4월 설립. 인도네시아 PP 28/2025, KBLI 2025, 외자법인(PT PMA) 설립, 수입허가(API-U/P·PI), BPOM, BPJPH 할랄 인증 전문.',
    nav: {
      services: '서비스',
      flagship: '수출입·통관',
      directory: '22+4 업종 디렉토리',
      simulation: '시뮬레이션',
      about: '회사소개',
      consult: '상담하기',
      moreLangs: '+5',
    },
    hero: {
      badge: '2015년 4월 설립 • PP 28/2025 & KBLI 2025',
      title: '인도네시아 인허가 및 수출입 규제 컴플라이언스.',
      subtitle: '외자법인 (PT PMA) 설립 및 NIB 발급부터 SINSW 수입승인 (PI), CEISA 4.0 통관까지 5대 정부 포털을 통합 관리합니다.',
      ctaPrimary: '인허가 시뮬레이터 실행',
      ctaSecondary: 'WhatsApp 상담',
      stat1Val: '2015',
      stat1Label: '반둥 본사 설립',
      stat2Val: '22+4',
      stat2Label: 'PP 28/2025 및 비OSS 업종',
      stat3Val: '14',
      stat3Label: '통합 규제 클러스터',
      stat4Val: '5',
      stat4Label: '정부 포털 오케스트레이션',
    },
    pillarsTitle: '외자법인 (PT PMA) 설립부터 수입승인·공장 인허가까지.',
    pillarsSubtitle: '인도네시아 PP 28/2025 22개 업종과 4개 비OSS 금융 업종을 완벽히 지원합니다.',
    pillarTitles: [
      '수입허가 (API-U/P) 및 수입승인 (PI)·통관 사전감사',
      '외자법인 (PT PMA) 설립·납입자본금 25억 루피아 설계',
      '공장 인허가 (PBG/SLF), 환경영향평가 및 SIINas',
      'BPOM 제품 등록, BPJPH 할랄 인증, SNI 및 RPTKA/KITAS',
    ],
    layersTitle: 'PP 28/2025 기준 4단계 사업 인허가 구조.',
    darkBandTitle: '글로벌 기업과 한국 투자자가 Alkanara를 신뢰하는 이유.',
    ecosystemTitle: '법인 설립부터 항만 물류·통관까지 하나의 생태계.',
    ecosystemCta: '22+4 업종 디렉토리 보기',
  }),
  vi: createLocalizedTranslation('vi', {
    metaTitle: 'Alkanara Konsultan — Tư vấn Thành lập PT PMA, Giấy phép Nhập khẩu & Pháp lý Indonesia',
    metaDescription: 'Tư vấn tuân thủ PP 28/2025, KBLI 2025, Thành lập công ty vốn nước ngoài (PT PMA), API-U/P, Hạn ngạch PI, BPOM, Halal và SNI tại Indonesia từ 2015.',
    nav: {
      services: 'Dịch vụ',
      flagship: 'Xuất nhập khẩu',
      directory: 'Danh mục 22+4 ngành',
      simulation: 'Mô phỏng',
      about: 'Về chúng tôi',
      consult: 'Tư vấn',
      moreLangs: '+5',
    },
    hero: {
      badge: 'Từ tháng 4/2015 • PP 28/2025 & KBLI 2025',
      title: 'Điều phối Pháp lý Doanh nghiệp & Xuất nhập khẩu Indonesia.',
      subtitle: 'Tích hợp trọn gói từ Thành lập công ty vốn nước ngoài (PT PMA), mã KBLI 2025 & NIB đến Giấy phép nhập khẩu (PI) và thông quan CEISA 4.0.',
      ctaPrimary: 'Chạy mô phỏng giấy phép',
      ctaSecondary: 'Tư vấn WhatsApp',
      stat1Val: '2015',
      stat1Label: 'Thành lập tại Bandung',
      stat2Val: '22+4',
      stat2Label: 'Ngành PP 28/2025 & Ngoài OSS',
      stat3Val: '14',
      stat3Label: 'Cụm quy định tích hợp',
      stat4Val: '5',
      stat4Label: 'Cổng chính phủ đồng bộ',
    },
    pillarsTitle: 'Từ Thành lập PT PMA đến Hạn ngạch Nhập khẩu & Nhà máy.',
    pillarsSubtitle: 'Bao phủ đầy đủ 22 ngành PBBR theo PP 28/2025 và 4 lĩnh vực tài chính ngoài OSS.',
    pillarTitles: [
      'Giấy phép nhập khẩu (API-U/P) & Hạn ngạch PI',
      'Thành lập công ty vốn nước ngoài (PT PMA) & KBLI 2025',
      'Thiết lập nhà máy (PBG/SLF), Môi trường & SIINas',
      'Đăng ký BPOM, Chứng nhận Halal BPJPH, SNI & RPTKA/KITAS',
    ],
    layersTitle: 'Bốn tầng pháp lý doanh nghiệp theo Nghị định PP 28/2025.',
    darkBandTitle: 'Vì sao doanh nghiệp & nhà đầu tư tin chọn Alkanara.',
    ecosystemTitle: 'Một hệ sinh thái từ pháp lý doanh nghiệp đến thông quan cảng biển.',
    ecosystemCta: 'Khám phá Danh mục 22+4 ngành',
  }),
  es: createLocalizedTranslation('es', {
    metaTitle: 'Alkanara Konsultan — Constitución PT PMA, Licencias de Importación y Cumplimiento en Indonesia',
    metaDescription: 'Asesoría regulatoria en Indonesia bajo PP 28/2025, KBLI 2025, Constitución PT PMA, API-U/P, PI, registro BPOM, Halal BPJPH y SNI desde abril de 2015.',
    nav: {
      services: 'Servicios',
      flagship: 'Importación–Exportación',
      directory: 'Directorio 22+4',
      simulation: 'Simulación',
      about: 'Nosotros',
      consult: 'Consultar',
      moreLangs: '+5',
    },
    hero: {
      badge: 'Desde abril de 2015 • PP 28/2025 y KBLI 2025',
      title: 'Licencias Empresariales y Cumplimiento Aduanero en Indonesia.',
      subtitle: 'Orquestación integral desde la constitución de empresa PT PMA y NIB en OSS-RBA hasta aprobaciones de importación (PI) y despacho CEISA 4.0.',
      ctaPrimary: 'Abrir simulador de permisos',
      ctaSecondary: 'Consulta por WhatsApp',
      stat1Val: '2015',
      stat1Label: 'Fundada en Bandung',
      stat2Val: '22+4',
      stat2Label: 'Sectores PP 28/2025',
      stat3Val: '14',
      stat3Label: 'Clústeres regulatorios',
      stat4Val: '5',
      stat4Label: 'Portales sincronizados',
    },
    pillarsTitle: 'De la Constitución de empresa PT PMA a Licencias de Importación y Fábricas.',
    pillarsSubtitle: 'Cobertura completa de los 22 sectores PBBR y los 4 sectores financieros fuera de OSS.',
    pillarTitles: [
      'Licencia de importación (API-U/P) y Aprobación PI',
      'Constitución de empresa PT PMA y KBLI 2025',
      'Permisos de fábrica (PBG/SLF), AMDAL y SIINas',
      'Registro BPOM, Certificación Halal BPJPH, SNI y KITAS',
    ],
    layersTitle: 'Cuatro capas legales secuenciales bajo el Reglamento PP 28/2025.',
    darkBandTitle: 'Por qué las corporaciones e inversores confían en Alkanara.',
    ecosystemTitle: 'Un ecosistema integrado desde la constitución hasta el despacho portuario.',
    ecosystemCta: 'Explorar Directorio 22+4 Sectores',
  }),
  pt: createLocalizedTranslation('pt', {
    metaTitle: 'Alkanara Konsultan — Abertura de Empresa PT PMA, Licenças de Importação e Conformidade na Indonésia',
    metaDescription: 'Consultoria regulatória na Indonésia sob PP 28/2025, KBLI 2025, Abertura PT PMA, API-U/P, PI, registo BPOM, Halal BPJPH e SNI desde abril de 2015.',
    nav: {
      services: 'Serviços',
      flagship: 'Importação–Exportação',
      directory: 'Diretório 22+4',
      simulation: 'Simulação',
      about: 'Sobre Nós',
      consult: 'Consultar',
      moreLangs: '+5',
    },
    hero: {
      badge: 'Desde abril de 2015 • PP 28/2025 e KBLI 2025',
      title: 'Licenciamento Empresarial e Conformidade Aduaneira na Indonésia.',
      subtitle: 'Orquestração ponta a ponta desde a abertura de empresa PT PMA e NIB no OSS-RBA até aprovações de importação (PI) e desembaraço CEISA 4.0.',
      ctaPrimary: 'Iniciar Simulador',
      ctaSecondary: 'Consulta WhatsApp',
      stat1Val: '2015',
      stat1Label: 'Fundada em Bandung',
      stat2Val: '22+4',
      stat2Label: 'Setores PP 28/2025',
      stat3Val: '14',
      stat3Label: 'Clusters regulatórios',
      stat4Val: '5',
      stat4Label: 'Portais sincronizados',
    },
    pillarsTitle: 'Da Abertura de empresa PT PMA às Licenças de Importação e Fábricas.',
    pillarsSubtitle: 'Cobertura integral dos 22 setores PBBR e dos 4 setores financeiros fora do OSS.',
    pillarTitles: [
      'Licença de importação (API-U/P) e Aprovação PI',
      'Abertura de empresa PT PMA e KBLI 2025',
      'Licenciamento fabril (PBG/SLF), AMDAL e SIINas',
      'Registo BPOM, Certificação Halal BPJPH, SNI e KITAS',
    ],
    layersTitle: 'Quatro camadas legais sequenciais sob o Regulamento PP 28/2025.',
    darkBandTitle: 'Porque é que empresas e investidores confiam na Alkanara.',
    ecosystemTitle: 'Um ecossistema único da constituição legal ao desembaraço portuário.',
    ecosystemCta: 'Explorar Diretório 22+4 Setores',
  }),
};
