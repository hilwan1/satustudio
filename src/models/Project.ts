import { StudioEntity } from "./StudioEntity.ts";
import type {
  ProjectCategory,
  ProjectCategoryKey,
  ProjectDTO,
} from "./types.ts";

const CATEGORY_LABELS: Record<ProjectCategoryKey, string> = {
  "landing-page": "Landing Page",
  "company-profile": "Company Profile",
  "web-kustom": "Web Kustom",
};

export class Project extends StudioEntity<ProjectDTO> {
  readonly title: string;
  readonly category: ProjectCategoryKey;
  readonly summary: string;
  readonly subjectLabel: string;
  readonly isDemoConcept: boolean;
  readonly deliverables: readonly string[];
  readonly stack: readonly string[];
  readonly challenge: string;
  readonly approach: string;
  readonly outcomeNote: string;
  readonly demoUrl?: string;
  readonly coverImage: string;
  readonly coverAlt: string;
  readonly testimonialLabel?: string;
  readonly testimonialQuote?: string;
  readonly testimonialRating?: number;

  constructor(data: Omit<ProjectDTO, "categoryLabel">) {
    super(data.id, data.slug);
    this.title = data.title;
    this.category = data.category;
    this.summary = data.summary;
    this.subjectLabel = data.subjectLabel;
    this.isDemoConcept = data.isDemoConcept;
    this.deliverables = Object.freeze([...data.deliverables]);
    this.stack = Object.freeze([...data.stack]);
    this.challenge = data.challenge;
    this.approach = data.approach;
    this.outcomeNote = data.outcomeNote;
    this.demoUrl = data.demoUrl;
    this.coverImage = data.coverImage;
    this.coverAlt = data.coverAlt;
    this.testimonialLabel = data.testimonialLabel;
    this.testimonialQuote = data.testimonialQuote;
    this.testimonialRating = data.testimonialRating;
  }

  get categoryLabel(): string {
    return CATEGORY_LABELS[this.category];
  }

  matchesFilter(category: ProjectCategory, query: string): boolean {
    if (category !== "semua" && this.category !== category) {
      return false;
    }
    const needle = query.trim().toLowerCase();
    if (!needle) {
      return true;
    }
    const haystack = [
      this.title,
      this.summary,
      this.categoryLabel,
      this.subjectLabel,
      ...this.stack,
      ...this.deliverables,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  }

  toPlain(): ProjectDTO {
    return {
      id: this.id,
      slug: this.slug,
      title: this.title,
      category: this.category,
      categoryLabel: this.categoryLabel,
      summary: this.summary,
      subjectLabel: this.subjectLabel,
      isDemoConcept: this.isDemoConcept,
      deliverables: [...this.deliverables],
      stack: [...this.stack],
      challenge: this.challenge,
      approach: this.approach,
      outcomeNote: this.outcomeNote,
      demoUrl: this.demoUrl,
      coverImage: this.coverImage,
      coverAlt: this.coverAlt,
      testimonialLabel: this.testimonialLabel,
      testimonialQuote: this.testimonialQuote,
      testimonialRating: this.testimonialRating,
    };
  }
}
