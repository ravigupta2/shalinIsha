import type { Viewport } from "next";
import { KeepsakePage } from "../invitation/keepsake-page";

export { generateKeepsakeMetadata as generateMetadata } from "../invitation/keepsake-page";

export const viewport: Viewport = { themeColor: "#f8eef0" };

export default function InvitationPage() {
  return <KeepsakePage theme="blush" />;
}
