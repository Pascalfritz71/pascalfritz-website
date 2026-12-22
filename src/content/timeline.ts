// Project timeline on the home page, oldest first.
// `when` is shown as written. "?" shows no date. TODO Pascal: fill in the months marked "?".
import type { L } from "@/i18n/config";

export const timeline: { when: L; title: L; body: L; image?: string; upcoming?: boolean }[] = [
  {
    when: { en: "Sep 2024", de: "Sep. 2024" },
    title: { en: "Project start", de: "Projektstart" },
    body: {
      en: "Goals set: high-voltage drive, own space frame, full suspension, fits in an estate car.",
      de: "Ziele festgelegt: Hochvolt-Antrieb, eigener Gitterrohrrahmen, vollgefedert, passt in einen Kombi.",
    },
  },
  {
    when: { en: "?", de: "?" },
    image: "/images/front-suspension/cad.jpg",
    title: { en: "Concept and CAD", de: "Konzept und CAD" },
    body: {
      en: "Complete kart designed in Fusion 360, suspension worked out, frame checked with FEM.",
      de: "Komplettes Kart in Fusion 360 konstruiert, Fahrwerk ausgelegt, Rahmen per FEM geprüft.",
    },
  },
  {
    when: { en: "?", de: "?" },
    image: "/images/frame/parts-delivered.jpg",
    title: { en: "Parts ordered", de: "Beschaffung" },
    body: {
      en: "Laser-cut tubes, bent side tubes, battery, motor and controller ordered.",
      de: "Laserrohre, gebogene Seitenrohre, Akku, Motor und Controller bestellt.",
    },
  },
  {
    when: { en: "2026", de: "2026" },
    image: "/images/frame/welding-table.jpg",
    title: { en: "Frame and suspension built", de: "Rahmen und Fahrwerk gebaut" },
    body: {
      en: "Wishbones notched and welded in printed fixtures, frame welded.",
      de: "Querlenker in gedruckten Vorrichtungen bearbeitet und verschweißt, Rahmen geschweißt.",
    },
  },
  {
    when: { en: "Nov 2026", de: "Nov. 2026" },
    image: "/images/steering-wheel/metal-plate-wired.jpg",
    title: { en: "Electronics commissioned", de: "Elektronik in Betrieb genommen" },
    body: {
      en: "Bench tests, then the first start on the battery on 21 November.",
      de: "Tischtests, dann am 21. November der erste Start am Akku.",
    },
  },
  {
    when: { en: "23 Nov 2026", de: "23.11.2026" },
    image: "/video/drift-poster.jpg",
    title: { en: "First test drive", de: "Erste Testfahrt" },
    body: {
      en: "8 minutes on the first drive, up to 52 km/h the day after.",
      de: "8 Minuten bei der ersten Fahrt, am Tag danach bis 52 km/h.",
    },
  },
  {
    when: { en: "Dec 2026", de: "Dez. 2026" },
    image: "/images/workshop/rolling-chassis.jpg",
    title: { en: "Completed", de: "Fertiggestellt" },
    body: {
      en: "Final details done. The kart is ready for drift sessions.",
      de: "Letzte Details erledigt. Das Kart ist bereit für Drift-Sessions.",
    },
  },
];
