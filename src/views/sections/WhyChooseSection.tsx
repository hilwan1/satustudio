"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import type { StudioProfileDTO } from "@/models/types";
import { renderTechIcon, type TechKey } from "@/views/components/techIcons";

interface WhyChooseSectionProps {
  profile: StudioProfileDTO;
}

const PROGRESS_BARS = [18, 22, 28, 34, 42, 50, 58, 68, 78, 90, 100];

const ARCH_NODES = ["Model", "Repo", "Ctrl", "View"];

const ORDER_STEPS = [
  { num: "01", title: "Pilih Layanan", desc: "Landing, Compro, atau Custom" },
  { num: "02", title: "Kirim Brief", desc: "Lewat form atau WhatsApp" },
  { num: "03", title: "Desain & Kode", desc: "Dikerjakan sesuai kesepakatan" },
  { num: "04", title: "Uji & Rilis", desc: "Serah terima kode & domain" },
];

const MODULE_TILES = ["HTML", "SEO", "UI", "API", "Kode", "DB", "SSL", "OG", "Git"];
const OUTER_MODULE_INDICES = [0, 1, 2, 5, 8, 7, 6, 3];

const STACK_NODES: Array<{
  key: TechKey;
  label: string;
  pos: string;
  path: string;
  delay: string;
}> = [
  {
    key: "nextjs",
    label: "Next.js",
    pos: "left-[120px] top-[2px]",
    path: "M 140 22 L 140 98",
    delay: "0s",
  },
  {
    key: "laravel",
    label: "Laravel",
    pos: "left-[10px] top-[36px]",
    path: "M 30 56 C 88 56, 86 94, 140 94",
    delay: "0.45s",
  },
  {
    key: "python",
    label: "Python",
    pos: "left-[230px] top-[36px]",
    path: "M 250 56 C 192 56, 194 94, 140 94",
    delay: "0.9s",
  },
  {
    key: "php",
    label: "PHP",
    pos: "left-[10px] top-[120px]",
    path: "M 30 140 C 88 140, 86 102, 140 102",
    delay: "1.35s",
  },
  {
    key: "mysql",
    label: "MySQL",
    pos: "left-[230px] top-[120px]",
    path: "M 250 140 C 192 140, 194 102, 140 102",
    delay: "1.8s",
  },
  {
    key: "figma",
    label: "Figma",
    pos: "left-[120px] top-[154px]",
    path: "M 140 174 L 140 98",
    delay: "2.25s",
  },
];

type TokenTone =
  | "plain"
  | "comment"
  | "keyword"
  | "fn"
  | "str"
  | "num"
  | "type"
  | "prop";

interface CodeLine {
  tokens: Array<[string, TokenTone?, boolean?]>;
  isError?: boolean;
}

const TOKEN_CLASSES: Record<TokenTone, string> = {
  plain: "text-ink",
  comment: "italic text-[#59625d]",
  keyword: "font-medium text-[#7c3a84]",
  fn: "text-[#1d5a8a]",
  str: "text-[#2d6a4f]",
  num: "text-[#9e4a16]",
  type: "text-[#0f6a6b]",
  prop: "text-[#8b2e3a]",
};

const CODE_SNIPPETS: Record<"sebelum" | "sesudah", CodeLine[]> = {
  sebelum: [
    { tokens: [["// Validasi bercampur di komponen UI", "comment"]] },
    {
      isError: true,
      tokens: [
        ["if", "keyword"],
        [" (!name || "],
        ["!email.", "plain", true],
        ["includes", "fn", true],
        ["(", "plain", true],
        ["'@'", "str", true],
        [")", "plain", true],
        [") {"],
      ],
    },
    {
      isError: true,
      tokens: [
        ["  "],
        ["alert", "fn", true],
        ["(", "plain", true],
        ["'Input salah'", "str", true],
        [")", "plain", true],
        [";"],
      ],
    },
    {
      tokens: [
        ["  "],
        ["return", "keyword"],
        [";"],
      ],
    },
    { tokens: [["}"]] },
  ],
  sesudah: [
    { tokens: [["// Logika terpisah lewat InquiryController", "comment"]] },
    {
      tokens: [
        ["const", "keyword"],
        [" result = inquiryController."],
        ["submit", "fn"],
        ["(body);"],
      ],
    },
    {
      tokens: [
        ["return", "keyword"],
        [" "],
        ["NextResponse", "type"],
        ["."],
        ["json", "fn"],
        ["(result, {"],
      ],
    },
    {
      tokens: [
        ["  "],
        ["status", "prop"],
        [": result.ok ? "],
        ["200", "num"],
        [" : "],
        ["422", "num"],
        [","],
      ],
    },
    { tokens: [["});"]] },
  ],
};

