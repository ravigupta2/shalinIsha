import type { MetadataRoute } from "next";
import { getInvitationUrl } from "./invitation/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [{ url: await getInvitationUrl() }];
}
