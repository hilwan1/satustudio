"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import type { StudioProfileDTO } from "@/models/types";
import { renderTechIcon, type TechKey } from "@/views/components/techIcons";

interface WhyChooseSectionProps {
  profile: StudioProfileDTO;
}

const PROGRESS_BARS = [18, 22, 28, 34, 42, 50, 58, 68, 78, 90, 100];

const ARCH_NODES = ["Model", "Repo", "Ctrl", "View"];

const MODULE_TILES = ["HTML", "SEO", "UI", "API", "Kode", "DB", "SSL", "OG", "Git"];
const OUTER_MODULE_INDICES = [0, 1, 2, 5, 8, 7, 6, 3];

const STACK_NODES: Array<{
  key: TechKey;
  label: string;
  pos: string;
  duration: string;
  delay: string;
}> = [
  { key: "nextjs", label: "Next.js", pos: "left-1/2 top-0 -translate-x-1/2", duration: "4.2s", delay: "0s" },
  { key: "laravel", label: "Laravel", pos: "left-2 top-[22%] sm:left-4", duration: "4.6s", delay: "0.4s" },
  { key: "python", label: "Python", pos: "right-2 top-[22%] sm:right-4", duration: "4.4s", delay: "0.2s" },
  { key: "php", label: "PHP", pos: "left-2 bottom-[20%] sm:left-4", duration: "4.1s", delay: "0.6s" },
  { key: "mysql", label: "MySQL", pos: "right-2 bottom-[20%] sm:right-4", duration: "4.8s", delay: "0.3s" },
  { key: "figma", label: "Figma", pos: "bottom-0 left-1/2 -translate-x-1/2", duration: "4.5s", delay: "0.5s" },
];

const CODE_SNIPPETS = {
  sebelum: `// Validasi bercampur di komponen UI
if (!name || !email.includes('@')) {
  alert('Input salah');
  return;
}`,
  sesudah: `// Logika terpisah lewat InquiryController
const result = inquiryController.submit(body);
return NextResponse.json(result, {
  status: result.ok ? 200 : 422,
});`,
};