// Card motion and floating stack logos are explicitly requested by the owner.
export function WhyChooseSection({ profile }: WhyChooseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [activeNode, setActiveNode] = useState(2);
  const [moduleStep, setModuleStep] = useState(0);
  const [codeTab, setCodeTab] = useState<"sebelum" | "sesudah">("sesudah");
  const [stepsOpen, setStepsOpen] = useState(false);
  const [stepsAuto, setStepsAuto] = useState(true);
  const [activeOrderStep, setActiveOrderStep] = useState(0);
  const [activeStackIdx, setActiveStackIdx] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      setStepsOpen(true);
      setStepsAuto(false);
    }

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
    const stackTimer = window.setInterval(() => {
      setActiveStackIdx((prev) => (prev + 1) % STACK_NODES.length);
    }, 1800);
    return () => {
      window.clearInterval(archTimer);
      window.clearInterval(modTimer);
      window.clearInterval(stackTimer);
    };
  }, [inView]);

  useEffect(() => {
    if (!inView || !stepsAuto) return;
    const openDelay = window.setTimeout(() => setStepsOpen(true), 450);
    const cycleTimer = window.setInterval(() => {
      setStepsOpen((prev) => !prev);
      setActiveOrderStep((prev) => (prev + 1) % ORDER_STEPS.length);
    }, 2800);
    return () => {
      window.clearTimeout(openDelay);
      window.clearInterval(cycleTimer);
    };
  }, [inView, stepsAuto]);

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
            <div className="flex flex-1 flex-col justify-center py-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-canvas/85">
                  Langkah Pemesanan
                </span>
                <button
                  type="button"
                  aria-pressed={stepsOpen}
                  onClick={() => {
                    setStepsAuto(false);
                    setStepsOpen((prev) => !prev);
                  }}
                  className="inline-flex min-h-[30px] cursor-pointer items-center rounded-full border border-canvas/25 bg-canvas/10 px-3 text-[11px] font-medium text-canvas transition hover:bg-canvas/20"
                >
                  {stepsOpen ? "Tumpuk" : "Buka semua"}
                </button>
              </div>

              <div className="relative h-[252px] w-full">
                {ORDER_STEPS.map((step, idx) => {
                  const isActive = idx === activeOrderStep;
                  const openY = idx * 64;
                  const stackY = 108 - idx * 16;
                  const stackScale = 1 - idx * 0.05;
                  const stackOpacity = [1, 0.86, 0.66, 0.44][idx] ?? 0.4;
                  const zLayers = ["z-40", "z-30", "z-20", "z-10"];

                  return (
                    <button
                      key={step.num}
                      type="button"
                      onClick={() => {
                        setStepsAuto(false);
                        setStepsOpen(true);
                        setActiveOrderStep(idx);
                      }}
                      style={{
                        transform: stepsOpen
                          ? `translateY(${openY}px) scale(1)`
                          : `translateY(${stackY}px) scale(${stackScale})`,
                        opacity: stepsOpen ? 1 : stackOpacity,
                        transitionDelay: `${idx * 45}ms`,
                      }}
                      className={`absolute inset-x-0 top-0 flex h-[56px] w-full cursor-pointer items-center gap-3 rounded-xl border px-3.5 text-left transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${zLayers[idx]} ${
                        stepsOpen && isActive
                          ? "border-canvas bg-canvas text-ink shadow-[0_8px_22px_rgba(20,25,23,0.22)]"
                          : !stepsOpen && idx === 0
                            ? "border-canvas bg-canvas text-ink shadow-[0_10px_26px_rgba(20,25,23,0.24)]"
                            : "border-canvas/25 bg-[#2C473E] text-canvas hover:bg-[#35564B]"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-semibold transition-opacity duration-200 ${
                          !stepsOpen && idx > 0 ? "opacity-0" : "opacity-100"
                        } ${
                          (stepsOpen && isActive) || (!stepsOpen && idx === 0)
                            ? "bg-primary text-canvas"
                            : "bg-canvas/15 text-canvas"
                        }`}
                      >
                        {step.num}
                      </span>
                      <span
                        className={`min-w-0 flex-1 transition-opacity duration-200 ${
                          !stepsOpen && idx > 0 ? "opacity-0" : "opacity-100"
                        }`}
                      >
                        <span className="block truncate text-[13px] font-semibold leading-tight">
                          {step.title}
                        </span>
                        <span
                          className={`mt-0.5 block truncate text-[11px] leading-tight ${
                            (stepsOpen && isActive) || (!stepsOpen && idx === 0)
                              ? "text-body"
                              : "text-canvas/80"
                          }`}
                        >
                          {step.desc}
                        </span>
                      </span>
                    </button>
                  );
                })}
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
                  className="reveal-panel mt-3 overflow-x-auto font-mono text-[11px] leading-[1.7] tracking-[-0.01em]"
                >
                  <code className="block">
                    {CODE_SNIPPETS[codeTab].map((line, lineIdx) => (
                      <span
                        key={lineIdx}
                        className={`flex rounded-[3px] px-1 ${
                          line.isError
                            ? "border-l-2 border-danger bg-danger-soft"
                            : "border-l-2 border-transparent"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mr-2.5 inline-block w-3.5 shrink-0 select-none text-right ${
                            line.isError
                              ? "font-semibold text-danger"
                              : "text-[#69726e]"
                          }`}
                        >
                          {lineIdx + 1}
                        </span>
                        <span className="whitespace-pre">
                          {line.tokens.map(
                            ([text, tone = "plain", wavyError], tokenIdx) => (
                              <span
                                key={tokenIdx}
                                className={`${TOKEN_CLASSES[tone]}${
                                  wavyError
                                    ? " underline decoration-danger decoration-wavy underline-offset-2"
                                    : ""
                                }`}
                              >
                                {text}
                              </span>
                            ),
                          )}
                        </span>
                      </span>
                    ))}
                  </code>
                </pre>
              </div>
            </div>
          </article>

          <article
            style={{ transitionDelay: "320ms" }}
            className="why-card flex flex-col justify-between gap-5 overflow-hidden rounded-2xl border border-divider bg-canvas p-6 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_12px_30px_rgba(20,25,23,0.06)] md:col-span-2 lg:col-span-1"
          >
            <div className="relative mx-auto flex h-[196px] w-[280px] max-w-full items-center justify-center">
              <svg
                viewBox="0 0 280 196"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                {STACK_NODES.map((node, idx) => {
                  const isActive = idx === activeStackIdx;
                  return (
                    <g key={node.key}>
                      <path
                        d={node.path}
                        fill="none"
                        stroke={
                          isActive
                            ? "rgba(62, 98, 86, 0.36)"
                            : "rgba(20, 25, 23, 0.1)"
                        }
                        strokeWidth={isActive ? 1.8 : 1.3}
                        strokeLinecap="round"
                        className="transition-colors duration-300"
                      />
                      <path
                        d={node.path}
                        pathLength={100}
                        fill="none"
                        stroke="#3e6256"
                        strokeWidth={isActive ? 2.4 : 1.9}
                        strokeLinecap="round"
                        className="cable-pulse"
                        style={
                          {
                            "--cable-duration": "2.6s",
                            "--cable-delay": node.delay,
                            opacity: isActive ? 1 : 0.65,
                          } as CSSProperties
                        }
                      />
                    </g>
                  );
                })}
              </svg>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[74px] w-[74px] rounded-[20px] border border-dashed border-primary/35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[62px] w-[62px] rounded-2xl bg-primary-soft/80"
              />
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-xs font-bold text-canvas shadow-[0_8px_20px_rgba(62,98,86,0.28)]">
                &lt;/&gt;
              </div>

              {STACK_NODES.map((node, idx) => {
                const isActive = idx === activeStackIdx;
                return (
                  <button
                    key={node.key}
                    type="button"
                    title={node.label}
                    aria-label={node.label}
                    aria-pressed={isActive}
                    onClick={() => setActiveStackIdx(idx)}
                    className={`absolute z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border bg-canvas transition-all duration-300 ${node.pos} ${
                      isActive
                        ? "scale-105 border-primary shadow-[0_8px_20px_rgba(62,98,86,0.2)]"
                        : "border-divider shadow-[0_4px_12px_rgba(20,25,23,0.06)] hover:border-primary/45"
                    }`}
                  >
                    {renderTechIcon(node.key, "why")}
                  </button>
                );
              })}

              <span className="pointer-events-none absolute left-1/2 top-[131px] z-20 -translate-x-1/2 rounded-full border border-divider bg-canvas px-2.5 py-0.5 text-[11px] font-medium text-ink shadow-[0_2px_8px_rgba(20,25,23,0.06)]">
                {STACK_NODES[activeStackIdx]?.label}
              </span>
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
