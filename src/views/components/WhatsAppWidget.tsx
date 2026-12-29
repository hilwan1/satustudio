"use client";

import { useEffect, useRef, useState } from "react";
import { Inquiry } from "@/models/Inquiry";
import type { ServiceDTO } from "@/models/types";
import { BrandMark } from "@/views/components/BrandMark";

interface WhatsAppWidgetProps {
  brandName: string;
  phoneNumber: string;
  services: ServiceDTO[];
}

export function WhatsAppWidget({
  brandName,
  phoneNumber,
  services,
}: WhatsAppWidgetProps) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState(
    `Halo ${brandName}, saya ingin konsultasi pembuatan website.`,
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!open) return;
    textareaRef.current?.focus();

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const waHref = Inquiry.buildWhatsAppHref(
    phoneNumber,
    message || `Halo ${brandName}, saya ingin konsultasi pembuatan website.`,
  );

  return (
    <div
      ref={containerRef}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 flex flex-col items-end gap-3 sm:right-5"
    >
      {open ? (
        <div
          id="wa-consultation-popup"
          role="dialog"
          aria-modal="false"
          aria-labelledby="wa-popup-title"
          className="modal-enter max-h-[calc(100dvh-110px)] w-[min(calc(100vw-2rem),340px)] overflow-y-auto rounded-2xl border border-divider bg-canvas p-5 shadow-[0_14px_40px_rgba(20,25,23,0.14)]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-divider pb-3.5">
            <div>
              <h2
                id="wa-popup-title"
                className="flex items-center gap-2 text-sm font-semibold text-ink"
              >
                <BrandMark brandName={brandName} size={20} showText={false} />
                <span>Konsultasi WhatsApp</span>
              </h2>
              <p className="mt-0.5 text-xs text-muted">{brandName}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-[36px] items-center justify-center rounded-full bg-surface-warm px-3 text-xs font-medium text-ink transition hover:bg-[#ece9e3]"
              aria-label="Tutup popup WhatsApp"
            >
              Tutup
            </button>
          </div>

          <p className="mt-3.5 text-xs leading-relaxed text-body">
            Pilih layanan atau tulis pesan singkat. Tombol di bawah membuka
            obrolan langsung ke WhatsApp kami.
          </p>

          <div
            className="mt-3 flex flex-wrap gap-1.5"
            aria-label="Pilih topik pesan cepat"
          >
            {services.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() =>
                  setMessage(
                    `Halo ${brandName}, saya ingin konsultasi layanan ${service.title}.`,
                  )
                }
                className="min-h-[32px] rounded-full border border-divider bg-surface px-3 text-xs font-medium text-ink transition hover:border-primary/40 hover:bg-primary-soft hover:text-primary"
              >
                {service.shortLabel}
              </button>
            ))}
          </div>

          <div className="mt-3.5">
            <label htmlFor="wa-message-input" className="sr-only">
              Pesan konsultasi WhatsApp
            </label>
            <textarea
              ref={textareaRef}
              id="wa-message-input"
              rows={3}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Tulis kebutuhan website Anda..."
              className="w-full rounded-lg border border-border-control bg-canvas px-3 py-2.5 text-sm leading-relaxed text-ink placeholder:text-muted"
            />
          </div>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="btn-primary mt-3.5 w-full"
          >
            Kirim ke WhatsApp
          </a>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="wa-consultation-popup"
        aria-label={open ? "Tutup chat WhatsApp" : "Buka popup konsultasi WhatsApp"}
        className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-canvas shadow-[0_8px_24px_rgba(20,25,23,0.16)] transition hover:bg-primary-dark active:scale-[0.98]"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.5 7.5 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.4c.1-.1 0-.3 0-.4l-.8-1.8c-.2-.4-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1c0 1.2.9 2.4 1 2.6.1.1 1.7 2.7 4.2 3.7a14 14 0 0 0 1.4.5c.6.2 1.1.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2 0-.1-.2-.2-.5-.3Z" />
        </svg>
        <span>WhatsApp</span>
      </button>
    </div>
  );
}
