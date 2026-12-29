import {
  BLOG_POSTS_DATA,
  CAPABILITIES_DATA,
  FAQ_DATA,
  PRICING_DATA,
  PROJECTS_DATA,
  SERVICES_DATA,
  STUDIO_PROFILE,
  WORKFLOW_DATA,
} from "../data/studioData.ts";
import { BlogPost } from "../models/BlogPost.ts";
import { FaqItem } from "../models/FaqItem.ts";
import { Project } from "../models/Project.ts";
import { Service } from "../models/Service.ts";
import type {
  CapabilityDTO,
  PricingPlanDTO,
  ProjectCategory,
  StudioProfileDTO,
  WorkflowStageDTO,
} from "../models/types.ts";

// Repository isolates data access so studioData can later be swapped with a CMS or database.
export class StudioRepository {
  private readonly profile: StudioProfileDTO;
  private readonly projects: readonly Project[];
  private readonly services: readonly Service[];
  private readonly faqs: readonly FaqItem[];
  private readonly capabilities: readonly CapabilityDTO[];
  private readonly workflow: readonly WorkflowStageDTO[];
  private readonly pricing: readonly PricingPlanDTO[];
  private readonly posts: readonly BlogPost[];

  constructor() {
    this.profile = STUDIO_PROFILE;
    this.projects = PROJECTS_DATA.map((item) => new Project(item));
    this.services = SERVICES_DATA.map((item) => new Service(item));
    this.faqs = FAQ_DATA.map((item) => new FaqItem(item));
    this.capabilities = CAPABILITIES_DATA;
    this.workflow = WORKFLOW_DATA;
    this.pricing = PRICING_DATA;
    this.posts = BLOG_POSTS_DATA.map((item) => new BlogPost(item));
  }

  getProfile(): StudioProfileDTO {
    return this.profile;
  }

  listProjects(): readonly Project[] {
    return this.projects;
  }

  filterProjects(category: ProjectCategory, query = ""): Project[] {
    return this.projects.filter((project) =>
      project.matchesFilter(category, query),
    );
  }

  getProjectBySlug(slug: string): Project | undefined {
    return this.projects.find((project) => project.slug === slug);
  }

  listServices(): readonly Service[] {
    return this.services;
  }

  getServiceBySlug(slug: string): Service | undefined {
    return this.services.find((service) => service.slug === slug);
  }

  listFaqs(): readonly FaqItem[] {
    return this.faqs;
  }

  listCapabilities(): readonly CapabilityDTO[] {
    return this.capabilities;
  }

  listWorkflow(): readonly WorkflowStageDTO[] {
    return this.workflow;
  }

  listPricingPlans(): readonly PricingPlanDTO[] {
    return this.pricing;
  }

  listBlogPosts(): readonly BlogPost[] {
    return this.posts;
  }

  getLatestBlogPosts(limit = 2): BlogPost[] {
    return this.posts.slice(0, limit);
  }

  getBlogPostBySlug(slug: string): BlogPost | undefined {
    return this.posts.find((post) => post.slug === slug);
  }
}

export const studioRepository = new StudioRepository();
