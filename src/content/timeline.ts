import type { L } from "@/i18n/config";

/**
 * The build of the kart from idea to finished, shown as one timeline on the kart page.
 * Each stage carries the skills it needed as short tags; `video` shows the test-drive clip instead of a photo.
 */
export type Stage = { when: L; title: L; body: L; tags: L[]; image?: string; video?: boolean };

const same = (text: string): L => ({ en: text, de: text });

export const timeline: Stage[] = [
  {
    when: { en: "Sep 2024", de: "Sep. 2024" },
    image: "/images/frame/technical-drawing.png",
    title: { en: "Concept and CAD", de: "Konzept und CAD" },
    body: {
      en: "Goals set: high-voltage drive, own space frame, full suspension, fits in an estate car. The complete kart designed in Fusion 360, about 600 parts, the frame checked with FEM. Double wishbones, motion ratios, Ackermann, caster, pro-squat and chain run worked out myself, mounting points and spring rates calculated together with AI.",
      de: "Ziele festgelegt: Hochvolt-Antrieb, eigener Gitterrohrrahmen, vollgefedert, passt in einen Kombi. Das komplette Kart mit rund 600 Teilen in Fusion 360 konstruiert, den Rahmen per FEM geprüft. Doppelquerlenker, Übersetzungsverhältnisse, Ackermann, Nachlauf, Pro-Squat und Kettenlauf selbst ausgelegt, Anlenkpunkte und Federraten zusammen mit KI durchgerechnet.",
    },
    tags: [same("Fusion 360"), same("FEM"), { en: "Kinematics", de: "Kinematik" }, { en: "AI-assisted", de: "KI-gestützt" }],
  },
  {
    when: { en: "Procurement", de: "Beschaffung" },
    image: "/images/frame/parts-delivered.jpg",
    title: { en: "Parts sourced", de: "Teile beschafft" },
    body: {
      en: "Frame tubes and sheet parts laser-cut and delivered ready to weld, side tubes bent by a specialist. Battery, motor and controller ordered.",
      de: "Rahmenrohre und Blechteile gelasert und schweißfertig geliefert, Seitenrohre beim Spezialisten gebogen. Akku, Motor und Controller bestellt.",
    },
    tags: [{ en: "Laser parts", de: "Laserteile" }, { en: "Suppliers", de: "Lieferanten" }],
  },
  {
    when: { en: "2026", de: "2026" },
    image: "/images/workshop/pascal-welding.jpg",
    title: { en: "Frame and suspension built", de: "Rahmen und Fahrwerk gebaut" },
    body: {
      en: "Wishbones notched and welded in 3D-printed fixtures, frame welded, bearings printed in TPU, then coated in zinc-aluminium.",
      de: "Querlenker in 3D-gedruckten Vorrichtungen bearbeitet und verschweißt, Rahmen geschweißt, Lager aus TPU gedruckt, danach zink-alu-beschichtet.",
    },
    tags: [{ en: "Welding", de: "Schweißen" }, { en: "3D printing", de: "3D-Druck" }, { en: "CNC parts", de: "CNC-Teile" }],
  },
  {
    when: { en: "Nov 2026", de: "Nov. 2026" },
    image: "/images/workshop/battery-work.jpg",
    title: { en: "High voltage wired", de: "Hochvolt verdrahtet" },
    body: {
      en: "96-volt drive with contactors, precharge, fuses and emergency stop. Wiring diagram for the high-voltage and 12 V circuits, wiring book and fuse sizing from the datasheets, worked out with AI.",
      de: "96-V-Antrieb mit Schützen, Vorladung, Sicherungen und Not-Aus. Schaltplan für Hochvolt- und 12-V-Kreis, Kabelbuch und Sicherungsauslegung nach Datenblatt, erarbeitet mit KI.",
    },
    tags: [{ en: "HV qualification 3S", de: "HV-Qualifikation 3S" }, { en: "Wiring diagram", de: "Schaltplan" }],
  },
  {
    when: { en: "21 Nov 2026", de: "21.11.2026" },
    image: "/images/workshop/firmware-start.jpg",
    title: { en: "Programmed and first start", de: "Programmiert und erster Start" },
    body: {
      en: "Two controllers programmed: the ESP32 safety controller in C++ and the drive modes in Lisp on the motor controller, linked over CAN. 53 fault scenarios simulated on a test bench, then the first start on the battery.",
      de: "Zwei Steuergeräte programmiert: die ESP32-Sicherheitssteuerung in C++ und die Fahrmodi in Lisp auf dem Motorcontroller, verbunden über CAN. 53 Fehlerszenarien auf einem Prüfstand simuliert, dann der erste Start am Akku.",
    },
    tags: [same("ESP32, C++"), same("Lisp"), same("CAN"), { en: "AI-assisted", de: "KI-gestützt" }],
  },
  {
    when: { en: "23 Nov 2026", de: "23.11.2026" },
    video: true,
    title: { en: "First test drive", de: "Erste Testfahrt" },
    body: {
      en: "8 minutes on the first drive, then five test drives with logs from the BMS, motor controller and ESP32, to find causes instead of guessing.",
      de: "8 Minuten bei der ersten Fahrt, danach fünf Testfahrten mit Logs von BMS, Motorcontroller und ESP32, um Ursachen zu finden statt zu raten.",
    },
    tags: [{ en: "Data logs", de: "Datenlogs" }, { en: "Fault analysis", de: "Fehleranalyse" }],
  },
  {
    when: { en: "Dec 2026", de: "Dez. 2026" },
    image: "/images/workshop/kart-finished.jpg",
    title: { en: "Completed", de: "Fertiggestellt" },
    body: {
      en: "Final details done. The kart is ready for drift sessions.",
      de: "Letzte Details erledigt. Das Kart ist bereit für Drift-Sessions.",
    },
    tags: [],
  },
];
