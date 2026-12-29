"use client";

import { useEffect, useState } from "react";

interface ShareButtonsProps {
  url: string;
  title: string;
  excerpt: string;
}

export function ShareButtons({ url, title, excerpt }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);
  const [canNativeShare, setCanNativeShare] = useState(false);

  useEffect(() => {
    setCanNativeShare(
      typeof navigator !== "undefined" && typeof navigator.share === "function",
    );
  }, []);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const encodedTextWithUrl = encodeURIComponent(`${title}\n${url}`);

  const channels = [
    {
      label: "WhatsApp",
      href: `https://wa.me/?text=${encodedTextWithUrl}`,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4 shrink-0">
          <path d="M12.04 2a9.87 9.87 0 0 0-8.44 15L2 22l5.15-1.56A9.88 9.88 0 1 0 12.04 2Zm0 18a8.12 8.12 0 0 1-4.14-1.13l-.3-.18-3.06.92.94-2.98-.19-.31A8.13 8.13 0 1 1 12.04 20Zm4.46-6.09c-.24-.12-1.45-.72-1.67-.8s-.39-.12-.55.12-.63.8-.78.96-.28.18-.52.06a6.65 6.65 0 0 1-1.96-1.21 7.36 7.36 0 0 1-1.36-1.69c-.14-.24-.02-.37.1-.49s.24-.28.36-.42.16-.24.24-.4.04-.3-.02-.42-.55-1.33-.76-1.82c-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.31 2.74 2.74 0 0 0-.86 2.04 4.77 4.77 0 0 0 1 2.53 10.92 10.92 0 0 0 4.18 3.69c.58.25 1.04.4 1.39.51a3.35 3.35 0 0 0 1.54.1 2.52 2.52 0 0 0 1.65-1.16 2.04 2.04 0 0 0 .14-1.16c-.06-.11-.22-.17-.46-.29Z" />
        </svg>
      ),
    },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4 shrink-0">
          <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.6V3.6A22 22 0 0 0 14.3 3.5c-2.4 0-4 1.4-4 4.1v2.3H7.6V13h2.7v8h3.2Z" />
        </svg>
      ),
    },
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4 shrink-0">
          <path d="M17.6 3h3l-6.6 7.5L21.8 21h-6.1l-4.8-6.3L5.4 21h-3l7.1-8.1L2.2 3h6.3l4.3 5.7L17.6 3Zm-1.1 16.2h1.7L7.6 4.7H5.8l10.7 14.5Z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4 shrink-0">
          <path d="M6.9 8.9a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8ZM5.3 20.5V10.4h3.2v10.1H5.3Zm5.2 0V10.4h3.1v1.4h.1a3.4 3.4 0 0 1 3-1.7c3.2 0 3.8 2.1 3.8 4.9v5.5h-3.2v-4.9c0-1.2 0-2.7-1.6-2.7s-1.9 1.3-1.9 2.6v5h-3.3Z" />
        </svg>
      ),
    },
    {
      label: "Telegram",
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4 shrink-0">
          <path d="M21.4 4.2a1 1 0 0 0-1.1-.1L3.1 11.2a1 1 0 0 0 .1 1.9l4.4 1.4 1.6 5a.9.9 0 0 0 1.5.3l2.4-2.3 4.6 3.4a1 1 0 0 0 1.6-.6l2.6-15a1 1 0 0 0-.5-1.1ZM9.4 13.7l8.3-5.1-6.5 6.4-.3 3.1-1.5-4.4Z" />
        </svg>
      ),
    },
    {
      label: "Threads",
      href: `https://www.threads.net/intent/post?text=${encodedTextWithUrl}`,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4 shrink-0">
          <path d="M19 12a7 7 0 1 0-2.3 5.2" />
          <path d="M15.8 11.4c-.4-2-1.8-3.1-3.8-3.1-2.1 0-3.5 1.3-3.5 3.3 0 1.9 1.4 3.2 3.4 3.2 1.8 0 3.2-1 3.7-2.6" />
          <path d="M15.8 11.4v1.1c0 1.6.9 2.4 2 2.4 1.1 0 1.9-1.1 1.9-2.9" />
        </svg>
      ),
    },
  ];

  async function handleCopy() {
    setShareNote(null);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
      } else {
        const input = document.createElement("textarea");
        input.value = url;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopied(true);
      setShareNote("Tautan disalin. Bisa langsung ditempel ke Instagram, TikTok, atau chat.");
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setShareNote("Browser membatasi penyalinan otomatis. Salin alamat halaman dari bilah browser.");
    }
  }

  async function handleNativeShare() {
    setShareNote(null);
    try {
      await navigator.share({ title, text: excerpt, url });
    } catch {
      // User cancelled share sheet; no error message needed.
    }
  }

  return (
    <div className="border-t border-divider pt-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-semibold text-ink">Bagikan artikel ini</p>
          <p className="text-xs leading-relaxed text-muted">
            Pilih media sosial tujuan, atau salin tautan untuk dibagikan ke Instagram Story dan TikTok.
          </p>
        </div>

        {canNativeShare ? (
          <button
            type="button"
            onClick={handleNativeShare}
            className="inline-flex min-h-[44px] w-fit shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-primary px-3.5 text-sm font-medium text-canvas transition hover:bg-primary-dark"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-4 w-4 shrink-0"
            >
              <circle cx="18" cy="5" r="2.5" />
              <circle cx="6" cy="12" r="2.5" />
              <circle cx="18" cy="19" r="2.5" />
              <path d="m8.2 10.8 7.6-4.6M8.2 13.2l7.6 4.6" />
            </svg>
            <span>Bagikan Lainnya</span>
          </button>
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {channels.map((channel) => (
          <a
            key={channel.label}
            href={channel.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Bagikan ke ${channel.label}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-surface-warm px-3.5 text-sm font-medium text-ink transition hover:bg-primary-soft hover:text-primary"
          >
            {channel.icon}
            <span>{channel.label}</span>
          </a>
        ))}

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg px-3.5 text-sm font-medium transition ${
            copied
              ? "bg-primary-soft text-primary"
              : "bg-surface-warm text-ink hover:bg-primary-soft hover:text-primary"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-4 w-4 shrink-0"
          >
            {copied ? (
              <path d="m5 12 4.5 4.5L19 7" />
            ) : (
              <>
                <rect x="9" y="9" width="11" height="11" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </>
            )}
          </svg>
          <span>{copied ? "Tautan Disalin" : "Salin Tautan"}</span>
        </button>
      </div>

      {shareNote ? (
        <p role="status" aria-live="polite" className="mt-3 text-xs font-medium text-primary">
          {shareNote}
        </p>
      ) : null}
    </div>
  );
}
