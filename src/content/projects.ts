// The projects on the site, main project first.
// Every project has a cut-out picture for the stage (public/images/projects/<slug>.webp).
// The e-kart has its own pages (/projects/ekart); the others use the `page` content below.
import type { L } from "@/i18n/config";

export type Fact = { label: L; value: L };

export type Project = {
  slug: string;
  name: L;
  category: "vehicle" | "model";
  year?: L;
  /** One or two plain sentences for the cards */
  summary: L;
  cutout: string;
  cutoutAlt: L;
  /** Optional photo shown at the top of the project page instead of the cut-out (the cut-out stays on the tiles) */
  heroPhoto?: { src: string; alt: L };
  /** Two or three figures on the cards and the stage */
  facts: Fact[];
  /** The project in the big banner on the home page. Give it to your latest or largest project, only one at a time. */
  banner?: {
    image: string;
    alt: L;
    video?: string;
    /** Figures on leader lines around the cut-out: label position x/y and the point it points at tx/ty, in % of the picture box */
    leaders?: { value: L; label: L; x: number; y: number; tx: number; ty: number }[];
  };
  page?: ProjectPage;
};

export type ProjectPage = {
  intro: L[];
  /** What makes it special, each next to a photo */
  highlights?: { title: L; body: L; image?: string }[];
  specs?: Fact[];
  /** Short feature list, shown with the key data */
  features?: L[];
  /** Interactive 3D model with animated mechanisms */
  viewer?: { title: L; text: L; steer: L; susp: L; steerNote: L; suspNote: L; hint: L };
  gallery?: { src: string; caption: L }[];
  video?: { id: string; title: string; channel: string; date: L; length: string; poster: string };
  /** Own short clip next to the intro, muted and looping */
  clip?: { src: string; poster: string; caption: L };
  stats?: { asOf: L; items: Fact[] };
  links?: { label: L; url: string }[];
};

const same = (text: string): L => ({ en: text, de: text, fr: text });

