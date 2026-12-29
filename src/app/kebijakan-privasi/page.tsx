import type { Metadata } from "next";
import Link from "next/link";
import { siteController } from "@/controllers/SiteController";
import { SiteFooter } from "@/views/layout/SiteFooter";
import { SiteHeader } from "@/views/layout/SiteHeader";

export const metadata: Metadata = siteController.seo.buildPageMetadata({
  title: "Kebijakan Privasi",
  description:
    "Penjelasan ringkas mengenai pengelolaan data pada situs satustudio.id dan formulir brief proyek.",
  path: "/kebijakan-privasi",
});

export default function KebijakanPrivasiPage() {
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
          Kebijakan Privasi
        </h1>
        <p className="mt-2 text-sm text-muted">Pembaruan terakhir: 2026</p>

        <div className="mt-8 space-y-6 text-[0.9375rem] leading-[1.7] text-body sm:text-base">
          <section>
            <h2 className="text-lg font-semibold text-ink">
              Data yang Dikirim Lewat Formulir Brief
            </h2>
            <p className="mt-2">
              Saat Anda mengisi formulir konsultasi di {profile.brandName}, data
              nama, email, layanan pilihan, dan ringkasan kebutuhan hanya
              diproses sementara untuk validasi dan penyusunan draf brief yang
              bisa Anda salin atau teruskan lewat WhatsApp resmi kami. Situs ini
              belum menyimpan isian tersebut ke database permanen.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-ink">Cookie & Pelacakan</h2>
            <p className="mt-2">
              Versi awal situs ini tidak memasang skrip pelacak iklan pihak
              ketiga. Jika analitik ditambahkan di masa mendatang, halaman ini
              akan diperbarui sebelum diaktifkan.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-ink">Kontak</h2>
            <p className="mt-2">
              Untuk pertanyaan mengenai data atau kolaborasi, hubungi{" "}
              <a
                href={`mailto:${profile.contactEmail}`}
                className="font-medium text-primary underline underline-offset-4"
              >
                {profile.contactEmail}
              </a>
              .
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
