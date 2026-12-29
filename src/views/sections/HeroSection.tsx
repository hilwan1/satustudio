import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { StudioProfileDTO } from "@/models/types";
import { TechStackFloat } from "@/views/components/TechStackFloat";

interface HeroSectionProps {
  profile: StudioProfileDTO;
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-canvas py-14 sm:py-20 lg:py-24 xl:py-28 2xl:py-36"
    >
      <div className="pointer-events-none absolute -left-[70px] top-1/2 hidden -translate-y-1/2 lg:block xl:-left-[84px] 2xl:-left-[60px]">
        <Image
          src="/img/kiri.png"
          alt=""
          width={560}
          height={560}
          sizes="(min-width: 1536px) 560px, (min-width: 1280px) 490px, 320px"
          priority
          aria-hidden="true"
          style={
            {
              "--float-base": "0px",
              "--float-duration": "5.4s",
              "--float-delay": "0s",
            } as CSSProperties
          }
          className="tech-float h-auto w-[320px] select-none object-contain xl:w-[490px] 2xl:w-[560px]"
        />
      </div>

      <div className="pointer-events-none absolute -right-[70px] top-1/2 hidden -translate-y-1/2 lg:block xl:-right-[84px] 2xl:-right-[60px]">
        <Image
          src="/img/kanan.png"
          alt=""
          width={560}
          height={560}
          sizes="(min-width: 1536px) 560px, (min-width: 1280px) 490px, 320px"
          priority
          aria-hidden="true"
          style={
            {
              "--float-base": "0px",
              "--float-duration": "5.8s",
              "--float-delay": "0.6s",
            } as CSSProperties
          }
          className="tech-float h-auto w-[320px] select-none object-contain xl:w-[490px] 2xl:w-[560px]"
        />
      </div>

      <div className="studio-container relative z-10 flex flex-col items-center text-center">
        <h1
          id="hero-heading"
          className="max-w-[540px] text-[clamp(2.25rem,4.2vw,3.45rem)] font-medium leading-[1.06] tracking-[-0.04em] text-ink lg:max-w-[460px] xl:max-w-[520px] 2xl:max-w-[580px]"
        >
          Website bisnis rapi, cepat, dan siap ditemukan.
        </h1>

        <p className="mt-5 max-w-[460px] text-[1.0625rem] leading-[1.6] text-body sm:text-[1.125rem] lg:max-w-[430px] xl:max-w-[480px]">
          {profile.brandName} merancang landing page, company profile, dan web
          kustom dengan Next.js agar ringan di ponsel dan terstruktur untuk SEO.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#konsultasi" className="btn-primary">
            Diskusikan Proyek
          </a>
          <Link href="/karya" className="btn-secondary">
            Lihat Portofolio
          </Link>
        </div>

        <TechStackFloat />
      </div>
    </section>
  );
}