export const projects: Project[] = [
  {
    slug: "ekart",
    name: { en: "Electric go-kart", de: "Elektro-Go-Kart", fr: "Kart électrique" },
    category: "vehicle",
    year: { en: "2024 to 2026", de: "2024 bis 2026", fr: "2024 à 2026" },
    summary: {
      en: "Fully suspended kart with a 96-volt drive, designed, welded, wired and programmed on my own.",
      de: "Vollgefedertes Kart mit 96-Volt-Antrieb, allein konstruiert, geschweißt, verdrahtet und programmiert.",
      fr: "Kart entièrement suspendu à propulsion 96 volts, conçu, soudé, câblé et programmé seul.",
    },
    cutout: "/images/projects/ekart-v2.webp",
    cutoutAlt: { en: "The finished electric go-kart with its light on", de: "Das fertige Elektro-Go-Kart mit eingeschaltetem Licht", fr: "Le kart électrique terminé, phare allumé" },
    facts: [
      { value: same("80 km/h"), label: { en: "top speed", de: "Höchstgeschwindigkeit", fr: "vitesse de pointe" } },
      { value: same("50 kW"), label: { en: "peak", de: "Spitze", fr: "en crête" } },
      { value: same("≈ 600"), label: { en: "CAD parts", de: "CAD-Teile", fr: "pièces CAO" } },
    ],
    banner: {
      image: "/images/workshop/kart-finished.jpg",
      alt: { en: "The finished electric go-kart in the workshop, headlight on", de: "Das fertige Elektro-Go-Kart in der Werkstatt, Scheinwerfer an", fr: "Le kart électrique terminé à l’atelier, phare allumé" },
      video: "/projects/ekart#video",
      leaders: [
        { value: same("80 km/h"), label: { en: "top speed", de: "Höchstgeschwindigkeit", fr: "vitesse de pointe" }, x: 21, y: 32, tx: 28, ty: 54 },
        { value: same("50 kW"), label: { en: "peak power", de: "Spitzenleistung", fr: "puissance de crête" }, x: 79, y: 26, tx: 57, ty: 52 },
        { value: { en: "Full Suspension", de: "Full Suspension", fr: "Suspension" }, label: { en: "on all four wheels", de: "an allen vier Rädern", fr: "sur les quatre roues" }, x: 23, y: 80, tx: 33, ty: 61 },
        { value: same("≈ 600"), label: { en: "CAD parts", de: "CAD-Teile", fr: "pièces CAO" }, x: 80, y: 70, tx: 51, ty: 63 },
      ],
    },
  },
  {
    slug: "compcorde",
    name: same("Compcorde"),
    category: "model",
    year: same("2025"),
    summary: {
      en: "1:10 RC drift car with four wheel steering.",
      de: "RC-Drift-Auto 1:10 mit Allradlenkung.",
      fr: "Voiture de drift RC au 1:10 à quatre roues directrices.",
    },
    cutout: "/images/projects/compcorde.webp",
    cutoutAlt: { en: "The Compcorde chassis from the front, from above", de: "Das Compcorde-Chassis schräg von vorne oben", fr: "Le châssis Compcorde, vu de trois quarts avant et de dessus" },
    facts: [
      { value: { en: "9,800", de: "9.800", fr: "9 800" }, label: { en: "views on Cults3D", de: "Aufrufe auf Cults3D", fr: "vues sur Cults3D" } },
      { value: same("40 $"), label: { en: "files on Cults3D", de: "Dateien auf Cults3D", fr: "fichiers sur Cults3D" } },
      { value: { en: "13,500", de: "13.500", fr: "13 500" }, label: { en: "video views", de: "Video-Aufrufe", fr: "vues de la vidéo" } },
    ],
    page: {
      intro: [
        {
          en: "The Compcorde is a 1:10 drift chassis with rear-wheel drive and four-wheel steering. I designed it from scratch; most of it is 3D-printed, plus parts from the ReveD RDX and from MST.",
          de: "Die Compcorde ist ein Drift-Chassis im Maßstab 1:10 mit Heckantrieb und Allradlenkung. Ich habe es von Grund auf konstruiert; der Großteil ist 3D-gedruckt, dazu kommen Teile des ReveD RDX und von MST.",
          fr: "La Compcorde est un châssis de drift au 1:10 à propulsion et à quatre roues directrices. Je l’ai conçue de zéro ; la plupart des pièces sont imprimées en 3D, complétées par des pièces du ReveD RDX et de MST.",
        },
        {
          en: "I sell the print files with a build guide and parts list on Cults3D. The American channel Ideal Auto Factory tested the chassis and presented it in its own video, the first 3D-printed chassis on the channel.",
          de: "Die Druckdateien verkaufe ich mit Bauanleitung und Teileliste auf Cults3D. Der amerikanische Kanal Ideal Auto Factory hat das Chassis getestet und in einem eigenen Video vorgestellt, als erstes 3D-gedrucktes Chassis auf dem Kanal.",
          fr: "Je vends les fichiers d’impression avec notice de montage et liste de pièces sur Cults3D. La chaîne américaine Ideal Auto Factory a testé le châssis et l’a présenté dans sa propre vidéo : le premier châssis imprimé en 3D de la chaîne.",
        },
      ],
      viewer: {
        title: { en: "Rear steering and suspension", de: "Hinterachslenkung und Federung", fr: "Direction et suspension arrière" },
        text: {
          en: "The servo at the front also steers the rear wheels. An M3 pin in the servo horn sits in the slot of the rear-steering lever and swings it about its own pivot; the lever pushes the tie rods. At the rear, trailing arms carry the wheels, each guided by two camber links.",
          de: "Das Servo vorne lenkt auch die Hinterräder. Ein M3-Stift im Servohorn sitzt im Langloch des Hinterachs-Lenkhebels und schwenkt ihn um seinen eigenen Drehpunkt, der Hebel schiebt die Spurstangen. Hinten führen Längslenker (Trailing Arms) die Räder, jeweils mit zwei Sturzstreben.",
          fr: "Le servo avant dirige aussi les roues arrière. Une goupille M3 dans le palonnier se loge dans la lumière du levier de direction arrière et le fait basculer autour de son propre pivot ; le levier pousse les biellettes. À l’arrière, des bras tirés portent les roues, chacun guidé par deux biellettes de carrossage.",
        },
        steer: { en: "Show rear steering", de: "Hinterachslenkung zeigen", fr: "Montrer la direction arrière" },
        susp: { en: "Show suspension", de: "Federung zeigen", fr: "Montrer la suspension" },
        steerNote: {
          en: "Top view, bulkhead, top deck and ESC mounts hidden. Orange: servo horn with pin, steering lever, tie rods, knuckles. Front wheels only sketched.",
          de: "Draufsicht, Bulkhead, Top Deck und ESC-Halter ausgeblendet. Orange: Servohorn mit Stift, Lenkhebel, Spurstangen, Achsschenkel. Vorderräder nur angedeutet.",
          fr: "Vue de dessus, cloison, platine supérieure et supports d’ESC masqués. En orange : palonnier avec goupille, levier de direction, biellettes, fusées. Roues avant seulement esquissées.",
        },
        suspNote: {
          en: "First both trailing arms move together, then in turn. Orange: trailing arms and camber links.",
          de: "Erst federn beide Trailing Arms gemeinsam, dann gegenläufig. Orange: Trailing Arms und Sturzstreben.",
          fr: "D’abord les deux bras tirés ensemble, puis en alternance. En orange : bras tirés et biellettes de carrossage.",
        },
        hint: { en: "Drag to rotate, scroll to zoom. Wheels only sketched.", de: "Ziehen zum Drehen, scrollen zum Zoomen. Räder nur angedeutet.", fr: "Glisser pour tourner, défiler pour zoomer. Roues seulement esquissées." },
      },
      specs: [
        { label: { en: "Scale", de: "Maßstab", fr: "Échelle" }, value: same("1:10") },
        { label: { en: "Drive", de: "Antrieb", fr: "Transmission" }, value: { en: "Rear-wheel drive", de: "Heckantrieb", fr: "Propulsion" } },
        { label: { en: "Steering", de: "Lenkung", fr: "Direction" }, value: { en: "All four wheels, rear amount adjustable", de: "Alle vier Räder, hinten einstellbar", fr: "Quatre roues directrices, arrière réglable" } },
        { label: { en: "Rear suspension", de: "Hinterachse", fr: "Suspension arrière" }, value: { en: "Trailing arms, two equal-length links", de: "Längslenker, zwei gleich lange Lenker", fr: "Bras tirés, deux biellettes de même longueur" } },
        { label: { en: "Construction", de: "Bauweise", fr: "Construction" }, value: { en: "Mostly 3D-printed", de: "Größtenteils 3D-gedruckt", fr: "En majeure partie imprimée en 3D" } },
        { label: { en: "Download", de: "Download", fr: "Téléchargement" }, value: { en: "STL files, build guide, parts list, 40 $", de: "STL-Dateien, Bauanleitung, Teileliste, 40 $", fr: "Fichiers STL, notice de montage, liste de pièces, 40 $" } },
      ],
      gallery: [
        { src: "/images/compcorde/rear-axle.jpg", caption: { en: "Rear axle", de: "Hinterachse", fr: "Essieu arrière" } },
        { src: "/images/compcorde/rear.jpg", caption: { en: "Rear with steering rear wheels", de: "Heck mit mitlenkenden Hinterrädern", fr: "L’arrière avec ses roues directrices" } },
        { src: "/images/compcorde/front.jpg", caption: { en: "Direct steering at the front", de: "Direktlenkung vorn", fr: "Direction directe à l’avant" } },
        { src: "/images/compcorde/top-full.jpg", caption: { en: "Chassis from above", de: "Chassis von oben", fr: "Le châssis vu de dessus" } },
        { src: "/images/compcorde/side.jpg", caption: { en: "From the side with wheels", de: "Von der Seite mit Rädern", fr: "De côté, avec les roues" } },
        { src: "/images/compcorde/gearbox.jpg", caption: { en: "Gearbox and rear axle", de: "Getriebe und Hinterachse", fr: "Boîte de transmission et essieu arrière" } },
        { src: "/images/compcorde/prototype.jpg", caption: { en: "Early prototype with a printed cage", de: "Früher Prototyp mit gedrucktem Käfig", fr: "Premier prototype avec arceau imprimé" } },
      ],
      video: {
        id: "iUgmbJDGN5k",
        title: "The Compcorde - Fascinating 3D Printed RC RWD Drift Chassis",
        channel: "Thats The Ideal (Ideal Auto Factory)",
        date: { en: "18 Dec 2025", de: "18.12.2025", fr: "18/12/2025" },
        length: "11:46",
        poster: "/images/compcorde/top.jpg",
      },
      links: [
        {
          label: { en: "Files and build guide on Cults3D", de: "Dateien und Bauanleitung auf Cults3D", fr: "Fichiers et notice de montage sur Cults3D" },
          url: "https://cults3d.com/en/3d-model/game/compcorde-1-10-rc-drift-chassis-reved-rdx-conversion",
        },
      ],
    },
  },
  {
    slug: "drift-quad",
    name: { en: "Mini drift quad", de: "Mini-Drift-Quad", fr: "Mini-quad de drift" },
    category: "vehicle",
    summary: {
      en: "A 125 cc quad from China rebuilt for drifting, with plastic sleeves on the rear wheels, kart tyres at the front and a hand-painted tank.",
      de: "125er-Quad aus China zum Drift-Quad umgebaut, mit Kunststoffhülsen hinten, Kartreifen vorne und selbst bemaltem Tank.",
      fr: "Un quad chinois de 125 cm³ transformé pour le drift, avec des manchons en plastique à l’arrière, des pneus de kart à l’avant et un réservoir peint à la main.",
    },
    cutout: "/images/projects/drift-quad.webp",
    cutoutAlt: { en: "The drift quad from above at an angle", de: "Das Drift-Quad schräg von oben", fr: "Le quad de drift vu de trois quarts dessus" },
    facts: [
      { value: same("125 cm³"), label: { en: "Lifan engine", de: "Lifan-Motor", fr: "Moteur Lifan" } },
      { value: { en: "3 gears", de: "3 Gänge", fr: "3 vitesses" }, label: { en: "gearbox", de: "Getriebe", fr: "boîte de vitesses" } },
    ],
    page: {
      intro: [
        {
          en: "The starting point was a red KMD 125 cc quad from China with a three-speed Lifan engine. I turned it into a drift quad that slides in a controlled way on grass and tarmac.",
          de: "Ausgangsbasis war ein rotes KMD-Quad aus China mit 125-cm³-Lifan-Motor und drei Gängen. Daraus habe ich ein Drift-Quad gemacht, das auf Gras und Asphalt kontrolliert rutscht.",
          fr: "La base était un quad KMD rouge de 125 cm³ venu de Chine, avec un moteur Lifan à trois vitesses. J’en ai fait un quad de drift qui glisse de façon contrôlée sur l’herbe et l’asphalte.",
        },
        {
          en: "At the rear, smooth plastic sleeves over the tyres take away the grip, at the front kart tyres keep it. I painted the frame and painted the tank by hand.",
          de: "Hinten nehmen glatte Kunststoffhülsen über den Reifen den Grip, vorne sorgen Kartreifen für Halt. Den Rahmen habe ich lackiert und den Tank von Hand bemalt.",
          fr: "À l’arrière, des manchons en plastique lisses sur les pneus suppriment l’adhérence ; à l’avant, des pneus de kart la conservent. J’ai peint le cadre, et le réservoir à la main.",
        },
      ],
      highlights: [
        {
          title: { en: "Sleeves at the rear", de: "Hülsen hinten", fr: "Des manchons à l’arrière" },
          body: {
            en: "Plastic sleeves over the rear tyres let the back slide out at low speed, so the quad drifts without much power.",
            de: "Kunststoffhülsen über den Hinterreifen lassen das Heck schon bei wenig Tempo ausbrechen, so driftet das Quad ohne viel Leistung.",
            fr: "Des manchons en plastique sur les pneus arrière font décrocher l’arrière à basse vitesse : le quad drifte sans beaucoup de puissance.",
          },
          image: "/images/drift-quad/rear-sleeve.jpg",
        },
        {
          title: { en: "Kart tyres at the front", de: "Kartreifen vorne", fr: "Des pneus de kart à l’avant" },
          body: {
            en: "Wide kart tyres give the front axle grip, so the quad can be steered through the drift.",
            de: "Breite Kartreifen geben der Vorderachse Grip, so lässt sich das Quad durch den Drift lenken.",
            fr: "De larges pneus de kart donnent de l’adhérence à l’avant, pour diriger le quad pendant le drift.",
          },
          image: "/images/drift-quad/front-tyre.jpg",
        },
        {
          title: { en: "Hand-painted tank", de: "Von Hand bemalter Tank", fr: "Un réservoir peint à la main" },
          body: {
            en: "New paint on the frame, and the tank painted by hand with a sunset motif.",
            de: "Neuer Lack am Rahmen und der Tank von Hand mit einem Sonnenuntergang bemalt.",
            fr: "Nouvelle peinture sur le cadre, et un coucher de soleil peint à la main sur le réservoir.",
          },
          image: "/images/drift-quad/tank.jpg",
        },
      ],
      specs: [
        { label: { en: "Base", de: "Basis", fr: "Base" }, value: { en: "KMD quad from China", de: "KMD-Quad aus China", fr: "Quad KMD de Chine" } },
        { label: { en: "Engine", de: "Motor", fr: "Moteur" }, value: { en: "Lifan, 125 cm³, 3 gears", de: "Lifan, 125 cm³, 3 Gänge", fr: "Lifan, 125 cm³, 3 vitesses" } },
        { label: { en: "Rear", de: "Hinten", fr: "Arrière" }, value: { en: "Plastic sleeves over the tyres", de: "Kunststoffhülsen über den Reifen", fr: "Manchons en plastique sur les pneus" } },
        { label: { en: "Front", de: "Vorne", fr: "Avant" }, value: { en: "Kart tyres", de: "Kartreifen", fr: "Pneus de kart" } },
        { label: { en: "Finish", de: "Optik", fr: "Finition" }, value: { en: "Frame painted, tank painted by hand", de: "Rahmen lackiert, Tank von Hand bemalt", fr: "Cadre peint, réservoir peint à la main" } },
      ],
      gallery: [
        { src: "/images/drift-quad/base.jpg", caption: { en: "The red quad as I bought it", de: "Das rote Quad im Ausgangszustand", fr: "Le quad rouge dans son état d’origine" } },
        { src: "/images/drift-quad/side.jpg", caption: { en: "Finished, from the side", de: "Fertig, von der Seite", fr: "Terminé, de côté" } },
        { src: "/images/drift-quad/front.jpg", caption: { en: "Bars and tank", de: "Lenker und Tank", fr: "Guidon et réservoir" } },
        { src: "/images/drift-quad/bars.jpg", caption: { en: "Cockpit", de: "Cockpit", fr: "Poste de pilotage" } },
        { src: "/images/drift-quad/garden.jpg", caption: { en: "On the lawn", de: "Auf dem Rasen", fr: "Sur la pelouse" } },
        { src: "/images/drift-quad/drift.jpg", caption: { en: "Ready to drift", de: "Bereit zum Driften", fr: "Prêt à drifter" } },
      ],
    },
  },
  {
    slug: "mx5-handbrake",
    name: { en: "MX-5 handbrake", de: "Handbremse MX-5", fr: "Frein à main MX-5" },
    category: "vehicle",
    summary: {
      en: "An extra brake caliper for a hydraulic handbrake on the rear axle, with a bracket I designed for the hub carrier.",
      de: "Eigener Bremssattel für die Handbremse an der Hinterachse, mit selbst konstruiertem Halter am Radträger.",
      fr: "Un étrier supplémentaire pour un frein à main hydraulique à l’arrière, avec un support de ma conception sur le porte-moyeu.",
    },
    cutout: "/images/projects/mx5-handbrake-v2.webp",
    cutoutAlt: { en: "CAD model of the rear axle with the extra brake caliper", de: "CAD-Modell der Hinterachse mit zusätzlichem Bremssattel", fr: "Modèle CAO de l’essieu arrière avec l’étrier supplémentaire" },
    facts: [
      { value: same("Fusion 360"), label: { en: "design", de: "Konstruktion", fr: "conception" } },
      { value: same("Wilwood"), label: { en: "brake caliper", de: "Bremssattel", fr: "étrier de frein" } },
    ],
    page: {
      intro: [
        {
          en: "For drifting, a Mazda MX-5 needs a handbrake that locks the rear wheels when the lever is pulled. I added a second, separate brake caliper on each rear wheel for it.",
          de: "Zum Driften braucht ein Mazda MX-5 eine Handbremse, die die Hinterräder per Hebel blockiert. Dafür habe ich an jedem Hinterrad einen zweiten, getrennten Bremssattel vorgesehen.",
          fr: "Pour le drift, une Mazda MX-5 a besoin d’un frein à main qui bloque les roues arrière quand on tire le levier. J’ai donc ajouté un second étrier séparé à chaque roue arrière.",
        },
        {
          en: "The bracket that holds the Wilwood caliper on the hub carrier is my own design in Fusion 360, plasma-cut from steel and fitted to the existing mounting points.",
          de: "Den Halter, der den Wilwood-Sattel am Radträger hält, habe ich selbst in Fusion 360 konstruiert und aus Stahl plasmaschneiden lassen, passend zu den vorhandenen Befestigungspunkten.",
          fr: "Le support qui tient l’étrier Wilwood sur le porte-moyeu est de ma conception, dessiné dans Fusion 360, découpé au plasma dans l’acier et adapté aux points de fixation existants.",
        },
      ],
      highlights: [
        {
          title: { en: "Designed around the existing parts", de: "Um die vorhandenen Teile herum konstruiert", fr: "Conçu autour des pièces existantes" },
          body: {
            en: "Hub carrier and brake disc modelled first, then the bracket designed to fit the free space and the original mounting points.",
            de: "Zuerst Radträger und Bremsscheibe nachmodelliert, dann den Halter in den freien Bauraum und an die originalen Befestigungspunkte konstruiert.",
            fr: "J’ai d’abord modélisé le porte-moyeu et le disque, puis conçu le support pour l’espace disponible et les points de fixation d’origine.",
          },
          image: "/images/mx5-handbrake/cad.jpg",
        },
        {
          title: { en: "Separate caliper for the handbrake", de: "Eigener Sattel für die Handbremse", fr: "Un étrier dédié au frein à main" },
          body: {
            en: "The second caliper works independently of the service brake, so the handbrake can be pulled hard without affecting it.",
            de: "Der zweite Sattel arbeitet unabhängig von der Betriebsbremse, so kann die Handbremse kräftig gezogen werden, ohne sie zu beeinflussen.",
            fr: "Le second étrier fonctionne indépendamment du frein de service : on peut tirer fort sur le frein à main sans l’affecter.",
          },
          image: "/images/mx5-handbrake/installed.jpg",
        },
        {
          title: { en: "Ready to fit", de: "Bereit für den Einbau", fr: "Prêt à monter" },
          body: {
            en: "Two Wilwood calipers, my own brackets, bolts and pads, laid out before fitting.",
            de: "Zwei Wilwood-Sättel, die eigenen Halter, Schrauben und Beläge, vor dem Einbau bereitgelegt.",
            fr: "Deux étriers Wilwood, mes supports, la visserie et les plaquettes, disposés avant le montage.",
          },
          image: "/images/mx5-handbrake/parts.jpg",
        },
      ],
      gallery: [
        { src: "/images/mx5-handbrake/finished.jpg", caption: { en: "Finished: original and handbrake caliper side by side behind the wheel", de: "Fertig: Serien- und Handbremssattel nebeneinander hinter der Felge", fr: "Terminé : l’étrier d’origine et celui du frein à main côte à côte derrière la jante" } },
        { src: "/images/mx5-handbrake/bench.jpg", caption: { en: "Original caliper next to the Wilwood caliper with bracket", de: "Seriensattel neben dem Wilwood-Sattel mit Halter", fr: "L’étrier d’origine à côté de l’étrier Wilwood avec son support" } },
        { src: "/images/mx5-handbrake/bracket-side.jpg", caption: { en: "Bracket on the hub carrier, brake line to the Wilwood caliper", de: "Halter am Radträger, Bremsleitung zum Wilwood-Sattel", fr: "Le support sur le porte-moyeu, avec la conduite vers l’étrier Wilwood" } },
        { src: "/images/mx5-handbrake/installed-2.jpg", caption: { en: "Fitted on the other side", de: "Eingebaut auf der anderen Seite", fr: "Monté de l’autre côté" } },
        { src: "/images/mx5-handbrake/cad-phone.jpg", caption: { en: "Bracket on the hub carrier in CAD", de: "Halter am Radträger im CAD", fr: "Le support sur le porte-moyeu en CAO" } },
      ],
    },
  },
  {
    slug: "fan-car",
    name: same("Fan-Car"),
    category: "model",
    summary: {
      en: "RC car with a fan that sucks the air from under the floor and presses the car onto the road.",
      de: "RC-Auto, bei dem ein Lüfter die Luft unter dem Boden absaugt und das Auto auf die Fahrbahn drückt.",
      fr: "Voiture RC dont une turbine aspire l’air sous le plancher et plaque la voiture au sol.",
    },
    cutout: "/images/projects/fan-car-v2.webp",
    cutoutAlt: { en: "The current fan car chassis from above", de: "Das aktuelle Fan-Car-Chassis von oben", fr: "Le châssis actuel de la Fan-Car vu de dessus" },
    facts: [
      { value: { en: "2.4 kg", de: "2,4 kg", fr: "2,4 kg" }, label: { en: "downforce", de: "Anpressdruck", fr: "appui" } },
      { value: same("56 mm"), label: { en: "EDF fan", de: "EDF-Lüfter", fr: "turbine EDF" } },
    ],
    page: {
      intro: [
        {
          en: "Inspired by the fan cars of motor racing: a fan sucks the air out from under the floor. The low pressure underneath presses the car onto the road and gives grip without speed.",
          de: "Inspiriert von den Fan-Cars im Motorsport: Ein Lüfter saugt die Luft unter dem Boden ab. Der Unterdruck darunter drückt das Auto auf die Fahrbahn und gibt Grip, auch ohne Tempo.",
          fr: "Inspirée des « fan cars » de la course automobile : une turbine aspire l’air sous le plancher. La dépression plaque la voiture au sol et donne de l’adhérence même sans vitesse.",
        },
        {
          en: "Floor and air duct are my own design in Fusion 360 and 3D-printed.",
          de: "Boden und Luftkanal habe ich selbst in Fusion 360 konstruiert und 3D-gedruckt.",
          fr: "J’ai conçu le plancher et le conduit d’air dans Fusion 360 et je les ai imprimés en 3D.",
        },
      ],
      highlights: [
        {
          title: { en: "Air duct from the floor to the fan", de: "Luftkanal vom Boden zum Lüfter", fr: "Le conduit d’air, du plancher à la turbine" },
          body: {
            en: "A curved, printed duct leads the air from under the floor to the fan without sharp edges.",
            de: "Ein gebogener, gedruckter Kanal führt die Luft ohne scharfe Kanten vom Unterboden zum Lüfter.",
            fr: "Un conduit courbe imprimé guide l’air du plancher à la turbine, sans arêtes vives.",
          },
          image: "/images/fan-car/duct.jpg",
        },
        {
          title: { en: "Designed as a whole in CAD", de: "Komplett im CAD konstruiert", fr: "Entièrement conçue en CAO" },
          body: {
            en: "Chassis and duct modelled together, so everything fits before the first print.",
            de: "Chassis und Kanal zusammen modelliert, so passt alles schon vor dem ersten Druck.",
            fr: "Châssis et conduit modélisés ensemble : tout s’ajuste dès la première impression.",
          },
          image: "/images/fan-car/cad.jpg",
        },
      ],
      clip: {
        src: "/video/fan-car.mp4",
        poster: "/video/fan-car-poster.jpg",
        caption: { en: "Test of the first version on the desk", de: "Test der ersten Version am Schreibtisch", fr: "Test de la première version sur le bureau" },
      },
      gallery: [
        { src: "/images/fan-car/purple-top.jpg", caption: { en: "Current version: EDF fan in the middle of the chassis", de: "Aktuelle Version: EDF-Lüfter in der Mitte des Chassis", fr: "Version actuelle : turbine EDF au centre du châssis" } },
        { src: "/images/fan-car/purple-desk.jpg", caption: { en: "Current version with the body shell", de: "Aktuelle Version mit Karosserie", fr: "Version actuelle avec la carrosserie" } },
        { src: "/images/fan-car/cad-top.jpg", caption: { en: "Duct in CAD", de: "Kanal im CAD", fr: "Le conduit en CAO" } },
        { src: "/images/fan-car/cad-duct.jpg", caption: { en: "Floor and duct", de: "Boden und Kanal", fr: "Plancher et conduit" } },
      ],
    },
  },
  {
    slug: "prc3",
    name: same("PRC 3"),
    category: "model",
    summary: {
      en: "1:24 RC drift car with all-wheel steering, about the size of an iPhone 13. Files on Cults3D.",
      de: "RC-Drift-Auto im Maßstab 1:24 mit Allradlenkung, etwa so groß wie ein iPhone 13. Dateien auf Cults3D.",
      fr: "Voiture de drift RC au 1:24 à quatre roues directrices, à peu près de la taille d’un iPhone 13. Fichiers sur Cults3D.",
    },
    cutout: "/images/projects/prc3.webp",
    cutoutAlt: { en: "The small RC chassis with a red motor", de: "Das kleine RC-Chassis mit rotem Motor", fr: "Le petit châssis RC avec son moteur rouge" },
    facts: [
      { value: same("1:24"), label: { en: "scale", de: "Maßstab", fr: "échelle" } },
      { value: same("4"), label: { en: "steered wheels", de: "gelenkte Räder", fr: "roues directrices" } },
    ],
    page: {
      intro: [
        {
          en: "The PRC 3 is a small drift car at 1:24, about the size of an iPhone 13. All four wheels steer, it has rear-wheel drive, and even the helical gears are 3D-printed in PLA+.",
          de: "Der PRC 3 ist ein kleines Drift-Auto im Maßstab 1:24, etwa so groß wie ein iPhone 13. Alle vier Räder lenken, angetrieben wird hinten, und selbst die schrägverzahnten Zahnräder sind aus PLA+ gedruckt.",
          fr: "La PRC 3 est une petite voiture de drift au 1:24, à peu près de la taille d’un iPhone 13. Ses quatre roues sont directrices, elle est à propulsion, et même les engrenages hélicoïdaux sont imprimés en PLA+.",
        },
        {
          en: "Almost everything can be adjusted: wheelbase, Ackermann, caster and the motor mount. I sell the print files on Cults3D.",
          de: "Fast alles lässt sich einstellen: Radstand, Ackermann, Nachlauf und die Motorhalterung. Die Druckdateien verkaufe ich auf Cults3D.",
          fr: "Presque tout est réglable : empattement, Ackermann, chasse et support moteur. Je vends les fichiers d’impression sur Cults3D.",
        },
      ],
      highlights: [
        {
          title: { en: "All four wheels steer", de: "Alle vier Räder lenken", fr: "Quatre roues directrices" },
          body: {
            en: "The rear wheels steer as well, with dynamic toe at the rear. For the axles and knuckles, Mini-Z parts can be fitted as an option.",
            de: "Auch die Hinterräder lenken mit, hinten mit dynamischer Spur. Für Achsen und Achsschenkel passen optional Teile vom Mini-Z.",
            fr: "Les roues arrière braquent aussi, avec un pincement dynamique. En option, des pièces de Mini-Z s’adaptent pour les axes et les fusées.",
          },
          image: "/images/prc3/three-quarter.jpg",
        },
        {
          title: { en: "Printed gears", de: "Gedruckte Zahnräder", fr: "Des engrenages imprimés" },
          body: {
            en: "Helical gears and gearbox are printed in PLA+ and run fully on ball bearings. The transmission can be reversed.",
            de: "Schrägverzahnte Zahnräder und Getriebe sind aus PLA+ gedruckt und laufen komplett kugelgelagert. Das Getriebe ist umkehrbar.",
            fr: "Les engrenages hélicoïdaux et le carter sont imprimés en PLA+ et tournent entièrement sur roulements à billes. La transmission est inversible.",
          },
          image: "/images/prc3/gears.jpg",
        },
        {
          title: { en: "Compact at 1:24", de: "Kompakt im Maßstab 1:24", fr: "Compacte, au 1:24" },
          body: {
            en: "Motor, electronics and steering fit onto a chassis the size of a phone. Different platforms take different electronics, the motor is a 7500 KV unit.",
            de: "Motor, Elektronik und Lenkung passen auf ein Chassis in Handygröße. Verschiedene Plattformen nehmen unterschiedliche Elektronik auf, der Motor hat 7500 KV.",
            fr: "Moteur, électronique et direction tiennent sur un châssis de la taille d’un téléphone. Différentes platines acceptent différentes électroniques, le moteur fait 7500 KV.",
          },
          image: "/images/prc3/top.jpg",
        },
      ],
      specs: [
        { label: { en: "Scale", de: "Maßstab", fr: "Échelle" }, value: same("1:24") },
        { label: { en: "Drive", de: "Antrieb", fr: "Transmission" }, value: { en: "Rear-wheel drive", de: "Heckantrieb", fr: "Propulsion" } },
        { label: { en: "Motor", de: "Motor", fr: "Moteur" }, value: same("7500 KV") },
        { label: { en: "Size", de: "Größe", fr: "Taille" }, value: { en: "About an iPhone 13", de: "Etwa ein iPhone 13", fr: "Environ un iPhone 13" } },
        { label: { en: "Steering", de: "Lenkung", fr: "Direction" }, value: { en: "All-wheel steering", de: "Allradlenkung", fr: "Quatre roues directrices" } },
        { label: { en: "Shocks", de: "Dämpfer", fr: "Amortisseurs" }, value: { en: "SCX24, adjustable", de: "SCX24, einstellbar", fr: "SCX24, réglables" } },
        { label: { en: "Printed parts", de: "Gedruckte Teile", fr: "Pièces imprimées" }, value: { en: "PLA+: chassis, gears, gearbox", de: "PLA+: Chassis, Zahnräder, Getriebe", fr: "PLA+ : châssis, engrenages, carter" } },
      ],
      features: [
        { en: "Dynamic toe at the rear", de: "Dynamische Spur hinten", fr: "Pincement dynamique à l’arrière" },
        { en: "Adjustable SCX24 shocks", de: "Einstellbare SCX24-Dämpfer", fr: "Amortisseurs SCX24 réglables" },
        { en: "Adjustable wheelbase", de: "Verstellbarer Radstand", fr: "Empattement réglable" },
        { en: "Ackermann adjustment", de: "Ackermann einstellbar", fr: "Ackermann réglable" },
        { en: "Caster adjustment", de: "Nachlauf einstellbar", fr: "Chasse réglable" },
        { en: "Adjustable motor mount", de: "Verstellbare Motorhalterung", fr: "Support moteur réglable" },
        { en: "Helical gears", de: "Schrägverzahnte Zahnräder", fr: "Engrenages hélicoïdaux" },
        { en: "Reversible transmission", de: "Umkehrbares Getriebe", fr: "Transmission inversible" },
        { en: "Fully ball-bearing", de: "Komplett kugelgelagert", fr: "Entièrement sur roulements à billes" },
        { en: "Mounting points for unsprung weight", de: "Befestigungspunkte für Gewichte an den ungefederten Massen", fr: "Points de fixation pour masses non suspendues" },
        { en: "Optional Mini-Z axles and knuckles", de: "Optional Achsen und Achsschenkel vom Mini-Z", fr: "Axes et fusées Mini-Z en option" },
        { en: "Different platforms for the electronics", de: "Verschiedene Plattformen für die Elektronik", fr: "Différentes platines pour l’électronique" },
      ],
      gallery: [
        { src: "/images/prc3/side.jpg", caption: { en: "From the side", de: "Von der Seite", fr: "De côté" } },
        { src: "/images/prc3/pair.jpg", caption: { en: "Two versions side by side", de: "Zwei Versionen nebeneinander", fr: "Deux versions côte à côte" } },
      ],
      links: [
        {
          label: { en: "Files on Cults3D", de: "Dateien auf Cults3D", fr: "Fichiers sur Cults3D" },
          url: "https://cults3d.com/de/modell-3d/spiel/prc-3-1-24-rwd-drift-car-mini-z",
        },
      ],
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const projectHref = (slug: string, locale: string) => `/${locale}/projects/${slug}`;
