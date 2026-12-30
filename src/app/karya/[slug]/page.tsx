import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteController } from "@/controllers/SiteController";
import { studioRepository } from "@/repositories/StudioRepository";
import { JsonLdScript } from "@/views/components/JsonLdScript";
import { ProjectPreviewArt } from "@/views/components/ProjectPreviewArt";
import { SiteFooter } from "@/views/layout/SiteFooter";
import { SiteHeader } from "@/views/layout/SiteHeader";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return studioRepository.listProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const vm = siteController.getProjectDetailViewModel(slug);
  if (!vm) {
    return {};
  }
  return siteController.seo.buildPageMetadata({
    title: vm.project.title,
    description: vm.project.summary,
    path: `/karya/${vm.project.slug}`,
    type: "article",
    image: vm.project.coverImage,
  });
}

export default async function KaryaDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const vm = siteController.getProjectDetailViewModel(slug);
  if (!vm) {
    notFound();
  }
  const { services } = siteController.getPortfolioViewModel();

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <JsonLdScript data={vm.jsonLd} />
      <SiteHeader
        brandName={vm.profile.brandName}
        whatsappNumber={vm.profile.whatsappNumber}
        services={services}
      />

      <main id="konten-utama" className="flex-1 py-12 sm:py-20">
        <article className="studio-container max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-ink">
                  Beranda
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/karya" className="hover:text-ink">
                  Karya
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-ink" aria-current="page">
                {vm.project.title}
              </li>
            </ol>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary">
              {vm.project.categoryLabel}
            </span>
            {vm.project.isDemoConcept ? (
              <span className="rounded-md border border-divider bg-surface px-2.5 py-1 text-xs font-medium text-muted">
                Konsep Demo
              </span>
            ) : null}
          </div>

          <h1 className="mt-4 text-[clamp(2rem,4.4vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.035em] text-ink">
            {vm.project.title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-[1.65] text-body sm:text-lg">
            {vm.project.summary}
          </p>

          <div className="mt-8">
            <ProjectPreviewArt project={vm.project} />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 border-t border-divider pt-10 md:grid-cols-2">
            <div>
              <h2 className="text-lg font-semibold text-ink">Tantangan</h2>
              <p className="mt-2.5 text-[0.9375rem] leading-[1.65] text-body">
                {vm.project.challenge}
              </p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-ink">Pendekatan</h2>
              <p className="mt-2.5 text-[0.9375rem] leading-[1.65] text-body">
                {vm.project.approach}
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 rounded-xl bg-surface p-6 sm:grid-cols-2 sm:p-8">
            <div>
              <h2 className="text-base font-semibold text-ink">Cakupan</h2>
              <ul className="mt-3 space-y-2 text-sm text-body">
                {vm.project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-base font-semibold text-ink">
                Teknologi & Catatan
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {vm.project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-divider bg-canvas px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                {vm.project.outcomeNote}
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {vm.project.demoUrl ? (
              <a
                href={vm.project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Kunjungi Demo Website
              </a>
            ) : null}
            <Link
              href="/#konsultasi"
              className={vm.project.demoUrl ? "btn-secondary" : "btn-primary"}
            >
              Diskusikan Proyek Serupa
            </Link>
            <Link href="/karya" className="btn-secondary">
              Kembali ke Arsip Karya
            </Link>
          </div>

          {vm.related.length > 0 ? (
            <section
              aria-labelledby="related-heading"
              className="mt-16 border-t border-divider pt-10"
            >
              <h2
                id="related-heading"
                className="text-xl font-medium tracking-[-0.025em] text-ink"
              >
                Karya Lainnya
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {vm.related.map((item) => (
                  <Link
                    key={item.id}
                    href={`/karya/${item.slug}`}
                    className="rounded-xl border border-divider bg-surface p-5 transition hover:border-primary/40"
                  >
                    <p className="text-xs font-medium text-primary">
                      {item.categoryLabel}
                    </p>
                    <p className="mt-1.5 text-base font-medium text-ink">
                      {item.title}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </article>
      </main>

      <SiteFooter profile={vm.profile} services={services} />
    </div>
  );
}
