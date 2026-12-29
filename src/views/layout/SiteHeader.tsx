"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Inquiry } from "@/models/Inquiry";
import type { ServiceDTO } from "@/models/types";
import { BrandMark } from "@/views/components/BrandMark";

interface SiteHeaderProps {
  brandName: string;
  whatsappNumber: string;
  services: ServiceDTO[];
}

const MEGA_TILE_STYLES = [
  "bg-primary text-canvas hover:bg-primary-dark",
  "bg-ink text-canvas hover:bg-[#242c28]",
  "bg-primary-dark text-canvas hover:bg-[#243b33]",
];

const FEATURED_PORTFOLIO_LINKS = [
  { label: "Abadirent", href: "/karya/abadirent" },
  { label: "Kayzura Tour & Travel", href: "/karya/kayzura-tour-and-travel" },
  { label: "OrderQu", href: "/karya/orderqu" },
  { label: "Penerbit Berkisah", href: "/karya/penerbit-berkisah" },
];

export function SiteHeader({
  brandName,
  whatsappNumber,
  services,
}: SiteHeaderProps) {
  const waHref = Inquiry.buildWhatsAppHref(
    whatsappNumber,
    `Halo ${brandName}, saya ingin konsultasi pembuatan website.`,
  );
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    const handlePointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={`pointer-events-none sticky top-0 z-40 w-full px-3 sm:px-4 ${
        servicesOpen && !scrolled ? "bg-canvas" : ""
      }`}
    >
      <div
        className={`relative z-40 flex h-[76px] items-center justify-center md:h-[84px] ${
          scrolled ? "pt-1" : ""
        }`}
      >
        <div
          className={`pointer-events-auto flex w-full items-center justify-between gap-4 border transition-all duration-200 md:grid md:grid-cols-[1fr_auto_1fr] ${
            scrolled
              ? "h-[58px] max-w-[940px] rounded-full border-divider bg-canvas pl-4 pr-2 shadow-[0_8px_28px_rgba(20,25,23,0.08)] sm:pl-5 sm:pr-2.5 md:h-[62px] md:gap-4 md:pl-5 md:pr-3"
              : "h-full max-w-[1048px] rounded-full border-transparent bg-canvas px-2 md:gap-4"
          }`}
        >
        <Link
          href="/"
          className="inline-flex min-h-[44px] shrink-0 items-center justify-self-start whitespace-nowrap rounded-lg"
          aria-label={`${brandName} beranda`}
        >
          <BrandMark brandName={brandName} size={28} />
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center justify-self-center gap-5 md:flex lg:gap-7"
        >
            <div>
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="layanan-dropdown"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap text-[0.9375rem] font-medium transition hover:text-primary ${
                  servicesOpen ? "text-primary" : "text-ink"
                }`}
              >
                <span>Layanan</span>
                <span
                  aria-hidden="true"
                  className={`inline-block h-1.5 w-1.5 border-b-[1.75px] border-r-[1.75px] border-current transition-transform duration-150 ${
                    servicesOpen
                      ? "-rotate-135 translate-y-0.5"
                      : "rotate-45 -translate-y-0.5"
                  }`}
                />
              </button>
            </div>

            <Link
              href="/karya"
              className="inline-flex min-h-[44px] items-center whitespace-nowrap text-[0.9375rem] font-medium text-ink transition hover:text-primary"
            >
              Karya
            </Link>
            <Link
              href="/#harga"
              className="inline-flex min-h-[44px] items-center whitespace-nowrap text-[0.9375rem] font-medium text-ink transition hover:text-primary"
            >
              Harga
            </Link>
            <Link
              href="/blog"
              className="inline-flex min-h-[44px] items-center whitespace-nowrap text-[0.9375rem] font-medium text-ink transition hover:text-primary"
            >
              Blog
            </Link>
            <Link
              href="/#faq"
              className="inline-flex min-h-[44px] items-center whitespace-nowrap text-[0.9375rem] font-medium text-ink transition hover:text-primary"
            >
              FAQ
            </Link>
        </nav>

        <div className="hidden shrink-0 items-center justify-self-end md:flex">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !min-h-[42px] !px-7 !text-sm"
          >
            Chat Sekarang
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-panel"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-surface-warm px-4 text-sm font-medium text-ink md:hidden"
        >
          {mobileOpen ? "Tutup" : "Menu"}
        </button>
        </div>
      </div>

      {servicesOpen ? (
        <>
          <div
            aria-hidden="true"
            onClick={() => setServicesOpen(false)}
            className={`pointer-events-auto fixed inset-0 z-30 hidden bg-ink/15 md:block ${
              scrolled ? "top-0" : "top-[76px] md:top-[84px]"
            }`}
          />
          <div
            id="layanan-dropdown"
            className={`modal-enter pointer-events-auto z-40 hidden bg-canvas md:block ${
              scrolled
                ? "relative mx-auto mt-1.5 max-w-[940px] rounded-3xl border border-divider shadow-[0_18px_48px_rgba(20,25,23,0.12)]"
                : "absolute inset-x-0 top-full border-b border-divider shadow-[0_18px_44px_rgba(20,25,23,0.08)]"
            }`}
          >
            <div className="mx-auto grid max-w-[820px] grid-cols-1 gap-8 px-6 py-8 md:grid-cols-[1.35fr_0.85fr] md:items-start lg:gap-12 lg:py-10">
              <div className="grid grid-cols-2 gap-3.5">
                {services.map((service, idx) => (
                  <Link
                    key={service.id}
                    href={`/layanan/${service.slug}`}
                    onClick={() => setServicesOpen(false)}
                    className={`group flex min-h-[124px] flex-col justify-end rounded-2xl p-5 transition lg:min-h-[138px] ${
                      MEGA_TILE_STYLES[idx % MEGA_TILE_STYLES.length]
                    }`}
                  >
                    <span className="text-[1.0625rem] font-semibold leading-snug tracking-[-0.02em]">
                      {service.title}
                    </span>
                    <span className="mt-2 inline-flex items-center text-xs font-medium text-canvas/90">
                      Lihat layanan
                      <span
                        aria-hidden="true"
                        className="ml-1.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </span>
                  </Link>
                ))}

                <Link
                  href="/#harga"
                  onClick={() => setServicesOpen(false)}
                  className="group flex min-h-[124px] flex-col justify-end rounded-2xl border border-primary/15 bg-primary-soft p-5 text-primary transition hover:border-primary/35 lg:min-h-[138px]"
                >
                  <span className="text-[1.0625rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
                    Daftar Harga
                  </span>
                  <span className="mt-2 inline-flex items-center text-xs font-medium text-primary">
                    Bandingkan paket
                    <span
                      aria-hidden="true"
                      className="ml-1.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                </Link>
              </div>

              <div className="flex flex-col items-start pt-1">
                <p className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink">
                  Karya Pilihan
                </p>
                <ul className="mt-4 space-y-1">
                  {FEATURED_PORTFOLIO_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setServicesOpen(false)}
                        className="inline-flex min-h-[36px] items-center text-sm text-body transition hover:text-primary"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/karya"
                  onClick={() => setServicesOpen(false)}
                  className="group mt-6 inline-flex min-h-[44px] items-center rounded-full bg-surface-warm px-5 text-sm font-medium text-ink transition hover:bg-primary-soft hover:text-primary"
                >
                  Lihat Semua Karya
                  <span
                    aria-hidden="true"
                    className="ml-2 transition-transform duration-150 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </>
      ) : null}

      {mobileOpen ? (
        <div
          id="mobile-nav-panel"
          className={`pointer-events-auto absolute inset-x-3 top-full z-40 border border-divider bg-canvas shadow-[0_12px_32px_rgba(20,25,23,0.1)] md:hidden ${
            scrolled ? "mt-1 rounded-2xl" : "rounded-2xl"
          }`}
        >
          <nav
            aria-label="Navigasi mobile"
            className="studio-container flex flex-col gap-1 py-4"
          >
            <p className="px-2 pt-1 text-xs font-medium text-muted">Layanan</p>
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/layanan/${service.slug}`}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-2 text-base font-medium text-ink hover:bg-surface"
              >
                {service.title}
              </Link>
            ))}
            <div className="my-2 border-t border-divider" />
            <Link
              href="/karya"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-lg px-2 text-base font-medium text-ink hover:bg-surface"
            >
              Karya
            </Link>
            <Link
              href="/#harga"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-lg px-2 text-base font-medium text-ink hover:bg-surface"
            >
              Harga
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-lg px-2 text-base font-medium text-ink hover:bg-surface"
            >
              Blog
            </Link>
            <Link
              href="/#faq"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-lg px-2 text-base font-medium text-ink hover:bg-surface"
            >
              FAQ
            </Link>
            <div className="mt-3 flex flex-col gap-2.5 pb-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full"
              >
                Chat Sekarang
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
