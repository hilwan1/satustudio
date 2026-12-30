"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { ProjectDTO } from "@/models/types";

interface TestimonialsProps {
  projects: ProjectDTO[];
}

const DISPLAY_ORDER = [
  "orderqu",
  "penerbit-berkisah",
  "kayzura-tour-and-travel",
  "abadirent",
];

function StarRating({ rating }: { rating: number }) {
  const safeRating = Math.max(1, Math.min(5, Math.round(rating)));
  return (
    <div
      role="img"
      aria-label={`Rating ${safeRating} dari 5 bintang`}
      className="flex items-center justify-center gap-1"
    >
      {Array.from({ length: safeRating }).map((_, idx) => (
        <svg
          key={idx}
          viewBox="0 0 20 20"
          fill="#B07910"
          aria-hidden="true"
          className="h-4 w-4"
        >
          <path d="M10 1.6 12.6 7l5.9.8-4.3 4.1 1 5.9L10 15l-5.2 2.8 1-5.9-4.3-4.1L7.4 7 10 1.6Z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials({ projects }: TestimonialsProps) {
  const items = useMemo(() => {
    const withQuotes = projects.filter((project) =>
      Boolean(project.testimonialQuote?.trim()),
    );
    return [...withQuotes].sort((a, b) => {
      const idxA = DISPLAY_ORDER.indexOf(a.slug);
      const idxB = DISPLAY_ORDER.indexOf(b.slug);
      return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
    });
  }, [projects]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const id of timers) {
        window.clearTimeout(id);
      }
    };
  }, []);

  if (items.length === 0) {
    return null;
  }

  const displayed = items[displayedIndex] ?? items[0];
  const displayedName = displayed.testimonialLabel ?? displayed.title;

  const handleSelect = (index: number) => {
    if (index === activeIndex || isAnimating) return;
    setIsAnimating(true);

    const swapTimer = window.setTimeout(() => {
      setDisplayedIndex(index);
      setActiveIndex(index);
      const doneTimer = window.setTimeout(() => setIsAnimating(false), 380);
      timersRef.current.push(doneTimer);
    }, 180);
    timersRef.current.push(swapTimer);
  };

  return (
    <section
      aria-labelledby="testimonial-heading"
      className="bg-canvas py-16 sm:py-24"
    >
      <div className="studio-container flex flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2
            id="testimonial-heading"
            className="text-sm font-medium text-primary"
          >
            Testimoni Klien
          </h2>
          <StarRating rating={displayed.testimonialRating ?? 5} />
        </div>

        <div className="relative max-w-3xl px-6 sm:px-10">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-1 -top-7 select-none font-serif text-6xl text-primary/15 sm:-left-2 sm:-top-8 sm:text-7xl"
          >
            &ldquo;
          </span>

          <p
            aria-live="polite"
            className={cn(
              "text-center text-[clamp(1.125rem,2vw,1.5rem)] font-normal leading-[1.55] tracking-[-0.015em] text-ink transition-all duration-300 ease-out",
              isAnimating
                ? "scale-[0.985] opacity-0 blur-[2px]"
                : "scale-100 opacity-100 blur-0",
            )}
          >
            {displayed.testimonialQuote}
          </p>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-9 -right-1 select-none font-serif text-6xl text-primary/15 sm:-bottom-10 sm:-right-2 sm:text-7xl"
          >
            &rdquo;
          </span>
        </div>

        <div className="mt-2 flex flex-col items-center gap-6">
          <div
            className={cn(
              "text-center transition-all duration-300 ease-out",
              isAnimating
                ? "translate-y-2 opacity-0"
                : "translate-y-0 opacity-100",
            )}
          >
            <p className="text-xs font-medium tracking-[0.14em] text-muted uppercase">
              {displayed.categoryLabel} · {displayed.stack.join(" · ")}
            </p>
            {displayed.demoUrl ? (
              <a
                href={displayed.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Kunjungi website ${displayedName}`}
                className="mt-1.5 inline-flex min-h-[32px] items-center text-xs font-medium text-primary underline-offset-4 hover:underline"
              >
                {displayed.demoUrl.replace(/^https?:\/\//, "")}
              </a>
            ) : null}
          </div>

          <div
            role="group"
            aria-label="Pilih testimoni klien"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {items.map((project, index) => {
              const label = project.testimonialLabel ?? project.title;
              const isActive = activeIndex === index;
              const isHovered = hoveredIndex === index && !isActive;
              const showName = isActive || isHovered;
              const initial = label.trim().charAt(0).toUpperCase();

              return (
                <button
                  key={project.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-label={`Tampilkan testimoni ${label}`}
                  onClick={() => handleSelect(index)}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={cn(
                    "relative flex min-h-[44px] cursor-pointer items-center gap-0 rounded-full transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]",
                    isActive
                      ? "bg-primary shadow-[0_8px_22px_rgba(62,98,86,0.28)]"
                      : "bg-surface-warm/70 hover:bg-surface-warm",
                    showName ? "py-1.5 pl-2 pr-4" : "p-1.5",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]",
                      isActive
                        ? "bg-canvas text-primary ring-2 ring-canvas/30"
                        : "bg-primary-soft text-primary",
                    )}
                  >
                    {initial}
                  </span>

                  <span
                    className={cn(
                      "grid transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]",
                      showName
                        ? "ml-2.5 grid-cols-[1fr] opacity-100"
                        : "ml-0 grid-cols-[0fr] opacity-0",
                    )}
                  >
                    <span className="overflow-hidden">
                      <span
                        className={cn(
                          "block whitespace-nowrap text-sm font-medium transition-colors duration-300",
                          isActive ? "text-canvas" : "text-ink",
                        )}
                      >
                        {label}
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
