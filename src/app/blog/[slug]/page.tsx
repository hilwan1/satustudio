import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteController } from "@/controllers/SiteController";
import { Inquiry } from "@/models/Inquiry";
import { studioRepository } from "@/repositories/StudioRepository";
import { JsonLdScript } from "@/views/components/JsonLdScript";
import { ShareButtons } from "@/views/components/ShareButtons";
import { SiteFooter } from "@/views/layout/SiteFooter";
import { SiteHeader } from "@/views/layout/SiteHeader";
import { BlogPostCard } from "@/views/sections/BlogSection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return studioRepository.listBlogPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const vm = siteController.getBlogDetailViewModel(slug);
  if (!vm) {
    return {};
  }
  return siteController.seo.buildPageMetadata({
    title: vm.post.title,
    description: vm.post.excerpt,
    path: `/blog/${vm.post.slug}`,
    type: "article",
    image: vm.post.coverImage,
  });
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const vm = siteController.getBlogDetailViewModel(slug);
  if (!vm) {
    notFound();
  }

  const waHref = Inquiry.buildWhatsAppHref(
    vm.profile.whatsappNumber,
    `Halo ${vm.profile.brandName}, saya baru membaca artikel "${vm.post.title}" dan ingin konsultasi website.`,
  );

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <JsonLdScript data={vm.jsonLd} />
      <SiteHeader
        brandName={vm.profile.brandName}
        whatsappNumber={vm.profile.whatsappNumber}
        services={vm.services}
      />

      <main id="konten-utama" className="flex-1 py-12 sm:py-20">
        <article className="studio-container max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-ink">
                  Beranda
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blog" className="hover:text-ink">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-ink" aria-current="page">
                {vm.post.category}
              </li>
            </ol>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
            <span className="rounded-md bg-primary-soft px-2.5 py-1 font-medium text-primary">
              {vm.post.category}
            </span>
            <span className="text-muted">{vm.post.locationTag}</span>
            <span aria-hidden="true" className="text-divider">
              |
            </span>
            <time dateTime={vm.post.publishedAt} className="text-muted">
              {vm.post.publishedLabel}
            </time>
            <span className="text-muted">{vm.post.readingTimeLabel}</span>
          </div>

          <h1 className="mt-4 text-[clamp(1.9rem,4.1vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.035em] text-ink">
            {vm.post.title}
          </h1>

          <p className="mt-4 text-base leading-[1.7] text-body sm:text-lg">
            {vm.post.excerpt}
          </p>

          <p className="mt-3 text-sm text-muted">Ditulis oleh {vm.post.authorName}</p>

          <div className="relative mt-8 aspect-[3/2] w-full overflow-hidden rounded-2xl border border-divider bg-surface-warm">
            <Image
              src={vm.post.coverImage}
              alt={vm.post.coverAlt}
              fill
              priority
              sizes="(max-width: 767px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <div className="mt-10 space-y-9 border-t border-divider pt-10">
            {vm.post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-[clamp(1.25rem,2.4vw,1.6rem)] font-medium leading-[1.25] tracking-[-0.025em] text-ink">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-[0.96875rem] leading-[1.75] text-body"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="mt-4 space-y-2.5 text-[0.95rem] leading-[1.65] text-body">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {vm.post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8">
            <ShareButtons
              url={vm.shareUrl}
              title={vm.post.title}
              excerpt={vm.post.excerpt}
            />
          </div>

          <div className="mt-7 flex flex-wrap gap-3 border-t border-divider pt-7">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Konsultasi via WhatsApp
            </a>
            <Link href="/#harga" className="btn-secondary">
              Lihat Daftar Harga
            </Link>
            <Link href="/blog" className="btn-secondary">
              Kembali ke Blog
            </Link>
          </div>

          {vm.related.length > 0 ? (
            <section
              aria-labelledby="related-blog-heading"
              className="mt-14 border-t border-divider pt-10"
            >
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2
                  id="related-blog-heading"
                  className="text-xl font-medium tracking-[-0.025em] text-ink"
                >
                  Artikel Lainnya
                </h2>
                <Link
                  href="/blog"
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  Lihat semua artikel
                  <span aria-hidden="true" className="ml-1.5">
                    →
                  </span>
                </Link>
              </div>
              <ul className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
                {vm.related.map((item) => (
                  <BlogPostCard key={item.id} post={item} compact />
                ))}
              </ul>
            </section>
          ) : null}
        </article>
      </main>

      <SiteFooter profile={vm.profile} services={vm.services} />
    </div>
  );
}
