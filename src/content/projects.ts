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
  stats?: { asOf: L; items: Fact[] };
  links?: { label: L; url: string }[];
};

const same = (text: string): L => ({ en: text, de: text });

export const projects: Project[] = [
  {
    slug: "ekart",
    name: { en: "Electric go-kart", de: "Elektro-Go-Kart" },
    category: "vehicle",
    year: { en: "2024 to 2026", de: "2024 bis 2026" },
    summary: {
      en: "Fully suspended kart with a 96-volt drive, designed, welded, wired and programmed on my own.",
      de: "Vollgefedertes Kart mit 96-Volt-Antrieb, allein konstruiert, geschweißt, verdrahtet und programmiert.",
    },
    cutout: "/images/projects/ekart-v2.webp",
    cutoutAlt: { en: "The finished electric go-kart with its light on", de: "Das fertige Elektro-Go-Kart mit eingeschaltetem Licht" },
    facts: [
      { value: same("52 km/h"), label: { en: "measured", de: "gemessen" } },
      { value: same("50 kW"), label: { en: "peak", de: "Spitze" } },
      { value: same("≈ 600"), label: { en: "CAD parts", de: "CAD-Teile" } },
    ],
    banner: {
      image: "/images/workshop/kart-finished.jpg",
      alt: { en: "The finished electric go-kart in the workshop, headlight on", de: "Das fertige Elektro-Go-Kart in der Werkstatt, Scheinwerfer an" },
      video: "/projects/ekart#video",
      leaders: [
        { value: same("52 km/h"), label: { en: "measured", de: "gemessen" }, x: 21, y: 32, tx: 28, ty: 54 },
        { value: same("50 kW"), label: { en: "peak power", de: "Spitzenleistung" }, x: 79, y: 26, tx: 57, ty: 52 },
        { value: same("Full Suspension"), label: { en: "on all four wheels", de: "an allen vier Rädern" }, x: 23, y: 80, tx: 33, ty: 61 },
        { value: same("≈ 600"), label: { en: "CAD parts", de: "CAD-Teile" }, x: 80, y: 70, tx: 51, ty: 63 },
      ],
    },
  },
  {
    slug: "compcorde",
    name: same("Compcorde"),
    category: "model",
    year: same("2025"),
    summary: {
      en: "1:10 RC drift chassis whose rear wheels steer along without changing their camber.",
      de: "RC-Drift-Chassis 1:10, dessen Hinterräder mitlenken, ohne den Sturz zu ändern.",
    },
    cutout: "/images/projects/compcorde.webp",
    cutoutAlt: { en: "The Compcorde chassis from the front, from above", de: "Das Compcorde-Chassis schräg von vorne oben" },
    facts: [
      { value: { en: "9,800", de: "9.800" }, label: { en: "views on Cults3D", de: "Aufrufe auf Cults3D" } },
      { value: same("31"), label: same("Downloads") },
      { value: { en: "13,500", de: "13.500" }, label: { en: "video views", de: "Video-Aufrufe" } },
    ],
    page: {
      intro: [
        {
          en: "The Compcorde is a 1:10 drift chassis with rear-wheel drive and four-wheel steering. I designed it from scratch; most of it is 3D-printed, plus parts from the ReveD RDX and from MST.",
          de: "Die Compcorde ist ein Drift-Chassis im Maßstab 1:10 mit Heckantrieb und Allradlenkung. Ich habe es von Grund auf konstruiert; der Großteil ist 3D-gedruckt, dazu kommen Teile des ReveD RDX und von MST.",
        },
        {
          en: "I sell the print files with a build guide and parts list on Cults3D. The American channel Ideal Auto Factory tested the chassis and presented it in its own video, the first 3D-printed chassis on the channel.",
          de: "Die Druckdateien verkaufe ich mit Bauanleitung und Teileliste auf Cults3D. Der amerikanische Kanal Ideal Auto Factory hat das Chassis getestet und in einem eigenen Video vorgestellt, als erstes 3D-gedrucktes Chassis auf dem Kanal.",
        },
      ],
      viewer: {
        title: { en: "Rear steering and suspension", de: "Hinterachslenkung und Federung" },
        text: {
          en: "The servo at the front also steers the rear wheels. An M3 pin in the servo horn sits in the slot of the rear-steering lever and swings it about its own pivot; the lever pushes the tie rods. At the rear, trailing arms carry the wheels, each guided by two camber links.",
          de: "Das Servo vorne lenkt auch die Hinterräder. Ein M3-Stift im Servohorn sitzt im Langloch des Hinterachs-Lenkhebels und schwenkt ihn um seinen eigenen Drehpunkt, der Hebel schiebt die Spurstangen. Hinten führen Längslenker (Trailing Arms) die Räder, jeweils mit zwei Sturzstreben.",
        },
        steer: { en: "Show rear steering", de: "Hinterachslenkung zeigen" },
        susp: { en: "Show suspension", de: "Federung zeigen" },
        steerNote: {
          en: "Top view, bulkhead, top deck and ESC mounts hidden. Orange: servo horn with pin, steering lever, tie rods, knuckles. Front wheels only sketched.",
          de: "Draufsicht, Bulkhead, Top Deck und ESC-Halter ausgeblendet. Orange: Servohorn mit Stift, Lenkhebel, Spurstangen, Achsschenkel. Vorderräder nur angedeutet.",
        },
        suspNote: {
          en: "First both trailing arms move together, then in turn. Orange: trailing arms and camber links.",
          de: "Erst federn beide Trailing Arms gemeinsam, dann gegenläufig. Orange: Trailing Arms und Sturzstreben.",
        },
        hint: { en: "Drag to rotate, scroll to zoom. Wheels only sketched.", de: "Ziehen zum Drehen, scrollen zum Zoomen. Räder nur angedeutet." },
      },
      highlights: [
        {
          title: { en: "Rear axle without camber change", de: "Hinterachse ohne Sturzänderung" },
          body: {
            en: "Two equal-length links guide each rear wheel, so its camber stays the same over the full suspension travel and the tyre always has the same contact patch.",
            de: "Zwei gleich lange Lenker führen jedes Hinterrad, so bleibt der Sturz über den ganzen Federweg gleich und der Reifen hat immer dieselbe Aufstandsfläche.",
          },
          image: "/images/compcorde/rear-axle.jpg",
        },
        {
          title: { en: "Rear wheels that steer along", de: "Mitlenkende Hinterräder" },
          body: {
            en: "The rear wheels turn in the same direction as the front wheels. A different hole on the servo horn sets how much: from mild to aggressive.",
            de: "Die Hinterräder lenken in dieselbe Richtung wie die Vorderräder. Über eine andere Bohrung am Servohebel lässt sich einstellen, wie stark: von mild bis aggressiv.",
          },
          image: "/images/compcorde/rear.jpg",
        },
        {
          title: { en: "Direct steering at the front", de: "Direktlenkung vorn" },
          body: {
            en: "The servo steers the front wheels without a bellcrank. Ackermann and steering link angle are adjustable, caster and wheelbase via slotted holes in the lower arm.",
            de: "Das Servo lenkt die Vorderräder ohne Umlenkhebel. Ackermann und Winkel der Spurstangen sind einstellbar, Nachlauf und Radstand über Langlöcher am unteren Querlenker.",
          },
          image: "/images/compcorde/front.jpg",
        },
      ],
      specs: [
        { label: { en: "Scale", de: "Maßstab" }, value: same("1:10") },
        { label: { en: "Drive", de: "Antrieb" }, value: { en: "Rear-wheel drive", de: "Heckantrieb" } },
        { label: { en: "Steering", de: "Lenkung" }, value: { en: "All four wheels, rear amount adjustable", de: "Alle vier Räder, hinten einstellbar" } },
        { label: { en: "Rear suspension", de: "Hinterachse" }, value: { en: "Trailing arms, two equal-length links", de: "Längslenker, zwei gleich lange Lenker" } },
        { label: { en: "Construction", de: "Bauweise" }, value: { en: "Mostly 3D-printed", de: "Größtenteils 3D-gedruckt" } },
        { label: { en: "Download", de: "Download" }, value: { en: "STL files, build guide, parts list", de: "STL-Dateien, Bauanleitung, Teileliste" } },
      ],
      gallery: [
        { src: "/images/compcorde/top-full.jpg", caption: { en: "Chassis from above", de: "Chassis von oben" } },
        { src: "/images/compcorde/side.jpg", caption: { en: "From the side with wheels", de: "Von der Seite mit Rädern" } },
        { src: "/images/compcorde/gearbox.jpg", caption: { en: "Gearbox and rear axle", de: "Getriebe und Hinterachse" } },
        { src: "/images/compcorde/prototype.jpg", caption: { en: "Early prototype with a printed cage", de: "Früher Prototyp mit gedrucktem Käfig" } },
      ],
      video: {
        id: "iUgmbJDGN5k",
        title: "The Compcorde - Fascinating 3D Printed RC RWD Drift Chassis",
        channel: "Thats The Ideal (Ideal Auto Factory)",
        date: { en: "18 Dec 2025", de: "18.12.2025" },
        length: "11:46",
        poster: "/images/compcorde/top.jpg",
      },
      stats: {
        asOf: { en: "as of December 2026", de: "Stand Dezember 2026" },
        items: [
          { label: { en: "Views on Cults3D", de: "Aufrufe auf Cults3D" }, value: { en: "9,800", de: "9.800" } },
          { label: same("Likes"), value: same("53") },
          { label: same("Downloads"), value: same("31") },
          { label: { en: "Rating", de: "Bewertung" }, value: same("5 / 5") },
          { label: { en: "Video views", de: "Video-Aufrufe" }, value: { en: "13,500", de: "13.500" } },
        ],
      },
      links: [
        {
          label: { en: "Files and build guide on Cults3D", de: "Dateien und Bauanleitung auf Cults3D" },
          url: "https://cults3d.com/en/3d-model/game/compcorde-1-10-rc-drift-chassis-reved-rdx-conversion",
        },
      ],
    },
  },
  {
    slug: "drift-quad",
    name: { en: "Mini drift quad", de: "Mini-Drift-Quad" },
    category: "vehicle",
    summary: {
      en: "A 125 cc quad from China rebuilt for drifting, with plastic sleeves on the rear wheels, kart tyres at the front and a hand-painted tank.",
      de: "125er-Quad aus China zum Drift-Quad umgebaut, mit Kunststoffhülsen hinten, Kartreifen vorne und selbst bemaltem Tank.",
    },
    cutout: "/images/projects/drift-quad.webp",
    cutoutAlt: { en: "The drift quad from above at an angle", de: "Das Drift-Quad schräg von oben" },
    facts: [
      { value: same("125 cm³"), label: { en: "Lifan engine", de: "Lifan-Motor" } },
      { value: { en: "3 gears", de: "3 Gänge" }, label: { en: "gearbox", de: "Getriebe" } },
    ],
    page: {
      intro: [
        {
          en: "The starting point was a red KMD 125 cc quad from China with a three-speed Lifan engine. I turned it into a drift quad that slides in a controlled way on grass and tarmac.",
          de: "Ausgangsbasis war ein rotes KMD-Quad aus China mit 125-cm³-Lifan-Motor und drei Gängen. Daraus habe ich ein Drift-Quad gemacht, das auf Gras und Asphalt kontrolliert rutscht.",
        },
        {
          en: "At the rear, smooth plastic sleeves over the tyres take away the grip, at the front kart tyres keep it. I painted the frame and painted the tank by hand.",
          de: "Hinten nehmen glatte Kunststoffhülsen über den Reifen den Grip, vorne sorgen Kartreifen für Halt. Den Rahmen habe ich lackiert und den Tank von Hand bemalt.",
        },
      ],
      highlights: [
        {
          title: { en: "Sleeves at the rear", de: "Hülsen hinten" },
          body: {
            en: "Plastic sleeves over the rear tyres let the back slide out at low speed, so the quad drifts without much power.",
            de: "Kunststoffhülsen über den Hinterreifen lassen das Heck schon bei wenig Tempo ausbrechen, so driftet das Quad ohne viel Leistung.",
          },
          image: "/images/drift-quad/rear-sleeve.jpg",
        },
        {
          title: { en: "Kart tyres at the front", de: "Kartreifen vorne" },
          body: {
            en: "Wide kart tyres give the front axle grip, so the quad can be steered through the drift.",
            de: "Breite Kartreifen geben der Vorderachse Grip, so lässt sich das Quad durch den Drift lenken.",
          },
          image: "/images/drift-quad/front-tyre.jpg",
        },
        {
          title: { en: "Hand-painted tank", de: "Von Hand bemalter Tank" },
          body: {
            en: "New paint on the frame, and the tank painted by hand with a sunset motif.",
            de: "Neuer Lack am Rahmen und der Tank von Hand mit einem Sonnenuntergang bemalt.",
          },
          image: "/images/drift-quad/tank.jpg",
        },
      ],
      specs: [
        { label: { en: "Base", de: "Basis" }, value: { en: "KMD quad from China", de: "KMD-Quad aus China" } },
        { label: { en: "Engine", de: "Motor" }, value: { en: "Lifan, 125 cm³, 3 gears", de: "Lifan, 125 cm³, 3 Gänge" } },
        { label: { en: "Rear", de: "Hinten" }, value: { en: "Plastic sleeves over the tyres", de: "Kunststoffhülsen über den Reifen" } },
        { label: { en: "Front", de: "Vorne" }, value: { en: "Kart tyres", de: "Kartreifen" } },
        { label: { en: "Finish", de: "Optik" }, value: { en: "Frame painted, tank painted by hand", de: "Rahmen lackiert, Tank von Hand bemalt" } },
      ],
      gallery: [
        { src: "/images/drift-quad/base.jpg", caption: { en: "The red quad as I bought it", de: "Das rote Quad im Ausgangszustand" } },
        { src: "/images/drift-quad/side.jpg", caption: { en: "Finished, from the side", de: "Fertig, von der Seite" } },
        { src: "/images/drift-quad/front.jpg", caption: { en: "Bars and tank", de: "Lenker und Tank" } },
        { src: "/images/drift-quad/bars.jpg", caption: { en: "Cockpit", de: "Cockpit" } },
        { src: "/images/drift-quad/garden.jpg", caption: { en: "On the lawn", de: "Auf dem Rasen" } },
        { src: "/images/drift-quad/drift.jpg", caption: { en: "Ready to drift", de: "Bereit zum Driften" } },
      ],
    },
  },
  {
    slug: "mx5-handbrake",
    name: { en: "MX-5 handbrake", de: "Handbremse MX-5" },
    category: "vehicle",
    summary: {
      en: "An extra brake caliper for a hydraulic handbrake on the rear axle, with a bracket I designed for the hub carrier.",
      de: "Eigener Bremssattel für die Handbremse an der Hinterachse, mit selbst konstruiertem Halter am Radträger.",
    },
    cutout: "/images/projects/mx5-handbrake-v2.webp",
    cutoutAlt: { en: "CAD model of the rear axle with the extra brake caliper", de: "CAD-Modell der Hinterachse mit zusätzlichem Bremssattel" },
    facts: [
      { value: same("Fusion 360"), label: { en: "design", de: "Konstruktion" } },
      { value: same("Wilwood"), label: { en: "brake caliper", de: "Bremssattel" } },
    ],
    page: {
      intro: [
        {
          en: "For drifting, a Mazda MX-5 needs a handbrake that locks the rear wheels on demand. I added a second, separate brake caliper on each rear wheel for it.",
          de: "Zum Driften braucht ein Mazda MX-5 eine Handbremse, die die Hinterräder auf Knopfdruck blockiert. Dafür habe ich an jedem Hinterrad einen zweiten, getrennten Bremssattel vorgesehen.",
        },
        {
          en: "The bracket that holds the Wilwood caliper on the hub carrier is my own design in Fusion 360, fitted to the existing mounting points.",
          de: "Den Halter, der den Wilwood-Sattel am Radträger hält, habe ich selbst in Fusion 360 konstruiert, passend zu den vorhandenen Befestigungspunkten.",
        },
      ],
      highlights: [
        {
          title: { en: "Ready to fit", de: "Bereit für den Einbau" },
          body: {
            en: "Two Wilwood calipers, my own brackets, bolts and pads, laid out before fitting.",
            de: "Zwei Wilwood-Sättel, die eigenen Halter, Schrauben und Beläge, vor dem Einbau bereitgelegt.",
          },
          image: "/images/mx5-handbrake/parts.jpg",
        },
        {
          title: { en: "Designed around the existing parts", de: "Um die vorhandenen Teile herum konstruiert" },
          body: {
            en: "Hub carrier and brake disc modelled first, then the bracket designed to fit the free space and the original mounting points.",
            de: "Zuerst Radträger und Bremsscheibe nachmodelliert, dann den Halter in den freien Bauraum und an die originalen Befestigungspunkte konstruiert.",
          },
          image: "/images/mx5-handbrake/cad.jpg",
        },
        {
          title: { en: "Separate caliper for the handbrake", de: "Eigener Sattel für die Handbremse" },
          body: {
            en: "The second caliper works independently of the service brake, so the handbrake can be pulled hard without affecting it.",
            de: "Der zweite Sattel arbeitet unabhängig von der Betriebsbremse, so kann die Handbremse kräftig gezogen werden, ohne sie zu beeinflussen.",
          },
          image: "/images/mx5-handbrake/installed.jpg",
        },
      ],
      specs: [
        { label: { en: "Vehicle", de: "Fahrzeug" }, value: same("Mazda MX-5") },
        { label: { en: "Caliper", de: "Bremssattel" }, value: same("Wilwood") },
        { label: { en: "Bracket", de: "Halter" }, value: { en: "Own design, Fusion 360", de: "Eigene Konstruktion, Fusion 360" } },
      ],
      gallery: [
        { src: "/images/mx5-handbrake/finished.jpg", caption: { en: "Finished: original and handbrake caliper side by side behind the wheel", de: "Fertig: Serien- und Handbremssattel nebeneinander hinter der Felge" } },
        { src: "/images/mx5-handbrake/bench.jpg", caption: { en: "Original caliper next to the Wilwood caliper with bracket", de: "Seriensattel neben dem Wilwood-Sattel mit Halter" } },
        { src: "/images/mx5-handbrake/bracket-side.jpg", caption: { en: "Bracket on the hub carrier, brake line to the Wilwood caliper", de: "Halter am Radträger, Bremsleitung zum Wilwood-Sattel" } },
        { src: "/images/mx5-handbrake/installed-2.jpg", caption: { en: "Fitted on the other side", de: "Eingebaut auf der anderen Seite" } },
        { src: "/images/mx5-handbrake/cad-phone.jpg", caption: { en: "Bracket on the hub carrier in CAD", de: "Halter am Radträger im CAD" } },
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
    },
    cutout: "/images/projects/fan-car.webp",
    cutoutAlt: { en: "The fan car from the side", de: "Das Fan-Car von der Seite" },
    facts: [
      { value: same("Fusion 360"), label: { en: "design", de: "Konstruktion" } },
      { value: { en: "3D printing", de: "3D-Druck" }, label: { en: "floor, duct", de: "Boden, Kanal" } },
    ],
    page: {
      intro: [
        {
          en: "Inspired by the fan cars of motor racing: a fan at the rear sucks the air out from under the floor. The low pressure underneath presses the car onto the road and gives grip without speed.",
          de: "Inspiriert von den Fan-Cars im Motorsport: Ein Lüfter am Heck saugt die Luft unter dem Boden ab. Der Unterdruck darunter drückt das Auto auf die Fahrbahn und gibt Grip, auch ohne Tempo.",
        },
        {
          en: "Floor and air duct are my own design in Fusion 360 and 3D-printed.",
          de: "Boden und Luftkanal habe ich selbst in Fusion 360 konstruiert und 3D-gedruckt.",
        },
      ],
      highlights: [
        {
          title: { en: "Air duct from the floor to the fan", de: "Luftkanal vom Boden zum Lüfter" },
          body: {
            en: "A curved, printed duct leads the air from under the floor to the fan without sharp edges.",
            de: "Ein gebogener, gedruckter Kanal führt die Luft ohne scharfe Kanten vom Unterboden zum Lüfter.",
          },
          image: "/images/fan-car/duct.jpg",
        },
        {
          title: { en: "Designed as a whole in CAD", de: "Komplett im CAD konstruiert" },
          body: {
            en: "Chassis and duct modelled together, so everything fits before the first print.",
            de: "Chassis und Kanal zusammen modelliert, so passt alles schon vor dem ersten Druck.",
          },
          image: "/images/fan-car/cad.jpg",
        },
      ],
      gallery: [
        { src: "/images/fan-car/cad-top.jpg", caption: { en: "Duct in CAD", de: "Kanal im CAD" } },
        { src: "/images/fan-car/cad-duct.jpg", caption: { en: "Floor and duct", de: "Boden und Kanal" } },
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
    },
    cutout: "/images/projects/prc3.webp",
    cutoutAlt: { en: "The small RC chassis with a red motor", de: "Das kleine RC-Chassis mit rotem Motor" },
    facts: [
      { value: same("1:24"), label: { en: "scale", de: "Maßstab" } },
      { value: same("4"), label: { en: "steered wheels", de: "gelenkte Räder" } },
    ],
    page: {
      intro: [
        {
          en: "The PRC 3 is a small drift car at 1:24, about the size of an iPhone 13. All four wheels steer, it has rear-wheel drive, and even the helical gears are 3D-printed in PLA+.",
          de: "Der PRC 3 ist ein kleines Drift-Auto im Maßstab 1:24, etwa so groß wie ein iPhone 13. Alle vier Räder lenken, angetrieben wird hinten, und selbst die schrägverzahnten Zahnräder sind aus PLA+ gedruckt.",
        },
        {
          en: "Almost everything can be adjusted: wheelbase, Ackermann, caster and the motor mount. I sell the print files on Cults3D.",
          de: "Fast alles lässt sich einstellen: Radstand, Ackermann, Nachlauf und die Motorhalterung. Die Druckdateien verkaufe ich auf Cults3D.",
        },
      ],
      highlights: [
        {
          title: { en: "All four wheels steer", de: "Alle vier Räder lenken" },
          body: {
            en: "The rear wheels steer as well, with dynamic toe at the rear. For the axles and knuckles, Mini-Z parts can be fitted as an option.",
            de: "Auch die Hinterräder lenken mit, hinten mit dynamischer Spur. Für Achsen und Achsschenkel passen optional Teile vom Mini-Z.",
          },
          image: "/images/prc3/three-quarter.jpg",
        },
        {
          title: { en: "Printed gears", de: "Gedruckte Zahnräder" },
          body: {
            en: "Helical gears and gearbox are printed in PLA+ and run fully on ball bearings. The transmission can be reversed.",
            de: "Schrägverzahnte Zahnräder und Getriebe sind aus PLA+ gedruckt und laufen komplett kugelgelagert. Das Getriebe ist umkehrbar.",
          },
          image: "/images/prc3/gears.jpg",
        },
        {
          title: { en: "Compact at 1:24", de: "Kompakt im Maßstab 1:24" },
          body: {
            en: "Motor, electronics and steering fit onto a chassis the size of a phone. Different platforms take different electronics, the motor is a 7500 KV unit.",
            de: "Motor, Elektronik und Lenkung passen auf ein Chassis in Handygröße. Verschiedene Plattformen nehmen unterschiedliche Elektronik auf, der Motor hat 7500 KV.",
          },
          image: "/images/prc3/top.jpg",
        },
      ],
      specs: [
        { label: { en: "Scale", de: "Maßstab" }, value: same("1:24") },
        { label: { en: "Drive", de: "Antrieb" }, value: { en: "Rear-wheel drive", de: "Heckantrieb" } },
        { label: { en: "Motor", de: "Motor" }, value: same("7500 KV") },
        { label: { en: "Size", de: "Größe" }, value: { en: "About an iPhone 13", de: "Etwa ein iPhone 13" } },
        { label: { en: "Steering", de: "Lenkung" }, value: { en: "All-wheel steering", de: "Allradlenkung" } },
        { label: { en: "Shocks", de: "Dämpfer" }, value: { en: "SCX24, adjustable", de: "SCX24, einstellbar" } },
        { label: { en: "Printed parts", de: "Gedruckte Teile" }, value: { en: "PLA+: chassis, gears, gearbox", de: "PLA+: Chassis, Zahnräder, Getriebe" } },
      ],
      features: [
        { en: "Dynamic toe at the rear", de: "Dynamische Spur hinten" },
        { en: "Adjustable SCX24 shocks", de: "Einstellbare SCX24-Dämpfer" },
        { en: "Adjustable wheelbase", de: "Verstellbarer Radstand" },
        { en: "Ackermann adjustment", de: "Ackermann einstellbar" },
        { en: "Caster adjustment", de: "Nachlauf einstellbar" },
        { en: "Adjustable motor mount", de: "Verstellbare Motorhalterung" },
        { en: "Helical gears", de: "Schrägverzahnte Zahnräder" },
        { en: "Reversible transmission", de: "Umkehrbares Getriebe" },
        { en: "Fully ball-bearing", de: "Komplett kugelgelagert" },
        { en: "Mounting points for unsprung weight", de: "Befestigungspunkte für Gewichte an den ungefederten Massen" },
        { en: "Optional Mini-Z axles and knuckles", de: "Optional Achsen und Achsschenkel vom Mini-Z" },
        { en: "Different platforms for the electronics", de: "Verschiedene Plattformen für die Elektronik" },
      ],
      gallery: [
        { src: "/images/prc3/side.jpg", caption: { en: "From the side", de: "Von der Seite" } },
        { src: "/images/prc3/pair.jpg", caption: { en: "Two versions side by side", de: "Zwei Versionen nebeneinander" } },
      ],
      links: [
        {
          label: { en: "Files on Cults3D", de: "Dateien auf Cults3D" },
          url: "https://cults3d.com/de/modell-3d/spiel/prc-3-1-24-rwd-drift-car-mini-z",
        },
      ],
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const projectHref = (slug: string, locale: string) => `/${locale}/projects/${slug}`;
