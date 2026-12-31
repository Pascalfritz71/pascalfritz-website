// Everything about you across all projects: name, links, the lines on the home page.
// Kart-specific data lives in site.ts, components.ts and the other files in this folder.
import type { L } from "@/i18n/config";

export const owner = {
  name: "Pascal Fritz",
  email: "pascalfritz71@gmail.com",
  linkedin: "https://www.linkedin.com/in/pascal-fritz-84b270257/" as string | null,
  /** Your CV as a PDF in public/, e.g. "/lebenslauf.pdf". null hides the CV buttons. */
  cv: "/CV_Pascal_Fritz_EN.pdf" as string | null,
  portrait: "/images/projects/portrait.webp",
};

/** Defence projects: only a greyed-out cut-out, details on request */
export const defence = {
  tiles: [
    { image: "/images/projects/defence-1.webp", width: 1189, height: 199 },
    { image: "/images/projects/defence-2.webp", width: 426, height: 438 },
  ],
};

export const home = {
  title: { en: "Pascal Fritz", de: "Pascal Fritz", fr: "Pascal Fritz" } as L,
  lead: { en: "Industrial Engineer, Franco-German", de: "Industrial Engineer, deutsch-französisch", fr: "Industrial Engineer, franco-allemand" } as L,
  portraitAlt: { en: "Pascal Fritz in the workshop", de: "Pascal Fritz in der Werkstatt", fr: "Pascal Fritz à l’atelier" } as L,
};
