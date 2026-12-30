"use client";

import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import type { ServiceDTO, WorkflowStageDTO } from "@/models/types";

interface PillarsSectionProps {
  services: ServiceDTO[];
  workflow: WorkflowStageDTO[];
}

const MVC_LAYERS = ["Model", "Repository", "Controller", "View"];

// Per-card motion is explicitly requested by the owner; manual clicks pause auto-cycling.
export function PillarsSection({ services, workflow }: PillarsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0);
  const [serviceAuto, setServiceAuto] = useState(true);

  const [selectedStageIdx, setSelectedStageIdx] = useState(0);
  const [stageAuto, setStageAuto] = useState(true);

  const [viewportMode, setViewportMode] = useState<"mobile" | "desktop">(
    "desktop",
  );
  const [viewportAuto, setViewportAuto] = useState(true);

  const [seoHighlight, setSeoHighlight] = useState(0);
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const timers: number[] = [];

    if (serviceAuto && services.length > 1) {
      timers.push(
        window.setInterval(() => {
          setSelectedServiceIdx((prev) => (prev + 1) % services.length);
        }, 3200),
      );
    }
    if (stageAuto && workflow.length > 1) {
      timers.push(
        window.setInterval(() => {
          setSelectedStageIdx((prev) => (prev + 1) % workflow.length);
        }, 2400),
      );
    }
    if (viewportAuto) {
      timers.push(
        window.setInterval(() => {
          setViewportMode((prev) => (prev === "desktop" ? "mobile" : "desktop"));
        }, 2800),
      );
    }
    timers.push(
      window.setInterval(() => {
        setSeoHighlight((prev) => (prev + 1) % 2);
      }, 2200),
    );
    timers.push(
      window.setInterval(() => {
        setActiveLayerIdx((prev) => (prev + 1) % MVC_LAYERS.length);
      }, 1600),
    );

    return () => {
      for (const id of timers) {
        window.clearInterval(id);
      }
    };
  }, [inView, serviceAuto, stageAuto, viewportAuto, services.length, workflow.length]);

  const activeService = services[selectedServiceIdx] ?? services[0];
  const activeStage = workflow[selectedStageIdx] ?? workflow[0];

  return (
    <section
      ref={sectionRef}
      data-in-view={inView}
      id="layanan"
      aria-labelledby="pillars-heading"
      className="bg-canvas py-12 sm:py-16 lg:py-20"
    >
      <div className="studio-container">
        <h2
          id="pillars-heading"
          className="text-center text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.035em] text-ink"
        >
          Fondasi web yang jelas dari awal.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          <article
            style={{ transitionDelay: "0ms" }}
            className="why-card flex flex-col justify-between overflow-hidden rounded-xl bg-surface p-5 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(20,25,23,0.06)] sm:p-6 lg:row-span-2"
          >
            <div className="rounded-xl bg-ink p-4 text-canvas shadow-[0_8px_24px_rgba(20,25,23,0.12)]">
              <div
                className="space-y-2"
                role="tablist"
                aria-label="Pilih layanan utama"
              >
                {services.map((service, idx) => {
                  const isActive = idx === selectedServiceIdx;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setServiceAuto(false);
                        setSelectedServiceIdx(idx);
                      }}
                      className={`flex min-h-[52px] w-full flex-col items-start rounded-lg px-3.5 py-2.5 text-left transition-all duration-300 ${
                        isActive
                          ? "translate-x-0.5 bg-primary text-canvas shadow-[0_4px_14px_rgba(62,98,86,0.35)]"
                          : "bg-canvas/10 text-canvas/90 hover:bg-canvas/15"
                      }`}
                    >
                      <span className="text-sm font-semibold">
                        {service.title}
                      </span>
                      <span className="mt-0.5 text-xs text-canvas/85">
                        {service.idealFor.split(",")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {activeService ? (
                <div
                  key={activeService.id}
                  className="reveal-panel mt-4 min-h-[106px] border-t border-canvas/15 pt-3.5"
                >
                  <p className="text-xs leading-relaxed text-canvas/90">
                    {activeService.summary}
                  </p>
                  <Link
                    href={`/layanan/${activeService.slug}`}
                    className="mt-3 inline-flex min-h-[36px] items-center text-xs font-medium text-canvas underline underline-offset-4 hover:text-primary-soft"
                  >
                    Lihat rincian {activeService.title}
                  </Link>
                </div>
              ) : null}
            </div>

            <div className="mt-6">
              <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink">
                Fokus sesuai kebutuhan
              </h3>
              <p className="mt-1 text-[0.9375rem] leading-[1.5] text-body">
                Pilih bentuk website yang paling dekat dengan tujuan usaha Anda.
              </p>
            </div>
          </article>

          <article
            style={{ transitionDelay: "70ms" }}
            className="why-card flex flex-col justify-between overflow-hidden rounded-xl bg-surface p-5 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(20,25,23,0.06)] sm:p-6"
          >
            <div className="flex flex-1 items-center justify-center py-4">
              <div
                style={
                  {
                    "--float-base": "0px",
                    "--float-duration": "4.6s",
                    "--float-delay": "0.15s",
                  } as CSSProperties
                }
                className="tech-float w-full rounded-xl border border-divider bg-canvas p-4 shadow-[0_6px_18px_rgba(20,25,23,0.05)]"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-300 ${
                      seoHighlight === 0
                        ? "bg-primary text-canvas"
                        : "border border-divider bg-surface text-ink"
                    }`}
                  >
                    Sitemap Aktif
                  </span>
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-300 ${
                      seoHighlight === 1
                        ? "bg-primary text-canvas"
                        : "border border-divider bg-surface text-ink"
                    }`}
                  >
                    JSON-LD
                  </span>
                </div>
                <div className="mt-3 space-y-1.5 border-t border-divider pt-3 text-xs text-muted">
                  <div
                    className={`flex items-center justify-between rounded-md px-2 py-1 transition-colors duration-300 ${
                      seoHighlight === 0 ? "bg-primary-soft/70" : ""
                    }`}
                  >
                    <span>Canonical URL</span>
                    <span className="font-medium text-primary">Otomatis</span>
                  </div>
                  <div
                    className={`flex items-center justify-between rounded-md px-2 py-1 transition-colors duration-300 ${
                      seoHighlight === 1 ? "bg-primary-soft/70" : ""
                    }`}
                  >
                    <span>Robots & OG</span>
                    <span className="font-medium text-primary">Siap</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink">
                Siap diindeks
              </h3>
              <p className="mt-1 text-[0.9375rem] leading-[1.5] text-body">
                Metadata, canonical URL, dan structured data dirakit otomatis di
                setiap halaman.
              </p>
            </div>
          </article>

          <article
            id="alur"
            style={{ transitionDelay: "140ms" }}
            className="why-card flex flex-col justify-between overflow-hidden rounded-xl bg-surface p-5 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(20,25,23,0.06)] sm:p-6"
          >
            <div className="rounded-xl border border-divider bg-canvas p-3.5 shadow-[0_4px_14px_rgba(20,25,23,0.04)]">
              <div className="space-y-1.5">
                {workflow.map((stage, idx) => {
                  const active = idx === selectedStageIdx;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => {
                        setStageAuto(false);
                        setSelectedStageIdx(idx);
                      }}
                      className={`flex min-h-[34px] w-full items-center justify-between rounded-md px-2.5 py-1 text-left text-xs transition-all duration-300 ${
                        active
                          ? "translate-x-0.5 bg-primary-soft font-semibold text-primary"
                          : "text-body hover:bg-surface"
                      }`}
                    >
                      <span>{stage.label}</span>
                      <span className="text-[11px]">{stage.status}</span>
                    </button>
                  );
                })}
              </div>
              {activeStage ? (
                <p
                  key={activeStage.id}
                  className="reveal-panel mt-2.5 min-h-[44px] border-t border-divider pt-2 text-xs leading-snug text-muted"
                >
                  {activeStage.detail}
                </p>
              ) : null}
            </div>
            <div className="mt-5">
              <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink">
                Alur kerja bertahap
              </h3>
              <p className="mt-1 text-[0.9375rem] leading-[1.5] text-body">
                Klik setiap tahap untuk melihat urutan pengerjaan hingga serah
                terima.
              </p>
            </div>
          </article>

          <article
            style={{ transitionDelay: "210ms" }}
            className="why-card flex flex-col justify-between overflow-hidden rounded-xl bg-surface p-5 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(20,25,23,0.06)] sm:p-6"
          >
            <div className="flex flex-col items-center justify-center gap-3 py-2">
              <div className="inline-flex rounded-full border border-divider bg-canvas p-1">
                <button
                  type="button"
                  onClick={() => {
                    setViewportAuto(false);
                    setViewportMode("desktop");
                  }}
                  aria-pressed={viewportMode === "desktop"}
                  className={`min-h-[36px] rounded-full px-3.5 text-xs font-medium transition-colors duration-200 ${
                    viewportMode === "desktop"
                      ? "bg-primary text-canvas"
                      : "text-body hover:text-ink"
                  }`}
                >
                  Desktop
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewportAuto(false);
                    setViewportMode("mobile");
                  }}
                  aria-pressed={viewportMode === "mobile"}
                  className={`min-h-[36px] rounded-full px-3.5 text-xs font-medium transition-colors duration-200 ${
                    viewportMode === "mobile"
                      ? "bg-primary text-canvas"
                      : "text-body hover:text-ink"
                  }`}
                >
                  Mobile
                </button>
              </div>

              <div className="flex h-[118px] w-full items-center justify-center">
                <div
                  className={`rounded-lg border border-divider bg-canvas p-3 shadow-[0_6px_16px_rgba(20,25,23,0.06)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    viewportMode === "desktop" ? "w-full max-w-[230px]" : "w-[116px]"
                  }`}
                >
                  <div className="h-2 w-12 rounded bg-primary transition-all duration-300" />
                  <div
                    className={`mt-2.5 grid gap-1.5 transition-all duration-500 ${
                      viewportMode === "desktop" ? "grid-cols-3" : "grid-cols-1"
                    }`}
                  >
                    <div className="h-5 rounded bg-surface-warm transition-all duration-300" />
                    <div className="h-5 rounded bg-surface-warm transition-all duration-300" />
                    <div className="h-5 rounded bg-surface-warm transition-all duration-300" />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink">
                Responsif nyata
              </h3>
              <p className="mt-1 text-[0.9375rem] leading-[1.5] text-body">
                Tata letak berubah mengikuti lebar layar, bukan sekadar
                diperkecil.
              </p>
            </div>
          </article>

          <article
            style={{ transitionDelay: "280ms" }}
            className="why-card flex flex-col justify-between overflow-hidden rounded-xl bg-surface p-5 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(20,25,23,0.06)] sm:p-6"
          >
            <div className="grid grid-cols-2 gap-2.5 py-3">
              {MVC_LAYERS.map((layer, idx) => {
                const active = idx === activeLayerIdx;
                return (
                  <button
                    key={layer}
                    type="button"
                    onClick={() => setActiveLayerIdx(idx)}
                    aria-pressed={active}
                    className={`rounded-lg border px-3 py-2.5 text-center text-xs font-medium transition-all duration-300 ${
                      active
                        ? "scale-[1.03] border-primary bg-primary text-canvas shadow-[0_6px_16px_rgba(62,98,86,0.24)]"
                        : "border-divider bg-canvas text-ink hover:border-primary/40"
                    }`}
                  >
                    {layer}
                  </button>
                );
              })}
            </div>
            <div className="mt-4">
              <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink">
                Kode rapi OOP & MVC
              </h3>
              <p className="mt-1 text-[0.9375rem] leading-[1.5] text-body">
                Data, logika, dan tampilan terpisah agar mudah dirawat tim Anda.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
