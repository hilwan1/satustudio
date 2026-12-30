import { Testimonials } from "@/components/ui/unique-testimonial";
import { siteController } from "@/controllers/SiteController";
import { JsonLdScript } from "@/views/components/JsonLdScript";
import { StudioHighlightToast } from "@/views/components/StudioHighlightToast";
import { SiteFooter } from "@/views/layout/SiteFooter";
import { SiteHeader } from "@/views/layout/SiteHeader";
import { BlogSection } from "@/views/sections/BlogSection";
import { ClosingCtaSection } from "@/views/sections/ClosingCtaSection";
import { FaqSection } from "@/views/sections/FaqSection";
import { HeroSection } from "@/views/sections/HeroSection";
import { InquirySection } from "@/views/sections/InquirySection";
import { PillarsSection } from "@/views/sections/PillarsSection";
import { PortfolioSection } from "@/views/sections/PortfolioSection";
import { PricingSection } from "@/views/sections/PricingSection";
import { WhyChooseSection } from "@/views/sections/WhyChooseSection";

export default function HomePage() {
  const vm = siteController.getHomeViewModel();

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <JsonLdScript data={vm.jsonLd} />
      <SiteHeader
        brandName={vm.profile.brandName}
        whatsappNumber={vm.profile.whatsappNumber}
        services={vm.services}
      />
      <main id="konten-utama" className="flex-1">
        <HeroSection profile={vm.profile} />
        <PillarsSection services={vm.services} workflow={vm.workflow} />
        <WhyChooseSection profile={vm.profile} />
        <Testimonials projects={vm.projects} />
        <PortfolioSection projects={vm.projects} limit={4} />
        <PricingSection profile={vm.profile} plans={vm.pricing} />
        <FaqSection faqs={vm.faqs} />
        <BlogSection posts={vm.blogPosts} limit={2} />
        <InquirySection profile={vm.profile} services={vm.services} />
        <ClosingCtaSection profile={vm.profile} />
      </main>
      <SiteFooter profile={vm.profile} services={vm.services} />
      <StudioHighlightToast projects={vm.projects} />
    </div>
  );
}
