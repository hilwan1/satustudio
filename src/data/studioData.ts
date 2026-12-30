import type {
  BlogPostDTO,
  CapabilityDTO,
  FaqItemDTO,
  PricingPlanDTO,
  ProjectDTO,
  ServiceDTO,
  StudioProfileDTO,
  WorkflowStageDTO,
} from "../models/types.ts";

// Edit this file to replace demo concepts and contact placeholders with real studio data.
const SITE_BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://satustudio.id");

export const STUDIO_PROFILE: StudioProfileDTO = {
  brandName: "satustudio.id",
  domain: "satustudio.id",
  baseUrl: SITE_BASE_URL,
  tagline: "Jasa pembuatan website rapi, cepat, dan siap dicari di Google.",
  description:
    "satustudio.id membangun website bisnis, company profile, dan aplikasi web kustom dengan arsitektur Next.js yang ramah SEO, tampilan responsif, serta kode yang mudah dirawat.",
  locationLabel: "Indonesia, Jl. Raya Cihampelas No.37, Cihampelas, Kec. Cihampelas, Kabupaten Bandung Barat, Jawa Barat 40562",
  contactEmail: "halo@satustudio.id",
  whatsappNumber: "6283865157423",
  contactConfigured: false,
  primaryColor: "#3E6256",
  socialLinks: [
    { label: "TikTok @onestudioo", href: "https://www.tiktok.com/@onestudioo" },
    { label: "Instagram @oneeestudio", href: "https://www.instagram.com/oneeestudio" },
  ],
};

export const SERVICES_DATA: ServiceDTO[] = [
  {
    id: "svc-landing-page",
    slug: "landing-page",
    title: "Landing Page",
    shortLabel: "Landing Page",
    summary:
      "Halaman fokus satu tujuan untuk memperkenalkan produk, layanan, atau kampanye iklan dengan alur baca yang jelas dan ajakan tindakan yang langsung.",
    idealFor:
      "UMKM, peluncuran produk baru, kelas online, dan jasa lokal yang membutuhkan halaman konversi ringan.",
    timelineLabel: "Estimasi dibahas saat konsultasi sesuai kesiapan materi",
    deliverables: [
      "Struktur konten dan hierarki halaman untuk pembaca mobile maupun desktop",
      "Optimasi metadata, OpenGraph, dan struktur heading semantik",
      "Formulir brief atau tombol arah ke email maupun WhatsApp resmi",
      "Penyiapan kode Next.js bersih yang siap di-deploy",
    ],
    scopeNotes: [
      "Revisi desain dan tata letak mengikuti kesepakatan di awal proyek.",
      "Foto produk, teks utama, dan kontak aktif disiapkan oleh klien atau disusun bersama.",
    ],
  },
  {
    id: "svc-company-profile",
    slug: "company-profile",
    title: "Company Profile",
    shortLabel: "Company Profile",
    summary:
      "Website multi-halaman untuk menjelaskan profil usaha, layanan, portofolio, dan kontak resmi dengan navigasi teratur serta struktur SEO halaman per halaman.",
    idealFor:
      "Perusahaan jasa, studio kreatif, konsultan, klinik, dan bisnis berkembang yang perlu tampil kredibel di pencarian Google.",
    timelineLabel: "Estimasi dibahas setelah cakupan halaman disepakati",
    deliverables: [
      "Halaman utama, layanan, detail karya, FAQ, dan halaman legal",
      "Peta situs otomatis (sitemap.xml) dan robots.txt berbasis Next.js",
      "Structured data JSON-LD untuk profil usaha dan FAQ",
      "Optimasi aset gambar serta tata letak adaptif di layar ponsel hingga desktop",
    ],
    scopeNotes: [
      "Pembaruan teks dan daftar proyek dipisahkan dalam satu berkas data agar mudah dirawat.",
      "Integrasi CMS eksternal dapat ditambahkan sebagai tahap terpisah bila dibutuhkan.",
    ],
  },
  {
    id: "svc-web-kustom",
    slug: "web-kustom",
    title: "Web Kustom",
    shortLabel: "Web Kustom",
    summary:
      "Aplikasi web dengan logika bisnis terstruktur menggunakan pola OOP dan MVC agar alur data, validasi, dan komponen antarmuka tetap mudah dikembangkan.",
    idealFor:
      "Bisnis yang membutuhkan katalog interaktif, formulir pemesanan bertahap, atau halaman produk dengan filter dan pencarian langsung.",
    timelineLabel: "Estimasi ditentukan setelah pemetaan alur data dan fitur",
    deliverables: [
      "Pemisahan layer Model, Repository, Controller, dan View dengan TypeScript strict",
      "Validasi input di sisi klien maupun route API server",
      "Penanganan state kosong, memuat, dan galat pada fitur interaktif",
      "Pengujian otomatis untuk logika domain inti",
    ],
    scopeNotes: [
      "Integrasi pembayaran, email transaksional, atau database eksternal ditentukan sesuai kebutuhan proyek.",
      "Dokumentasi struktur folder disertakan saat serah terima kode.",
    ],
  },
];

