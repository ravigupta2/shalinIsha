import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getInvitationUrl } from "../../invitation/site-url";

export async function GET(request: Request) {
  const template = await readFile(
    join(process.cwd(), "app/invitation/shalin-isha-wedding.ics"),
    "utf8",
  );
  const url = await getInvitationUrl(request);
  const foldedUrl = url.slice(0, 71) + url.slice(71).replace(/.{1,74}/g, "\r\n $&");

  return new Response(template.replaceAll("{{invitationUrl}}", () => foldedUrl), {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
}
