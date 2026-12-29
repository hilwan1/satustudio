import { ContrastColor } from "../models/ContrastColor.ts";
import type {
  BlogPostDTO,
  CapabilityDTO,
  ContrastAuditDTO,
  FaqItemDTO,
  PricingPlanDTO,
  ProjectDTO,
  ServiceDTO,
  StudioProfileDTO,
  WorkflowStageDTO,
} from "../models/types.ts";
import {
  studioRepository,
  type StudioRepository,
} from "../repositories/StudioRepository.ts";
import { SeoController } from "./SeoController.ts";

export interface HomeViewModel {
  profile: StudioProfileDTO;
  services: ServiceDTO[];
  projects: ProjectDTO[];
  blogPosts: BlogPostDTO[];
  faqs: FaqItemDTO[];
  capabilities: CapabilityDTO[];
  workflow: WorkflowStageDTO[];
  pricing: PricingPlanDTO[];
  contrastAudits: ContrastAuditDTO[];
  jsonLd: Record<string, unknown>;
}

export class SiteController {
  private readonly repo: StudioRepository;
  readonly seo: SeoController;

  constructor(repo: StudioRepository = studioRepository) {
    this.repo = repo;
    this.seo = new SeoController(repo.getProfile());
  }

  getHomeViewModel(): HomeViewModel {
    const profile = this.repo.getProfile();
    const faqs = this.repo.listFaqs();
    return {
      profile,
      services: this.repo.listServices().map((item) => item.toPlain()),
      projects: this.repo.listProjects().map((item) => item.toPlain()),
      blogPosts: this.repo.getLatestBlogPosts(2).map((item) => item.toPlain()),
      faqs: faqs.map((item) => item.toPlain()),
      capabilities: [...this.repo.listCapabilities()],
      workflow: [...this.repo.listWorkflow()],
      pricing: [...this.repo.listPricingPlans()],
      contrastAudits: this.buildContrastAudits(profile.primaryColor),
      jsonLd: this.seo.buildSiteGraphJsonLd(faqs),
    };
  }

  getPortfolioViewModel(): {
    profile: StudioProfileDTO;
    projects: ProjectDTO[];
    services: ServiceDTO[];
  } {
    return {
      profile: this.repo.getProfile(),
      projects: this.repo.listProjects().map((item) => item.toPlain()),
      services: this.repo.listServices().map((item) => item.toPlain()),
    };
  }

  getProjectDetailViewModel(slug: string) {
    const project = this.repo.getProjectBySlug(slug);
    if (!project) {
      return null;
    }
    return {
      profile: this.repo.getProfile(),
      project: project.toPlain(),
      related: this.repo
        .listProjects()
        .filter((item) => item.slug !== slug)
        .map((item) => item.toPlain()),
      jsonLd: this.seo.buildProjectJsonLd(project),
    };
  }

  getServiceDetailViewModel(slug: string) {
    const service = this.repo.getServiceBySlug(slug);
    if (!service) {
      return null;
    }
    return {
      profile: this.repo.getProfile(),
      service: service.toPlain(),
      otherServices: this.repo
        .listServices()
        .filter((item) => item.slug !== slug)
        .map((item) => item.toPlain()),
      projects: this.repo
        .filterProjects(service.serviceSlug)
        .map((item) => item.toPlain()),
      jsonLd: this.seo.buildServiceJsonLd(service),
    };
  }

  getBlogListViewModel() {
    const posts = this.repo.listBlogPosts();
    return {
      profile: this.repo.getProfile(),
      services: this.repo.listServices().map((item) => item.toPlain()),
      posts: posts.map((item) => item.toPlain()),
      jsonLd: this.seo.buildBlogListJsonLd(posts),
    };
  }

  getBlogDetailViewModel(slug: string) {
    const post = this.repo.getBlogPostBySlug(slug);
    if (!post) {
      return null;
    }
    return {
      profile: this.repo.getProfile(),
      services: this.repo.listServices().map((item) => item.toPlain()),
      post: post.toPlain(),
      related: this.repo
        .listBlogPosts()
        .filter((item) => item.slug !== slug)
        .slice(0, 2)
        .map((item) => item.toPlain()),
      shareUrl: this.seo.absoluteUrl(`/blog/${post.slug}`),
      jsonLd: this.seo.buildBlogPostJsonLd(post),
    };
  }

  private buildContrastAudits(primaryHex: string): ContrastAuditDTO[] {
    const primary = new ContrastColor(primaryHex);
    const white = new ContrastColor("#FFFFFF");
    const ink = new ContrastColor("#141917");
    const body = new ContrastColor("#4A524E");
    const stone = new ContrastColor("#FBFAF9");
    return [
      white.auditAgainst(primary, "Teks putih di atas tombol utama"),
      ink.auditAgainst(white, "Judul utama di atas kanvas putih"),
      body.auditAgainst(stone, "Paragraf di atas panel hangat"),
    ];
  }
}

export const siteController = new SiteController();
