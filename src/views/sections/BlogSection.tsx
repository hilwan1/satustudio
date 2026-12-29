import Image from "next/image";
import Link from "next/link";
import type { BlogPostDTO } from "@/models/types";

interface BlogSectionProps {
  posts: BlogPostDTO[];
  headingAs?: "h1" | "h2";
  showAll?: boolean;
  limit?: number;
}

export function BlogPostCard({
  post,
  compact = false,
}: {
  post: BlogPostDTO;
  compact?: boolean;
}) {
  return (
    <li className="group flex flex-col">
      <Link
        href={`/blog/${post.slug}`}
        className="relative block aspect-[3/2] w-full overflow-hidden rounded-xl border border-divider bg-surface"
        aria-label={`Baca artikel ${post.title}`}
      >
        <Image
          src={post.coverImage}
          alt={post.coverAlt}
          fill
          sizes={
            compact
              ? "(max-width: 639px) 100vw, 360px"
              : "(max-width: 768px) 100vw, 520px"
          }
          className="object-cover transition-transform duration-200 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Image
              src="/brand/logo-128.png"
              alt=""
              width={22}
              height={22}
              className="h-[22px] w-[22px] rounded-full border border-divider bg-canvas object-contain p-0.5"
            />
            <span className="text-sm font-medium text-ink">
              {post.authorName}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted">
            <span className="rounded-md bg-surface-warm px-2 py-0.5 font-medium text-muted">
              {post.category}
            </span>
            <span>{post.readingTimeLabel}</span>
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-primary-soft px-2 py-0.5 text-xs font-medium text-primary"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className="mt-3 text-[1.375rem] font-medium leading-[1.2] tracking-[-0.025em] text-ink">
          <Link
            href={`/blog/${post.slug}`}
            className="transition hover:text-primary"
          >
            {post.title}
          </Link>
        </h3>

        <p className="mt-2 flex-1 text-[0.9375rem] leading-[1.6] text-body">
          {post.excerpt}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <time dateTime={post.publishedAt} className="text-xs text-muted">
            {post.publishedLabel}
          </time>
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Baca artikel
          </Link>
        </div>
      </div>
    </li>
  );
}

export function BlogSection({
  posts,
  headingAs = "h2",
  showAll = false,
  limit = 2,
}: BlogSectionProps) {
  const Heading = headingAs;
  const visiblePosts = showAll ? posts : posts.slice(0, limit);

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className={
        showAll
          ? "bg-canvas py-14 sm:py-20"
          : "border-t border-divider bg-canvas py-16 sm:py-24"
      }
    >
      <div className="studio-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <Heading
              id="blog-heading"
              className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.035em] text-ink"
            >
              {showAll ? "Blog & Panduan" : "Catatan & Panduan Web"}
            </Heading>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
              Tulisan singkat mengenai pembuatan website, struktur SEO lokal,
              dan kebutuhan sistem untuk usaha di sekitar Bandung.
            </p>
          </div>

          {!showAll ? (
            <Link
              href="/blog"
              className="inline-flex min-h-[44px] items-center self-start text-[0.9375rem] font-medium text-primary underline-offset-4 hover:underline md:self-auto"
            >
              Lihat semua artikel
              <span aria-hidden="true" className="ml-1.5">
                →
              </span>
            </Link>
          ) : null}
        </div>

        {visiblePosts.length === 0 ? (
          <div className="mt-10 rounded-xl border border-divider bg-surface p-8 text-center">
            <p className="text-base font-medium text-ink">
              Belum ada artikel yang diterbitkan.
            </p>
            <p className="mt-1.5 text-sm text-muted">
              Panduan baru seputar pembuatan website akan tampil di halaman ini.
            </p>
          </div>
        ) : (
          <ul className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-9">
            {visiblePosts.map((post) => (
              <BlogPostCard key={post.id} post={post} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
