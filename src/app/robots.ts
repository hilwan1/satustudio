import type { MetadataRoute } from "next";
import { siteController } from "@/controllers/SiteController";

export default function robots(): MetadataRoute.Robots {
  return siteController.seo.buildRobotsConfig();
}
