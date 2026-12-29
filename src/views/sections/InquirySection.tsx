"use client";

import { type FormEvent, useState } from "react";
import { Inquiry } from "@/models/Inquiry";
import type {
  InquiryFieldErrors,
  InquiryResult,
  ServiceDTO,
  StudioProfileDTO,
} from "@/models/types";

interface InquirySectionProps {
  profile: StudioProfileDTO;
  services: ServiceDTO[];
}

export function InquirySection({ profile, services }: InquirySectionProps) {
  const [name, setName] = useState("");
  const [serviceSlug, setServiceSlug] = useState<string>(services[0]?.slug ?? "");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<InquiryFieldErrors>({});
  const [result, setResult] = useState<InquiryResult | null>(null);
  const [requestError, setRequestError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRequestError(null);
    setCopied(false);

    // Reuse the shared domain validator client-side to avoid noisy 422 network logs on typos.
    const clientErrors = new Inquiry({
      name,
      serviceSlug,
      message,
    }).validate(services.map((service) => service.slug));

    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setResult({
        ok: false,
        errors: clientErrors,
        statusMessage: "Periksa kembali kolom yang ditandai sebelum mengirim.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, serviceSlug, message }),
      });
      const payload = (await response.json()) as InquiryResult;
      setResult(payload);
      setErrors(payload.errors ?? {});
      if (payload.ok && payload.whatsappHref) {
        window.open(payload.whatsappHref, "_blank", "noopener,noreferrer");
      }
    } catch {
      setRequestError(
        "Tidak dapat memproses brief saat ini. Periksa koneksi lalu coba kirim ulang.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopy() {
    if (!result?.briefText) return;
    try {
      await navigator.clipboard.writeText(result.briefText);
      setCopied(true);
    } catch {
      setRequestError(
        "Browser membatasi penyalinan otomatis. Silakan blok teks ringkasan lalu salin manual.",
      );
    }
  }

  return (
    <section
      id="konsultasi"
      aria-labelledby="inquiry-heading"
      className="border-t border-divider bg-surface py-16 sm:py-24"
    >
      <div className="studio-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-primary">Mulai Diskusi</p>
          <h2
            id="inquiry-heading"
            className="mt-2.5 text-[clamp(1.85rem,3.4vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.035em] text-ink"
          >
            Ceritakan website yang ingin dibangun.
          </h2>
          <p className="mt-4 text-[0.9375rem] leading-[1.65] text-body sm:text-base">
            Isi ringkasan singkat untuk menyiapkan draf brief terstruktur yang
            langsung diarahkan ke WhatsApp resmi kami di{" "}
            <a
              href={`https://wa.me/${profile.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline underline-offset-4"
            >
              +{profile.whatsappNumber}
            </a>
            .
          </p>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-sm font-medium text-ink"
                >
                  Nama atau usaha
                </label>
                <input
                  id="inquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Nama Anda"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "error-name" : undefined}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-border-control bg-canvas px-3.5 text-sm text-ink placeholder:text-muted"
                />
                {errors.name ? (
                  <p
                    id="error-name"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-danger"
                  >
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="inquiry-service"
                  className="block text-sm font-medium text-ink"
                >
                  Layanan yang diminati
                </label>
                <select
                  id="inquiry-service"
                  name="serviceSlug"
                  value={serviceSlug}
                  onChange={(event) => setServiceSlug(event.target.value)}
                  aria-invalid={Boolean(errors.serviceSlug)}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-border-control bg-canvas px-3.5 text-sm text-ink"
                >
                  {services.map((service) => (
                    <option key={service.id} value={service.slug}>
                      {service.title}
                    </option>
                  ))}
                </select>
                {errors.serviceSlug ? (
                  <p
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-danger"
                  >
                    {errors.serviceSlug}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label
                htmlFor="inquiry-message"
                className="block text-sm font-medium text-ink"
              >
                Ringkasan kebutuhan
              </label>
              <textarea
                id="inquiry-message"
                name="message"
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Tuliskan jenis usaha, halaman yang dibutuhkan, dan target waktu tayang."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "error-message" : undefined}
                className="mt-1.5 w-full rounded-lg border border-border-control bg-canvas px-3.5 py-3 text-sm text-ink placeholder:text-muted"
              />
              {errors.message ? (
                <p
                  id="error-message"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-danger"
                >
                  {errors.message}
                </p>
              ) : null}
            </div>

            {requestError ? (
              <div
                role="alert"
                className="rounded-lg border border-danger/30 bg-danger-soft px-4 py-3 text-sm text-danger"
              >
                {requestError}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {submitting ? "Memeriksa brief..." : "Kirim Brief ke WhatsApp"}
            </button>
          </form>

          {result && !result.ok ? (
            <p
              role="alert"
              className="mt-5 rounded-lg border border-danger/30 bg-danger-soft px-4 py-3 text-sm font-medium text-danger"
            >
              {result.statusMessage}
            </p>
          ) : null}

          {result?.ok && result.briefText ? (
            <div
              role="status"
              className="mt-6 rounded-xl bg-primary-soft p-5"
            >
              <p className="text-sm font-semibold text-primary">
                {result.statusMessage}
              </p>
              <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-divider bg-canvas p-4 font-sans text-sm leading-relaxed text-ink">
                {result.briefText}
              </pre>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn-secondary !bg-canvas"
                >
                  {copied ? "Ringkasan Disalin" : "Salin Ringkasan"}
                </button>
                {result.whatsappHref ? (
                  <a
                    href={result.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Buka WhatsApp
                  </a>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
