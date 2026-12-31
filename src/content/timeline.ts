import type { L } from "@/i18n/config";

/**
 * The build of the kart from idea to finished, shown as one timeline on the kart page.
 * Each stage carries the skills it needed as short tags; `video` shows the test-drive clip instead of a photo.
 */
export type Stage = { when: L; title: L; body: L; tags: L[]; image?: string; video?: boolean };

const same = (text: string): L => ({ en: text, de: text, fr: text });

export const timeline: Stage[] = [
  {
    when: { en: "Sep 2024", de: "Sep. 2024", fr: "Sept. 2024" },
    image: "/images/frame/technical-drawing.png",
    title: { en: "Concept and CAD", de: "Konzept und CAD", fr: "Concept et CAO" },
    body: {
      en: "Goals set: high-voltage drive, own space frame, full suspension, fits in an estate car. The complete kart designed in Fusion 360, about 600 parts, the frame checked with FEM. Double wishbones, motion ratios, Ackermann, caster, pro-squat and chain run worked out myself, mounting points and spring rates calculated together with AI.",
      de: "Ziele festgelegt: Hochvolt-Antrieb, eigener Gitterrohrrahmen, vollgefedert, passt in einen Kombi. Das komplette Kart mit rund 600 Teilen in Fusion 360 konstruiert, den Rahmen per FEM geprüft. Doppelquerlenker, Übersetzungsverhältnisse, Ackermann, Nachlauf, Pro-Squat und Kettenlauf selbst ausgelegt, Anlenkpunkte und Federraten zusammen mit KI durchgerechnet.",
      fr: "Objectifs fixés : propulsion haute tension, châssis tubulaire maison, suspension intégrale, transportable dans un break. Le kart complet conçu dans Fusion 360, environ 600 pièces, châssis vérifié par éléments finis. Double triangulation, motion ratios, Ackermann, chasse, pro-squat et ligne de chaîne définis moi-même, points d’ancrage et raideurs calculés avec l’IA.",
    },
    tags: [same("Fusion 360"), same("FEM"), { en: "Kinematics", de: "Kinematik", fr: "Cinématique" }, { en: "AI-assisted", de: "KI-gestützt", fr: "Assisté par IA" }],
  },
  {
    when: same("2025"),
    image: "/images/frame/parts-delivered.jpg",
    title: { en: "Parts sourced", de: "Teile beschafft", fr: "Pièces commandées" },
    body: {
      en: "Frame tubes and sheet parts laser-cut and delivered ready to weld, side tubes bent by a specialist. Battery, motor and controller ordered.",
      de: "Rahmenrohre und Blechteile gelasert und schweißfertig geliefert, Seitenrohre beim Spezialisten gebogen. Akku, Motor und Controller bestellt.",
      fr: "Tubes et tôles du châssis découpés au laser et livrés prêts à souder, tubes latéraux cintrés par un spécialiste. Batterie, moteur et contrôleur commandés.",
    },
    tags: [{ en: "Laser parts", de: "Laserteile", fr: "Pièces laser" }, { en: "Suppliers", de: "Lieferanten", fr: "Fournisseurs" }],
  },
  {
    when: { en: "2026", de: "2026", fr: "2026" },
    image: "/images/workshop/pascal-welding.jpg",
    title: { en: "Frame and suspension built", de: "Rahmen und Fahrwerk gebaut", fr: "Châssis et suspension construits" },
    body: {
      en: "Wishbones notched and welded in 3D-printed fixtures, frame welded, bushings printed in TPU, then coated in zinc-aluminium.",
      de: "Querlenker in 3D-gedruckten Vorrichtungen bearbeitet und verschweißt, Rahmen geschweißt, Buchsen aus TPU gedruckt, danach zink-alu-beschichtet.",
      fr: "Triangles usinés et soudés dans des gabarits imprimés en 3D, châssis soudé, bagues imprimées en TPU, puis revêtement zinc-aluminium.",
    },
    tags: [{ en: "Welding", de: "Schweißen", fr: "Soudage" }, { en: "3D printing", de: "3D-Druck", fr: "Impression 3D" }, { en: "CNC parts", de: "CNC-Teile", fr: "Pièces CNC" }],
  },
  {
    when: { en: "Nov 2026", de: "Nov. 2026", fr: "Nov. 2026" },
    image: "/images/workshop/battery-work.jpg",
    title: { en: "High voltage wired", de: "Hochvolt verdrahtet", fr: "Haute tension câblée" },
    body: {
      en: "96-volt drive with contactors, precharge, fuses and emergency stop. Wiring diagram for the high-voltage and 12 V circuits, wiring book and fuse sizing from the datasheets, worked out with AI.",
      de: "96-V-Antrieb mit Schützen, Vorladung, Sicherungen und Not-Aus. Schaltplan für Hochvolt- und 12-V-Kreis, Kabelbuch und Sicherungsauslegung nach Datenblatt, erarbeitet mit KI.",
      fr: "Propulsion 96 volts avec contacteurs, précharge, fusibles et arrêt d’urgence. Schéma des circuits haute tension et 12 V, carnet de câblage et calcul des fusibles d’après les fiches techniques, élaborés avec l’IA.",
    },
    tags: [{ en: "HV qualification 3S", de: "HV-Qualifikation 3S", fr: "Habilitation HV 3S" }, { en: "Wiring diagram", de: "Schaltplan", fr: "Schéma de câblage" }],
  },
  {
    when: { en: "21 Nov 2026", de: "21.11.2026", fr: "21/11/2026" },
    image: "/images/workshop/firmware-start.jpg",
    title: { en: "Programmed and first start", de: "Programmiert und erster Start", fr: "Programmé et premier démarrage" },
    body: {
      en: "Two controllers programmed: the ESP32 safety controller in C++ and the drive modes in Lisp on the motor controller, linked over CAN. 53 fault scenarios simulated on a test bench, then the first start on the battery.",
      de: "Zwei Steuergeräte programmiert: die ESP32-Sicherheitssteuerung in C++ und die Fahrmodi in Lisp auf dem Motorcontroller, verbunden über CAN. 53 Fehlerszenarien auf einem Prüfstand simuliert, dann der erste Start am Akku.",
      fr: "Deux contrôleurs programmés : le contrôleur de sécurité ESP32 en C++ et les modes de conduite en Lisp sur le contrôleur moteur, reliés par CAN. 53 scénarios de défaut simulés sur un banc d’essai, puis le premier démarrage sur batterie.",
    },
    tags: [same("ESP32, C++"), same("Lisp"), same("CAN"), { en: "AI-assisted", de: "KI-gestützt", fr: "Assisté par IA" }],
  },
  {
    when: { en: "23 Nov 2026", de: "23.11.2026", fr: "23/11/2026" },
    video: true,
    title: { en: "First test drive", de: "Erste Testfahrt", fr: "Premier essai" },
    body: {
      en: "8 minutes on the first drive. Every drive is logged by the BMS, motor controller and ESP32, to find causes instead of guessing.",
      de: "8 Minuten bei der ersten Fahrt. Bei jeder Fahrt zeichnen BMS, Motorcontroller und ESP32 ein Log auf, um Ursachen zu finden statt zu raten.",
      fr: "8 minutes pour le premier essai. À chaque sortie, le BMS, le contrôleur moteur et l’ESP32 enregistrent un journal, pour trouver les causes au lieu de deviner.",
    },
    tags: [{ en: "Data logs", de: "Datenlogs", fr: "Journaux de données" }, { en: "Fault analysis", de: "Fehleranalyse", fr: "Analyse de défauts" }],
  },
  {
    when: { en: "Dec 2026", de: "Dez. 2026", fr: "Déc. 2026" },
    image: "/images/workshop/kart-finished.jpg",
    title: { en: "Completed", de: "Fertiggestellt", fr: "Terminé" },
    body: {
      en: "Final details done. The kart is ready for drift sessions.",
      de: "Letzte Details erledigt. Das Kart ist bereit für Drift-Sessions.",
      fr: "Derniers détails réglés. Le kart est prêt pour des sessions de drift.",
    },
    tags: [],
  },
];
