import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getInvitationUrl } from "../../invitation/site-url";

export async function GET(request: Request) {
  const version = new URL(request.url).searchParams.get("version");
  const keepsake = version === "v2" || version === "v3";
  const template = await readFile(
    keepsake
      ? join(process.cwd(), "app/invitation/keepsake.ics")
      : join(process.cwd(), "app/invitation/shalin-isha-wedding.ics"),
    "utf8",
  );
  const baseUrl = await getInvitationUrl(request);
  const url = keepsake ? new URL(version, baseUrl).href : baseUrl;
  const foldedUrl = url.slice(0, 71) + url.slice(71).replace(/.{1,74}/g, "\r\n $&");

  return new Response(template.replaceAll("{{invitationUrl}}", () => foldedUrl), {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
}
