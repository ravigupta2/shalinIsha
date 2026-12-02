import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getInvitationUrl } from "./invitation/site-url";

export async function GET(request: Request) {
  const template = await readFile(join(process.cwd(), "app/invitation/index.html"), "utf8");
  const invitationUrl = (await getInvitationUrl(request))
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");

  return new Response(template.replaceAll("{{invitationUrl}}", () => invitationUrl), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
