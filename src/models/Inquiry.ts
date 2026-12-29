import type { InquiryFieldErrors, InquiryInput } from "./types.ts";

export class Inquiry {
  readonly name: string;
  readonly serviceSlug: string;
  readonly message: string;

  constructor(input: InquiryInput) {
    this.name = input.name.trim();
    this.serviceSlug = input.serviceSlug.trim();
    this.message = input.message.trim();
  }

  validate(allowedServiceSlugs: readonly string[]): InquiryFieldErrors {
    const errors: InquiryFieldErrors = {};

    if (this.name.length < 2) {
      errors.name = "Isi nama lengkap atau nama usaha minimal 2 karakter.";
    } else if (this.name.length > 80) {
      errors.name = "Nama maksimal 80 karakter.";
    }

    if (!allowedServiceSlugs.includes(this.serviceSlug)) {
      errors.serviceSlug = "Pilih jenis layanan yang sesuai.";
    }

    if (this.message.length < 20) {
      errors.message =
        "Ceritakan kebutuhan website Anda minimal 20 karakter agar mudah ditinjau.";
    } else if (this.message.length > 2000) {
      errors.message = "Ringkasan kebutuhan maksimal 2.000 karakter.";
    }

    return errors;
  }

  toFormattedBrief(serviceLabel: string): string {
    return [
      `Halo satustudio.id, saya ingin mendiskusikan pembuatan website.`,
      ``,
      `Nama: ${this.name}`,
      `Layanan: ${serviceLabel}`,
      `Kebutuhan:`,
      this.message,
    ].join("\n");
  }

  toMailtoHref(recipientEmail: string, serviceLabel: string): string {
    const subject = `Diskusi Proyek ${serviceLabel} dari ${this.name}`;
    const body = this.toFormattedBrief(serviceLabel);
    const params = new URLSearchParams({ subject, body });
    // URLSearchParams encodes spaces as '+'; mail clients expect '%20'.
    const encoded = params.toString().replace(/\+/g, "%20");
    return `mailto:${recipientEmail}?${encoded}`;
  }

  static buildWhatsAppHref(phoneNumber: string, message: string): string {
    const digits = phoneNumber.replace(/\D/g, "");
    const text = message.trim();
    if (!text) {
      return `https://wa.me/${digits}`;
    }
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  }
}
