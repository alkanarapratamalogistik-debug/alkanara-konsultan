# Panduan Master SEO dan GEO 9 Bahasa `alkanarakonsultan.com`

Dokumen ini menjadi standar teknis dan editorial bagi Antigravity untuk membangun optimasi SEO (*Search Engine Optimization*) dan GEO (*Generative Engine Optimization*) pada `alkanarakonsultan.com` di 9 bahasa: Indonesia (`/id/`), Inggris (`/en/`), Mandarin Sederhana (`/zh/`), Arab (`/ar/`), Spanyol (`/es/`), Portugis (`/pt/`), Vietnam (`/vi/`), Korea (`/ko/`), dan Jepang (`/ja/`).

---

## 1\. Arsitektur URL, `hreflang` & *Canonical*

Untuk memusatkan otoritas domain (*domain authority*) pada satu domain utama, seluruh versi bahasa menggunakan subdirektori pada `https://alkanarakonsultan.com/`:

1. Daftar Subdirektori Resmi: `/id/` (utama Indonesia), `/en/` (Inggris Global), `/zh/` (Mandarin Sederhana `zh-Hans` / `zh-CN`), `/ar/` (Arab RTL), `/es/` (Spanyol), `/pt/` (Portugis), `/vi/` (Vietnam), `/ko/` (Korea Selatan), dan `/ja/` (Jepang).  
2. Implementasi `hreflang` via XML Sitemap: Pada aplikasi web modern berbasis komponen (React/Next.js/Astro), deklarasikan `hreflang` melalui XML Sitemap (bukan semata-mata mengandalkan *rendering* JavaScript di `<head>`) agar perayap Google, Baidu, Naver, dan AI membacanya secara konsisten.  
3. Aturan *Return Links* & `x-default`: Setiap URL di dalam *sitemap* wajib memiliki *self-referencing tag* dan tautan balik timbal-balik ke 8 bahasa lainnya, ditambah satu tag `hreflang="x-default"` yang mengarah ke versi `/en/` (atau halaman pemilih bahasa netral).  
4. Pemisahan `rel="canonical"`: Setiap halaman bahasa wajib memiliki tag `<link rel="canonical">` yang menunjuk ke URL bahasanya sendiri—jangan pernah mengarahkan *canonical* halaman `/en/`, `/zh/`, atau `/ar/` ke `/id/`.

---

## 2\. Strategi GEO (*Generative Engine Optimization*) untuk AI Search

Mesin pencari generatif (Google AI Overviews, Gemini, ChatGPT Search, Perplexity, dan *AI Briefing* lokal) memilih sumber kutipan berdasarkan kejelasan struktur jawaban, entitas otoritas, dan kecocokan bahasa (*language-matched content pools*).

### 2.1. Lima Aturan Penulisan Konten GEO di Setiap Halaman

1. Pola *Direct-Answer First*: Setiap subjudul pertanyaan (FAQ atau bagian penjelasan regulasi) wajib dibuka dengan 1–2 kalimat jawaban langsung yang mengandung angka, batas waktu (SLA), atau nomor peraturan terbaru sebelum masuk ke uraian rinci.  
2. Tabel Perbandingan & Langkah Bernomor: Mesin AI sangat sering mengekstrak tabel perbandingan (misalnya *Modal Disetor Rp2,5M vs Nilai Investasi \>Rp10M*, atau *PB vs PB-UMKU vs Izin Impor*) dan daftar langkah bernomor.  
3. Kutipan Tautan Otoritas Eksternal: Setiap klaim regulasi di halaman layanan dan simulasi wajib menyertakan tautan keluar ke portal resmi pemerintah (`oss.go.id`, `insw.go.id`, `siinas.kemenperin.go.id`, `jdih.bpk.go.id`, dan sebagainya—lihat Dokumen 06).  
4. Sinyal *E-E-A-T* yang Eksplisit: Tampilkan identitas CV Alkanara (berdiri sejak April 2015 di Bandung), alamat operasional Bandung & Jakarta Utara, serta afiliasi ekosistem bersama PT Alkanara Pratama Logistik, MUC Consulting, dan Finder U-CoE Universitas Padjadjaran pada halaman layanan maupun profil.  
5. Konten *Native* per Bahasa (*Language-Matched Pools*): AI Overviews menjawab kueri Bahasa Jepang dari kumpulan halaman berbahasa Jepang yang alami, bukan menerjemahkan halaman Indonesia saat itu juga. Oleh karena itu, seluruh 9 bahasa wajib terindeks lengkap dengan istilah hukum yang lazim dicari investor negara masing-masing.

### 2.2. Standar *Schema Markup* (`JSON-LD`) Wajib

Setiap halaman layanan, simulasi, dan panduan regulasi wajib menyertakan skema terstruktur dengan properti `"inLanguage"` yang cocok (`"id"`, `"en"`, `"zh-CN"`, `"ar"`, `"es"`, `"pt"`, `"vi"`, `"ko"`, `"ja"`):

