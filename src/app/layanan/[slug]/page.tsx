import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteController } from "@/controllers/SiteController";
import { studioRepository } from "@/repositories/StudioRepository";
import { JsonLdScript } from "@/views/components/JsonLdScript";
import { SiteFooter } from "@/views/layout/SiteFooter";
import { SiteHeader } from "@/views/layout/SiteHeader";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return studioRepository.listServices().map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const vm = siteController.getServiceDetailViewModel(slug);
  if (!vm) {
    return {};
  }
  return siteController.seo.buildPageMetadata({
    title: `Layanan ${vm.service.title}`,
    description: vm.service.summary,
    path: `/layanan/${vm.service.slug}`,
  });
}

export default async function LayananDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const vm = siteController.getServiceDetailViewModel(slug);
  if (!vm) {
    notFound();
  }
  const allServices = siteController.getPortfolioViewModel().services;

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <JsonLdScript data={vm.jsonLd} />
      <SiteHeader
        brandName={vm.profile.brandName}
        whatsappNumber={vm.profile.whatsappNumber}
        services={allServices}
      />

      <main id="konten-utama" className="flex-1 py-12 sm:py-20">
        <div className="studio-container max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-ink">
                  Beranda
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-ink" aria-current="page">
                {vm.service.title}
              </li>
            </ol>
          </nav>

          <p className="mt-6 text-sm font-medium text-primary">Layanan</p>
          <h1 className="mt-2 text-[clamp(2rem,4.4vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.035em] text-ink">
            {vm.service.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.65] text-body sm:text-lg">
            {vm.service.summary}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 rounded-xl bg-surface p-6 sm:grid-cols-2 sm:p-8">
            <div>
              <h2 className="text-base font-semibold text-ink">Cocok untuk</h2>
              <p className="mt-2 text-sm leading-relaxed text-body">
                {vm.service.idealFor}
              </p>
            </div>
            <div>
              <h2 className="text-base font-semibold text-ink">
                Jadwal Pengerjaan
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-body">
                {vm.service.timelineLabel}
              </p>
            </div>
          </div>

          <section className="mt-10" aria-labelledby="deliverables-heading">
            <h2
              id="deliverables-heading"
              className="text-xl font-medium tracking-[-0.025em] text-ink"
            >
              Yang Anda terima
            </h2>
            <ul className="mt-4 space-y-3 border-t border-divider pt-5">
              {vm.service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[0.9375rem] text-body sm:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-2 w-3.5 shrink-0 -rotate-45 border-b-2 border-l-2 border-primary"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10" aria-labelledby="scope-heading">
            <h2
              id="scope-heading"
              className="text-lg font-medium tracking-[-0.02em] text-ink"
            >
              Catatan Cakupan
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
              {vm.service.scopeNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>

          {vm.projects.length > 0 ? (
            <section className="mt-12 border-t border-divider pt-10">
              <h2 className="text-lg font-medium text-ink">Contoh Terkait</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {vm.projects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/karya/${project.slug}`}
                    className="rounded-xl border border-divider bg-surface p-5 transition hover:border-primary/40"
                  >
                    <span className="text-xs font-medium text-muted">
                      {project.isDemoConcept ? "Konsep Demo" : project.categoryLabel}
                    </span>
                    <p className="mt-1 text-base font-medium text-ink">
                      {project.title}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/#konsultasi" className="btn-primary">
              Ajukan Brief {vm.service.title}
            </Link>
            <Link href="/karya" className="btn-secondary">
              Lihat Arsip Karya
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter profile={vm.profile} services={allServices} />
    </div>
  );
}
