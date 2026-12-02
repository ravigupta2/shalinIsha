import type { MetadataRoute } from "next";
import { aiCrawlerAgents, aiUsageTokens } from "./invitation/ai-crawlers";
import { getInvitationUrl } from "./invitation/site-url";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const sitemap = new URL("sitemap.xml", await getInvitationUrl());
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlerAgents, disallow: "/", allow: ["/*?god=", "/*?*&god="] },
      { userAgent: aiUsageTokens, disallow: "/" },
    ],
    sitemap: sitemap.href,
  };
}
