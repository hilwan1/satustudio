"use client";

import { useState } from "react";
import type { FaqItemDTO } from "@/models/types";

interface FaqSectionProps {
  faqs: FaqItemDTO[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-divider bg-canvas py-16 sm:py-24"
    >
      <div className="studio-container grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <h2
            id="faq-heading"
            className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.035em] text-ink"
          >
            Pertanyaan yang
            <br />
            sering diajukan
          </h2>
        </div>

        <div className="divide-y divide-divider border-b border-divider">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            return (
              <div key={faq.id} className="py-1">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex min-h-[56px] w-full items-start gap-5 py-4 text-left"
                  >
                    <span
                      aria-hidden="true"
                      className="relative mt-2 inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center text-primary"
                    >
                      <span className="h-[2px] w-3.5 rounded-sm bg-current transition-transform duration-200" />
                      <span
                        className={`absolute h-3.5 w-[2px] rounded-sm bg-current transition-transform duration-200 ${
                          isOpen ? "scale-y-0 rotate-90" : "scale-y-100"
                        }`}
                      />
                    </span>
                    <span className="text-[1.0625rem] font-medium leading-[1.4] tracking-[-0.015em] text-ink sm:text-[1.1875rem]">
                      {faq.question}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  data-open={isOpen}
                  className="faq-grid"
                >
                  <div>
                    <p className="pb-5 pl-9 pr-2 text-[0.9375rem] leading-[1.65] text-body sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
