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

export const TRANSLATIONS: Record<Locale, HomeTranslation> = {
  id: {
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
      badge: "Konsultan & Jasa Pengurusan Perizinan Usaha • Sejak 2015",
      title: "Pendampingan Penuh Pengurusan Izin Usaha, PT PMA & Impor di Indonesia.",
      subtitle: "Jasa pendampingan profesional dari penyusunan Akta PT PMA, NIB OSS-RBA, KKPR/PBG/SLF, hingga Persetujuan Impor (PI/Lartas), BPOM, Halal, SNI, dan RPTKA/KITAS—dengan struktur biaya 3-lapis transparan.",
      ctaPrimary: "Ajukan Pendampingan & Scoping Izin",
      ctaSecondary: "Konsultasi WhatsApp",
      stat1Val: "2015",
      stat1Label: "Berdiri & Berbadan Hukum di Bandung",
      stat2Val: "3-Lapis",
      stat2Label: "Biaya Transparan: PNBP At-Cost + Jasa",
      stat3Val: "5 Portal",
      stat3Label: "Pengurusan: AHU, OSS, SINSW, SIMBG, CEISA",
      stat4Val: "0% Markup",
      stat4Label: "PNBP Resmi & Kebijakan 4 No's Anti-Suap",
    },
    pillars: {
      badge: 'Layanan Prioritas',
      title: 'Dari Pendirian PT PMA hingga Izin Impor Lartas & Pabrik.',
      subtitle:
        "Tim spesialis kami menyiapkan berkas, mengajukan permohonan di portal resmi, dan mengawal verifikasi teknis hingga dokumen izin terbit di 22 sektor PBBR dan 4 sektor non-OSS.",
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
  },
  en: {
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
      badge: "Business Licensing & Permit Preparation Consultancy • Since 2015",
      title: "End-to-End Preparation, Filing & Issuance of Indonesian Business Permits.",
      subtitle: "Hands-on B2B licensing specialists: we draft, file, and secure your Akta PT PMA, OSS-RBA NIB, KKPR/PBG/SLF, Import Approvals (PI/Lartas), BPOM, Halal, SNI, and RPTKA/KITAS under a transparent 3-tier fee model.",
      ctaPrimary: "Request Licensing Scope & Fee Quote",
      ctaSecondary: "WhatsApp Consultation",
      stat1Val: "2015",
      stat1Label: "Established Legal Entity in Bandung",
      stat2Val: "3-Tier",
      stat2Label: "Transparent Fees: At-Cost PNBP + Retainer",
      stat3Val: "5 Portals",
      stat3Label: "Handled: AHU, OSS, SINSW, SIMBG, CEISA",
      stat4Val: "0% Markup",
      stat4Label: "Official State Fees & 4 No's Anti-Bribery",
    },
    pillars: {
      badge: 'Priority Practice',
      title: 'From PT PMA Incorporation to Lartas Import & Factory Setup.',
      subtitle:
        "Our specialists prepare every dossier, submit across official portals, and manage ministerial follow-ups until permits are issued across all 22 PBBR and 4 non-OSS sectors.",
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
  },
  zh: {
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
      badge: "印尼商业许可代办与合规文件顾问 • 始于 2015 年",
      title: "印尼企业证照、外资公司 (PT PMA) 与进口批文全流程代办服务。",
      subtitle: "专业团队全程代办文件起草、系统申报与审批跟进：涵盖 PT PMA 设立契约、OSS-RBA 企业识别号 (NIB)、KKPR/PBG/SLF、进口批文 (PI/Lartas)、BPOM、清真认证、SNI 及 RPTKA/KITAS，实行三层透明收费。",
      ctaPrimary: "申请许可代办评估与报价",
      ctaSecondary: "WhatsApp 在线咨询",
      stat1Val: "2015",
      stat1Label: "创立于万隆的合法注册机构",
      stat2Val: "三层计费",
      stat2Label: "透明收费：政府规费实报实销 + 服务费",
      stat3Val: "5 大门户",
      stat3Label: "代办系统：AHU, OSS, SINSW, SIMBG, CEISA",
      stat4Val: "0% 加价",
      stat4Label: "官方规费零加价与“四不”反贿赂政策",
    },
    pillars: {
      badge: '核心优先业务',
      title: '从外商投资公司设立 (PT PMA) 到进口批文与建厂许可。',
      subtitle: "我们的专业顾问为您准备全套申请文件、对接政府门户申报并跟进技术审核，直至覆盖 22 个 PBBR 行业与 4 个非 OSS 行业的官方许可正式签发。",
      items: [
        {
          num: '01',
          tag: '旗舰业务 • SINSW & CEISA 4.0',
          title: '印尼进口许可证 (API-U/P) 与进口配额批文 (PI)',
          desc: '办理 API-U/P、6类进口批文 (二手机械 BMTB、钢铁、纺织、林业、轮胎)、Sinas NK 配额及到港前 H-5 预审计。',
          href: '/layanan/ekspor-impor-lartas/',
        },
        {
          num: '02',
          tag: 'AHU Online & OSS-RBA',
          title: '外商投资公司设立 (PT PMA) 与 KBLI 2025',
          desc: '实缴资本 25 亿与总投资 >100 亿卢比结构设计、KBLI 2025 转换、KPPA、BKPM 设备免税及 LKPM 季报。',
          href: '/layanan/pendirian-pt-pma-modal/',
        },
        {
          num: '03',
          tag: 'SIMBG、Amdalnet & SIINas',
          title: '印尼建厂指南、建筑批准 (PBG/SLF) 与环评许可',
          desc: '空间规划 KKPR、平行环评审批、第13条共享园区豁免、SIINas 工业核验及本地化率 TKDN。',
          href: '/layanan/perindustrian-siinas-tkdn/',
        },
        {
          num: '04',
          tag: 'e-BPOM、SIHALAL & Molina',
          title: 'BPOM 药监局注册、BPJPH 清真认证、SNI 与 RPTKA/KITAS',
          desc: 'BPOM MD/ML 产品注册、强制清真认证、132 项强制 SNI/NPB、Postel 无线认证及外籍工作准证。',
          href: '/layanan/bpom-alkes-halal-sni/',
        },
      ],
    },
    layers: {
      badge: 'PP 28/2025 法定架构',
      title: '印尼 PP 28/2025 四层法定许可架构。',
      subtitle: '每一项许可均严格对应 PP 28/2025 法定层级，确保各政府门户审批顺畅不卡顿。',
      items: [
        {
          step: '第一层',
          title: '基础前置要求',
          systems: 'OSS-RBA • Amdalnet • SIMBG • Gistaru',
          desc: '陆海空间规划 (KKPR/KKPRL)、环境审批 (SPPL/UKL-UPL/AMDAL) 以及建筑批准 (PBG & SLF)。',
        },
        {
          step: '第二层',
          title: '商业经营许可 (PB)',
          systems: 'OSS-RBA • KBLI 2025 (5位代码)',
          desc: '按 4 个风险等级签发企业识别号 (NIB)、自声明或经核验标准证书及经营许可证。',
        },
        {
          step: '第三层',
          title: '运营配套许可 (PB-UMKU)',
          systems: 'e-BPOM • Regalkes • SIINas • DJID',
          desc: 'NIB 生效后的产品流通注册 (BPOM/医疗器械)、SIINas 核验、SNI/NPB 及 K3 安全许可。',
        },
        {
          step: '第四层',
          title: '交易型与非 OSS 许可',
          systems: 'SINSW • INATRADE • CEISA 4.0 • OJK/BI',
          desc: '进出口 API-U/P、PI/PE、商品平衡表 (第135条)、RPTKA/e-ITAS、商标 DJKI 及 OJK/BI/Bappebti 金融许可。',
        },
      ],
    },
    darkBand: {
      badge: 'CV Alkanara 治理标准',
      title: '为什么跨国企业与外资工厂信赖 Alkanara。',
      subtitle: '自 2015 年 4 月起恪守合规纪律，融合透明收费、递交前预审与零贿赂反腐治理。',
      cards: [
        {
          code: '01',
          title: '四不反腐准则 (4 No’s Policy)',
          desc: '绝无回扣、绝无贿赂、绝无暗佣、绝无违规捷径，完全满足跨国集团与国企内控审计要求。',
        },
        {
          code: '02',
          title: '三层透明费用结构',
          desc: '清晰区分政府官方规费 (PNBP 按实代缴)、第三方认证/公证费用与专业顾问服务费。',
        },
        {
          code: '03',
          title: '五大政府门户协同',
          desc: '打通 AHU Online、OSS-RBA、SINSW/INATRADE、CEISA 4.0 与行业技术门户数据，杜绝重复申报。',
        },
        {
          code: '04',
          title: '到港前 H-5 海关预审计',
          desc: '携手姊妹公司 Alkanara Logistik 在船到港前 5 天完成 HS 编码、Lartas 与 PI 配额预审。',
        },
      ],
    },
    ecosystem: {
      badge: '一体化协同生态',
      title: '从公司合规设立到港口清关交付的一体化生态。',
      subtitle: 'CV Alkanara 与姊妹公司 PT Alkanara Pratama Logistik (alkanaralogistik.com)、财税伙伴 MUC Consulting 及巴查查兰大学 Finder U-CoE 深度协同。',
      cta: '浏览 22+4 行业许可目录',
    },
    footer: {
      tagline: '自 2015 年 4 月起担任 PT Alkanara Pratama Logistik 生态体系的法律与合规支柱。',
      bandungTitle: '万隆总部',
      bandungAddr: 'Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Kota Bandung（直连物流总部 Jl. Kosar No. 150, Bandung 40619）',
      jakartaTitle: '雅加达北区运营中心',
      jakartaAddr: 'Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, Jakarta Utara（丹戎不碌港与苏加诺-哈达机场现场清关）',
      contactTitle: '官方联系方式',
      ecosystemTitle: '生态与合作伙伴',
      navTitle: '主要导航',
      copyright: '© 2026 CV Alkanara (Alkanara Konsultan). 保留所有权利。',
    },
  },
  ar: {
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
      badge: "استشارات وإعداد معاملات التراخيص التجارية • منذ 2015",
      title: "مرافقة متكاملة لإعداد وتقديم واستخراج تراخيص الأعمال وPT PMA والاستيراد في إندونيسيا.",
      subtitle: "فريق متخصص يتولى إعداد الملفات وتقديمها ومتابعتها حتى صدور التراخيص الرسمية: عقود PT PMA، ورقم NIB عبر OSS-RBA، وKKPR/PBG/SLF، وموافقات الاستيراد (PI/Lartas)، وBPOM، وحلال، وSNI، وRPTKA/KITAS بهيكل رسوم شفاف من 3 طبقات.",
      ctaPrimary: "اطلب تقييم النطاق وعرض أسعار التراخيص",
      ctaSecondary: "استشارة عبر واتساب",
      stat1Val: "2015",
      stat1Label: "كيان قانوني مؤسس في باندونغ",
      stat2Val: "3 طبقات",
      stat2Label: "رسوم شفافة: رسوم حكومية بالتكلفة + أتعاب",
      stat3Val: "5 بوابات",
      stat3Label: "تقديم عبر: AHU وOSS وSINSW وSIMBG وCEISA",
      stat4Val: "0% زيادة",
      stat4Label: "رسوم حكومية رسمية وسياسة اللاءات الأربع",
    },
    pillars: {
      badge: 'الخدمات ذات الأولوية',
      title: 'من تأسيس شركة برأس مال أجنبي (PT PMA) إلى رخص الاستيراد والمصانع.',
      subtitle: "يتولى خبراؤنا إعداد المستندات، وتقديم الطلبات عبر البوابات الرسمية، ومتابعة المراجعات الفنية حتى صدور التراخيص في جميع القطاعات الـ 22 والقطاعات الـ 4 خارج OSS.",
      items: [
        {
          num: '01',
          tag: 'الخدمة الرائدة • SINSW و CEISA 4.0',
          title: 'رخصة الاستيراد (API-U/P) وموافقة الاستيراد (PI)',
          desc: 'تراخيص الاستيراد وموافقات PI للآلات المستعملة والصلب والمنسوجات والغابات والإطارات والتدقيق المسبق H-5.',
          href: '/layanan/ekspor-impor-lartas/',
        },
        {
          num: '02',
          tag: 'AHU Online و OSS-RBA',
          title: 'تأسيس شركة برأس مال أجنبي (PT PMA) و KBLI 2025',
          desc: 'هيكلة رأس المال المدفوع 2.5 مليار روبية مقابل التزام الاستثمار >10 مليار روبية وتقارير LKPM.',
          href: '/layanan/pendirian-pt-pma-modal/',
        },
        {
          num: '03',
          tag: 'SIMBG و Amdalnet و SIINas',
          title: 'تراخيص المصانع والبناء (PBG/SLF) والموافقة البيئية',
          desc: 'تخطيط الأراضي KKPR، الموافقات البيئية الموازية، إعفاءات المباني المشتركة (المادة 13)، و SIINas.',
          href: '/layanan/perindustrian-siinas-tkdn/',
        },
        {
          num: '04',
          tag: 'e-BPOM و SIHALAL و Molina',
          title: 'تسجيل المنتجات (BPOM)، شهادة الحلال (BPJPH)، SNI و KITAS',
          desc: 'تسجيل الأغذية ومستحضرات التجميل، شهادة الحلال الإلزامية، معايير SNI، وتصاريح العمل RPTKA و e-ITAS.',
          href: '/layanan/bpom-alkes-halal-sni/',
        },
      ],
    },
    layers: {
      badge: 'الإطار القانوني PP 28/2025',
      title: 'الطبقات القانونية الأربع للتراخيص بموجب PP 28/2025.',
      subtitle: 'يتم ربط كل ترخيص بالهيكل الرسمي للائحة الحكومية رقم 28/2025 لضمان سلاسة الإجراءات.',
      items: [
        {
          step: 'الطبقة 01',
          title: 'المتطلبات الأساسية',
          systems: 'OSS-RBA • Amdalnet • SIMBG • Gistaru',
          desc: 'موافقة استخدام الأراضي والمياه (KKPR/KKPRL)، الموافقة البيئية، وتراخيص البناء (PBG و SLF).',
        },
        {
          step: 'الطبقة 02',
          title: 'تراخيص الأعمال (PB)',
          systems: 'OSS-RBA • رمز KBLI 2025 (5 أرقام)',
          desc: 'إصدار NIB والشهادات المعيارية والتراخيص حسب مستويات المخاطر الأربعة.',
        },
        {
          step: 'الطبقة 03',
          title: 'التراخيص التشغيلية (PB-UMKU)',
          systems: 'e-BPOM • Regalkes • SIINas • DJID',
          desc: 'تراخيص تداول المنتجات، شهادات المنشآت، معايير SNI/NPB، والسلامة المهنية K3.',
        },
        {
          step: 'الطبقة 04',
          title: 'التراخيص المعاملاتية وخارج OSS',
          systems: 'SINSW • INATRADE • CEISA 4.0 • OJK/BI',
          desc: 'رخص الاستيراد والتصدير PI/PE (المادة 135)، RPTKA/e-ITAS، العلامات التجارية، وتراخيص OJK و BI و Bappebti.',
        },
      ],
    },
    darkBand: {
      badge: 'معايير الحوكمة لدى CV Alkanara',
      title: 'لماذا تثق الشركات والمستثمرون الدوليون في Alkanara.',
      subtitle: 'منهجية امتثال صارمة منذ أبريل 2015 تجمع بين شفافية الرسوم والتدقيق المسبق وسياسة مكافحة الرشوة.',
      cards: [
        {
          code: '01',
          title: 'سياسة اللاءات الأربع (مكافحة الرشوة)',
          desc: 'لا إكراميات، لا رشوة، لا عمولات خفية، ولا اختصارات غير قانونية—معايير قابلة للتدقيق للشركات الكبرى.',
        },
        {
          code: '02',
          title: 'شفافية الرسوم من 3 طبقات',
          desc: 'فصل واضح بين الرسوم الحكومية الرسمية (بدون أي هامش إضافي)، وتكاليف الجهات المعتمدة، وأتعاب الاستشارات.',
        },
        {
          code: '03',
          title: 'تنسيق 5 بوابات حكومية',
          desc: 'مزامنة البيانات بين AHU Online و OSS-RBA و SINSW/INATRADE و CEISA 4.0 والبوابات القطاعية.',
        },
        {
          code: '04',
          title: 'التدقيق الجمركي المسبق H-5',
          desc: 'مراجعة رمز HS ولوائح Lartas وحصة PI ومستندات الشحن قبل 5 أيام من وصول السفينة مع Alkanara Logistik.',
        },
      ],
    },
    ecosystem: {
      badge: 'منظومة متكاملة',
      title: 'منظومة موحدة من التأسيس القانوني حتى التخليص في الميناء.',
      subtitle: 'تعمل CV Alkanara جنباً إلى جنب مع الشركة الشقيقة PT Alkanara Pratama Logistik وشريك الضرائب MUC Consulting وجامعة بادجادجاران.',
      cta: 'استكشف دليل 22+4 قطاعاً',
    },
    footer: {
      tagline: 'ركيزة الشرعية والامتثال التنظيمي ضمن منظومة PT Alkanara Pratama Logistik منذ أبريل 2015.',
      bandungTitle: 'المقر الرئيسي باندونغ',
      bandungAddr: 'Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Bandung (مرتبط بمقر اللوجستيات Jl. Kosar No. 150, 40619)',
      jakartaTitle: 'عمليات جاكرتا الشمالية',
      jakartaAddr: 'Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, North Jakarta (ميناء تانجونغ بريوك ومطار سوكارنو هاتا)',
      contactTitle: 'التواصل الرسمي',
      ecosystemTitle: 'المنظومة والشركاء',
      navTitle: 'التنقل الرئيسي',
      copyright: '© 2026 CV Alkanara (Alkanara Konsultan). جميع الحقوق محفوظة.',
    },
  },
  ja: {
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
      badge: "インドネシア事業許認可の書類作成・申請代行コンサルタント • 2015年創業",
      title: "インドネシア事業許認可・外資法人 (PT PMA)・輸入許可の書類作成から取得まで一括代行。",
      subtitle: "PT PMA定款・OSS-RBA NIB、KKPR/PBG/SLF、輸入承認 (PI/Lartas)、BPOM、ハラール、SNI、RPTKA/KITASまで、専門チームが書類作成・ポータル申請・審査対応を一貫代行し、透明な3層料金体系でご提供します。",
      ctaPrimary: "許認可申請の相談・お見積り依頼",
      ctaSecondary: "WhatsApp 相談",
      stat1Val: "2015",
      stat1Label: "バンドン創業の法人コンサルタント",
      stat2Val: "3層料金",
      stat2Label: "透明な費用：政府実費 (PNBP) ＋ 支援報酬",
      stat3Val: "5ポータル",
      stat3Label: "申請代行：AHU・OSS・SINSW・SIMBG・CEISA",
      stat4Val: "上乗せ0%",
      stat4Label: "政府公式実費・贈収賄禁止「4 No’s」方針",
    },
    pillars: {
      badge: '主要注力分野',
      title: '外資系企業 (PT PMA) 設立から輸入承認・工場建設許認可まで。',
      subtitle: "専任チームが申請書類の作成、各省庁ポータルへの提出、技術審査のフォローまでを担当し、PP 28/2025全22業種および非OSS 4業種の許認可取得を伴走支援します。",
      items: [
        {
          num: '01',
          tag: '主力領域 • SINSW & CEISA 4.0',
          title: '輸入許可 (API-U/P) および輸入承認 (PI)・通関監査',
          desc: 'API-U/P、主要6品目の輸入承認 (中古機械BMTB・鉄鋼・繊維・林産・タイヤ)、Sinas NK枠、入港5日前H-5事前監査。',
          href: '/layanan/ekspor-impor-lartas/',
        },
        {
          num: '02',
          tag: 'AHU Online & OSS-RBA',
          title: '外資系企業 (PT PMA) 設立・払込資本金25億ルピア設計',
          desc: '払込資本金25億ルピアと総投資計画100億ルピア超の分離設計、KBLI 2025対応、BKPMマスターリスト、LKPM報告。',
          href: '/layanan/pendirian-pt-pma-modal/',
        },
        {
          num: '03',
          tag: 'SIMBG・Amdalnet・SIINas',
          title: '工場建設許認可 (PBG/SLF)・環境評価 (AMDAL)・SIINas',
          desc: '空間計画KKPR、並行環境許認可、第13条共用施設免除、SIINas産業認証、国産化率TKDNに対応。',
          href: '/layanan/perindustrian-siinas-tkdn/',
        },
        {
          num: '04',
          tag: 'e-BPOM・SIHALAL・Molina',
          title: 'BPOM製品登録・BPJPHハラール認証・SNI・RPTKA/KITAS',
          desc: 'BPOM MD/ML登録、強制ハラール認証、132品目強制SNI/NPB、Postel無線認証、外国人就労許可RPTKA/e-ITAS。',
          href: '/layanan/bpom-alkes-halal-sni/',
        },
      ],
    },
    layers: {
      badge: 'PP 28/2025 法定フレームワーク',
      title: 'PP 28/2025に基づく4階層の許認可アーキテクチャ。',
      subtitle: '政府令第28/2025号の公式構造に沿って全許認可を配置し、ポータル間の滞留を防ぎます。',
      items: [
        {
          step: '第1層',
          title: '基本要件 (Persyaratan Dasar)',
          systems: 'OSS-RBA • Amdalnet • SIMBG • Gistaru',
          desc: '空間利用適合性 (KKPR/KKPRL)、環境承認 (SPPL/UKL-UPL/AMDAL)、建築許可 (PBG・SLF)。',
        },
        {
          step: '第2層',
          title: '事業許認可 (PB)',
          systems: 'OSS-RBA • KBLI 2025 (5桁コード)',
          desc: '4段階のリスク分類に応じたNIB発行、標準証明書（自己申告/検証済）および事業許可の取得。',
        },
        {
          step: '第3層',
          title: '事業支援許認可 (PB-UMKU)',
          systems: 'e-BPOM • Regalkes • SIINas • DJID',
          desc: 'NIB取得後の製品流通登録 (BPOM/医療機器)、施設認証、SNI/NPB、およびK3安全検査認証。',
        },
        {
          step: '第4層',
          title: '取引別・OSS対象外許認可',
          systems: 'SINSW • INATRADE • CEISA 4.0 • OJK/BI',
          desc: '輸出入PI/PE・商品バランス (第135条)、RPTKA/e-ITAS、商標DJKI、およびOJK・BI・Bappebti金融許認可。',
        },
      ],
    },
    darkBand: {
      badge: 'CV Alkanara ガバナンス基準',
      title: '日系企業・外資メーカーが Alkanara を選ぶ理由。',
      subtitle: '2015年4月創業以来の厳格なコンプライアンス規律に基づき、明朗会計と贈収賄ゼロを貫きます。',
      cards: [
        {
          code: '01',
          title: '4 No’s 腐敗防止方針',
          desc: '贈賄・リベート・裏金・違法な近道を一切排除。日本本社・上場企業の内部監査基準に完全適合します。',
        },
        {
          code: '02',
          title: '3層透明料金体系',
          desc: '政府公式手数料 (PNBP実費・上乗せ0%)、公認第三者機関費用、専門コンサルティング報酬を明確に分離。',
        },
        {
          code: '03',
          title: '5大政府ポータル統合管理',
          desc: 'AHU Online、OSS-RBA、SINSW/INATRADE、CEISA 4.0および各省庁ポータル間のデータ整合性を確保。',
        },
        {
          code: '04',
          title: '入港5日前 H-5 通関事前監査',
          desc: '姉妹会社 Alkanara Logistik と連携し、本船入港5日前にHSコード・Lartas・PI枠・船積書類を監査。',
        },
      ],
    },
    ecosystem: {
      badge: '統合エコシステム',
      title: '法人設立から港湾通関・物流までの一貫エコシステム。',
      subtitle: 'CV Alkanara は姉妹会社 PT Alkanara Pratama Logistik、税務パートナー MUC Consulting、パジャジャラン大学 Finder U-CoE と連携しています。',
      cta: '22+4業種ディレクトリを見る',
    },
    footer: {
      tagline: '2015年4月設立。PT Alkanara Pratama Logistik エコシステムの法務・規制コンプライアンス部門。',
      bandungTitle: 'バンドン本社',
      bandungAddr: 'Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Bandung（物流HQ Jl. Kosar No. 150, 40619 と連携）',
      jakartaTitle: '北ジャカルタ拠点',
      jakartaAddr: 'Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, North Jakarta（タンジュンプリオク港・スカルノハッタ空港対応）',
      contactTitle: '公式連絡先',
      ecosystemTitle: 'エコシステム・提携先',
      navTitle: 'メインナビゲーション',
      copyright: '© 2026 CV Alkanara (Alkanara Konsultan). All rights reserved.',
    },
  },
  ko: {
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
      badge: "인도네시아 인허가 서류 작성 및 신청 대행 컨설턴트 • 2015년 설립",
      title: "인도네시아 사업 인허가, 외자법인(PT PMA) 및 수입 허가 서류 작성·발급 전담 대행.",
      subtitle: "PT PMA 정관, OSS-RBA NIB, KKPR/PBG/SLF부터 수입승인(PI/Lartas), BPOM, 할랄, SNI, RPTKA/KITAS까지 전문 팀이 서류 준비·포털 접수·심사 대응을 일괄 수행하며 투명한 3단계 비용 구조를 제공합니다.",
      ctaPrimary: "인허가 대행 범위 및 견적 요청",
      ctaSecondary: "WhatsApp 상담",
      stat1Val: "2015",
      stat1Label: "반둥 설립 공식 법인 컨설턴트",
      stat2Val: "3단계 비용",
      stat2Label: "투명한 요금: 정부 공과금 실비 + 자문료",
      stat3Val: "5대 포털",
      stat3Label: "접수 대행: AHU·OSS·SINSW·SIMBG·CEISA",
      stat4Val: "추가비용 0%",
      stat4Label: "정부 공과금 실비 청구 및 4 No’s 반부패 정책",
    },
    pillars: {
      badge: '핵심 전략 분야',
      title: '외자법인 (PT PMA) 설립부터 수입승인·공장 인허가까지.',
      subtitle: "당사 전문가가 신청 서류를 작성하고 공식 포털 접수 및 기술 심사를 밀착 관리하여 PP 28/2025 22개 업종과 비OSS 4개 업종의 공식 허가 발급을 완료합니다.",
      items: [
        {
          num: '01',
          tag: '주력 분야 • SINSW & CEISA 4.0',
          title: '수입허가 (API-U/P) 및 수입승인 (PI)·통관 사전감사',
          desc: 'API-U/P, 6대 품목 수입승인(중고기계 BMTB·철강·섬유·임산·타이어), Sinas NK 쿼터 및 입항 H-5 사전감사.',
          href: '/layanan/ekspor-impor-lartas/',
        },
        {
          num: '02',
          tag: 'AHU Online & OSS-RBA',
          title: '외자법인 (PT PMA) 설립·납입자본금 25억 루피아 설계',
          desc: '납입자본금 25억 대 투자약정 100억 루피아 초과 구조, KBLI 2025 변환, BKPM 마스터리스트 및 LKPM 보고.',
          href: '/layanan/pendirian-pt-pma-modal/',
        },
        {
          num: '03',
          tag: 'SIMBG·Amdalnet·SIINas',
          title: '공장 인허가 (PBG/SLF), 환경영향평가 및 SIINas',
          desc: '공간계획 KKPR, 병렬 환경승인, 제13조 공유건물 면제, SIINas 산업검증 및 현지화율 TKDN 지원.',
          href: '/layanan/perindustrian-siinas-tkdn/',
        },
        {
          num: '04',
          tag: 'e-BPOM·SIHALAL·Molina',
          title: 'BPOM 제품 등록, BPJPH 할랄 인증, SNI 및 RPTKA/KITAS',
          desc: 'BPOM MD/ML 등록, 의무 할랄 인증, 132개 강제 SNI/NPB, Postel 전파인증 및 주재원 비자 RPTKA/e-ITAS.',
          href: '/layanan/bpom-alkes-halal-sni/',
        },
      ],
    },
    layers: {
      badge: 'PP 28/2025 법적 프레임워크',
      title: 'PP 28/2025 기준 4단계 사업 인허가 구조.',
      subtitle: '모든 인허가를 PP 28/2025 공식 체계에 맞추어 정부 포털 간 지연을 방지합니다.',
      items: [
        {
          step: '1계층',
          title: '기본 요건 (Persyaratan Dasar)',
          systems: 'OSS-RBA • Amdalnet • SIMBG • Gistaru',
          desc: '공간이용 적합성(KKPR/KKPRL), 환경승인(SPPL/UKL-UPL/AMDAL), 건축인허가(PBG & SLF).',
        },
        {
          step: '2계층',
          title: '사업 인허가 (PB)',
          systems: 'OSS-RBA • 5자리 KBLI 2025',
          desc: '4단계 위험도에 따른 NIB 발급, 자가선언 또는 검증 표준인증서 및 사업허가 취득.',
        },
        {
          step: '3계층',
          title: '운영 지원 인허가 (PB-UMKU)',
          systems: 'e-BPOM • Regalkes • SIINas • DJID',
          desc: 'NIB 발급 후 제품 유통허가(BPOM/의료기기), 시설인증, SNI/NPB 및 K3 산업안전 인증.',
        },
        {
          step: '4계층',
          title: '거래별·비OSS 인허가',
          systems: 'SINSW • INATRADE • CEISA 4.0 • OJK/BI',
          desc: '수출입 PI/PE·상품수급표(제135조), RPTKA/e-ITAS, 상표 DJKI 및 OJK·BI·Bappebti 금융 인허가.',
        },
      ],
    },
    darkBand: {
      badge: 'CV Alkanara 거버넌스 기준',
      title: '글로벌 기업과 한국 투자자가 Alkanara를 신뢰하는 이유.',
      subtitle: '2015년 4월 설립 이래 투명한 수수료, 사전 서류 감사 및 무관용 반부패 원칙을 지켜왔습니다.',
      cards: [
        {
          code: '01',
          title: '4 No’s 반부패 정책',
          desc: '뇌물·리베이트·음성 수수료·불법 편법을 전면 배제하여 대기업 및 공기업 내부 감사 기준을 충족합니다.',
        },
        {
          code: '02',
          title: '3단계 투명 비용 구조',
          desc: '정부 공식 수수료(PNBP 실비 정산), 인증 제3자 기관 비용, 전문 컨설팅 보수를 명확히 분리합니다.',
        },
        {
          code: '03',
          title: '5대 정부 포털 오케스트레이션',
          desc: 'AHU Online, OSS-RBA, SINSW/INATRADE, CEISA 4.0 및 부처별 포털 데이터를 완벽히 동기화합니다.',
        },
        {
          code: '04',
          title: '입항 5일 전 H-5 사전 통관 감사',
          desc: '자매회사 Alkanara Logistik과 협력하여 선박 입항 5일 전 HS 코드·Lartas·PI 쿼터를 사전 검증합니다.',
        },
      ],
    },
    ecosystem: {
      badge: '통합 생태계',
      title: '법인 설립부터 항만 물류·통관까지 하나의 생태계.',
      subtitle: 'CV Alkanara는 자매회사 PT Alkanara Pratama Logistik, 세무 파트너 MUC Consulting 및 파자자란 대학교 Finder U-CoE와 함께합니다.',
      cta: '22+4 업종 디렉토리 보기',
    },
    footer: {
      tagline: '2015년 4월 설립. PT Alkanara Pratama Logistik 생태계의 법률 및 규제 컴플라이언스 전담 조직.',
      bandungTitle: '반둥 본사',
      bandungAddr: 'Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Bandung (물류 본사 Jl. Kosar No. 150, 40619 연계)',
      jakartaTitle: '북자카르타 운영센터',
      jakartaAddr: 'Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, North Jakarta (탄중 프리옥 항만·수카르노 하타 공항)',
      contactTitle: '공식 연락처',
      ecosystemTitle: '생태계 및 파트너',
      navTitle: '주요 메뉴',
      copyright: '© 2026 CV Alkanara (Alkanara Konsultan). All rights reserved.',
    },
  },
  vi: {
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
      badge: "Tư vấn & Dịch vụ Soạn thảo, Làm thủ tục Giấy phép Kinh doanh • Từ 2015",
      title: "Đồng hành Trọn gói Soạn hồ sơ & Xin cấp Giấy phép Kinh doanh, PT PMA, Nhập khẩu tại Indonesia.",
      subtitle: "Đội ngũ chuyên gia trực tiếp soạn thảo hồ sơ, nộp trên cổng chính phủ và theo dõi thẩm định đến khi ra giấy phép: Điều lệ PT PMA, NIB OSS-RBA, KKPR/PBG/SLF, Giấy phép nhập khẩu (PI/Lartas), BPOM, Halal, SNI và RPTKA/KITAS với biểu phí 3 tầng minh bạch.",
      ctaPrimary: "Yêu cầu Tư vấn Phạm vi & Báo giá",
      ctaSecondary: "Tư vấn WhatsApp",
      stat1Val: "2015",
      stat1Label: "Thành lập hợp pháp tại Bandung",
      stat2Val: "3 Tầng phí",
      stat2Label: "Minh bạch: Lệ phí nhà nước thực thu + Phí dịch vụ",
      stat3Val: "5 Cổng",
      stat3Label: "Trực tiếp nộp: AHU, OSS, SINSW, SIMBG, CEISA",
      stat4Val: "0% Kê giá",
      stat4Label: "Lệ phí nhà nước nguyên gốc & Chính sách 4 No's",
    },
    pillars: {
      badge: 'Dịch vụ Trọng tâm',
      title: 'Từ Thành lập PT PMA đến Hạn ngạch Nhập khẩu & Nhà máy.',
      subtitle: "Chuyên gia của chúng tôi trực tiếp chuẩn bị hồ sơ, nộp đơn trên cổng chính phủ và bám sát thẩm định kỹ thuật cho đến khi cấp phép chính thức trên 22 ngành PBBR và 4 ngành ngoài OSS.",
      items: [
        {
          num: '01',
          tag: 'Chủ lực • SINSW & CEISA 4.0',
          title: 'Giấy phép nhập khẩu (API-U/P) & Hạn ngạch PI',
          desc: 'API-U/P, Giấy phép nhập khẩu (máy cũ BMTB, Thép, Dệt may, Lâm sản, Lốp), PE, Sinas NK, Form D/E và Tiền kiểm H-5.',
          href: '/layanan/ekspor-impor-lartas/',
        },
        {
          num: '02',
          tag: 'AHU Online & OSS-RBA',
          title: 'Thành lập công ty vốn nước ngoài (PT PMA) & KBLI 2025',
          desc: 'Cấu trúc vốn góp 2,5 tỷ IDR vs tổng đầu tư >10 tỷ IDR, KBLI 2025, KPPA, Masterlist BKPM và báo cáo LKPM.',
          href: '/layanan/pendirian-pt-pma-modal/',
        },
        {
          num: '03',
          tag: 'SIMBG, Amdalnet & SIINas',
          title: 'Thiết lập nhà máy (PBG/SLF), Môi trường & SIINas',
          desc: 'Quy hoạch KKPR, phê duyệt môi trường song song, miễn trừ tòa nhà chung Điều 13, xác minh SIINas và tỷ lệ nội địa hóa TKDN.',
          href: '/layanan/perindustrian-siinas-tkdn/',
        },
        {
          num: '04',
          tag: 'e-BPOM, SIHALAL & Molina',
          title: 'Đăng ký BPOM, Chứng nhận Halal BPJPH, SNI & RPTKA/KITAS',
          desc: 'Đăng ký lưu hành MD/ML, Halal bắt buộc, 132 tiêu chuẩn SNI/NPB, Postel/DJID và RPTKA/e-ITAS chuyên gia nước ngoài.',
          href: '/layanan/bpom-alkes-halal-sni/',
        },
      ],
    },
    layers: {
      badge: 'Khung Pháp lý PP 28/2025',
      title: 'Bốn tầng pháp lý doanh nghiệp theo Nghị định PP 28/2025.',
      subtitle: 'Mỗi giấy phép được ánh xạ đúng thứ tự Nghị định 28/2025 để quy trình không bị đình trệ trên cổng chính phủ.',
      items: [
        {
          step: 'Tầng 01',
          title: 'Điều kiện Cơ bản',
          systems: 'OSS-RBA • Amdalnet • SIMBG • Gistaru',
          desc: 'Phù hợp quy hoạch (KKPR/KKPRL), Phê duyệt Môi trường (SPPL/UKL-UPL/AMDAL) và Giấy phép Xây dựng (PBG & SLF).',
        },
        {
          step: 'Tầng 02',
          title: 'Cấp phép Kinh doanh (PB)',
          systems: 'OSS-RBA • KBLI 2025 (5 chữ số)',
          desc: 'Cấp mã NIB, Chứng chỉ Tiêu chuẩn (Tự khai báo/Xác minh) và Giấy phép theo 4 mức độ rủi ro.',
        },
        {
          step: 'Tầng 03',
          title: 'Giấy phép Hỗ trợ (PB-UMKU)',
          systems: 'e-BPOM • Regalkes • SIINas • DJID',
          desc: 'Giấy phép lưu hành sản phẩm, chứng nhận cơ sở, SNI/NPB và kiểm định an toàn K3 sau khi có NIB.',
        },
        {
          step: 'Tầng 04',
          title: 'Giao dịch & Ngoài OSS',
          systems: 'SINSW • INATRADE • CEISA 4.0 • OJK/BI',
          desc: 'API-U/P, PI, PE, Cân đối Hàng hóa (Điều 135), RPTKA/e-ITAS, Nhãn hiệu DJKI và giấy phép OJK, BI & Bappebti.',
        },
      ],
    },
    darkBand: {
      badge: 'Chuẩn mực Quản trị CV Alkanara',
      title: 'Vì sao doanh nghiệp & nhà đầu tư tin chọn Alkanara.',
      subtitle: 'Xây dựng trên kỷ luật tuân thủ từ tháng 4/2015 — minh bạch chi phí, tiền kiểm hồ sơ và chính sách không hối lộ.',
      cards: [
        {
          code: '01',
          title: 'Chính sách 4 Không (Chống hối lộ)',
          desc: 'Không quà biếu, không hối lộ, không hoa hồng ngầm và không đường tắt trái phép — chuẩn kiểm toán tập đoàn.',
        },
        {
          code: '02',
          title: 'Cơ cấu Phí 3 Tầng Minh bạch',
          desc: 'Tách bạch rõ lệ phí nhà nước (PNBP nguyên giá), chi phí bên thứ ba có hóa đơn và phí tư vấn chuyên môn.',
        },
        {
          code: '03',
          title: 'Điều phối 5 Cổng Chính phủ',
          desc: 'Đồng bộ dữ liệu xuyên suốt AHU Online, OSS-RBA, SINSW/INATRADE, CEISA 4.0 và cổng kỹ thuật chuyên ngành.',
        },
        {
          code: '04',
          title: 'Tiền kiểm Hải quan H-5',
          desc: 'Kiểm tra mã HS, Lartas, hạn ngạch PI và chứng từ vận tải 5 ngày trước khi tàu cập cảng cùng Alkanara Logistik.',
        },
      ],
    },
    ecosystem: {
      badge: 'Hệ sinh thái Tích hợp',
      title: 'Một hệ sinh thái từ pháp lý doanh nghiệp đến thông quan cảng biển.',
      subtitle: 'CV Alkanara vận hành đồng bộ cùng công ty liên kết PT Alkanara Pratama Logistik, đối tác thuế MUC Consulting và Đại học Padjadjaran.',
      cta: 'Khám phá Danh mục 22+4 ngành',
    },
    footer: {
      tagline: 'Trụ cột pháp lý & tuân thủ quy định trong hệ sinh thái PT Alkanara Pratama Logistik từ tháng 4/2015.',
      bandungTitle: 'Trụ sở Chính Bandung',
      bandungAddr: 'Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Bandung (kết nối HQ Logistics Jl. Kosar No. 150, 40619)',
      jakartaTitle: 'Văn phòng Bắc Jakarta',
      jakartaAddr: 'Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, North Jakarta (Cảng Tanjung Priok & Sân bay Soekarno-Hatta)',
      contactTitle: 'Liên hệ Chính thức',
      ecosystemTitle: 'Hệ sinh thái & Đối tác',
      navTitle: 'Điều hướng Chính',
      copyright: '© 2026 CV Alkanara (Alkanara Konsultan). Bảo lưu mọi quyền.',
    },
  },
  es: {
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
      badge: "Consultoría y Gestión Integral de Permisos Empresariales • Desde 2015",
      title: "Acompañamiento Completo en Preparación, Tramitación y Emisión de Licencias en Indonesia.",
      subtitle: "Especialistas en gestión documental B2B: redactamos, presentamos y hacemos seguimiento hasta la emisión de su Acta PT PMA, NIB OSS-RBA, KKPR/PBG/SLF, Permisos de Importación (PI/Lartas), BPOM, Halal, SNI y RPTKA/KITAS con estructura transparente de 3 niveles.",
      ctaPrimary: "Solicitar Alcance y Cotización de Permisos",
      ctaSecondary: "Consulta por WhatsApp",
      stat1Val: "2015",
      stat1Label: "Entidad legal constituida en Bandung",
      stat2Val: "3 Niveles",
      stat2Label: "Tarifa transparente: Tasas al costo + Honorarios",
      stat3Val: "5 Portales",
      stat3Label: "Gestión directa: AHU, OSS, SINSW, SIMBG, CEISA",
      stat4Val: "0% Margen",
      stat4Label: "Tasas estatales sin recargo y Política 4 No's",
    },
    pillars: {
      badge: 'Práctica Prioritaria',
      title: 'De la Constitución de empresa PT PMA a Licencias de Importación y Fábricas.',
      subtitle: "Nuestro equipo prepara cada expediente, gestiona las solicitudes en los portales oficiales y da seguimiento técnico hasta la emisión del permiso en los 22 sectores PBBR y 4 sectores fuera de OSS.",
      items: [
        {
          num: '01',
          tag: 'Insignia • SINSW y CEISA 4.0',
          title: 'Licencia de importación (API-U/P) y Aprobación PI',
          desc: 'API-U/P, aprobaciones PI (maquinaria usada BMTB, acero, textil, forestal, neumáticos), Sinas NK y pre-auditoría H-5.',
          href: '/layanan/ekspor-impor-lartas/',
        },
        {
          num: '02',
          tag: 'AHU Online y OSS-RBA',
          title: 'Constitución de empresa PT PMA y KBLI 2025',
          desc: 'Capital desembolsado de 2,5 mil millones IDR frente a inversión >10 mil millones IDR, KBLI 2025, Masterlist BKPM y LKPM.',
          href: '/layanan/pendirian-pt-pma-modal/',
        },
        {
          num: '03',
          tag: 'SIMBG, Amdalnet y SIINas',
          title: 'Permisos de fábrica (PBG/SLF), AMDAL y SIINas',
          desc: 'Zonificación KKPR, aprobaciones ambientales paralelas, exención Art. 13, verificación SIINas y contenido local TKDN.',
          href: '/layanan/perindustrian-siinas-tkdn/',
        },
        {
          num: '04',
          tag: 'e-BPOM, SIHALAL y Molina',
          title: 'Registro BPOM, Certificación Halal BPJPH, SNI y KITAS',
          desc: 'Registro sanitario MD/ML, certificación Halal obligatoria, 132 normas SNI, Postel/DJID y permisos RPTKA/e-ITAS.',
          href: '/layanan/bpom-alkes-halal-sni/',
        },
      ],
    },
    layers: {
      badge: 'Marco Legal PP 28/2025',
      title: 'Cuatro capas legales secuenciales bajo el Reglamento PP 28/2025.',
      subtitle: 'Cada permiso se estructura según el Reglamento 28/2025 para evitar bloqueos entre portales gubernamentales.',
      items: [
        {
          step: 'Capa 01',
          title: 'Requisitos Básicos',
          systems: 'OSS-RBA • Amdalnet • SIMBG • Gistaru',
          desc: 'Conformidad espacial (KKPR/KKPRL), Aprobación Ambiental (SPPL/UKL-UPL/AMDAL) y Licencias de Edificación (PBG y SLF).',
        },
        {
          step: 'Capa 02',
          title: 'Licenciamiento Empresarial (PB)',
          systems: 'OSS-RBA • KBLI 2025 (5 Dígitos)',
          desc: 'Emisión de NIB, Certificados Estándar y Licencias según los 4 niveles de riesgo.',
        },
        {
          step: 'Capa 03',
          title: 'PB-UMKU Operacional',
          systems: 'e-BPOM • Regalkes • SIINas • DJID',
          desc: 'Registros sanitarios de producto, certificaciones de planta, SNI/NPB y seguridad industrial K3.',
        },
        {
          step: 'Capa 04',
          title: 'Transaccional y No-OSS',
          systems: 'SINSW • INATRADE • CEISA 4.0 • OJK/BI',
          desc: 'API-U/P, PI, PE, Balance de Productos (Art. 135), RPTKA/e-ITAS, marcas DJKI y licencias OJK, BI y Bappebti.',
        },
      ],
    },
    darkBand: {
      badge: 'Gobernanza CV Alkanara',
      title: 'Por qué las corporaciones e inversores confían en Alkanara.',
      subtitle: 'Disciplina de cumplimiento desde abril de 2015: tarifas transparentes, auditoría previa y tolerancia cero al soborno.',
      cards: [
        {
          code: '01',
          title: 'Política de 4 No’s (Antisoborno)',
          desc: 'Sin gratificaciones, sin sobornos, sin comisiones ocultas y sin atajos ilegales—auditable para multinacionales.',
        },
        {
          code: '02',
          title: 'Transparencia de 3 Niveles',
          desc: 'Separación clara entre tasas oficiales estatales (PNBP al costo), gastos de terceros certificados y honorarios.',
        },
        {
          code: '03',
          title: 'Orquestación de 5 Portales',
          desc: 'Sincronización entre AHU Online, OSS-RBA, SINSW/INATRADE, CEISA 4.0 y portales sectoriales.',
        },
        {
          code: '04',
          title: 'Pre-Auditoría Aduanera H-5',
          desc: 'Verificación de código HS, Lartas, cuota PI y documentos de embarque 5 días antes del arribo con Alkanara Logistik.',
        },
      ],
    },
    ecosystem: {
      badge: 'Ecosistema Integrado',
      title: 'Un ecosistema integrado desde la constitución hasta el despacho portuario.',
      subtitle: 'CV Alkanara colabora con su empresa hermana PT Alkanara Pratama Logistik, MUC Consulting en fiscalidad y Finder U-CoE de la Universidad Padjadjaran.',
      cta: 'Explorar Directorio 22+4 Sectores',
    },
    footer: {
      tagline: 'Pilar regulatorio y de cumplimiento en el ecosistema PT Alkanara Pratama Logistik desde abril de 2015.',
      bandungTitle: 'Sede Central Bandung',
      bandungAddr: 'Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Bandung (conectada con HQ Logística Jl. Kosar No. 150, 40619)',
      jakartaTitle: 'Operaciones Yakarta Norte',
      jakartaAddr: 'Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, Yakarta Norte (Puerto Tanjung Priok y Aeropuerto Soekarno-Hatta)',
      contactTitle: 'Contacto Oficial',
      ecosystemTitle: 'Ecosistema y Socios',
      navTitle: 'Navegación Principal',
      copyright: '© 2026 CV Alkanara (Alkanara Konsultan). Todos los derechos reservados.',
    },
  },
  pt: {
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
      badge: "Consultoria e Gestão Completa de Licenças Empresariais • Desde 2015",
      title: "Assessoria Completa na Preparação, Protocolo e Emissão de Licenças na Indonésia.",
      subtitle: "Especialistas em gestão documental B2B: elaboramos, protocolamos e acompanhamos até a emissão de seu Contrato Social PT PMA, NIB OSS-RBA, KKPR/PBG/SLF, Licenças de Importação (PI/Lartas), BPOM, Halal, SNI e RPTKA/KITAS com modelo transparente em 3 camadas.",
      ctaPrimary: "Solicitar Escopo e Orçamento de Licenças",
      ctaSecondary: "Consulta WhatsApp",
      stat1Val: "2015",
      stat1Label: "Empresa constituída em Bandung",
      stat2Val: "3 Camadas",
      stat2Label: "Custos transparentes: Taxas ao custo + Honorários",
      stat3Val: "5 Portais",
      stat3Label: "Protocolo direto: AHU, OSS, SINSW, SIMBG, CEISA",
      stat4Val: "0% Ágio",
      stat4Label: "Taxas oficiais sem acréscimo e Política 4 No's",
    },
    pillars: {
      badge: 'Prática Prioritária',
      title: 'Da Abertura de Empresa PT PMA às Licenças de Importação e Fábricas.',
      subtitle: "Nossa equipe prepara toda a documentação, protocola nos portais oficiais e acompanha a análise técnica até a emissão das licenças nos 22 setores PBBR e 4 setores fora do OSS.",
      items: [
        {
          num: '01',
          tag: 'Principal • SINSW e CEISA 4.0',
          title: 'Licença de importação (API-U/P) e Aprovação PI',
          desc: 'API-U/P, aprovações PI (maquinaria usada BMTB, aço, têxteis, florestal, pneus), Sinas NK e pré-auditoria H-5.',
          href: '/layanan/ekspor-impor-lartas/',
        },
        {
          num: '02',
          tag: 'AHU Online e OSS-RBA',
          title: 'Abertura de empresa PT PMA e KBLI 2025',
          desc: 'Capital realizado de 2,5 mil milhões IDR vs investimento >10 mil milhões IDR, KBLI 2025, Masterlist BKPM e LKPM.',
          href: '/layanan/pendirian-pt-pma-modal/',
        },
        {
          num: '03',
          tag: 'SIMBG, Amdalnet e SIINas',
          title: 'Licenciamento fabril (PBG/SLF), AMDAL e SIINas',
          desc: 'Zoneamento KKPR, licenciamento ambiental paralelo, isenção Art. 13, verificação SIINas e conteúdo local TKDN.',
          href: '/layanan/perindustrian-siinas-tkdn/',
        },
        {
          num: '04',
          tag: 'e-BPOM, SIHALAL e Molina',
          title: 'Registo BPOM, Certificação Halal BPJPH, SNI e KITAS',
          desc: 'Registo sanitário MD/ML, certificação Halal obrigatória, 132 normas SNI, Postel/DJID e autorizações RPTKA/e-ITAS.',
          href: '/layanan/bpom-alkes-halal-sni/',
        },
      ],
    },
    layers: {
      badge: 'Enquadramento Legal PP 28/2025',
      title: 'Quatro camadas legais sequenciais sob o Regulamento PP 28/2025.',
      subtitle: 'Cada licença é estruturada segundo o Regulamento 28/2025 para evitar bloqueios nos portais governamentais.',
      items: [
        {
          step: 'Camada 01',
          title: 'Requisitos Básicos',
          systems: 'OSS-RBA • Amdalnet • SIMBG • Gistaru',
          desc: 'Conformidade espacial (KKPR/KKPRL), Aprovação Ambiental (SPPL/UKL-UPL/AMDAL) e Licenças de Construção (PBG e SLF).',
        },
        {
          step: 'Camada 02',
          title: 'Licenciamento Empresarial (PB)',
          systems: 'OSS-RBA • KBLI 2025 (5 Dígitos)',
          desc: 'Emissão de NIB, Certificados Padrão e Licenças conforme os 4 níveis de risco.',
        },
        {
          step: 'Camada 03',
          title: 'PB-UMKU Operacional',
          systems: 'e-BPOM • Regalkes • SIINas • DJID',
          desc: 'Registos de distribuição de produtos, certificações industriais, SNI/NPB e segurança K3.',
        },
        {
          step: 'Camada 04',
          title: 'Transacional e Não-OSS',
          systems: 'SINSW • INATRADE • CEISA 4.0 • OJK/BI',
          desc: 'API-U/P, PI, PE, Balanço de Mercadorias (Art. 135), RPTKA/e-ITAS, marcas DJKI e licenças OJK, BI e Bappebti.',
        },
      ],
    },
    darkBand: {
      badge: 'Governação CV Alkanara',
      title: 'Porque é que empresas e investidores confiam na Alkanara.',
      subtitle: 'Rigor regulatório desde abril de 2015: honorários transparentes, auditoria prévia e tolerância zero ao suborno.',
      cards: [
        {
          code: '01',
          title: 'Política dos 4 Nãos (Antissuborno)',
          desc: 'Sem gratificações, sem subornos, sem comissões ocultas e sem atalhos ilegais—auditável por multinacionais.',
        },
        {
          code: '02',
          title: 'Transparência em 3 Níveis',
          desc: 'Separação clara entre taxas estatais oficiais (PNBP ao custo), despesas certificadas de terceiros e honorários.',
        },
        {
          code: '03',
          title: 'Orquestração de 5 Portais',
          desc: 'Sincronização entre AHU Online, OSS-RBA, SINSW/INATRADE, CEISA 4.0 e portais setoriais.',
        },
        {
          code: '04',
          title: 'Pré-Auditoria Aduaneira H-5',
          desc: 'Verificação de código HS, Lartas, quota PI e documentos de embarque 5 dias antes da chegada com a Alkanara Logistik.',
        },
      ],
    },
    ecosystem: {
      badge: 'Ecossistema Integrado',
      title: 'Um ecossistema único da constituição legal ao desembaraço portuário.',
      subtitle: 'A CV Alkanara atua em conjunto com a empresa irmã PT Alkanara Pratama Logistik, MUC Consulting e Finder U-CoE da Universidade Padjadjaran.',
      cta: 'Explorar Diretório 22+4 Setores',
    },
    footer: {
      tagline: 'Pilar regulatório e de conformidade no ecossistema PT Alkanara Pratama Logistik desde abril de 2015.',
      bandungTitle: 'Sede em Bandung',
      bandungAddr: 'Jl. Merkuri Selatan XVI No. 16B, Manjahlega, Rancasari, Bandung (ligada ao HQ Logístico Jl. Kosar No. 150, 40619)',
      jakartaTitle: 'Operações Jacarta Norte',
      jakartaAddr: 'Komplek Walikota Sukapura, Jl. Merak Blok Q4 No. 10, Jacarta Norte (Porto Tanjung Priok e Aeroporto Soekarno-Hatta)',
      contactTitle: 'Contacto Oficial',
      ecosystemTitle: 'Ecossistema e Parceiros',
      navTitle: 'Navegação Principal',
      copyright: '© 2026 CV Alkanara (Alkanara Konsultan). Todos os direitos reservados.',
    },
  },
};
