# Project Brief: `alkanarakonsultan.com` (Alkanara Konsultan / CV Alkanara)

Dokumen ini adalah ringkasan inisiasi resmi untuk membangun website korporasi, direktori regulasi, pusat simulasi interaktif, dan portal artikel **`alkanarakonsultan.com`** (sister company dari **`alkanaralogistik.com`**).

---

## 1. Lokasi Proyek & Sumber Dokumen Lokal (Hemat Token)
- **Direktori Proyek**: `/Users/users/.gemini/antigravity/scratch/alkanara-konsultan`
- **Indeks Semua Dokumen**: [DOCS_INDEX.md](file:///Users/users/.gemini/antigravity/scratch/alkanara-konsultan/DOCS_INDEX.md)
- **Seluruh 10 Dokumen Panduan (sudah diekspor ke lokal)**: `/Users/users/.gemini/antigravity/scratch/alkanara-konsultan/docs-source/01_*.md` s.d. `10_*.md`
  - **Strategi Baca Hemat Token**: Jangan baca semua 10 dokumen sekaligus di satu turn. Baca bertahap sesuai fase kerja (`01` & `02` untuk fondasi & arsitektur -> `04` untuk SEO/GEO 9 bahasa -> `03` untuk simulasi interaktif -> `05` & `06` untuk konten 14 klaster & link otoritas -> `07`–`10` untuk portal artikel & 3 lapisan artikel).
- **7 Screenshot Referensi Desain**: `/Users/users/.gemini/antigravity/scratch/alkanara-konsultan/docs-source/design-refs/ref-1.png` s.d. `ref-7.png`
- **Blueprint Teknis dari `alkanaralogistik.com`**:
  - `/Users/users/.gemini/antigravity/scratch/alkanara-konsultan/blueprint/scripts/fix-cf-streaming.mjs`
  - `/Users/users/.gemini/antigravity/scratch/alkanara-konsultan/blueprint/scripts/qa-geo-audit.mjs` (adaptasi untuk URL `alkanarakonsultan.com`)
  - `/Users/users/.gemini/antigravity/scratch/alkanara-konsultan/blueprint/brand/` (referensi logo sister company `alkanara-web` untuk dibuat versi **Alkanara Konsultan** yang seragam)

---

## 2. Identitas & Aturan Desain Wajib
- **Gaya Desain**: *Editorial Bento Minimalist* (sangat modern, bersih, merujuk `ref-1.png`–`ref-7.png`, namun warna kuning/biru luas pada referensi **wajib dinetralkan**).
- **Proporsi Warna Ketat**:
  - **Putih Bersih (`#FFFFFF`) & Abu-abu Muda (`#F3F4F6` / `#F8FAFC`)**: Dominan (**>80%**).
  - **Hitam Pekat (`#0A0A0A` / `#111827`)**: Aksen utama (**~15%**, termasuk *Floating Pill Navbar*, *Dark Band*, CTA utama, teks judul).
  - **Amber Gold (`#D97706` / `#F59E0B`)**: **2%–5% maksimal** (hanya ikon mikro, indikator *live*, penanda langkah aktif, badge kecil).
- **Logo**: Seragam karakter tipografi & monogram/emblem dengan sister company (`alkanaralogistik.com`).
- **Arsitektur Bahasa (9 Bahasa)**: `/id/`, `/en/`, `/zh/`, `/ar/` (`dir="rtl"` penuh dengan CSS Logical Properties), `/es/`, `/pt/`, `/vi/`, `/ko/`, `/ja/`.
  - **Pelajaran penting dari `alkanaralogistik.com`**: Pastikan pengecekan prefix bahasa di layout menggunakan segmen persis (`path === '/ar' || path.startsWith('/ar/')`) agar rute seperti `/artikel/` tidak salah terdeteksi sebagai `/ar/`.

---

## 3. Aturan Gambar Development ("Ubah Gambar")
- Selama proses *development*, gunakan **1 gambar placeholder yang sama** di setiap slot gambar terlebih dahulu agar pembangunan cepat dan ringan.
- Wajib pasang komponen pembungkus gambar khusus (`EditableMediaSlot`) yang menampilkan tombol kecil **"Ubah Gambar"** pada mode *development* (memungkinkan pemilik web memilih/mengganti file gambar lokal).
- **Wajib**: Tombol **"Ubah Gambar"** tersebut hanya aktif di mode *development* dan **harus otomatis hilang / tidak dirender saat build produksi / live**.

---

## 4. Strategi Infrastruktur, SEO & GEO
- **Stack**: Astro + `@astrojs/cloudflare` SSR + Cloudflare Pages + Cloudflare D1 + GitHub (pola sama dengan `alkanara-web` di `/Users/users/.gemini/antigravity/scratch/alkanara-web`).
- **SEO & GEO**:
  - *Prerendered* HTML + Schema.org (`Organization`, `LegalService`/`ProfessionalService`, `FAQPage`, `Article`, `BreadcrumbList`).
  - XML Sitemap terpisah per klaster + `hreflang` 9 bahasa + `x-default`.
  - Audit otomatis pasca-deploy via `qa-geo-audit.mjs` dan verifikasi visual browser.
