import type { Metadata, MetadataRoute } from "next";
import type { BlogPost } from "../models/BlogPost.ts";
import type { FaqItem } from "../models/FaqItem.ts";
import type { Project } from "../models/Project.ts";
import type { Service } from "../models/Service.ts";
import type { StudioProfileDTO } from "../models/types.ts";

export class SeoController {
  private readonly profile: StudioProfileDTO;

  constructor(profile: StudioProfileDTO) {
    this.profile = profile;
  }

  absoluteUrl(path = "/"): string {
    const cleanBase = this.profile.baseUrl.replace(/\/$/, "");
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    return cleanPath === "/" ? cleanBase : `${cleanBase}${cleanPath}`;
  }

  buildPageMetadata(options: {
    title: string;
    description: string;
    path?: string;
    type?: "website" | "article";
    image?: string;
  }): Metadata {
    const url = this.absoluteUrl(options.path ?? "/");
    const imageUrl = this.absoluteUrl(
      options.image ?? "/portofolio/bayora.webp",
    );
    return {
      title: options.title,
      description: options.description,
      alternates: { canonical: url },
      openGraph: {
        title: options.title,
        description: options.description,
        url,
        siteName: this.profile.brandName,
        locale: "id_ID",
        type: options.type ?? "website",
        images: [
          {
            url: imageUrl,
            width: 1080,
            height: 720,
            alt: options.title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: options.title,
        description: options.description,
        images: [imageUrl],
      },
    };
  }

  buildSiteGraphJsonLd(faqs: readonly FaqItem[]): Record<string, unknown> {
    const baseUrl = this.profile.baseUrl.replace(/\/$/, "");
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ProfessionalService",
          "@id": `${baseUrl}/#organization`,
          name: this.profile.brandName,
          url: baseUrl,
          logo: `${baseUrl}/brand/logo-512.png`,
          description: this.profile.description,
          email: this.profile.contactEmail,
          sameAs: this.profile.socialLinks
            .filter((item) => item.href.startsWith("https://"))
            .map((item) => item.href),
          areaServed: {
            "@type": "Country",
            name: "Indonesia",
          },
          availableLanguage: ["id"],
        },
        {
          "@type": "WebSite",
          "@id": `${baseUrl}/#website`,
          url: baseUrl,
          name: this.profile.brandName,
          description: this.profile.tagline,
          inLanguage: "id-ID",
          publisher: { "@id": `${baseUrl}/#organization` },
        },
        {
          "@type": "FAQPage",
          "@id": `${baseUrl}/#faq`,
          mainEntity: faqs.map((faq) => faq.toJsonLd()),
        },
      ],
    };
  }

  buildProjectJsonLd(project: Project): Record<string, unknown> {
    const url = this.absoluteUrl(`/karya/${project.slug}`);
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
          url,
          image: this.absoluteUrl(project.coverImage),
          genre: project.categoryLabel,
          inLanguage: "id-ID",
          creator: {
            "@type": "ProfessionalService",
            name: this.profile.brandName,
            url: this.absoluteUrl("/"),
          },
        },
        this.buildBreadcrumbNode([
          { name: "Beranda", path: "/" },
          { name: "Karya", path: "/karya" },
          { name: project.title, path: `/karya/${project.slug}` },
        ]),
      ],
    };
  }

  buildServiceJsonLd(service: Service): Record<string, unknown> {
    return {
      "@context": "https://schema.org",
      "@graph": [
        service.toJsonLd(
          this.profile.baseUrl.replace(/\/$/, ""),
          this.profile.brandName,
        ),
        this.buildBreadcrumbNode([
          { name: "Beranda", path: "/" },
          { name: service.title, path: `/layanan/${service.slug}` },
        ]),
      ],
    };
  }

  buildBlogListJsonLd(posts: readonly BlogPost[]): Record<string, unknown> {
    const baseUrl = this.profile.baseUrl.replace(/\/$/, "");
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Blog",
          name: `Blog ${this.profile.brandName}`,
          description:
            "Artikel seputar pembuatan website, struktur SEO lokal, dan pilihan sistem untuk usaha di Bandung dan sekitarnya.",
          url: this.absoluteUrl("/blog"),
          inLanguage: "id-ID",
          publisher: {
            "@type": "ProfessionalService",
            name: this.profile.brandName,
            url: baseUrl,
          },
          blogPost: posts.map((post) =>
            post.toJsonLd(
              this.absoluteUrl(`/blog/${post.slug}`),
              baseUrl,
              this.profile.brandName,
            ),
          ),
        },
        this.buildBreadcrumbNode([
          { name: "Beranda", path: "/" },
          { name: "Blog", path: "/blog" },
        ]),
      ],
    };
  }

  buildBlogPostJsonLd(post: BlogPost): Record<string, unknown> {
    const baseUrl = this.profile.baseUrl.replace(/\/$/, "");
    return {
      "@context": "https://schema.org",
      "@graph": [
        post.toJsonLd(
          this.absoluteUrl(`/blog/${post.slug}`),
          baseUrl,
          this.profile.brandName,
        ),
        this.buildBreadcrumbNode([
          { name: "Beranda", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]),
      ],
    };
  }

  private buildBreadcrumbNode(
    items: Array<{ name: string; path: string }>,
  ): Record<string, unknown> {
    return {
      "@type": "BreadcrumbList",
      itemListElement: items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
        item: this.absoluteUrl(item.path),
      })),
    };
  }

  buildSitemapEntries(
    projects: readonly Project[],
    services: readonly Service[],
    posts: readonly BlogPost[] = [],
  ): MetadataRoute.Sitemap {
    const now = new Date();
    const staticRoutes = [
      { path: "/", priority: 1, changeFrequency: "weekly" as const },
      { path: "/karya", priority: 0.9, changeFrequency: "weekly" as const },
      { path: "/blog", priority: 0.85, changeFrequency: "weekly" as const },
      {
        path: "/kebijakan-privasi",
        priority: 0.3,
        changeFrequency: "yearly" as const,
      },
      {
        path: "/ketentuan-layanan",
        priority: 0.3,
        changeFrequency: "yearly" as const,
      },
    ];

    return [
      ...staticRoutes.map((entry) => ({
        url: this.absoluteUrl(entry.path),
        lastModified: now,
        changeFrequency: entry.changeFrequency,
        priority: entry.priority,
      })),
      ...services.map((service) => ({
        url: this.absoluteUrl(`/layanan/${service.slug}`),
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.85,
      })),
      ...projects.map((project) => ({
        url: this.absoluteUrl(`/karya/${project.slug}`),
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.75,
      })),
      ...posts.map((post) => ({
        url: this.absoluteUrl(`/blog/${post.slug}`),
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.75,
      })),
    ];
  }

  buildRobotsConfig(): MetadataRoute.Robots {
    return {
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      sitemap: this.absoluteUrl("/sitemap.xml"),
    };
  }
}
