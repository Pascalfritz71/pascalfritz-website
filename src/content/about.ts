// "About the project" on the home page.
import type { L } from "@/i18n/config";

export const about: { text: L; goalsTitle: L; goals: L[] } = {
  text: {
    en: "For two years I've been designing and building my idea of the ideal electric go-kart on my own. I always wanted one: drifting and vehicle geometry fascinate me, and frame building and welding were on my list. Everything is my own design, from frame and suspension to the high-voltage system and the software that keeps it safe. Parts I can't make myself, like laser-cut tubes or CNC parts, I draw in CAD and order. It is my biggest project so far, in fabrication as much as in engineering.",
    de: "Seit zwei Jahren entwickle und baue ich in Eigenregie meine Vorstellung vom idealen Elektro-Go-Kart. Ich wollte schon immer eins: Mich fasziniert das Driften und die Fahrzeuggeometrie, und Rahmenbau und Schweißen standen auf meiner Liste. Alles ist selbst konstruiert, vom Rahmen und Fahrwerk bis zum Hochvolt-System und der Software, die es sicher macht. Teile, die ich nicht selbst fertigen kann, etwa Laserrohre oder CNC-Teile, zeichne ich im CAD und bestelle sie. Es ist mein bisher größtes Projekt, in der Fertigung wie in der Auslegung.",
  },
  goalsTitle: { en: "Project goals", de: "Projektziele" },
  goals: [
    { en: "High-voltage electric drive", de: "Hochvolt-Elektroantrieb" },
    { en: "Own space frame", de: "Eigenkonstruierter Gitterrohrrahmen" },
    { en: "Suspension on all four wheels", de: "Vollgefedertes Fahrwerk" },
    { en: "Fits in the boot of an estate car", de: "Passt in den Kofferraum eines Kombis" },
  ],
};
