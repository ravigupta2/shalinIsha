import { headers } from "next/headers";

export async function getInvitationUrl(request?: Request): Promise<string> {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (configuredUrl) return new URL("/", configuredUrl).href;

  const requestHeaders = request?.headers ?? (await headers());
  const scheme = requestHeaders.get("x-forwarded-proto") === "https" ? "https" : "http";
  const url = new URL("/", request?.url ?? `${scheme}://localhost`);
  const host = requestHeaders.get("host");
  if (host) {
    // Next.js may use its internal listener address in request.url.
    url.port = "";
    url.host = host;
  }
  return url.href;
}
