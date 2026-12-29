import type { MetadataRoute } from "next";
import { siteController } from "@/controllers/SiteController";
import { studioRepository } from "@/repositories/StudioRepository";

export default function sitemap(): MetadataRoute.Sitemap {
  return siteController.seo.buildSitemapEntries(
    studioRepository.listProjects(),
    studioRepository.listServices(),
    studioRepository.listBlogPosts(),
  );
}
