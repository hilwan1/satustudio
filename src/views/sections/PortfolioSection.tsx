"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ProjectCategory, ProjectDTO } from "@/models/types";
import { ProjectPreviewArt } from "@/views/components/ProjectPreviewArt";

interface PortfolioSectionProps {
  projects: ProjectDTO[];
  showFullHeader?: boolean;
  headingAs?: "h1" | "h2";
  limit?: number;
}

const FILTER_OPTIONS: Array<{ value: ProjectCategory; label: string }> = [
  { value: "semua", label: "Semua" },
  { value: "landing-page", label: "Landing Page" },
  { value: "company-profile", label: "Company Profile" },
  { value: "web-kustom", label: "Web Kustom" },
];

export function PortfolioSection({
  projects,
  showFullHeader = false,
  headingAs = "h2",
  limit,
}: PortfolioSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>("semua");

  const filtered = useMemo(() => {
    if (category === "semua") {
      return projects;
    }
    return projects.filter((project) => project.category === category);
  }, [projects, category]);

  const visibleProjects = limit ? filtered.slice(0, limit) : filtered;
  const hasDemoEntries = projects.some((item) => item.isDemoConcept);
  const HeadingTag = headingAs;

  return (
    <section
      id="karya"
      aria-labelledby="portfolio-heading"
      className="border-t border-divider bg-canvas py-16 sm:py-24"
    >
      <div className="studio-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <HeadingTag
              id="portfolio-heading"
              className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.035em] text-ink"
            >
              {showFullHeader ? "Arsip Karya" : "Portofolio Pilihan"}
            </HeadingTag>
            {hasDemoEntries ? (
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                Entri bertanda Konsep Demo bersifat ilustrasi struktur tampilan.
              </p>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                Kumpulan website yang telah dibangun menggunakan Next.js,
                Laravel, MySQL, dan Python REST API.
              </p>
            )}
          </div>

          {!showFullHeader ? (
            <Link
              href="/karya"
              className="inline-flex min-h-[44px] items-center self-start text-[0.9375rem] font-medium text-primary underline-offset-4 hover:underline md:self-auto"
            >
              Lihat semua karya
              <span aria-hidden="true" className="ml-1.5">
                →
              </span>
            </Link>
          ) : null}
        </div>

        <div className="mt-8">
          <div
            role="group"
            aria-label="Filter kategori karya"
            className="flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = category === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(option.value)}
                  className={`min-h-[44px] rounded-full px-4 text-sm font-medium transition ${
                    active
                      ? "bg-primary text-canvas"
                      : "bg-surface-warm text-ink hover:bg-[#ece9e3]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-xl border border-divider bg-surface p-8 text-center">
            <p className="text-base font-medium text-ink">
              Tidak ada karya pada kategori ini.
            </p>
            <p className="mt-1.5 text-sm text-muted">
              Coba tampilkan semua kategori untuk melihat seluruh karya.
            </p>
            <button
              type="button"
              onClick={() => setCategory("semua")}
              className="btn-secondary mt-5"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <ul className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-9">
            {visibleProjects.map((project, idx) => {
              const isFeaturedFullRow =
                visibleProjects.length % 2 === 1 &&
                idx === visibleProjects.length - 1;
              return (
                <li
                  key={project.id}
                  className={
                    isFeaturedFullRow
                      ? "group flex flex-col gap-6 md:col-span-2 md:grid md:grid-cols-2 md:items-center md:gap-9"
                      : "group flex flex-col"
                  }
                >
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full rounded-xl"
                      aria-label={`Buka demo ${project.title} di tab baru`}
                    >
                      <ProjectPreviewArt project={project} showHoverEye />
                    </a>
                  ) : (
                    <Link
                      href={`/karya/${project.slug}`}
                      className="block w-full rounded-xl"
                      aria-label={`Lihat detail ${project.title}`}
                    >
                      <ProjectPreviewArt project={project} showHoverEye />
                    </Link>
                  )}

                  <div className="flex flex-col">
                    <div
                      className={`flex flex-wrap items-center gap-2 ${
                        isFeaturedFullRow ? "md:mt-0" : "mt-5"
                      }`}
                    >
                      <span className="text-sm font-medium text-primary">
                        {project.categoryLabel}
                      </span>
                      {project.isDemoConcept ? (
                        <span className="rounded-md border border-divider bg-surface px-2 py-0.5 text-xs font-medium text-muted">
                          Konsep Demo
                        </span>
                      ) : (
                        project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-surface-warm px-2 py-0.5 text-xs font-medium text-muted"
                          >
                            {tech}
                          </span>
                        ))
                      )}
                    </div>

                    <h3 className="mt-2 text-[1.375rem] font-medium leading-[1.2] tracking-[-0.025em] text-ink">
                      <Link
                        href={`/karya/${project.slug}`}
                        className="hover:text-primary"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="mt-2 text-[0.9375rem] leading-[1.6] text-body">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Lihat demo ${project.title} di tab baru`}
                          className="inline-flex min-h-[44px] items-center text-sm font-medium text-ink underline underline-offset-4 hover:text-primary"
                        >
                          Lihat Demo
                        </a>
                      ) : null}
                      <Link
                        href={`/karya/${project.slug}`}
                        className="inline-flex min-h-[44px] items-center text-sm font-medium text-primary underline-offset-4 hover:underline"
                      >
                        Detail
                      </Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
