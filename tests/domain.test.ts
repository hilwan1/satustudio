import assert from "node:assert/strict";
import test from "node:test";
import { InquiryController } from "../src/controllers/InquiryController.ts";
import { SiteController } from "../src/controllers/SiteController.ts";
import { ContrastColor } from "../src/models/ContrastColor.ts";
import { Inquiry } from "../src/models/Inquiry.ts";
import { StudioRepository } from "../src/repositories/StudioRepository.ts";

const repo = new StudioRepository();
const site = new SiteController(repo);
const inquiryCtrl = new InquiryController(repo);

test("ContrastColor verifies #3E6256 meets WCAG AA on white and soft tint", () => {
  const primary = new ContrastColor("#3E6256");
  const white = new ContrastColor("#FFFFFF");
  const soft = new ContrastColor("#EDF2F0");

  const onWhite = white.auditAgainst(primary, "Primary button");
  assert.equal(onWhite.ratio, 6.8);
  assert.equal(onWhite.passesNormal, true);

  const onSoft = primary.auditAgainst(soft, "Soft badge");
  assert.equal(onSoft.passesNormal, true);
  assert.throws(() => new ContrastColor("not-a-color"));
});

test("StudioRepository filters projects accurately by category and search", () => {
  const all = repo.listProjects();
  assert.equal(all.length, 7);

  const landing = repo.filterProjects("landing-page");
  assert.equal(landing.length, 1);
  assert.equal(landing[0]?.slug, "abadirent");

  const profile = repo.filterProjects("company-profile");
  assert.equal(profile.length, 2);
  assert.ok(profile.some((p) => p.slug === "penerbit-berkisah"));
  assert.ok(profile.some((p) => p.slug === "bayora"));

  const byTech = repo.filterProjects("web-kustom", "python");
  assert.equal(byTech.length, 1);
  assert.equal(byTech[0]?.slug, "orderqu");

  const nextalent = repo.filterProjects("web-kustom", "livewire");
  assert.equal(nextalent.length, 1);
  assert.equal(nextalent[0]?.slug, "nextalent");

  const astra = repo.filterProjects("web-kustom", "postgresql");
  assert.equal(astra.length, 1);
  assert.equal(astra[0]?.slug, "astra-ecommerce");

  const laravel13 = repo.filterProjects("semua", "laravel 13");
  assert.equal(laravel13.length, 2);
  assert.ok(laravel13.some((p) => p.slug === "kayzura-tour-and-travel"));
  assert.ok(laravel13.some((p) => p.slug === "bayora"));

  const empty = repo.filterProjects("web-kustom", "tidak-ada-kata-ini");
  assert.equal(empty.length, 0);

  for (const project of all) {
    if (project.demoUrl !== undefined) {
      assert.ok(
        project.demoUrl.startsWith("https://"),
        `Expected https demoUrl for ${project.slug}`,
      );
    }
  }
});

test("InquiryController rejects invalid inputs and formats valid briefs", () => {
  const bad = inquiryCtrl.submit({
    name: "A",
    serviceSlug: "unknown",
    message: "terlalu singkat",
  });
  assert.equal(bad.ok, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.serviceSlug);
  assert.ok(bad.errors.message);

  const good = inquiryCtrl.submit({
    name: "Tester Studio",
    serviceSlug: "company-profile",
    message: "Kami membutuhkan website company profile dengan tiga halaman layanan.",
  });
  assert.equal(good.ok, true);
  assert.ok(good.briefText?.includes("Company Profile"));
  assert.ok(!good.briefText?.includes("Email balasan"));
  assert.ok(good.whatsappHref?.startsWith("https://wa.me/6283865157423?text="));

  const waHref = Inquiry.buildWhatsAppHref(
    repo.getProfile().whatsappNumber,
    "Halo satustudio.id, saya ingin konsultasi.",
  );
  assert.ok(waHref.startsWith("https://wa.me/6283865157423?text="));
});

test("StudioRepository exposes 3 pricing tiers across 3 service categories", () => {
  const plans = repo.listPricingPlans();
  assert.equal(plans.length, 9);
  assert.equal(plans.filter((p) => p.category === "landing-page").length, 3);
  assert.equal(plans.filter((p) => p.category === "company-profile").length, 3);
  assert.equal(plans.filter((p) => p.category === "web-kustom").length, 3);
  for (const plan of plans) {
    assert.equal(
      new Set(plan.features).size,
      plan.features.length,
      `Duplicate feature in plan ${plan.id}`,
    );
  }
});

test("StudioRepository exposes blog posts capped for home preview", () => {
  const posts = repo.listBlogPosts();
  assert.equal(posts.length, 2);
  assert.equal(repo.getLatestBlogPosts(2).length, 2);
  assert.equal(repo.getLatestBlogPosts(1).length, 1);

  const bandungPost = repo.getBlogPostBySlug(
    "memilih-jasa-pembuatan-website-bandung-barat",
  );
  assert.ok(bandungPost);
  assert.ok(bandungPost.sections.length >= 3);
  assert.equal(repo.getBlogPostBySlug("tidak-ada"), undefined);

  const detailVm = site.getBlogDetailViewModel(bandungPost.slug);
  assert.ok(detailVm);
  const graph = detailVm.jsonLd["@graph"] as Array<{ "@type": string }>;
  assert.ok(graph.some((node) => node["@type"] === "BlogPosting"));
  assert.ok(detailVm.shareUrl.endsWith(`/blog/${bandungPost.slug}`));
});

test("SeoController generates structured graph, sitemap, and robots config", () => {
  const vm = site.getHomeViewModel();
  const graph = vm.jsonLd["@graph"] as Array<{ "@type": string }>;
  const types = graph.map((node) => node["@type"]);
  assert.ok(types.includes("ProfessionalService"));
  assert.ok(types.includes("WebSite"));
  assert.ok(types.includes("FAQPage"));
  assert.equal(vm.blogPosts.length, 2);

  const sitemap = site.seo.buildSitemapEntries(
    repo.listProjects(),
    repo.listServices(),
    repo.listBlogPosts(),
  );
  assert.equal(sitemap.length, 17);
  const robots = site.seo.buildRobotsConfig();
  assert.ok(robots.sitemap?.toString().endsWith("/sitemap.xml"));
});
