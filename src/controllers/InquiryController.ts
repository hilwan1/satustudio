import { Inquiry } from "../models/Inquiry.ts";
import type { InquiryInput, InquiryResult } from "../models/types.ts";
import {
  studioRepository,
  type StudioRepository,
} from "../repositories/StudioRepository.ts";

export class InquiryController {
  private readonly repo: StudioRepository;

  constructor(repo: StudioRepository = studioRepository) {
    this.repo = repo;
  }

  submit(rawInput: Partial<InquiryInput>): InquiryResult {
    const inquiry = new Inquiry({
      name: typeof rawInput.name === "string" ? rawInput.name : "",
      serviceSlug:
        typeof rawInput.serviceSlug === "string" ? rawInput.serviceSlug : "",
      message: typeof rawInput.message === "string" ? rawInput.message : "",
    });

    const services = this.repo.listServices();
    const allowedSlugs = services.map((service) => service.slug);
    const errors = inquiry.validate(allowedSlugs);

    if (Object.keys(errors).length > 0) {
      return {
        ok: false,
        errors,
        statusMessage: "Periksa kembali kolom yang ditandai sebelum mengirim.",
      };
    }

    const profile = this.repo.getProfile();
    const matchedService = services.find(
      (service) => service.slug === inquiry.serviceSlug,
    );
    const serviceLabel = matchedService ? matchedService.title : inquiry.serviceSlug;

    const briefText = inquiry.toFormattedBrief(serviceLabel);
    const whatsappHref = Inquiry.buildWhatsAppHref(
      profile.whatsappNumber,
      briefText,
    );

    return {
      ok: true,
      errors: {},
      briefText,
      whatsappHref,
      statusMessage:
        "Brief lolos validasi dan siap dikirim ke WhatsApp resmi kami.",
    };
  }
}

export const inquiryController = new InquiryController();
