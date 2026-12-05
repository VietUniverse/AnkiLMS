import type { MetadataRoute } from "next";
import { BETA_ROUTES } from "../lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", ...BETA_ROUTES] }],
    sitemap: "https://haechivn.com/sitemap.xml",
    host: "https://haechivn.com",
  };
}
