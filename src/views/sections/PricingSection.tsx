"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Inquiry } from "@/models/Inquiry";
import type {
  PricingCategory,
  PricingPlanDTO,
  StudioProfileDTO,
} from "@/models/types";

interface PricingSectionProps {
  profile: StudioProfileDTO;
  plans: PricingPlanDTO[];
}

const CATEGORIES: Array<{ id: PricingCategory; label: string }> = [
  { id: "landing-page", label: "Landing Page" },
  { id: "company-profile", label: "Company Profile" },
  { id: "web-kustom", label: "Website Custom" },
];

export function PricingSection({ profile, plans }: PricingSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<PricingCategory>("landing-page");

  const visiblePlans = plans.filter((plan) => plan.category === activeCategory);

  return (
    <section
      id="harga"
      aria-labelledby="pricing-heading"
      className="border-t border-divider bg-canvas py-16 sm:py-24"
    >
      <div className="studio-container">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="pricing-heading"
            className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.035em] text-ink"
          >
            Daftar Harga Layanan
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">
            Pilih kategori layanan untuk melihat kisaran biaya awal. Harga akhir
            disesuaikan dengan cakupan fitur yang disepakati.
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center gap-2.5">
          <div
            role="tablist"
            aria-label="Pilih kategori harga layanan"
            className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-divider bg-surface-warm p-1 sm:rounded-full"
          >
            {CATEGORIES.map((category) => {
              const isActive = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    "min-h-[40px] cursor-pointer rounded-full px-3 text-xs font-medium whitespace-nowrap transition-all duration-200 sm:px-5 sm:text-sm",
                    isActive
                      ? "bg-canvas text-primary shadow-[0_2px_10px_rgba(20,25,23,0.08)]"
                      : "text-body hover:text-ink",
                  )}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-muted">
            Tekan tab kategori untuk membandingkan paket
          </p>
        </div>

        <div
          key={activeCategory}
          className="reveal-panel mt-10 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3 lg:gap-6"
        >
          {visiblePlans.map((plan) => {
            const waHref = Inquiry.buildWhatsAppHref(
              profile.whatsappNumber,
              `Halo ${profile.brandName}, saya tertarik dengan paket ${plan.categoryLabel} - ${plan.name} (mulai Rp ${plan.priceLabel}).`,
            );

            return (
              <article
                key={plan.id}
                className={cn(
                  "flex flex-col rounded-2xl border p-6 transition-all duration-200 sm:p-7",
                  plan.highlighted
                    ? "border-primary bg-canvas shadow-[0_12px_34px_rgba(62,98,86,0.12)] lg:-mt-1.5 lg:mb-[-6px] lg:pt-[34px]"
                    : "border-divider bg-surface hover:border-primary/35",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold tracking-[-0.015em] text-ink">
                    {plan.name}
                  </h3>
                  {plan.badgeLabel ? (
                    <span className="shrink-0 rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-primary">
                      {plan.badgeLabel}
                    </span>
                  ) : null}
                </div>

                <p className="mt-2 text-sm leading-relaxed text-body lg:min-h-[68px]">
                  {plan.subtitle}
                </p>

                <div className="mt-6">
                  <p className="text-xs font-medium text-muted uppercase tracking-[0.06em]">
                    {plan.unitLabel}
                  </p>
                  <p className="mt-1 flex items-baseline gap-1 text-ink">
                    <span className="text-sm font-medium text-muted">Rp</span>
                    <span className="text-[clamp(1.85rem,3vw,2.35rem)] font-semibold leading-none tracking-[-0.03em]">
                      {plan.priceLabel}
                    </span>
                  </p>
                </div>

                <div className="my-6 border-t border-divider" />

                <ul className="flex-1 space-y-3">
                  {plan.features.map((feature) => {
                    const excluded = feature.startsWith("Belum termasuk");
                    return (
                      <li
                        key={feature}
                        className={cn(
                          "flex items-start gap-2.5 text-sm leading-relaxed",
                          excluded ? "text-muted" : "text-body",
                        )}
                      >
                        {excluded ? (
                          <span
                            aria-hidden="true"
                            className="mt-3 inline-block h-[1.5px] w-3 shrink-0 bg-muted"
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            className={cn(
                              "mt-1.5 inline-block h-2 w-3.5 shrink-0 -rotate-45 border-b-2 border-l-2",
                              plan.highlighted
                                ? "border-primary"
                                : "border-ink/70",
                            )}
                          />
                        )}
                        <span>{feature}</span>
                      </li>
                    );
                  })}
                </ul>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "mt-8 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg px-4 text-sm font-medium transition",
                    plan.highlighted
                      ? "bg-primary text-canvas hover:bg-primary-dark"
                      : "border border-border-control bg-canvas text-ink hover:border-primary hover:text-primary",
                  )}
                >
                  {plan.ctaLabel}
                </a>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs leading-relaxed text-muted">
          Catatan: biaya di atas merupakan harga awal (estimasi start from).
          Paket Standard belum termasuk domain (.com) dan shared hosting. Pada
          paket Pro, Business, dan Website Custom, domain (.com) serta shared
          hosting berlaku untuk 1 tahun pertama (perpanjangan tahun berikutnya
          ditanggung klien). *Jika proyek Website Custom membutuhkan VPS,
          tersedia dana tambah setara nilai shared hosting sebesar Rp 450.000.
        </p>
      </div>
    </section>
  );
}
