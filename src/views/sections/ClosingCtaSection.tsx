import type { CSSProperties } from "react";
import Image from "next/image";
import type { StudioProfileDTO } from "@/models/types";

interface ClosingCtaSectionProps {
  profile: StudioProfileDTO;
}

export function ClosingCtaSection({ profile }: ClosingCtaSectionProps) {
  return (
    <section
      aria-labelledby="closing-heading"
      className="border-t border-divider bg-canvas py-14 sm:py-16 lg:py-20"
    >
      <div className="studio-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center md:gap-10">
        <div className="max-w-lg">
          <h2
            id="closing-heading"
            className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.035em] text-ink"
          >
            Bangun bersama {profile.brandName}
          </h2>
          <p className="mt-3.5 text-base leading-[1.6] text-body sm:text-[1.0625rem]">
            Cocok untuk Anda yang menginginkan website rapi, ringan di ponsel,
            serta kode bersih yang siap tumbuh bersama bisnis.
          </p>
          <a
            href="#konsultasi"
            className="mt-5 inline-flex min-h-[44px] items-center text-[0.9375rem] font-medium text-primary underline-offset-4 hover:underline"
          >
            Isi brief proyek sekarang
            <span aria-hidden="true" className="ml-1.5">
              →
            </span>
          </a>
        </div>

        <Image
          src="/img/kiri.png"
          alt=""
          width={380}
          height={380}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 320px, 250px"
          aria-hidden="true"
          style={
            {
              "--float-base": "0px",
              "--float-duration": "5.2s",
              "--float-delay": "0.3s",
            } as CSSProperties
          }
          className="tech-float h-auto w-[250px] shrink-0 select-none object-contain sm:w-[320px] lg:w-[380px]"
        />
      </div>
    </section>
  );
}
