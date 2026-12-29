import type { Metadata } from "next";
import { siteController } from "@/controllers/SiteController";
import { JsonLdScript } from "@/views/components/JsonLdScript";
import { SiteFooter } from "@/views/layout/SiteFooter";
import { SiteHeader } from "@/views/layout/SiteHeader";
import { BlogSection } from "@/views/sections/BlogSection";
import { ClosingCtaSection } from "@/views/sections/ClosingCtaSection";

export const metadata: Metadata = siteController.seo.buildPageMetadata({
  title: "Blog",
  description:
    "Artikel dan panduan praktis seputar jasa pembuatan website, SEO lokal, landing page, company profile, dan sistem web kustom di Bandung.",
  path: "/blog",
});

export default function BlogPage() {
  const vm = siteController.getBlogListViewModel();

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <JsonLdScript data={vm.jsonLd} />
      <SiteHeader
        brandName={vm.profile.brandName}
        whatsappNumber={vm.profile.whatsappNumber}
        services={vm.services}
      />
      <main id="konten-utama" className="flex-1">
        <BlogSection posts={vm.posts} headingAs="h1" showAll />
        <ClosingCtaSection profile={vm.profile} />
      </main>
      <SiteFooter profile={vm.profile} services={vm.services} />
    </div>
  );
}
