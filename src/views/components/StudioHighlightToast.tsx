"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { ProjectDTO } from "@/models/types";

interface StudioHighlightToastProps {
  projects: ProjectDTO[];
}

const INITIAL_DELAY_MS = 10_000;
const VISIBLE_DURATION_MS = 7_000;
const HIDDEN_GAP_MS = 28_000;

export function StudioHighlightToast({
  projects,
}: StudioHighlightToastProps) {
  const highlights = useMemo(() => {
    // Lead with the newest project (Nextalent) followed by other shipped works.
    return [...projects].reverse();
  }, [projects]);

  const [dismissed, setDismissed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (dismissed || paused || highlights.length === 0) return;

    let timer: number;
    if (!visible) {
      const wait = hasShown ? HIDDEN_GAP_MS : INITIAL_DELAY_MS;
      timer = window.setTimeout(() => {
        if (hasShown) {
          setIndex((prev) => (prev + 1) % highlights.length);
        }
        setHasShown(true);
        setVisible(true);
      }, wait);
    } else {
      timer = window.setTimeout(() => {
        setVisible(false);
      }, VISIBLE_DURATION_MS);
    }

    return () => window.clearTimeout(timer);
  }, [dismissed, paused, visible, hasShown, highlights.length]);

  const active = highlights[index];
  if (dismissed || !active) {
    return null;
  }

  const label = index === 0 ? "Karya terbaru" : "Portofolio tayang";
  const hasRealRating =
    typeof active.testimonialRating === "number" &&
    Boolean(active.testimonialQuote?.trim());

  return (
    <aside
      aria-label="Sorotan karya satustudio.id"
      aria-hidden={!visible}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      style={{
        transform: visible ? "translateY(0)" : "translateY(14px)",
      }}
      className={`fixed bottom-5 left-5 z-30 hidden w-[312px] rounded-2xl border border-divider bg-canvas p-3 shadow-[0_10px_28px_rgba(20,25,23,0.09)] transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:block ${
        visible
          ? "pointer-events-auto visible opacity-100"
          : "pointer-events-none invisible opacity-0"
      }`}
    >
      <div className="flex items-start gap-3">
        <Link
          href={`/karya/${active.slug}`}
          className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-divider bg-surface"
          tabIndex={visible ? 0 : -1}
        >
          <Image
            src={active.coverImage}
            alt={active.coverAlt}
            fill
            sizes="48px"
            className="object-cover"
          />
        </Link>

        <Link
          href={`/karya/${active.slug}`}
          tabIndex={visible ? 0 : -1}
          className="min-w-0 flex-1 pr-1"
        >
          <p className="text-[11px] font-semibold tracking-[0.01em] text-primary">
            {label}
          </p>
          <p className="truncate text-sm font-semibold leading-snug text-ink">
            {active.title}
          </p>
          <p className="mt-0.5 truncate text-xs text-muted">
            {active.categoryLabel}
            {hasRealRating
              ? ` · Ulasan ${active.testimonialRating}/5`
              : ` · ${active.stack[0] ?? "Proyek riil"}`}
          </p>
        </Link>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Tutup sorotan karya"
          tabIndex={visible ? 0 : -1}
          className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted transition hover:bg-surface-warm hover:text-ink"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
            className="h-3.5 w-3.5"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
