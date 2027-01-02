// Everything about you and the project as a whole. Edit freely.
import type { L } from "@/i18n/config";

export const site = {
  owner: "Pascal Fritz",
  // Set to your profile URL to show it in the footer, or leave null.
  /** Public address, used for absolute links in the link preview */
  url: "https://pascalfritz.com",
  /** Code from Google Search Console (method "HTML tag"), only the value of content="…" */
  googleVerification: null as string | null,
  linkedin: "https://www.linkedin.com/in/pascal-fritz-84b270257/" as string | null,
  github: null as string | null,

  /**
   * 3D model for the viewer on the home page.
   * null  -> simplified preview model built from simple shapes
   * "/models/ekart-v2.glb" -> the Fusion 360 STEP export, converted with scripts/step-to-glb.py
   */
  modelUrl: "/models/ekart-v2.glb" as string | null,
  /** Rotation of the model in radians [x, y, z], in case the export lies on its side. */
  modelRotation: [-Math.PI / 2, 0, Math.PI] as [number, number, number],

  /** Clip of the first test drive, shown in the timeline (public/video). null shows the photo instead. */
  video: { src: "/video/drift.mp4", poster: "/video/drift-poster-v3.jpg" } as { src: string; poster: string } | null,
  /** The large clip below the timeline: drive with the highest measured power so far. null hides it. */
  powerVideo: { src: "/video/drift-37kw.mp4", poster: "/video/drift-37kw-poster.jpg" } as { src: string; poster: string } | null,

  project: {
    name: { en: "E-Kart", de: "E-Kart", fr: "E-Kart" } as L,
    period: { en: "09/2024 – 12/2026", de: "09/2024 – 12/2026", fr: "09/2024 – 12/2026" } as L,
    status: {
      en: "Completed, in use",
      de: "Fertiggestellt, im Einsatz",
      fr: "Terminé, en service",
    } as L,
  },
};
