import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { aiCrawlerAgents } from "./app/invitation/ai-crawlers";

const aiCrawler = new RegExp(`(?:^|[^\\w-])(?:${aiCrawlerAgents.join("|")})(?![\\w-])`, "i");
const crawlerHeaders = {
  "Cache-Control": "private, no-store",
  "CDN-Cache-Control": "no-store",
  "Vercel-CDN-Cache-Control": "no-store",
  "Referrer-Policy": "no-referrer",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
};

function matchesCrawlerKey(value: string, key: string): boolean {
  const digest = (text: string) => createHash("sha256").update(text).digest();
  return timingSafeEqual(digest(value), digest(key));
}

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/robots.txt") return NextResponse.next();

  const agent = request.headers.get("user-agent") ?? "";
  const signatureAgent = request.headers.get("signature-agent");
  if (!aiCrawler.test(agent) && signatureAgent !== '"https://chatgpt.com"') {
    return NextResponse.next();
  }

  const key = process.env.INVITATION_CRAWLER_KEY;
  const values = request.nextUrl.searchParams.getAll("god");
  if (key && values.length === 1 && matchesCrawlerKey(values[0], key)) {
    return NextResponse.next({ headers: crawlerHeaders });
  }

  return new NextResponse("AI crawler access is disabled.", {
    status: 403,
    headers: { ...crawlerHeaders, "Content-Type": "text/plain; charset=utf-8" },
  });
}