// Card motion and floating stack logos are explicitly requested by the owner.
export function WhyChooseSection({ profile }: WhyChooseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [activeNode, setActiveNode] = useState(2);
  const [moduleStep, setModuleStep] = useState(0);
  const [codeTab, setCodeTab] = useState<"sebelum" | "sesudah">("sesudah");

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
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const archTimer = window.setInterval(() => {
      setActiveNode((prev) => (prev + 1) % ARCH_NODES.length);
    }, 1800);
    const modTimer = window.setInterval(() => {
      setModuleStep((prev) => (prev + 1) % OUTER_MODULE_INDICES.length);
    }, 1200);
    return () => {
      window.clearInterval(archTimer);
      window.clearInterval(modTimer);
    };
  }, [inView]);

  const highlightedModuleIdx = OUTER_MODULE_INDICES[moduleStep];

  return (
    <section
      ref={sectionRef}
      data-in-view={inView}
      aria-labelledby="why-heading"
      className="bg-surface py-16 sm:py-24"
    >
      <div className="studio-container">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="why-heading"
            className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.035em] text-ink"
          >
            Mengapa Memilih {profile.brandName}
          </h2>
          <p className="mt-3.5 text-base leading-[1.6] text-body sm:text-[1.0625rem]">
            Bukan sekadar selesai tayang. Kami menyusun kode rapi, alur kerja
            jelas, dan fondasi SEO sejak awal pengerjaan.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          <article
            style={{ transitionDelay: "0ms" }}
            className="why-card flex flex-col justify-between overflow-hidden rounded-2xl border border-divider bg-canvas p-6 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_12px_30px_rgba(20,25,23,0.06)]"
          >
            <div className="flex flex-col items-center py-4">
              <div className="flex items-center gap-2.5 sm:gap-3">
                {ARCH_NODES.map((label, idx) => {
                  const active = idx === activeNode;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setActiveNode(idx)}
                      aria-pressed={active}
                      className={`flex h-12 w-12 items-center justify-center rounded-full border text-xs font-semibold transition-all duration-300 ${
                        active
                          ? "scale-110 border-primary bg-primary text-canvas shadow-[0_6px_18px_rgba(62,98,86,0.28)]"
                          : "border-divider bg-surface text-muted hover:border-primary/40 hover:text-ink"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
              <span className="mt-4 rounded-full bg-primary-soft px-3.5 py-1 text-xs font-medium text-primary">
                Arsitektur OOP & MVC
              </span>
            </div>

            <div className="mt-4">
              <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink">
                Kode Terstruktur Rapi
              </h3>
              <p className="mt-1.5 text-sm leading-[1.6] text-body">
                Model, repository, controller, dan tampilan dipisah tegas agar
                website mudah dikembangkan di kemudian hari.
              </p>
            </div>
          </article>

          <article
            style={{ transitionDelay: "70ms" }}
            className="why-card flex flex-col justify-between overflow-hidden rounded-2xl border border-divider bg-canvas p-6 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_12px_30px_rgba(20,25,23,0.06)]"
          >
            <div className="flex flex-col items-center py-3">
              <div className="grid grid-cols-3 gap-2">
                {MODULE_TILES.map((label, idx) => {
                  const center = idx === 4;
                  const swept = !center && idx === highlightedModuleIdx;
                  return (
                    <div
                      key={label}
                      className={`flex h-10 items-center justify-center rounded-lg border px-2 text-[11px] font-medium transition-all duration-300 ${
                        center
                          ? "border-primary bg-primary text-canvas shadow-[0_6px_16px_rgba(62,98,86,0.25)]"
                          : swept
                            ? "scale-105 border-primary/45 bg-primary-soft text-primary"
                            : "border-divider bg-surface text-muted"
                      }`}
                    >
                      {label}
                    </div>
                  );
                })}
              </div>
              <span className="mt-3 rounded-full border border-divider bg-surface px-3 py-1 text-xs font-medium text-ink">
                Repositori & akses penuh
              </span>
            </div>

            <div className="mt-4">
              <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink">
                Hak Kepemilikan Jelas
              </h3>
              <p className="mt-1.5 text-sm leading-[1.6] text-body">
                Source code, aset teroptimasi, dan konfigurasi proyek diserahkan
                sepenuhnya kepada Anda tanpa kunci platform.
              </p>
            </div>
          </article>

          <article
            style={{ transitionDelay: "140ms" }}
            className="why-card flex flex-col justify-between rounded-2xl bg-gradient-to-br from-primary to-primary-dark p-6 text-canvas hover:shadow-[0_14px_34px_rgba(47,76,66,0.28)] sm:p-7 md:col-span-2 lg:col-span-1 lg:row-span-2"
          >
            <div className="flex flex-1 flex-col justify-center py-6">
              <div
                style={
                  {
                    "--float-base": "0px",
                    "--float-duration": "4.8s",
                    "--float-delay": "0.1s",
                  } as CSSProperties
                }
                className="tech-float rounded-xl border border-canvas/20 bg-canvas/10 p-4"
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-canvas text-xs font-bold text-primary"
                  >
                    ✓
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-canvas">
                      Serah terima lengkap
                    </p>
                    <p className="mt-0.5 text-xs text-canvas/85">
                      Source code, metadata SEO, dan panduan pembaruan konten
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-[1.5rem] font-medium leading-[1.15] tracking-[-0.025em] text-canvas sm:text-[1.75rem]">
                Mulai proyek Anda hari ini
              </h3>
              <p className="mt-2.5 text-sm leading-[1.6] text-canvas/90">
                Ceritakan kebutuhan website usaha Anda. Kami bantu susun
                struktur halaman, desain, hingga siap tayang di domain resmi.
              </p>
              <a
                href="#konsultasi"
                className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-canvas px-5 text-sm font-medium text-primary transition hover:-translate-y-0.5 hover:bg-surface-warm"
              >
                Diskusikan Proyek
              </a>
            </div>
          </article>

          <article
            style={{ transitionDelay: "200ms" }}
            className="why-card flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-divider bg-canvas p-6 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_12px_30px_rgba(20,25,23,0.06)] sm:flex-row sm:items-center md:col-span-2"
          >
            <div className="max-w-sm">
              <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink">
                Pengerjaan Bertahap & Terukur
              </h3>
              <p className="mt-1.5 text-sm leading-[1.6] text-body">
                Proyek dibagi menjadi empat tahap berurutan: diskusi brief, arah
                visual, pengembangan, lalu pengujian sebelum serah terima.
              </p>
            </div>

            <div className="flex-1 rounded-xl border border-divider bg-surface p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-muted">
                  Alur pengerjaan
                </span>
                <span className="rounded-md bg-primary-soft px-2 py-0.5 text-[11px] font-medium text-primary">
                  4 Tahap
                </span>
              </div>
              <div
                aria-hidden="true"
                className="mt-4 flex h-[92px] items-end gap-1.5"
              >
                {PROGRESS_BARS.map((height, idx) => (
                  <div
                    key={idx}
                    className="why-bar flex-1 rounded-t-sm bg-gradient-to-t from-primary-soft via-primary/70 to-primary"
                    style={{
                      height: `${height}%`,
                      transitionDelay: `${idx * 55 + 150}ms`,
                    }}
                  />
                ))}
              </div>
              <div className="mt-2.5 flex justify-between gap-2 text-[11px] text-muted">
                <span>Diskusi</span>
                <span>Visual</span>
                <span>Bangun</span>
                <span>Rilis</span>
              </div>
            </div>
          </article>

          <article
            style={{ transitionDelay: "260ms" }}
            className="why-card flex flex-col justify-between gap-5 overflow-hidden rounded-2xl border border-divider bg-canvas p-6 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_12px_30px_rgba(20,25,23,0.06)] md:col-span-2 lg:col-span-2"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-5">
                <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink">
                  Mudah Direvisi & Dirawat
                </h3>
                <p className="mt-1.5 text-sm leading-[1.6] text-body">
                  Revisi mengikuti kesepakatan awal. Kode ditulis bersih tanpa
                  campur aduk logika validasi di dalam komponen antarmuka.
                </p>
              </div>

              <div className="rounded-xl border border-divider bg-surface p-3.5 md:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-divider pb-2.5">
                  <span className="text-xs font-medium text-muted">
                    InquiryController.ts
                  </span>
                  <div
                    role="tablist"
                    aria-label="Perbandingan struktur kode"
                    className="inline-flex rounded-full border border-divider bg-canvas p-0.5"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={codeTab === "sebelum"}
                      onClick={() => setCodeTab("sebelum")}
                      className={`min-h-[32px] rounded-full px-3 text-xs font-medium transition ${
                        codeTab === "sebelum"
                          ? "bg-primary text-canvas"
                          : "text-body hover:text-ink"
                      }`}
                    >
                      Sebelum
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={codeTab === "sesudah"}
                      onClick={() => setCodeTab("sesudah")}
                      className={`min-h-[32px] rounded-full px-3 text-xs font-medium transition ${
                        codeTab === "sesudah"
                          ? "bg-primary text-canvas"
                          : "text-body hover:text-ink"
                      }`}
                    >
                      Sesudah
                    </button>
                  </div>
                </div>
                <pre
                  key={codeTab}
                  className="reveal-panel mt-3 overflow-x-auto text-xs leading-relaxed text-ink"
                >
                  <code>{CODE_SNIPPETS[codeTab]}</code>
                </pre>
              </div>
            </div>
          </article>

          <article
            style={{ transitionDelay: "320ms" }}
            className="why-card flex flex-col justify-between gap-5 overflow-hidden rounded-2xl border border-divider bg-canvas p-6 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_12px_30px_rgba(20,25,23,0.06)] md:col-span-2 lg:col-span-1"
          >
            <div className="relative mx-auto flex h-[196px] w-full max-w-[290px] items-center justify-center">
              <div
                aria-hidden="true"
                className="h-[124px] w-[124px] rounded-full border border-dashed border-divider"
              />
              <div className="absolute flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-xs font-bold text-canvas shadow-[0_6px_18px_rgba(62,98,86,0.28)]">
                &lt;/&gt;
              </div>
              {STACK_NODES.map((node) => (
                <div
                  key={node.key}
                  title={node.label}
                  style={
                    {
                      "--float-base": "0px",
                      "--float-duration": node.duration,
                      "--float-delay": node.delay,
                    } as CSSProperties
                  }
                  className={`tech-float absolute flex h-11 w-11 items-center justify-center rounded-2xl border border-divider bg-canvas shadow-[0_6px_16px_rgba(20,25,23,0.07)] ${node.pos}`}
                >
                  {renderTechIcon(node.key, "why")}
                  <span className="sr-only">{node.label}</span>
                </div>
              ))}
            </div>

            <div>
              <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink">
                Stack Sesuai Proyek
              </h3>
              <p className="mt-1.5 text-sm leading-[1.6] text-body">
                Pemilihan teknologi menyesuaikan kebutuhan: Next.js, Laravel,
                PHP, Python REST API, MySQL, dan Figma.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