export const PROJECTS_DATA: Array<Omit<ProjectDTO, "categoryLabel">> = [
  {
    id: "prj-abadirent",
    slug: "abadirent",
    title: "Abadirent",
    category: "landing-page",
    summary:
      "Website rental mobil dengan katalog armada dan alur pemesanan yang diarahkan langsung ke WhatsApp, dibangun menggunakan Next.js.",
    subjectLabel: "Proyek klien: jasa rental mobil",
    isDemoConcept: false,
    deliverables: [
      "Halaman utama dengan pencarian dan alur booking langsung ke WhatsApp",
      "Katalog armada mobil lengkap dengan rincian informasi kendaraan",
      "Struktur Next.js yang ringan di layar ponsel dan ramah pencarian",
    ],
    stack: ["Next.js"],
    challenge:
      "Calon penyewa perlu melihat pilihan armada dan langsung memesan lewat WhatsApp tanpa melewati alur registrasi yang panjang.",
    approach:
      "Merancang halaman muka yang menampilkan pilihan unit utama serta tombol pemesanan yang mengarah langsung ke WhatsApp.",
    outcomeNote:
      "Website digunakan sebagai etalase armada dan pintu booking berbasis WhatsApp untuk Abadirent.",
    demoUrl: "https://abadirent.vercel.app",
    coverImage: "/portofolio/abadirent.webp",
    coverAlt: "Tampilan website rental mobil Abadirent",
    testimonialLabel: "Abadi Rent",
    testimonialRating: 5,
    testimonialQuote:
      "Landing page dibuat dengan desain yang bersih, cepat diakses, dan tampil optimal di perangkat mobile maupun desktop. Sangat membantu meningkatkan kesan profesional untuk bisnis kami.",
  },
  {
    id: "prj-kayzura-web",
    slug: "kayzura-tour-and-travel",
    title: "Kayzura Tour and Travel",
    category: "web-kustom",
    summary:
      "Website jasa rental mobil dan paket wisata di Bandung dengan pengelolaan data layanan terpusat, dibangun memakai Laravel 13 dan MySQL.",
    subjectLabel: "Proyek klien: jasa rental mobil dan wisata Bandung",
    isDemoConcept: false,
    deliverables: [
      "Daftar layanan rental mobil dan paket wisata Bandung",
      "Halaman detail layanan serta alur pemesanan berbasis informasi rute",
      "Penyimpanan data layanan dan paket wisata di database MySQL",
    ],
    stack: ["Laravel 13", "MySQL"],
    challenge:
      "Kayzura Tour and Travel menawarkan berbagai kategori layanan mulai dari sewa mobil hingga paket wisata yang perlu ditata jelas bagi calon wisatawan.",
    approach:
      "Membangun website menggunakan Laravel 13 dan MySQL agar katalog layanan, rute wisata, dan informasi kontak mudah dikelola.",
    outcomeNote:
      "Menjadi pusat informasi resmi jasa rental mobil dan paket wisata Kayzura Tour and Travel di Bandung.",
    demoUrl: "https://kayzuratourandtravel.com",
    coverImage: "/portofolio/kayzura_web.webp",
    coverAlt: "Tampilan website Kayzura Tour and Travel Bandung",
    testimonialLabel: "Kayzura Tour & Travel",
    testimonialRating: 5,
    testimonialQuote:
      "Developer sangat memahami kebutuhan bisnis kami. Semua fitur berjalan sesuai permintaan, tampilan website modern, dan pengalaman pengguna menjadi jauh lebih baik dibanding website sebelumnya.",
  },
  {
    id: "prj-orderqu",
    slug: "orderqu",
    title: "OrderQu",
    category: "web-kustom",
    summary:
      "Website jasa cek plagiarisme dan cek AI untuk naskah, proposal, dan dokumen lain menggunakan engine cek plagiarisme mandiri via Python REST API serta aplikasi web Laravel 12 dan MySQL.",
    subjectLabel: "Proyek web kustom: layanan pengecekan dokumen",
    isDemoConcept: false,
    deliverables: [
      "Engine cek plagiarisme mandiri yang diakses lewat Python REST API",
      "Antarmuka layanan cek plagiarisme dan cek AI berbasis Laravel 12",
      "Pengelolaan pesanan dan data dokumen pada database MySQL",
    ],
    stack: ["Python REST API", "Laravel 12", "MySQL", "API Payment Gateway Integration"],
    challenge:
      "Layanan pengecekan naskah dan proposal membutuhkan mesin pemrosesan mandiri yang terpisah dari antarmuka pemesanan agar alur kerja tetap rapi.",
    approach:
      "Memisahkan engine pengecekan ke dalam layanan Python REST API, lalu menghubungkannya dengan website pemesanan berbasis Laravel 12 dan MySQL.",
    outcomeNote:
      "Arsitektur terpisah memungkinkan pemrosesan pengecekan dokumen di sisi Python sementara manajemen layanan berjalan di Laravel.",
    demoUrl: "https://orderqu.id",
    coverImage: "/portofolio/orderqu.webp",
    coverAlt: "Tampilan website jasa cek plagiarisme dan cek AI OrderQu",
    testimonialLabel: "OrderQu",
    testimonialRating: 5,
    testimonialQuote:
      "Sangat puas dengan hasil pengembangannya. Sistem dibuat sesuai kebutuhan kami, proses revisi cepat, dan performa website tetap stabil meskipun fiturnya cukup kompleks. Komunikasi selama pengerjaan juga sangat responsif.",
  },
  {
    id: "prj-penerbit-berkisah",
    slug: "penerbit-berkisah",
    title: "Penerbit Berkisah",
    category: "company-profile",
    summary:
      "Website company profile perusahaan penerbitan yang dilengkapi katalog buku terbitan dan halaman artikel, dibangun menggunakan Laravel 12 dan MySQL.",
    subjectLabel: "Proyek klien: perusahaan penerbitan buku",
    isDemoConcept: false,
    deliverables: [
      "Halaman profil perusahaan penerbitan dengan navigasi jelas",
      "Katalog buku terbitan lengkap dengan fitur pencarian judul",
      "Bagian artikel dan pengelolaan konten berbasis Laravel 12 dan MySQL",
    ],
    stack: ["Laravel 12", "MySQL"],
    challenge:
      "Pembaca perlu menemukan profil penerbit, menjelajahi daftar buku terbitan, dan membaca artikel perusahaan dalam satu situs yang terstruktur.",
    approach:
      "Menggabungkan profil perusahaan, katalog buku, dan artikel ke dalam sistem berbasis Laravel 12 dengan database MySQL.",
    outcomeNote:
      "Menyajikan profil resmi Penerbit Berkisah beserta katalog buku dan publikasi artikel secara terpusat.",
    demoUrl: "https://penerbitberkisah.com",
    coverImage: "/portofolio/penerbitberkisah.webp",
    coverAlt: "Tampilan website company profile dan katalog buku Penerbit Berkisah",
    testimonialLabel: "Penerbit Berkisah",
    testimonialRating: 5,
    testimonialQuote:
      "Website company profile yang dibuat tampil profesional, mudah dikelola, dan sesuai dengan identitas brand kami. Hasil akhirnya rapi, responsif di berbagai perangkat, dan pengerjaannya tepat waktu.",
  },
  {
    id: "prj-nextalent",
    slug: "nextalent",
    title: "Nextalent",
    category: "web-kustom",
    summary:
      "Website job portal berbasis AI yang membaca resume kandidat untuk disimpan otomatis ke profil, dilengkapi fitur pencocokan lowongan (AI match) dan integrasi fitur AI lainnya menggunakan Laravel 12, Livewire, Alpine.js, AI API, serta MySQL.",
    subjectLabel: "Proyek web kustom: job portal berbasis AI",
    isDemoConcept: false,
    deliverables: [
      "Pembacaan resume berbasis AI untuk menyimpan data kandidat ke profil dengan mudah",
      "Fitur pencocokan AI match antara profil resume kandidat dan daftar lowongan",
      "Integrasi AI API dengan antarmuka interaktif berbasis Laravel 12, Livewire, Alpine.js, dan MySQL",
    ],
    stack: ["Laravel 12", "Livewire", "Alpine.js", "AI API Integration", "MySQL"],
    challenge:
      "Kandidat sering harus mengisi ulang data profil dari CV secara manual serta kesulitan memilih lowongan yang sesuai dengan latar belakang dan pengalamannya.",
    approach:
      "Membangun platform job portal dengan Laravel 12, Livewire, Alpine.js, dan database MySQL yang terintegrasi dengan AI API untuk membaca resume ke profil dan menghitung kecocokan lowongan.",
    outcomeNote:
      "Website digunakan sebagai platform job portal berbasis AI dengan fitur AI match dan pengolahan resume di nextalent.my.",
    demoUrl: "https://nextalent.my",
    coverImage: "/portofolio/nextalent.webp",
    coverAlt: "Tampilan website job portal berbasis AI Nextalent",
  },
  {
    id: "prj-bayora",
    slug: "bayora",
    title: "Bayora",
    category: "company-profile",
    summary:
      "Website company profile jasa tour and travel yang menyewakan paket armada dan paket wisata, dilengkapi form booking singkat langsung ke admin, artikel, serta galeri wisata menggunakan Laravel 13, Vite, Livewire, dan MySQL.",
    subjectLabel: "Proyek klien: jasa tour and travel",
    isDemoConcept: false,
    deliverables: [
      "Halaman profil usaha, daftar paket armada, dan katalog paket wisata",
      "Form booking singkat yang langsung mengirimkan pesanan ke admin",
      "Fitur artikel dan galeri dokumentasi wisata berbasis Laravel 13, Vite, Livewire, dan MySQL",
    ],
    stack: ["Laravel 13", "Vite", "Livewire", "MySQL"],
    challenge:
      "Calon wisatawan perlu melihat pilihan armada, paket wisata, artikel, dan galeri destinasi lalu mengirim permintaan booking dengan cepat tanpa alur panjang.",
    approach:
      "Membangun website menggunakan Laravel 13, Vite, Livewire, dan MySQL agar konten wisata, galeri, artikel, serta data booking masuk ke admin secara terpusat.",
    outcomeNote:
      "Menjadi etalase resmi layanan tour and travel Bayora dengan alur booking langsung ke admin. Tautan demo publik akan menyusul.",
    coverImage: "/portofolio/bayora.webp",
    coverAlt: "Tampilan website tour and travel Bayora",
  },
  {
    id: "prj-astra-ecommerce",
    slug: "astra-ecommerce",
    title: "Astra Ecommerce",
    category: "web-kustom",
    summary:
      "Website e-commerce kustom dengan fitur autentikasi pengguna, keranjang belanja, checkout barang, hingga pemantauan proses pesanan, dibangun memakai Next.js, TypeScript, dan PostgreSQL.",
    subjectLabel: "Proyek web kustom: platform e-commerce",
    isDemoConcept: false,
    deliverables: [
      "Sistem autentikasi pengguna dan manajemen akun pelanggan",
      "Fitur simpan keranjang belanja serta alur checkout barang",
      "Halaman pelacakan status dan proses pesanan berbasis Next.js, TypeScript, dan PostgreSQL",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    challenge:
      "Platform penjualan online membutuhkan alur yang rapi dari login pengguna, pengelolaan keranjang, checkout, sampai pemantauan status pesanan dalam satu sistem terstruktur.",
    approach:
      "Mengembangkan aplikasi e-commerce dengan Next.js dan TypeScript yang terhubung ke database PostgreSQL untuk menjaga konsistensi data keranjang dan pesanan.",
    outcomeNote:
      "Menyediakan fondasi e-commerce lengkap dari autentikasi hingga pemantauan pesanan. Tautan demo publik akan menyusul.",
    coverImage: "/portofolio/astraecommerce.webp",
    coverAlt: "Tampilan website e-commerce Astra Ecommerce",
  },
];

export const CAPABILITIES_DATA: CapabilityDTO[] = [
  {
    id: "cap-seo",
    title: "SEO Teknis Next.js",
    description:
      "Setiap halaman memiliki title, meta description, canonical URL, OpenGraph, sitemap.xml, robots.txt, serta JSON-LD yang langsung dibaca mesin pencari.",
  },
  {
    id: "cap-arch",
    title: "Arsitektur OOP dan MVC",
    description:
      "Data, aturan validasi, orkestrasi controller, dan tampilan antarmuka dipisah tegas agar perubahan konten atau penambahan fitur tidak saling merusak.",
  },
  {
    id: "cap-responsive",
    title: "Tata Letak Adaptif",
    description:
      "Komposisi diatur ulang pada layar ponsel, tablet, hingga desktop agar teks tetap terbaca, tidak ada luapan horizontal, dan tombol nyaman ditekan.",
  },
  {
    id: "cap-a11y",
    title: "Aksesibilitas WCAG AA",
    description:
      "Kontras warna diuji secara matematis, semua tombol dan menu dapat dijangkau dengan keyboard, dan indikator fokus terlihat jelas.",
  },
  {
    id: "cap-ownership",
    title: "Kode Milik Anda Sepenuhnya",
    description:
      "Seluruh source code, aset teroptimasi, dan berkas konfigurasi diserahkan tanpa kunci platform tersembunyi.",
  },
  {
    id: "cap-vitals",
    title: "Ringan Tanpa Beban Berlebih",
    description:
      "Font dimuat lewat next/font, logo diperkecil ke ukuran yang dibutuhkan, dan interaksi dibangun dengan CSS serta React tanpa pustaka berat.",
  },
];

export const WORKFLOW_DATA: WorkflowStageDTO[] = [
  {
    id: "wf-brief",
    label: "Diskusi & Brief",
    status: "Tahap 1",
    detail: "Menentukan tujuan website, struktur halaman, dan materi yang tersedia.",
  },
  {
    id: "wf-design",
    label: "Arah Visual",
    status: "Tahap 2",
    detail: "Menyusun tata letak, tipografi, palet warna, dan alur responsif.",
  },
  {
    id: "wf-build",
    label: "Pengembangan",
    status: "Tahap 3",
    detail: "Membangun kode Next.js dengan struktur OOP/MVC dan metadata SEO.",
  },
  {
    id: "wf-launch",
    label: "Uji & Serah Terima",
    status: "Tahap 4",
    detail: "Memeriksa kontras, keyboard, tautan, build produksi, lalu penyerahan kode.",
  },
];

export const PRICING_DATA: PricingPlanDTO[] = [
  {
    id: "lp-standard",
    category: "landing-page",
    categoryLabel: "Landing Page",
    name: "Standard",
    subtitle: "Cocok untuk promosi satu produk atau jasa lokal agar cepat tayang.",
    priceLabel: "1.000.000",
    unitLabel: "mulai dari",
    features: [
      "1 halaman promosi terstruktur",
      "Responsif di layar HP, tablet, dan desktop",
      "Tombol pemesanan langsung ke WhatsApp",
      "Metadata SEO dasar (judul & deskripsi)",
      "Belum termasuk domain (.com) & shared hosting",
    ],
    ctaLabel: "Pilih Paket Standard",
  },
  {
    id: "lp-pro",
    category: "landing-page",
    categoryLabel: "Landing Page",
    name: "Pro",
    subtitle: "Untuk bisnis berkembang yang butuh desain kustom dan fondasi SEO lengkap.",
    priceLabel: "2.000.000",
    unitLabel: "mulai dari",
    highlighted: true,
    badgeLabel: "Rekomendasi",
    features: [
      "Semua cakupan paket Standard",
      "Termasuk domain (.com) & shared hosting (1 tahun pertama)",
      "Desain visual kustom sesuai identitas brand",
      "Formulir brief dengan validasi input",
      "OpenGraph & structured data JSON-LD",
      "Transisi dan animasi interaksi halus",
    ],
    ctaLabel: "Pilih Paket Pro",
  },
  {
    id: "lp-business",
    category: "landing-page",
    categoryLabel: "Landing Page",
    name: "Business",
    subtitle: "Untuk kampanye produk yang butuh struktur multi-section dan katalog ringkas.",
    priceLabel: "2.500.000",
    unitLabel: "mulai dari",
    features: [
      "Semua cakupan paket Pro",
      "Termasuk domain (.com) & shared hosting (1 tahun pertama)",
      "Halaman multi-section lengkap & OOP/MVC",
      "Optimasi aset WebP/AVIF agar ringan dimuat",
      "Bagian katalog ringan & filter kategori",
      "Panduan pembaruan konten terpusat",
    ],
    ctaLabel: "Pilih Paket Business",
  },
  {
    id: "cp-standard",
    category: "company-profile",
    categoryLabel: "Company Profile",
    name: "Standard",
    subtitle: "Tampilkan profil usaha, layanan, dan kontak resmi dengan rapi.",
    priceLabel: "2.000.000",
    unitLabel: "mulai dari",
    features: [
      "Profil usaha hingga 4 halaman utama",
      "Desain responsif di semua ukuran layar",
      "Kontak resmi dan tautan WhatsApp",
      "Metadata SEO dasar per halaman",
      "Belum termasuk domain (.com) & shared hosting",
    ],
    ctaLabel: "Pilih Paket Standard",
  },
  {
    id: "cp-pro",
    category: "company-profile",
    categoryLabel: "Company Profile",
    name: "Pro",
    subtitle: "Pilihan seimbang untuk usaha jasa dan studio yang ingin tampil kredibel di Google.",
    priceLabel: "2.999.000",
    unitLabel: "mulai dari",
    highlighted: true,
    badgeLabel: "Rekomendasi",
    features: [
      "Hingga 6 halaman termasuk arsip karya/layanan",
      "Termasuk domain (.com) & shared hosting (1 tahun pertama)",
      "Sitemap.xml & robots.txt otomatis",
      "JSON-LD profil usaha dan FAQ",
      "Struktur data terpusat mudah diperbarui",
      "Penyesuaian desain sesuai kesepakatan awal",
    ],
    ctaLabel: "Pilih Paket Pro",
  },
  {
    id: "cp-business",
    category: "company-profile",
    categoryLabel: "Company Profile",
    name: "Business",
    subtitle: "Untuk perusahaan yang membutuhkan katalog produk/buku dan halaman artikel dinamis.",
    priceLabel: "4.000.000",
    unitLabel: "mulai dari",
    features: [
      "Semua cakupan paket Pro",
      "Termasuk domain (.com) & shared hosting (1 tahun pertama)",
      "Katalog produk atau buku beserta pencarian",
      "Halaman artikel/blog dan panel pengelolaan",
      "Arsitektur database MySQL (Laravel/Next.js)",
      "Serah terima source code & dokumentasi",
    ],
    ctaLabel: "Pilih Paket Business",
  },
  {
    id: "wc-booking-pg",
    category: "web-kustom",
    categoryLabel: "Website Custom",
    name: "Booking & Payment Gateway",
    subtitle: "Sistem pemesanan layanan atau reservasi online yang langsung terhubung pembayaran.",
    priceLabel: "3.500.000",
    unitLabel: "mulai dari",
    features: [
      "Alur booking/reservasi dan cek status pesanan",
      "Termasuk domain (.com) & shared hosting (1 tahun pertama)*",
      "Integrasi payment gateway (QRIS/VA/e-wallet)",
      "Validasi transaksi di sisi server dan webhook",
      "Database MySQL & panel kelola pesanan",
    ],
    ctaLabel: "Konsultasi Booking + PG",
  },
  {
    id: "wc-ppob",
    category: "web-kustom",
    categoryLabel: "Website Custom",
    name: "Website PPOB",
    subtitle: "Platform transaksi produk digital dengan alur pembayaran dan API provider terhubung.",
    priceLabel: "5.500.000",
    unitLabel: "mulai dari",
    highlighted: true,
    badgeLabel: "Integrasi Penuh",
    features: [
      "Katalog produk digital dan cek harga otomatis",
      "Termasuk domain (.com) & shared hosting (1 tahun pertama)*",
      "Integrasi payment gateway & API provider PPOB",
      "Riwayat pesanan dan pembaruan status transaksi",
      "Proteksi validasi webhook dan log transaksi",
      "Panel admin manajemen produk dan pengguna",
    ],
    ctaLabel: "Konsultasi Website PPOB",
  },
  {
    id: "wc-erp",
    category: "web-kustom",
    categoryLabel: "Website Custom",
    name: "Custom ERP",
    subtitle: "Aplikasi web operasional bisnis sesuai alur kerja internal perusahaan Anda.",
    priceLabel: "8.000.000",
    unitLabel: "mulai dari",
    features: [
      "Pemetaan modul inventori, transaksi, atau laporan",
      "Termasuk domain (.com) & shared hosting (1 tahun pertama)*",
      "Arsitektur OOP & MVC terpisah dan terstruktur",
      "Manajemen peran pengguna dan REST API",
      "Database MySQL serta dokumentasi serah terima",
    ],
    ctaLabel: "Konsultasi Custom ERP",
  },
];

export const FAQ_DATA: FaqItemDTO[] = [
  {
    id: "faq-ownership",
    question: "Apakah domain dan source code menjadi milik saya?",
    answer:
      "Ya. Setelah pengerjaan selesai dan administrasi tuntas, repositori source code, aset website, dan akses domain diserahkan penuh kepada Anda tanpa biaya lisensi tersembunyi.",
  },
  {
    id: "faq-seo",
    question: "Apakah website yang dibuat sudah siap untuk SEO Google?",
    answer:
      "Website dibangun dengan Next.js App Router yang menghasilkan HTML lengkap sejak awal, ditambah metadata per halaman, OpenGraph, sitemap.xml otomatis, robots.txt, struktur heading semantik, dan JSON-LD.",
  },
  {
    id: "faq-content",
    question: "Bagaimana jika teks atau daftar proyek berubah di kemudian hari?",
    answer:
      "Seluruh konten profil, layanan, karya, dan FAQ dipusatkan pada berkas data terpisah. Anda dapat memperbaruinya dengan cepat tanpa menyentuh logika tampilan, atau menambahkan CMS pada tahap berikutnya.",
  },
  {
    id: "faq-mobile",
    question: "Apakah tampilan diuji untuk layar HP dan tablet?",
    answer:
      "Ya. Tata letak disusun bertingkat dari layar sempit ke lebar dengan tombol minimal 44 piksel, navigasi mobile khusus, dan pengecekan agar tidak ada konten terpotong atau meluap ke samping.",
  },
  {
    id: "faq-process",
    question: "Bagaimana cara memulai diskusi proyek?",
    answer:
      "Gunakan formulir brief di halaman ini untuk menuliskan kebutuhan website Anda. Sistem akan memvalidasi isian lalu membuka draf brief terstruktur langsung ke WhatsApp resmi kami.",
  },
];

export const BLOG_POSTS_DATA: BlogPostDTO[] = [
  {
    id: "blog-jasa-website-bandung-barat",
    slug: "memilih-jasa-pembuatan-website-bandung-barat",
    title:
      "Panduan Memilih Jasa Pembuatan Website untuk Usaha di Bandung dan Bandung Barat",
    excerpt:
      "Hal praktis yang perlu diperiksa sebelum memilih jasa pembuatan website di sekitar Bandung, mulai dari kejelasan biaya, akses domain, sampai struktur SEO lokal.",
    category: "Panduan Web",
    locationTag: "Bandung & Bandung Barat",
    publishedAt: "2026-12-30",
    publishedLabel: "30 Desember 2026",
    readingTimeLabel: "4 menit baca",
    authorName: "satustudio.id",
    coverImage: "/blog/jasa-website-bandung-barat.jpg",
    coverAlt:
      "Meja kerja studio web dengan laptop menampilkan kerangka website dan buku sketsa berlatar perbukitan hijau Bandung",
    tags: [
      "Jasa Website Bandung",
      "Bandung Barat",
      "Cihampelas",
      "SEO Lokal",
    ],
    sections: [
      {
        heading: "Tentukan tujuan halaman sebelum memilih teknologi",
        paragraphs: [
          "Usaha di kawasan Bandung, Cimahi, dan Kabupaten Bandung Barat memiliki kebutuhan halaman yang berbeda. Penyedia rental mobil atau paket wisata seperti Kayzura Tour and Travel membutuhkan alur pemesanan dan katalog layanan yang langsung mengarah ke kontak aktif, sementara usaha baru sering cukup mulai dari satu halaman penawaran yang ringkas.",
          "Menulis tujuan utama sejak awal membantu Anda menghindari biaya untuk fitur yang belum terpakai.",
        ],
      },
      {
        heading: "Periksa kejelasan biaya, domain, dan hosting",
        paragraphs: [
          "Tanyakan rincian biaya secara terbuka sebelum pengerjaan dimulai. Pastikan apakah domain (.com) dan hosting sudah termasuk atau dibeli terpisah, lalu pahami siapa yang memegang akses penuh akun tersebut.",
        ],
        bullets: [
          "Paket Standard cocok jika Anda sudah memiliki domain dan hosting sendiri (di satustudio.id mulai Rp 1.000.000 untuk Landing Page dan Rp 2.000.000 untuk Company Profile).",
          "Paket Pro dan Business sudah mencakup domain (.com) serta shared hosting untuk 1 tahun pertama, sedangkan perpanjangan tahun berikutnya ditanggung pemilik usaha.",
          "Untuk Website Custom yang membutuhkan VPS, pastikan ada kejelasan selisih biaya server. Pada layanan kami tersedia dana tambah setara shared hosting sebesar Rp 450.000.",
        ],
      },
      {
        heading: "Pastikan struktur SEO lokal sudah terpasang dari kode",
        paragraphs: [
          "Website yang rapi secara visual tetap sulit ditemukan di Google apabila tag judul, deskripsi halaman, canonical URL, sitemap.xml, dan struktur heading tidak disusun dengan benar. Cantumkan wilayah layanan yang memang Anda jangkau, seperti Bandung, Cihampelas, atau Kabupaten Bandung Barat, secara wajar di halaman layanan dan kontak.",
          "Sebagai contoh, satustudio.id beralamat di Jl. Raya Cihampelas No.37, Kabupaten Bandung Barat, dan memasang struktur schema ProfessionalService agar mesin pencari mengenali identitas usaha dengan jelas.",
        ],
      },
      {
        heading: "Pastikan akses kode sumber dan alur kerja transparan",
        paragraphs: [
          "Sebelum sepakat bekerja sama, minta kejelasan tahap pengerjaan dan batas revisi. Di satustudio.id, setiap proyek berjalan lewat empat tahap berurutan: diskusi brief, arah visual, pengembangan, lalu pengujian sebelum serah terima repositori kode dan akses domain kepada klien.",
          "Anda juga dapat berdiskusi jarak jauh lewat WhatsApp maupun menyesuaikan jadwal komunikasi di area Bandung Barat dan sekitarnya.",
        ],
      },
    ],
  },
  {
    id: "blog-jenis-website-usaha-bandung",
    slug: "landing-page-company-profile-atau-web-custom-bandung",
    title:
      "Landing Page, Company Profile, atau Web Custom: Mana yang Cocok untuk Usaha Anda di Bandung?",
    excerpt:
      "Perbandingan ringkas tiga jenis website yang paling sering dibutuhkan bisnis di Bandung, lengkap dengan contoh proyek nyata dan kisaran anggaran awal.",
    category: "Strategi Website",
    locationTag: "Bandung",
    publishedAt: "2026-12-30",
    publishedLabel: "30 Desember 2026",
    readingTimeLabel: "4 menit baca",
    authorName: "satustudio.id",
    coverImage: "/blog/perbandingan-jenis-website-bandung.jpg",
    coverAlt:
      "Ilustrasi tiga jenis website berdampingan: landing page, company profile multi-halaman, dan web kustom modular",
    tags: [
      "Landing Page",
      "Company Profile",
      "Web Custom",
      "UMKM Bandung",
    ],
    sections: [
      {
        heading: "Landing Page untuk promosi satu penawaran utama",
        paragraphs: [
          "Pilih landing page saat Anda menjalankan iklan atau ingin mengarahkan pengunjung dari media sosial langsung ke WhatsApp. Seluruh informasi penting tersusun dalam satu halaman berurutan tanpa menu yang memecah perhatian.",
          "Contoh dari portofolio satustudio.id adalah Abadirent yang dibangun dengan Next.js untuk kebutuhan booking rental mobil langsung ke WhatsApp. Di layanan kami, paket Landing Page tersedia mulai Rp 1.000.000 (Standard), Rp 2.000.000 (Pro), hingga Rp 2.500.000 (Business).",
        ],
      },
      {
        heading: "Company Profile untuk menampilkan kredibilitas multi-halaman",
        paragraphs: [
          "Usaha jasa, penerbit, konsultan, atau klinik di Bandung yang memiliki beberapa layanan dan daftar karya sebaiknya memakai company profile. Setiap layanan mendapat halaman sendiri agar mudah ditemukan lewat pencarian Google dengan kata kunci spesifik.",
          "Contoh penerapannya adalah Penerbit Berkisah yang menggunakan Laravel 12 dan MySQL untuk menampilkan profil perusahaan, katalog buku, dan artikel yang mudah dikelola tim. Kisaran harga awal Company Profile di satustudio.id adalah Rp 2.000.000 (Standard), Rp 2.999.000 (Pro), dan Rp 4.000.000 (Business).",
        ],
      },
      {
        heading: "Website Custom untuk proses bisnis dan transaksi khusus",
        paragraphs: [
          "Jika usaha Anda membutuhkan sistem booking dengan payment gateway, layanan PPOB, integrasi API eksternal, atau pengelolaan internal seperti ERP sederhana, pilih website custom agar alur kerja dibangun sesuai aturan bisnis Anda.",
          "Dua contoh proyek yang pernah kami kerjakan adalah Kayzura Tour and Travel di Bandung (Laravel 13 dan MySQL) serta OrderQu (Python REST API, Laravel 12, dan MySQL). Biaya awal Website Custom di satustudio.id dimulai dari Rp 3.500.000 untuk booking dengan payment gateway, Rp 5.500.000 untuk PPOB, dan Rp 8.000.000 untuk Custom ERP, sudah termasuk domain (.com) serta shared hosting 1 tahun pertama.",
        ],
      },
      {
        heading: "Mulai dari kebutuhan yang paling mendesak",
        paragraphs: [
          "Anda tidak wajib langsung membangun sistem besar di hari pertama. Mulailah dari struktur yang sesuai kesiapan konten dan tim Anda, lalu kembangkan modul tambahan setelah website berjalan dan menerima pengunjung nyata.",
        ],
      },
    ],
  },
];
