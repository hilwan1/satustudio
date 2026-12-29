import { StudioEntity } from "./StudioEntity.ts";
import type { ProjectCategoryKey, ServiceDTO } from "./types.ts";

export class Service extends StudioEntity<ServiceDTO> {
  readonly serviceSlug: ProjectCategoryKey;
  readonly title: string;
  readonly shortLabel: string;
  readonly summary: string;
  readonly idealFor: string;
  readonly timelineLabel: string;
  readonly deliverables: readonly string[];
  readonly scopeNotes: readonly string[];

  constructor(data: ServiceDTO) {
    super(data.id, data.slug);
    this.serviceSlug = data.slug;
    this.title = data.title;
    this.shortLabel = data.shortLabel;
    this.summary = data.summary;
    this.idealFor = data.idealFor;
    this.timelineLabel = data.timelineLabel;
    this.deliverables = Object.freeze([...data.deliverables]);
    this.scopeNotes = Object.freeze([...data.scopeNotes]);
  }

  toJsonLd(baseUrl: string, providerName: string): Record<string, unknown> {
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      name: this.title,
      description: this.summary,
      url: `${baseUrl}/layanan/${this.slug}`,
      provider: {
        "@type": "ProfessionalService",
        name: providerName,
        url: baseUrl,
      },
      areaServed: {
        "@type": "Country",
        name: "Indonesia",
      },
      serviceType: this.title,
    };
  }

  toPlain(): ServiceDTO {
    return {
      id: this.id,
      slug: this.serviceSlug,
      title: this.title,
      shortLabel: this.shortLabel,
      summary: this.summary,
      idealFor: this.idealFor,
      timelineLabel: this.timelineLabel,
      deliverables: [...this.deliverables],
      scopeNotes: [...this.scopeNotes],
    };
  }
}
