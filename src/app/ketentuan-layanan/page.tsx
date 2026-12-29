import type { Metadata } from "next";
import Link from "next/link";
import { siteController } from "@/controllers/SiteController";
import { SiteFooter } from "@/views/layout/SiteFooter";
import { SiteHeader } from "@/views/layout/SiteHeader";

export const metadata: Metadata = siteController.seo.buildPageMetadata({
  title: "Ketentuan Layanan",
  description:
    "Ketentuan dasar kerja sama, hak cipta kode, dan penggunaan informasi di situs satustudio.id.",
  path: "/ketentuan-layanan",
});

export default function KetentuanLayananPage() {
  const { profile, services } = siteController.getPortfolioViewModel();
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <SiteHeader
        brandName={profile.brandName}
        whatsappNumber={profile.whatsappNumber}
        services={services}
      />
      <main id="konten-utama" className="studio-container max-w-3xl flex-1 py-14 sm:py-20">
        <p className="text-sm font-medium text-primary">Dokumen</p>
        <h1 className="mt-2 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
          Ketentuan Layanan
        </h1>
        <p className="mt-2 text-sm text-muted">Pembaruan terakhir: 2026</p>

        <div className="mt-8 space-y-6 text-[0.9375rem] leading-[1.7] text-body sm:text-base">
          <section>
            <h2 className="text-lg font-semibold text-ink">
              Cakupan Informasi Situs
            </h2>
            <p className="mt-2">
              Halaman ini menyajikan gambaran layanan dan contoh konsep
              portofolio {profile.brandName}. Rincian biaya, jadwal, jumlah
              revisi, dan perjanjian kerja ditetapkan secara tertulis untuk
              setiap proyek sebelum pengerjaan dimulai.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-ink">
              Kepemilikan Hasil Kerja
            </h2>
            <p className="mt-2">
              Setelah seluruh tahap proyek diselesaikan sesuai kesepakatan,
              source code dan aset hasil pekerjaan khusus untuk klien diserahkan
              sepenuhnya kepada klien.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-ink">
              Hak Kekayaan Intelektual Portofolio
            </h2>
            <p className="mt-2">
              Tangkapan layar dan nama proyek pada halaman portofolio ditampilkan
              sebagai dokumentasi hasil pekerjaan. Merek dagang masing-masing
              proyek tetap menjadi milik pemilik resminya.
            </p>
          </section>
        </div>

        <Link href="/" className="btn-secondary mt-10">
          Kembali ke Beranda
        </Link>
      </main>
      <SiteFooter profile={profile} services={services} />
    </div>
  );
}
