import type { Metadata } from "next";
import { siteController } from "@/controllers/SiteController";
import { SiteFooter } from "@/views/layout/SiteFooter";
import { SiteHeader } from "@/views/layout/SiteHeader";
import { ClosingCtaSection } from "@/views/sections/ClosingCtaSection";
import { PortfolioSection } from "@/views/sections/PortfolioSection";

export const metadata: Metadata = siteController.seo.buildPageMetadata({
  title: "Arsip Karya",
  description:
    "Daftar proyek website yang telah dibangun satustudio.id: Abadirent, Kayzura Tour and Travel, OrderQu, dan Penerbit Berkisah.",
  path: "/karya",
});

export default function KaryaPage() {
  const vm = siteController.getPortfolioViewModel();
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <SiteHeader
        brandName={vm.profile.brandName}
        whatsappNumber={vm.profile.whatsappNumber}
        services={vm.services}
      />
      <main id="konten-utama" className="flex-1">
        <PortfolioSection
          projects={vm.projects}
          showFullHeader
          headingAs="h1"
        />
        <ClosingCtaSection profile={vm.profile} />
      </main>
      <SiteFooter profile={vm.profile} services={vm.services} />
    </div>
  );
}
