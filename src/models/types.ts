export type ProjectCategory =
  | "semua"
  | "landing-page"
  | "company-profile"
  | "web-kustom";

export type ProjectCategoryKey = Exclude<ProjectCategory, "semua">;

export interface StudioProfileDTO {
  brandName: string;
  domain: string;
  baseUrl: string;
  tagline: string;
  description: string;
  locationLabel: string;
  contactEmail: string;
  whatsappNumber: string;
  contactConfigured: boolean;
  primaryColor: string;
  socialLinks: Array<{ label: string; href: string }>;
}

export interface ProjectDTO {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategoryKey;
  categoryLabel: string;
  summary: string;
  subjectLabel: string;
  isDemoConcept: boolean;
  deliverables: string[];
  stack: string[];
  challenge: string;
  approach: string;
  outcomeNote: string;
  demoUrl?: string;
  coverImage: string;
  coverAlt: string;
  testimonialLabel?: string;
  testimonialQuote?: string;
  testimonialRating?: number;
}

export interface ServiceDTO {
  id: string;
  slug: ProjectCategoryKey;
  title: string;
  shortLabel: string;
  summary: string;
  idealFor: string;
  timelineLabel: string;
  deliverables: string[];
  scopeNotes: string[];
}

export interface FaqItemDTO {
  id: string;
  question: string;
  answer: string;
}

export interface CapabilityDTO {
  id: string;
  title: string;
  description: string;
}

export interface WorkflowStageDTO {
  id: string;
  label: string;
  status: string;
  detail: string;
}

export interface InquiryInput {
  name: string;
  serviceSlug: string;
  message: string;
}

export interface InquiryFieldErrors {
  name?: string;
  serviceSlug?: string;
  message?: string;
}

export interface InquiryResult {
  ok: boolean;
  errors: InquiryFieldErrors;
  briefText?: string;
  whatsappHref?: string;
  statusMessage: string;
}

export type PricingCategory =
  | "landing-page"
  | "company-profile"
  | "web-kustom";

export interface PricingPlanDTO {
  id: string;
  category: PricingCategory;
  categoryLabel: string;
  name: string;
  subtitle: string;
  priceLabel: string;
  unitLabel: string;
  highlighted?: boolean;
  badgeLabel?: string;
  features: string[];
  ctaLabel: string;
}

export interface BlogSectionDTO {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPostDTO {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  locationTag: string;
  publishedAt: string;
  publishedLabel: string;
  readingTimeLabel: string;
  authorName: string;
  coverImage: string;
  coverAlt: string;
  tags: string[];
  sections: BlogSectionDTO[];
}

export interface ContrastAuditDTO {
  label: string;
  foreground: string;
  background: string;
  ratio: number;
  passesNormal: boolean;
  passesLarge: boolean;
}
