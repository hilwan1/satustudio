# satustudio.id

**Jasa pembuatan website rapi, cepat, dan siap dicari di Google.**

`satustudio.id` adalah studio pengembangan website yang membangun landing page, company profile, dan aplikasi web kustom untuk bisnis, UMKM, penerbit, serta usaha jasa di wilayah Bandung, Kabupaten Bandung Barat, dan seluruh Indonesia.

- **Website:** `https://satustudio.id`
- **Lokasi:** Jl. Raya Cihampelas No.37, Cihampelas, Kec. Cihampelas, Kabupaten Bandung Barat, Jawa Barat 40562
- **WhatsApp:** [+6283865157423](https://wa.me/6283865157423)
- **Email:** [halo@satustudio.id](mailto:halo@satustudio.id)
- **TikTok:** [@onestudioo](https://www.tiktok.com/@onestudioo)
- **Instagram:** [@oneeestudio](https://www.instagram.com/oneeestudio)

---

## Layanan Utama

1. **Landing Page**
   Halaman fokus satu tujuan untuk memperkenalkan produk, layanan, atau kampanye iklan dengan alur baca jelas dan tombol arah langsung ke WhatsApp.
2. **Company Profile**
   Website multi-halaman untuk profil usaha, daftar layanan, portofolio, blog/artikel, serta kontak resmi dengan struktur SEO per halaman.
3. **Web Kustom**
   Aplikasi web dengan logika bisnis khusus, database MySQL, integrasi payment gateway, API eksternal, atau sistem internal yang dibangun dengan pola OOP dan MVC.

---

## Ringkasan Harga Awal

Seluruh biaya di bawah adalah estimasi awal (*start from*). Harga akhir menyesuaikan cakupan fitur yang disepakati.

### Landing Page
| Paket | Mulai dari | Domain `.com` & Shared Hosting (1 thn pertama) |
| :--- | :--- | :--- |
| Standard | Rp 1.000.000 | Belum termasuk |
| Pro *(Rekomendasi)* | Rp 2.000.000 | Termasuk |
| Business | Rp 2.500.000 | Termasuk |

### Company Profile
| Paket | Mulai dari | Domain `.com` & Shared Hosting (1 thn pertama) |
| :--- | :--- | :--- |
| Standard | Rp 2.000.000 | Belum termasuk |
| Pro *(Rekomendasi)* | Rp 2.999.000 | Termasuk |
| Business | Rp 4.000.000 | Termasuk |

### Website Custom
| Paket | Mulai dari | Domain `.com` & Shared Hosting (1 thn pertama) |
| :--- | :--- | :--- |
| Booking & Payment Gateway | Rp 3.500.000 | Termasuk* |
| Website PPOB *(Integrasi Penuh)* | Rp 5.500.000 | Termasuk* |
| Custom ERP | Rp 8.000.000 | Termasuk* |

> **Catatan Hosting & Domain:** Paket Standard belum termasuk domain dan hosting. Pada paket Pro, Business, dan Website Custom, domain `.com` dan shared hosting berlaku untuk **1 tahun pertama** (perpanjangan tahun berikutnya ditanggung klien). \*Untuk Website Custom yang membutuhkan VPS, tersedia dana tambah setara nilai shared hosting sebesar **Rp 450.000**.

---

## Portofolio

| Proyek | Kategori | Teknologi | Tautan |
| :--- | :--- | :--- | :--- |
| **Abadirent** | Landing Page | Next.js | [abadirent.vercel.app](https://abadirent.vercel.app) |
| **Kayzura Tour and Travel** | Web Kustom | Laravel 13, MySQL | [kayzuratourandtravel.com](https://kayzuratourandtravel.com) |
| **OrderQu** | Web Kustom | Python REST API, Laravel 12, MySQL, API Payment Gateway Integration | [orderqu.id](https://orderqu.id) |
| **Penerbit Berkisah** | Company Profile | Laravel 12, MySQL | [penerbitberkisah.com](https://penerbitberkisah.com) |
| **Nextalent** | Web Kustom | Laravel 12, Livewire, Alpine.js, AI API Integration, MySQL | [nextalent.my](https://nextalent.my) |
| **Bayora** | Company Profile | Laravel 13, Vite, Livewire, MySQL | Menyusul |
| **Astra Ecommerce** | Web Kustom | Next.js, TypeScript, PostgreSQL | Menyusul |

---

## Alur Kerja

1. **Diskusi & Brief:** menentukan tujuan website, struktur halaman, dan materi yang tersedia.
2. **Arah Visual:** menyusun tata letak, tipografi, palet warna, dan alur responsif.
3. **Pengembangan:** membangun kode terstruktur (OOP/MVC) lengkap dengan metadata SEO.
4. **Uji & Serah Terima:** memeriksa kontras, navigasi keyboard, tautan, build produksi, lalu serah terima repositori kode dan akses domain kepada klien.

---

## Teknologi & Struktur Repositori

Website company profile ini dibangun dengan:

- **Framework:** Next.js `16.5.3` (App Router, Turbopack, SSG)
- **UI:** React `19.3.1`, Tailwind CSS `4.3.5`, TypeScript `5.9.3`
- **Warna Utama:** `#3E6256`
- **SEO Teknis:** metadata dinamis, canonical URL, OpenGraph, `sitemap.xml`, `robots.txt`, serta JSON-LD (`ProfessionalService`, `WebSite`, `FAQPage`, `CreativeWork`, `Blog`, `BlogPosting`, `BreadcrumbList`)
- **Arsitektur:** OOP dan MVC

```text
src/
├── app/           # Route Next.js (/, /karya, /layanan, /blog, legal, /api/inquiry, SEO)
├── models/        # Entitas domain (Project, Service, BlogPost, FaqItem, Inquiry, ContrastColor)
├── data/          # Sumber data tunggal (studioData.ts)
├── repositories/  # Akses data terisolasi (StudioRepository.ts)
├── controllers/   # Orkestrasi ViewModel, SEO, dan validasi brief
├── views/         # Layout, komponen bersama, dan section halaman
└── lib/           # Helper ringan tanpa dependensi tambahan
tests/
└── domain.test.ts # Pengujian unit logika domain, repository, SEO, dan validasi form
```

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev        # Menjalankan server pengembangan
npm run typecheck  # Pemeriksaan TypeScript (tsc --noEmit)
npm test           # Menjalankan pengujian unit domain
npm run build      # Build produksi
npm start          # Menjalankan hasil build produksi
```

Untuk memperbarui profil usaha, layanan, daftar harga, portofolio, FAQ, atau artikel blog, cukup ubah berkas [src/data/studioData.ts](src/data/studioData.ts).