| Jenis Halaman | Skema `JSON-LD` yang Wajib Dipasang | Elemen Kunci di Dalam Skema |
| ----- | ----- | ----- |
| Seluruh Halaman | `Organization` & `BreadcrumbList` | Nama entitas (`Alkanara Konsultan / CV Alkanara`), `foundingDate: "2015-04"`, alamat Bandung & Jakarta Utara, tautan `sameAs` ke `alkanaralogistik.com` |
| 14 Halaman Klaster Layanan | `Service` \+ `FAQPage` | `serviceType`, `areaServed: "ID"`, `inLanguage`, serta 4–6 pasang `Question` & `acceptedAnswer` dari blok Q\&A GEO |
| 6 Halaman Simulasi Training | `HowTo` \+ `FAQPage` | Urutan `HowToStep` sesuai 5 tahapan *Control Tower*, `totalTime` estimasi proses, dan alat/portal resmi |
| Halaman Direktori 22+4 Sektor | `CollectionPage` / `ItemList` | Daftar terindeks seluruh 22 sektor PP 28/2025 dan 4 sektor di luar OSS |

---

## 3\. Optimasi Mesin Pencari Lokal (Luar Google) & Sudut Pandang Negara

Untuk menarik investor asing secara efektif, optimasi teknis disesuaikan dengan mesin pencari dominan di negara asal target:

| Pasar / Bahasa | Mesin Pencari Utama | Aturan Teknis SEO & GEO Khusus | Fokus Konten Prioritas (*Search Intent*) |
| ----- | ----- | ----- | ----- |
| Tiongkok (`/zh/`) | Baidu & Bing CN | Wajib menggunakan Mandarin Sederhana (`简体中文`); judul `<title>` ringkas (\<32 karakter Hanzi); kecepatan muat *mobile* \<2 detik; hindari terjemahan mesin mentah | *Setup* pabrik di Kawasan Industri (Permenperin 37/2025), impor mesin baru (*Masterlist*) & bekas (*BMTB*), RPTKA \+ e-ITAS, larangan praktik *nominee* |
| Korea Selatan (`/ko/`) | Naver (\~43–58%+ pangsa pasar) & Google KR | HTML bersih, judul & deskripsi Korea natural, blok Q\&A ringkas untuk Naver AI Briefing, serta dukungan *brand signal* melalui ekosistem Naver Blog/Café | Pemisahan modal disetor Rp2,5M vs investasi \>Rp10M, ekspor K-Beauty & pangan ke BPOM (NIE, Apostille CFS), serta tenggat Halal PP 40/2026 |
| Jepang (`/ja/`) | Google JP (\~84%) & Yahoo\! JAPAN (\~12–30%) | Gunakan bahasa formal bisnis (Keigo) yang alami dengan kombinasi Kanji, Hiragana, dan Katakana yang tepat; cantumkan *E-E-A-T* dan angka bertanggal jelas | Detail modal Rp2,5M vs \>Rp10M, kewajiban pajak/audit tahun pertama (Coretax, audit \>Rp50M), LKPM, dan larangan *nominee* |
| Timur Tengah (`/ar/`) | Google MENA & AI Search | Tata letak penuh `dir="rtl"` (lihat Dokumen 01), `inLanguage: "ar"`, angka Eropa konsisten (`0123456789`) | Sertifikasi Halal BPJPH (SIHALAL) & penyesuaian PP 40/2026, izin edar BPOM, serta pendirian PT PMA sektor pariwisata/properti (HGB/Hak Pakai) |
| Vietnam (`/vi/`) | Google VN & AI Search | Gunakan diakritik Vietnam lengkap dan *line-height* `1.65` | Daya saing modal disetor PT PMA Rp2,5M (\~USD 160 ribu), impor/ekspor ASEAN (Form D), dan pendaftaran merek DJKI (*first-to-file*) |
| Spanyol (`/es/`) & Portugis (`/pt/`) | Google & AI Overviews | Subdirektori `/es/` dan `/pt/` dengan `hreflang` penuh | Hak guna lahan korporasi (HGB / Hak Pakai hingga 80 tahun via PT PMA), pendirian perusahaan jarak jauh, dan KITAS Investor |
| Inggris (`/en/`) | Google Global, Gemini, ChatGPT, Perplexity | Konten *pillar* berorientasi kepatuhan korporat lintas negara | Perbedaan modal disetor Rp2,5M vs syarat saham pribadi Rp10M untuk Investor KITAS E28, API-U/API-P, TP Doc, dan PP PDP No. 33/2026 |

---

## 4\. Glosarium Resmi 9 Bahasa untuk File Lokalisasi (`i18n`)

