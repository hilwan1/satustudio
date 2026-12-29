import Link from "next/link";
import type { ServiceDTO, StudioProfileDTO } from "@/models/types";
import { BrandMark } from "@/views/components/BrandMark";
import { WhatsAppWidget } from "@/views/components/WhatsAppWidget";

interface SiteFooterProps {
  profile: StudioProfileDTO;
  services: ServiceDTO[];
}

export function SiteFooter({ profile, services }: SiteFooterProps) {
  return (
    <>
      <footer className="overflow-hidden border-t border-divider bg-canvas">
        <div className="studio-container flex flex-col gap-10 pb-10 pt-14 md:flex-row md:items-start md:justify-between md:pb-8 md:pt-16">
        <div className="max-w-xs">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-lg"
          >
            <BrandMark brandName={profile.brandName} size={24} />
          </Link>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {profile.locationLabel}
          </p>
        </div>

        <nav
          aria-label="Navigasi footer"
          className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-14"
        >
          <div>
            <h2 className="text-[13px] font-semibold tracking-normal text-ink">
              Layanan
            </h2>
            <ul className="mt-3 space-y-2 text-[13px] text-muted">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/layanan/${service.slug}`}
                    className="inline-flex min-h-[32px] items-center transition hover:text-ink"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[13px] font-semibold tracking-normal text-ink">
              Studio
            </h2>
            <ul className="mt-3 space-y-2 text-[13px] text-muted">
              <li>
                <Link
                  href="/karya"
                  className="inline-flex min-h-[32px] items-center transition hover:text-ink"
                >
                  Arsip Karya
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="inline-flex min-h-[32px] items-center transition hover:text-ink"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/#alur"
                  className="inline-flex min-h-[32px] items-center transition hover:text-ink"
                >
                  Alur Kerja
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="inline-flex min-h-[32px] items-center transition hover:text-ink"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[13px] font-semibold tracking-normal text-ink">
              Informasi
            </h2>
            <ul className="mt-3 space-y-2 text-[13px] text-muted">
              <li>
                <a
                  href={`mailto:${profile.contactEmail}`}
                  className="inline-flex min-h-[32px] items-center transition hover:text-ink"
                >
                  {profile.contactEmail}
                </a>
              </li>
              <li>
                <Link
                  href="/kebijakan-privasi"
                  className="inline-flex min-h-[32px] items-center transition hover:text-ink"
                >
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link
                  href="/ketentuan-layanan"
                  className="inline-flex min-h-[32px] items-center transition hover:text-ink"
                >
                  Ketentuan Layanan
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <div className="flex flex-col items-start gap-3 text-left">
          <ul
            aria-label="Media sosial"
            className="flex flex-col items-start gap-2"
          >
            {profile.socialLinks.map((social) => {
              const isTikTok = social.label.toLowerCase().includes("tiktok");
              return (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex min-h-[32px] items-center gap-2 rounded-md text-xs font-medium text-muted transition hover:text-ink"
                  >
                    {isTikTok ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0"
                      >
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0"
                      >
                        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                      </svg>
                    )}
                    <span>{social.label.split(" ").slice(1).join(" ")}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="pt-1 text-xs text-muted">© 2026 {profile.brandName}</p>
        </div>
      </div>

        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden pt-2"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,1) 15%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,1) 15%, rgba(0,0,0,0) 100%)",
          }}
        >
          <svg
            viewBox="0 0 1000 122"
            className="block h-auto w-full"
            role="presentation"
          >
            <text
              x="500"
              y="116"
              textAnchor="middle"
              textLength="1012"
              lengthAdjust="spacing"
              className="font-sans font-bold"
              fontSize="146"
              fill="rgba(20, 25, 23, 0.055)"
              stroke="rgba(20, 25, 23, 0.06)"
              strokeWidth="1.2"
            >
              SATUSTUDIO
            </text>
          </svg>
        </div>
      </footer>
      <WhatsAppWidget
        brandName={profile.brandName}
        phoneNumber={profile.whatsappNumber}
        services={services}
      />
    </>
  );
}
