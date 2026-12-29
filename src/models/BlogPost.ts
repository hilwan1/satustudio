import { StudioEntity } from "./StudioEntity.ts";
import type { BlogPostDTO, BlogSectionDTO } from "./types.ts";

export class BlogPost extends StudioEntity<BlogPostDTO> {
  readonly title: string;
  readonly excerpt: string;
  readonly category: string;
  readonly locationTag: string;
  readonly publishedAt: string;
  readonly publishedLabel: string;
  readonly readingTimeLabel: string;
  readonly authorName: string;
  readonly coverImage: string;
  readonly coverAlt: string;
  readonly tags: readonly string[];
  readonly sections: readonly BlogSectionDTO[];

  constructor(data: BlogPostDTO) {
    super(data.id, data.slug);
    this.title = data.title;
    this.excerpt = data.excerpt;
    this.category = data.category;
    this.locationTag = data.locationTag;
    this.publishedAt = data.publishedAt;
    this.publishedLabel = data.publishedLabel;
    this.readingTimeLabel = data.readingTimeLabel;
    this.authorName = data.authorName;
    this.coverImage = data.coverImage;
    this.coverAlt = data.coverAlt;
    this.tags = Object.freeze([...data.tags]);
    this.sections = Object.freeze(
      data.sections.map((section) => ({
        heading: section.heading,
        paragraphs: [...section.paragraphs],
        ...(section.bullets ? { bullets: [...section.bullets] } : {}),
      })),
    );
  }

  toPlain(): BlogPostDTO {
    return {
      id: this.id,
      slug: this.slug,
      title: this.title,
      excerpt: this.excerpt,
      category: this.category,
      locationTag: this.locationTag,
      publishedAt: this.publishedAt,
      publishedLabel: this.publishedLabel,
      readingTimeLabel: this.readingTimeLabel,
      authorName: this.authorName,
      coverImage: this.coverImage,
      coverAlt: this.coverAlt,
      tags: [...this.tags],
      sections: this.sections.map((section) => ({
        heading: section.heading,
        paragraphs: [...section.paragraphs],
        ...(section.bullets ? { bullets: [...section.bullets] } : {}),
      })),
    };
  }

  toJsonLd(
    url: string,
    baseUrl: string,
    brandName: string,
  ): Record<string, unknown> {
    return {
      "@type": "BlogPosting",
      headline: this.title,
      description: this.excerpt,
      url,
      mainEntityOfPage: url,
      image: `${baseUrl}${this.coverImage}`,
      datePublished: this.publishedAt,
      dateModified: this.publishedAt,
      inLanguage: "id-ID",
      articleSection: this.category,
      keywords: this.tags.join(", "),
      author: {
        "@type": "Organization",
        name: this.authorName,
        url: baseUrl,
      },
      publisher: {
        "@type": "ProfessionalService",
        name: brandName,
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/brand/logo-512.png`,
        },
      },
    };
  }
}