Antigravity wajib menggunakan padanan istilah hukum berikut saat menghasilkan file lokalisasi (`locales/*.json`) agar tidak terjadi salah arti hukum akibat terjemahan literal:

### 4.1. Padanan Istilah (ID – EN – ZH – AR)

| Konsep Hukum (ID) | Inggris (`en`) | Mandarin Sederhana (`zh`) | Arab (`ar`) |
| ----- | ----- | ----- | ----- |
| Pendirian PT PMA | *Foreign-Owned Company (PT PMA) Setup* | 外商投资公司设立 (PT PMA) | تأسيس شركة برأس مال أجنبي (PT PMA) |
| KBLI 2025 & NIB | *KBLI 2025 Classification & NIB* | 印尼标准行业分类 (KBLI 2025\) 与企业识别号 (NIB) | رمز النشاط التجاري (KBLI) ورقم التعريف التجاري (NIB) |
| Izin Impor (API & PI) | *Import License (API-U/P) & Import Approval (PI)* | 印尼进口许可证 (API-U/P) 与进口配额批文 (PI) | رخصة الاستيراد (API-U/P) وموافقة الاستيراد (PI) |
| Setup Pabrik (PBG/SLF/AMDAL) | *Factory Setup, Building Approval (PBG/SLF) & AMDAL* | 印尼建厂指南、建筑批准 (PBG/SLF) 与环评许可 | تراخيص المصانع والبناء (PBG/SLF) والموافقة البيئية |
| Izin Edar BPOM | *BPOM Product Registration (MD/ML)* | 印尼药监局注册 (BPOM MD/ML) | تسجيل المنتجات في هيئة الغذاء والدواء (BPOM) |
| Sertifikat Halal BPJPH | *Mandatory BPJPH Halal Certification* | 印尼强制清真认证 (BPJPH / SIHALAL) | شهادة الحلال الإلزامية في إندونيسيا (BPJPH) |
| SNI Wajib & Postel | *Mandatory SNI & Postel/DJID Certification* | 印尼国家标准认证 (SNI) 与无线电入网认证 (Postel) | شهادة المعيار الوطني الإندونيسي (SNI) واعتماد الاتصالات |
| RPTKA & KITAS/e-ITAS | *Work Permit (RPTKA) & Investor/Work KITAS* | 印尼外籍劳工工作准证 (RPTKA) 与居留证 (KITAS) | تصريح العمل (RPTKA) وإقامة المستثمر والعمل (KITAS) |

### 4.2. Padanan Istilah (JA – KO – VI – ES – PT)

| Konsep Hukum (ID) | Jepang (`ja`) | Korea (`ko`) | Vietnam (`vi`) | Spanyol (`es`) | Portugis (`pt`) |
| ----- | ----- | ----- | ----- | ----- | ----- |
| Pendirian PT PMA | 外資系企業 (PT PMA) 設立 | 외자법인 (PT PMA) 설립 | Thành lập công ty vốn nước ngoài (PT PMA) | Constitución de empresa PT PMA | Abertura de empresa PT PMA |
| Modal Disetor Rp2,5M | 払込資本金 25億ルピア | 납입자본금 25억 루피아 | Vốn góp tối thiểu 2,5 tỷ IDR | Capital desembolsado de 2,5 mil millones IDR | Capital realizado de 2,5 mil milhões IDR |
| KBLI 2025 & NIB | インドネシア標準産業分類 (KBLI) と NIB | 인도네시아 표준산업분류 (KBLI) 및 NIB | Mã ngành KBLI 2025 & Giấy phép NIB | Clasificación KBLI 2025 y NIB | Classificação KBLI 2025 e NIB |
| Izin Impor (API & PI) | 輸入許可 (API-U/P) および輸入承認 (PI) | 수입허가 (API-U/P) 및 수입승인 (PI) | Giấy phép nhập khẩu (API-U/P) & Hạn ngạch PI | Licencia de importación (API-U/P) y PI | Licença de importação (API-U/P) e PI |
| Izin Edar BPOM | BPOM 製品登録 (MD/ML・化粧品) | BPOM 제품 등록 (MD/ML·화장품) | Đăng ký lưu hành sản phẩm BPOM | Registro de productos ante BPOM | Registo de produtos na BPOM |
| Sertifikat Halal BPJPH | BPJPH ハラール認証 | BPJPH 할랄 인증 (SIHALAL) | Chứng nhận Halal bắt buộc BPJPH | Certificación Halal obligatoria BPJPH | Certificação Halal obrigatória BPJPH |
| RPTKA & KITAS | 外国人雇用計画 (RPTKA) と KITAS | 외국인 고용계획서 (RPTKA) 및 KITAS | Giấy phép lao động RPTKA & Thẻ tạm trú KITAS | Permiso de trabajo RPTKA y visado KITAS | Autorização de trabalho RPTKA e visto KITAS |

