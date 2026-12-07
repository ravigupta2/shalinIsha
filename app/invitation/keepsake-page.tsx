import type { Metadata } from "next";
import Script from "next/script";
import { celebrationStarts, palace, reception, wardrobe, weddingDays } from "../wedding";
import { getInvitationUrl } from "./site-url";

const assets = "/celebration-invites/petal-and-post/assets";

const soundtracks = {
  midnight: "/invitation/audio/mangalayam.m4a?v=3",
  blush: "/invitation/audio/tu-hai-meri.mp3",
};

const invitation = {
  occasion: "wedding",
  studio: false,
  reception,
  weddingDays,
  photo: "/images/shalin-isha-pavilion.webp",
  autoplayMusic: true,
  data: {
    names: "Shalin & Isha",
    date: celebrationStarts.slice(0, 16),
    venues: [
      { label: "Wedding celebrations", name: palace.name, city: palace.city },
    ],
  },
  wedding: {
    story: "Shalin was in London and Isha was in Indore when a work call brought them together. Soon they were calling just to hear each other’s voice. When Shalin returned to India, they finally met in Bharuch. Now their families are coming together, and we’d love you there with us.",
    programmeTitle: "wedding celebrations",
    wardrobe,
  },
};

export async function generateKeepsakeMetadata(): Promise<Metadata> {
  return { alternates: { canonical: await getInvitationUrl() } };
}

export function KeepsakePage({ theme }: { theme: keyof typeof soundtracks }) {
  const version = theme === "midnight" ? "v2" : "v3";
  const config = {
    ...invitation, theme, music: soundtracks[theme],
    calendarUrl: `/cal/shalin-isha-wedding.ics?version=${version}`,
  };

  return (
    <>
      <link rel="stylesheet" href={assets + "/invitation.css"} />
      <script type="application/json" id="celebration-config"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(config).replace(/</g, "\\u003c") }} />
      <div id="root" />
      <Script src={assets + "/index-BlIkZzrQ.js"} type="module" />
    </>
  );
}
