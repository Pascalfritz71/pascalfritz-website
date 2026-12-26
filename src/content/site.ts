// Everything about you and the project as a whole. Edit freely.
import type { L } from "@/i18n/config";

export const site = {
  owner: "Pascal Fritz",
  // Set to your profile URL to show it in the footer, or leave null.
  /** Public address, used for absolute links in the link preview */
  url: "https://pascalfritz-website.vercel.app",
  /** Code from Google Search Console (method "HTML tag"), only the value of content="…" */
  googleVerification: null as string | null,
  linkedin: "https://www.linkedin.com/in/pascal-fritz-84b270257/" as string | null,
  github: null as string | null,

  /**
   * 3D model for the viewer on the home page.
   * null  -> simplified preview model built from simple shapes
   * "/models/ekart.glb" -> your Fusion 360 assembly, converted to GLB
   */
  modelUrl: "/models/ekart.glb" as string | null,
  /** Rotation of the model in radians [x, y, z], in case the export lies on its side. */
  modelRotation: [-Math.PI / 2, 0, Math.PI] as [number, number, number],

  /** Short driving clip on the home page (public/video). null hides the section. */
  video: { src: "/video/drift.mp4", poster: "/video/drift-poster-v3.jpg" } as { src: string; poster: string } | null,

  project: {
    name: { en: "E-Kart", de: "E-Kart" } as L,
    period: { en: "09/2024 – 12/2026", de: "09/2024 – 12/2026" } as L,
    status: {
      en: "Completed, in use",
      de: "Fertiggestellt, im Einsatz",
    } as L,
  },
};

/**
 * Key figures shown in the title block on the home page.
 * "design" values come from the concept, "measured" ones from test-drive logs.
 */
export const keyFigures: { label: L; value: L; note?: L }[] = [
  { label: { en: "Top speed", de: "Höchstgeschwindigkeit" }, value: { en: "80 km/h", de: "80 km/h" }, note: { en: "top speed", de: "Höchstgeschwindigkeit" } },
  { label: { en: "Power", de: "Leistung" }, value: { en: "68 hp", de: "68 PS" }, note: { en: "design, 50 kW", de: "Auslegung, 50 kW" } },
  { label: { en: "Weight", de: "Gewicht" }, value: { en: "≈ 120 kg", de: "≈ 120 kg" }, note: { en: "estimate, + 80 kg driver", de: "geschätzt, + 80 kg Fahrer" } },
  { label: { en: "Build time", de: "Bauzeit" }, value: { en: "27 months", de: "27 Monate" } },
  { label: { en: "Dimensions", de: "Maße" }, value: { en: "1440 × 1200 × 820 mm", de: "1440 × 1200 × 820 mm" }, note: { en: "L × W × H", de: "L × B × H" } },
  { label: { en: "Budget", de: "Budget" }, value: { en: "€7,500", de: "7.500 €" } },
];

/** Skills shown on the home page. */
export const skills: { title: L; detail: L; icon: string; points?: L[] }[] = [
  {
    title: { en: "CAD and FEM", de: "CAD und FEM" },
    icon: "cad",
    detail: {
      en: "Complete vehicle with about 600 parts modelled in Fusion 360, frame checked for stiffness and load paths with finite element analysis.",
      de: "Komplettes Fahrzeug mit rund 600 Teilen in Fusion 360 konstruiert, Rahmen per Finite-Elemente-Methode auf Steifigkeit und Lastpfade geprüft.",
    },
  },
  {
    title: { en: "Suspension kinematics", de: "Fahrwerkskinematik" },
    icon: "spring",
    detail: {
      en: "Double wishbones, motion ratios, Ackermann, kingpin inclination, trail, scrub radius, anti-squat and bump steer worked out by hand and in CAD.",
      de: "Doppelquerlenker, Übersetzungsverhältnisse, Ackermann, Spreizung, Nachlauf, Lenkrollradius, Pro-Squat und Bump Steer selbst ausgelegt.",
    },
  },
  {
    title: { en: "Fabrication", de: "Fertigung" },
    icon: "flame",
    detail: {
      en: "Welding fixtures, hand-notched and welded tubes, 3D-printed TPU bushings, ordered laser-cut and CNC parts.",
      de: "Schweißvorrichtungen, von Hand bearbeitete und verschweißte Rohre, 3D-gedruckte TPU-Lager, bestellte Laser- und CNC-Teile.",
    },
  },
  {
    title: { en: "High-voltage system", de: "Hochvolt-System" },
    icon: "bolt",
    detail: {
      en: "96 V drivetrain with contactors, precharge, fuses and emergency stop. HV qualification level 3S.",
      de: "96-V-Antrieb mit Schützen, Vorladung, Sicherungen und Not-Aus. HV-Qualifikation Stufe 3S.",
    },
  },
  {
    title: { en: "Embedded software", de: "Embedded-Software" },
    icon: "chip",
    detail: {
      en: "Two controllers programmed: ESP32 safety controller and drive modes in Lisp on the motor controller, linked by CAN. 53 fault scenarios simulated before the first start.",
      de: "Zwei Steuergeräte programmiert: ESP32-Sicherheitssteuerung und Fahrmodi in Lisp auf dem Motorcontroller, verbunden über CAN. 53 Fehlerszenarien vor dem ersten Start simuliert.",
    },
  },
  {
    title: { en: "Testing with data", de: "Testen mit Daten" },
    icon: "chart",
    detail: {
      en: "Bench tests, staged commissioning and five test drives with logs, to find causes instead of guessing.",
      de: "Tischtests, Inbetriebnahme in Stufen und fünf Testfahrten mit Logs, um Ursachen zu finden statt zu raten.",
    },
  },
  {
    title: { en: "AI engineering", de: "KI-gestütztes Engineering" },
    icon: "spark",
    detail: {
      en: "Claude (Anthropic) and Gemini as engineering partners. I used them for:",
      de: "Claude (Anthropic) und Gemini als Engineering-Partner. Eingesetzt habe ich sie für:",
    },
    points: [
      { en: "Suspension mounting points, wheel and spring rates, motion ratio", de: "Anlenkpunkte des Fahrwerks, Rad- und Federraten, Motion Ratio" },
      { en: "Wiring diagram for the high-voltage and 12 V circuits, wiring book and fuse sizing from the datasheets", de: "Schaltplan für Hochvolt- und 12-V-Kreis, Kabelbuch und Sicherungsauslegung nach Datenblatt" },
      { en: "Firmware for the ESP32 safety controller (C++), the Lisp script on the motor controller and a test-bench simulator", de: "Firmware der ESP32-Sicherheitssteuerung (C++), Lisp-Skript im Motorcontroller und ein Prüfstand-Simulator" },
      { en: "Fault analysis using the drive logs of the BMS, motor controller and ESP32", de: "Fehleranalyse mit den Fahrlogs von BMS, Motorcontroller und ESP32" },
    ],
  },
];
