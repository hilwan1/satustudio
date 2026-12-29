import Link from "next/link";
import { siteController } from "@/controllers/SiteController";
import { SiteFooter } from "@/views/layout/SiteFooter";
import { SiteHeader } from "@/views/layout/SiteHeader";

export default function NotFound() {
  const { profile, services } = siteController.getPortfolioViewModel();
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader
        brandName={profile.brandName}
        whatsappNumber={profile.whatsappNumber}
        services={services}
      />
      <main
        id="konten-utama"
        className="studio-container flex flex-1 flex-col items-start justify-center py-24"
      >
        <p className="text-sm font-medium text-primary">Halaman tidak ditemukan</p>
        <h1 className="mt-3 text-4xl font-medium leading-tight sm:text-5xl">
          Alamat yang Anda buka belum tersedia.
        </h1>
        <p className="mt-4 max-w-xl text-base text-body sm:text-lg">
          Periksa kembali penulisan tautan atau kembali ke halaman utama untuk
          melihat layanan dan karya satustudio.id.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">
            Kembali ke Beranda
          </Link>
          <Link href="/karya" className="btn-secondary">
            Buka Arsip Karya
          </Link>
        </div>
      </main>
      <SiteFooter profile={profile} services={services} />
    </div>
  );
}
