// Everything about you across all projects: name, links, the lines on the home page, skills.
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
  eyebrow: { en: "Design, suspension and high voltage", de: "Konstruktion, Fahrwerk und Hochvolt" } as L,
  title: { en: "Pascal Fritz Projects", de: "Pascal Fritz Projekte" } as L,
  lead: { en: "Industrial Engineer, Franco-German", de: "Industrial Engineer, deutsch-französisch" } as L,
  portraitAlt: { en: "Pascal Fritz in the workshop", de: "Pascal Fritz in der Werkstatt" } as L,
  about: {
    en: "My projects are private, from the first sketch to the finished vehicle. I design in Fusion 360, check with FEM, weld myself, wire high-voltage systems and program the controls.",
    de: "Meine Projekte entstehen privat, vom ersten Entwurf bis zum fertigen Fahrzeug. Ich konstruiere in Fusion 360, prüfe mit FEM, schweiße selbst, verdrahte Hochvolt-Technik und programmiere die Steuerung.",
  } as L,
  aboutPhoto: "/images/workshop/pascal-welding.jpg",
  aboutPhotoAlt: { en: "Pascal Fritz welding the kart frame", de: "Pascal Fritz beim Schweißen des Kart-Rahmens" } as L,
  figures: [
    { value: { en: "6", de: "6" }, label: { en: "Projects", de: "Projekte" } },
    { value: { en: "27 months", de: "27 Monate" }, label: { en: "Largest project, e-kart", de: "Größtes Projekt, E-Kart" } },
    { value: { en: "Fusion 360", de: "Fusion 360" }, label: { en: "CAD and FEM", de: "CAD und FEM" } },
    { value: { en: "HV 3S", de: "HV 3S" }, label: { en: "High-voltage qualification", de: "Hochvolt-Qualifikation" } },
  ] as { value: L; label: L }[],
};

/** Skills across all projects. Icons: see LineIcon.tsx */
export const skills: { title: L; detail: L; icon: string }[] = [
  {
    title: { en: "CAD and FEM", de: "CAD und FEM" },
    icon: "cad",
    detail: {
      en: "Fusion 360, about 600 parts on the kart, frame checked with FEM.",
      de: "Fusion 360, rund 600 Teile am Kart, Rahmen per FEM geprüft.",
    },
  },
  {
    title: { en: "Suspension and steering", de: "Fahrwerk und Lenkung" },
    icon: "spring",
    detail: {
      en: "Double wishbones, Ackermann, caster, rear-wheel steering, at full scale and at 1:10.",
      de: "Doppelquerlenker, Ackermann, Nachlauf, Hinterachslenkung, in Originalgröße und im Maßstab 1:10.",
    },
  },
  {
    title: { en: "Fabrication", de: "Fertigung" },
    icon: "flame",
    detail: {
      en: "Tube frames welded by hand, fixtures, laser-cut and CNC parts from my own drawings.",
      de: "Rohrrahmen von Hand geschweißt, Vorrichtungen, Laser- und CNC-Teile nach eigenen Zeichnungen.",
    },
  },
  {
    title: { en: "3D printing", de: "3D-Druck" },
    icon: "wrench",
    detail: {
      en: "FDM parts that carry load, TPU bushings, printed gearboxes.",
      de: "Tragende FDM-Teile, TPU-Lager, gedruckte Getriebe.",
    },
  },
  {
    title: { en: "High voltage and embedded", de: "Hochvolt und Embedded" },
    icon: "bolt",
    detail: {
      en: "96 V drivetrain, ESP32 and CAN, HV qualification level 3S.",
      de: "96-V-Antrieb, ESP32 und CAN, HV-Qualifikation Stufe 3S.",
    },
  },
  {
    title: { en: "AI-assisted engineering", de: "KI-gestütztes Engineering" },
    icon: "spark",
    detail: {
      en: "Calculations, wiring diagrams, firmware and fault finding with Claude and Gemini.",
      de: "Berechnungen, Schaltpläne, Firmware und Fehleranalyse mit Claude und Gemini.",
    },
  },
];
