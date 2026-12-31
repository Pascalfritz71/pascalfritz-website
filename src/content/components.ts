// The components of the kart. Each one gets its own page at /en/components/<slug>.
//
// How to edit:
// - Texts always come in all languages { en, de, fr }.
// - Photos: put the file in public/images/<slug>/ and set `src: "/images/<slug>/file.jpg"`.
//   Without `src` the page shows a placeholder with the caption.
// - `hotspot` is the position of the numbered balloon in the 3D viewer (x forward, y up, z left, metres).
// - `modelNodes`: names of the parts in the Fusion assembly. Once the real model is in,
//   the balloon sits on the centre of these parts automatically.
//
// TODO Pascal: read everything once. Marked with "TODO" are places where I had no information.
import type { L } from "@/i18n/config";
import type { DrawingName } from "@/components/Drawing";

export type Status = "done" | "in-progress" | "planned";

/** `srcByLang` for a diagram with text in it; `wide` spans the full row. */
export type Figure = { caption: L; src?: string; srcByLang?: L; wide?: boolean };

/** Picture next to a design decision; `srcByLang` for the geometry drawings with text in them, `drawing` for those in Drawing.tsx */
export type DecisionFigure = { caption: L; src?: string; srcByLang?: L; aspect?: string; drawing?: DrawingName };
export type Decision = { title: L; body: L; figures?: DecisionFigure[] };

/** `figure`: the photo next to the step */
export type Step = { title: L; body: L; date?: string; figure?: DecisionFigure };

export type KartComponent = {
  slug: string;
  pos: number;
  name: L;
  summary: L;
  keyDetail: L;
  /** One plain-language line for the tile on the overview page */
  plain: L;
  /** Real photo next to the CAD render on the overview tile */
  tilePhoto: string;
  /** Real cut-out for the stage instead of the CAD render (cad-dark.webp) */
  hero?: string;
  /** Main picture of the design section, instead of the part highlighted in the CAD model */
  designImage?: { caption: L; src?: string; srcByLang?: L; wide?: boolean };
  /** Shown first, large, right after the stage */
  lead?: Decision;
  /** Two headline figures (technical details); empty hides the row */
  highlights: { value: L; label: L }[];
  specs: { label: L; value: L }[];
  skills: L[];
  concept: { status: Status; decisions: Decision[]; figures: Figure[] };
  build: { status: Status; steps: Step[]; figures: Figure[] };
  hotspot: [number, number, number];
  modelNodes?: string[];
};

const same = (text: string): L => ({ en: text, de: text, fr: text });

export const components: KartComponent[] = [
  {
    slug: "frame",
    plain: { en: "The backbone: welded steel tubes that carry everything.", de: "Das Grundgerüst: geschweißte Stahlrohre, die alles tragen.", fr: "L’ossature : des tubes en acier soudés qui portent tout." },
    tilePhoto: "/images/frame/frame-finished.jpg",
    designImage: { src: "/images/frame/frame-cad.png", caption: { en: "Frame without attachments (CAD)", de: "Rahmen ohne Anbauteile (CAD)", fr: "Châssis sans pièces rapportées (CAO)" } },
    pos: 1,
    name: { en: "Frame", de: "Rahmen", fr: "Châssis" },
    summary: {
      en: "The backbone of the kart: a welded space frame of steel tubes that carries the driver, battery, motor and both axles.",
      de: "Das Rückgrat des Karts: ein geschweißter Gitterrohrrahmen aus Stahl, der Fahrer, Akku, Motor und beide Achsen trägt.",
      fr: "L’ossature du kart : un châssis tubulaire en acier soudé qui porte le pilote, la batterie, le moteur et les deux essieux.",
    },
    keyDetail: {
      en: "Laser-cut 25 mm steel tubes, checked with FEM",
      de: "Lasergeschnittene 25-mm-Stahlrohre, per FEM geprüft",
      fr: "Tubes en acier de 25 mm découpés au laser, vérifiés par éléments finis",
    },
    highlights: [
      { value: same("25 mm"), label: { en: "Precision steel tube", de: "Präzisionsstahlrohr", fr: "Tube en acier de précision" } },
      { value: same("32 kg"), label: { en: "Frame weight", de: "Rahmengewicht", fr: "Masse du châssis" } },
    ],
    specs: [
      {
        label: { en: "Material", de: "Werkstoff", fr: "Matériau" },
        value: {
          en: "Precision steel tube E235, EN 10305-1, 25 mm",
          de: "Präzisionsstahlrohr E235, EN 10305-1, 25 mm",
          fr: "Tube en acier de précision E235, EN 10305-1, 25 mm",
        },
      },
      {
        label: { en: "Process", de: "Verfahren", fr: "Procédé" },
        value: {
          en: "Laser-cut and bent parts, welded by hand",
          de: "Laser- und Biegeteile, von Hand verschweißt",
          fr: "Pièces découpées au laser et cintrées, soudées à la main",
        },
      },
      {
        label: { en: "Suppliers", de: "Zulieferer", fr: "Fournisseurs" },
        value: same("247TailorSteel, Rohrbiegen-Bremen"),
      },
      {
        label: { en: "Coating", de: "Beschichtung", fr: "Revêtement" },
        value: { en: "Zinc-aluminium", de: "Zink-Alu", fr: "Zinc-aluminium" },
      },
    ],
    skills: [
      { en: "CAD design", de: "CAD-Konstruktion", fr: "Conception CAO" },
      { en: "FEM simulation", de: "FEM-Simulation", fr: "Simulation par éléments finis" },
      { en: "Welding", de: "Schweißen", fr: "Soudage" },
      { en: "Working with suppliers", de: "Arbeit mit Zulieferern", fr: "Travail avec les fournisseurs" },
    ],
    concept: {
      status: "done",
      decisions: [],
      figures: [],
    },
    build: {
      status: "done",
      steps: [
        {
          title: { en: "Order the laser-cut parts", de: "Laserteile bestellen", fr: "Commander les pièces découpées au laser" },
          body: {
            en: "Tubes and sheet parts from 247TailorSteel arrive cut to length, with notches and holes already in place.",
            de: "Rohre und Blechteile von 247TailorSteel kommen auf Länge geschnitten, mit fertigen Ausklinkungen und Bohrungen.",
            fr: "Les tubes et les tôles de 247TailorSteel arrivent coupés à longueur, avec les découpes et les perçages déjà faits.",
          },
          figure: { caption: { en: "Laser-cut tubes and sheet parts as delivered", de: "Lasergeschnittene Rohre und Blechteile bei der Lieferung", fr: "Tubes et tôles découpés au laser, à la livraison" }, src: "/images/frame/parts-delivered.jpg" },
        },
        {
          title: { en: "Have the side tubes bent", de: "Seitenrohre biegen lassen", fr: "Faire cintrer les tubes latéraux" },
          body: {
            en: "The two mirrored side tubes were bent by Rohrbiegen-Bremen GmbH.",
            de: "Die zwei gespiegelten Seitenrohre hat die Rohrbiegen-Bremen GmbH gebogen.",
            fr: "Les deux tubes latéraux symétriques ont été cintrés par Rohrbiegen-Bremen GmbH.",
          },
          figure: { caption: { en: "Side tubes, bent and mirrored", de: "Seitenrohre, gespiegelt gebogen", fr: "Tubes latéraux, cintrés en miroir" }, src: "/images/frame/side-tubes.jpg" },
        },
        {
          title: { en: "Tack and weld", de: "Heften und verschweißen", fr: "Pointer et souder" },
          body: {
            en: "Tubes clamped in fixtures, tacked, checked against the CAD, then fully welded.",
            de: "Rohre in Vorrichtungen gespannt, geheftet, gegen das CAD geprüft, dann verschweißt.",
            fr: "Tubes bridés dans des gabarits, pointés, contrôlés par rapport à la CAO, puis soudés.",
          },
          figure: { caption: { en: "Frame clamped on the welding table", de: "Rahmen auf dem Schweißtisch gespannt", fr: "Châssis bridé sur la table de soudage" }, src: "/images/frame/welding-table.jpg" },
        },
      ],
      figures: [
        { caption: { en: "Marking a joint with a printed template", de: "Anzeichnen einer Verbindung mit gedruckter Schablone", fr: "Traçage d’une jonction avec un gabarit imprimé" }, src: "/images/frame/marking-notch.jpg" },
        { caption: { en: "Battery bay test-fitted on the floor rails", de: "Batteriefach auf den Bodenrohren zur Probe montiert", fr: "Essai de montage du bac à batterie sur les tubes du plancher" }, src: "/images/frame/battery-bay.jpg" },
        { caption: { en: "Frame after tacking", de: "Rahmen nach dem Heften", fr: "Le châssis après pointage" }, src: "/images/frame/frame-tacked.jpg" },
        { caption: { en: "The finished frame, zinc-aluminium coated", de: "Der fertige Rahmen, zink-alu-beschichtet", fr: "Le châssis terminé, revêtu de zinc-aluminium" }, src: "/images/frame/frame-finished.jpg" },
        { caption: { en: "Final assembly on the workbench", de: "Endmontage auf dem Werktisch", fr: "Montage final sur l’établi" }, src: "/images/control-system/assembly-table.jpg" },
        { caption: { en: "With the finished frame in the workshop", de: "Mit dem fertigen Rahmen in der Werkstatt", fr: "Avec le châssis terminé à l’atelier" }, src: "/images/workshop/pascal-frame.jpg" },
      ],
    },
    hotspot: [0.05, 0.36, 0.34],
    modelNodes: ["Tube Frame"],
  },

  {
    slug: "front-suspension",
    plain: { en: "Each front wheel has its own suspension, like on a race car.", de: "Jedes Vorderrad federt einzeln, wie bei einem Rennwagen.", fr: "Chaque roue avant a sa propre suspension, comme sur une voiture de course." },
    tilePhoto: "/images/front-suspension/welding-fixture.jpg",
    pos: 2,
    name: { en: "Front suspension", de: "Vorderachse", fr: "Suspension avant" },
    summary: {
      en: "Each front wheel moves on its own, guided by two wishbones and sprung by a mountain-bike shock.",
      de: "Jedes Vorderrad federt einzeln, geführt von zwei Querlenkern und gefedert von einem Mountainbike-Dämpfer.",
      fr: "Chaque roue avant bouge indépendamment, guidée par deux triangles et suspendue par un amortisseur de VTT.",
    },
    keyDetail: {
      en: "Double wishbones, bike shocks, printed TPU bushings",
      de: "Doppelquerlenker, MTB-Dämpfer, gedruckte TPU-Lager",
      fr: "Double triangulation, amortisseurs de VTT, bagues TPU imprimées",
    },
    highlights: [
      { value: same("350 lbs/in"), label: { en: "Spring rate", de: "Federrate", fr: "Raideur du ressort" } },
      { value: same("M10"), label: { en: "Spherical joints, no play", de: "Uniball-Gelenke, spielfrei", fr: "Rotules sans jeu" } },
    ],
    specs: [
      { label: { en: "Type", de: "Bauart", fr: "Type" }, value: { en: "Double wishbone", de: "Doppelquerlenker", fr: "Double triangulation" } },
      {
        label: { en: "Joints", de: "Gelenke", fr: "Articulations" },
        value: { en: "M10 spherical joints (uniball), no play", de: "M10-Uniball-Gelenklager, spielfrei", fr: "Rotules M10 (uniball), sans jeu" },
      },
      {
        label: { en: "Springs", de: "Federn", fr: "Ressorts" },
        value: { en: "Mountain-bike shocks, 350 lbs/in", de: "Mountainbike-Federbeine, 350 lbs/in", fr: "Amortisseurs de VTT, 350 lbs/in" },
      },
      {
        label: { en: "Bushings", de: "Lager", fr: "Bagues" },
        value: { en: "3D-printed TPU, Shore 95A", de: "3D-gedrucktes TPU, Shore 95A", fr: "TPU imprimé en 3D, Shore 95A" },
      },
    ],
    skills: [
      { en: "Suspension kinematics", de: "Fahrwerkskinematik", fr: "Cinématique de suspension" },
      { en: "AI-assisted calculation", de: "KI-gestützte Berechnung", fr: "Calcul assisté par IA" },
      { en: "3D printing with TPU", de: "3D-Druck mit TPU", fr: "Impression 3D en TPU" },
      { en: "Fixture design", de: "Vorrichtungsbau", fr: "Conception de gabarits" },
    ],
    concept: {
      status: "done",
      decisions: [
        {
          title: { en: "Two wishbones per wheel", de: "Zwei Querlenker pro Rad", fr: "Deux triangles par roue" },
          body: {
            en: "Two wishbones keep the wheel upright as it moves up and down. M10 spherical joints have no play, so the steering stays precise.",
            de: "Zwei Querlenker halten das Rad aufrecht, während es ein- und ausfedert. M10-Uniball-Gelenke haben kein Spiel, die Lenkung bleibt präzise.",
            fr: "Deux triangles gardent la roue droite pendant le débattement. Les rotules M10 n’ont aucun jeu, la direction reste précise.",
          },
          figures: [{ caption: { en: "Camber gain", de: "Sturzgewinn", fr: "Gain de carrossage" }, srcByLang: { en: "/images/geometry/camber-en.webp", de: "/images/geometry/camber-de.webp", fr: "/images/geometry/camber-fr.webp" }, aspect: "aspect-[31/25]" }, { caption: { en: "Roll centre", de: "Rollzentrum", fr: "Centre de roulis" }, srcByLang: { en: "/images/geometry/rc-en.webp", de: "/images/geometry/rc-de.webp", fr: "/images/geometry/rc-fr.webp" }, aspect: "aspect-[31/25]" }],
        },
        {
          title: { en: "The motion ratio sets the feel", de: "Das Übersetzungsverhältnis bestimmt das Fahrgefühl", fr: "Le motion ratio donne le comportement" },
          body: {
            en: "Where the shock sits on the wishbone sets how stiff the wheel feels. I calculated the mounts via the motion ratio, with AI support: the right wheel rate for the planned travel and enough ground clearance off-road.",
            de: "Wo der Dämpfer am Querlenker sitzt, bestimmt, wie hart das Rad federt. Die Anlenkpunkte habe ich über die Motion Ratio mit KI-Unterstützung berechnet: passende Radrate für den Federweg und genug Bodenfreiheit fürs Gelände.",
            fr: "La position de l’amortisseur sur le triangle détermine la fermeté de la suspension à la roue. J’ai calculé les points d’ancrage à partir du motion ratio, avec l’aide de l’IA : la bonne raideur à la roue pour le débattement prévu et assez de garde au sol pour le tout-terrain.",
          },
          figures: [{ caption: { en: "Motion ratio", de: "Motion Ratio", fr: "Motion ratio" }, srcByLang: { en: "/images/geometry/mr-en.webp", de: "/images/geometry/mr-de.webp", fr: "/images/geometry/mr-fr.webp" }, aspect: "aspect-[31/25]" }],
        },
        {
          title: { en: "Printed bushings protect the shocks", de: "Gedruckte Lager schützen die Dämpfer", fr: "Des bagues imprimées protègent les amortisseurs" },
          body: {
            en: "Mountain-bike shocks only take loads along their axis. Every shock mount has a bushing I designed and printed from TPU (Shore 95A). It damps vibration, evens out tolerances and keeps side loads off the piston rod.",
            de: "Mountainbike-Dämpfer vertragen nur Kräfte in Längsrichtung. Jede Dämpferaufnahme hat ein selbst konstruiertes Lager aus TPU (Shore 95A). Es dämpft Vibrationen, gleicht Toleranzen aus und hält Querkräfte von der Kolbenstange fern.",
            fr: "Les amortisseurs de VTT ne supportent que les efforts dans leur axe. Chaque fixation d’amortisseur a une bague en TPU (Shore 95A) que j’ai conçue et imprimée. Elle amortit les vibrations, compense les tolérances et protège la tige des efforts latéraux.",
          },
          figures: [{ caption: { en: "3D-printed TPU bushing (Shore 95A)", de: "3D-gedrucktes TPU-Lager (Shore 95A)", fr: "Bague en TPU imprimée en 3D (Shore 95A)" }, src: "/images/front-suspension/tpu-bushing.png" }],
        },
      ],
      figures: [
        {
          caption: {
            en: "Lower wishbone with TPU bushing and M8 shock mount",
            de: "Unterer Querlenker mit TPU-Lager und M8-Anbindung für den Dämpfer",
            fr: "Triangle inférieur avec bague TPU et fixation M8 de l’amortisseur",
          },
          src: "/images/front-suspension/lower-wishbone.png",
        },
        { caption: { en: "Upper wishbone (J-arm)", de: "Oberer Querlenker (J-Arm)", fr: "Triangle supérieur (J-arm)" }, src: "/images/front-suspension/upper-wishbone.png" },
      ],
    },
    build: {
      status: "done",
      steps: [
        {
          title: { en: "Mark out from a printed template", de: "Mit gedruckter Schablone anzeichnen", fr: "Tracer avec un gabarit imprimé" },
          body: {
            en: "A 3D-printed template transfers the contour onto the tube.",
            de: "Eine 3D-gedruckte Schablone überträgt die Kontur aufs Rohr.",
            fr: "Un gabarit imprimé en 3D reporte le contour sur le tube.",
          },
          figure: { caption: { en: "Marking out with a printed template", de: "Anzeichnen mit gedruckter Schablone", fr: "Traçage avec un gabarit imprimé" }, src: "/images/front-suspension/marking-template.jpg" },
        },
        {
          title: { en: "Notch the tubes by hand", de: "Rohre von Hand bearbeiten", fr: "Usiner les tubes à la main" },
          body: {
            en: "Fish-mouth notches are milled by hand so the wishbone tubes sit tight against each other before welding.",
            de: "Wolfsmaul-Ausklinkungen werden von Hand gefräst, damit die Lenkerrohre vor dem Schweißen satt anliegen.",
            fr: "Les découpes en gueule de loup sont fraisées à la main pour que les tubes s’ajustent parfaitement avant le soudage.",
          },
          figure: { caption: { en: "Fish-mouth notches on the wishbone tubes", de: "Wolfsmaul-Form an den Lenkerrohren", fr: "Découpes en gueule de loup sur les tubes des triangles" }, src: "/images/front-suspension/notched-tubes.jpg" },
        },
        {
          title: { en: "Design and print a welding fixture", de: "Schweißvorrichtung konstruieren und drucken", fr: "Concevoir et imprimer un gabarit de soudage" },
          body: {
            en: "A fixture designed in CAD and 3D-printed holds every tube in place for tacking.",
            de: "Eine im CAD konstruierte, 3D-gedruckte Vorrichtung hält jedes Rohr zum Heften in Position.",
            fr: "Un gabarit conçu en CAO et imprimé en 3D maintient chaque tube en place pour le pointage.",
          },
          figure: { caption: { en: "Printed welding fixtures and the tacked wishbones", de: "Gedruckte Schweißvorrichtungen und geheftete Querlenker", fr: "Gabarits de soudage imprimés et triangles pointés" }, src: "/images/front-suspension/welding-fixture.jpg" },
        },
        {
          title: { en: "Cut the threads for the joints", de: "Gewinde für die Gelenke schneiden", fr: "Tailler les filetages des rotules" },
          body: {
            en: "The M10 threads for the spherical joints are cut by hand.",
            de: "Die M10-Gewinde für die Gelenklager werden von Hand geschnitten.",
            fr: "Les filetages M10 des rotules sont taillés à la main.",
          },
          figure: { caption: { en: "Spherical joint in the hand-cut M10 thread", de: "Gelenklager im handgeschnittenen M10-Gewinde", fr: "Rotule dans le filetage M10 taillé à la main" }, src: "/images/front-suspension/spherical-joint.jpg" },
        },
      ],
      figures: [
        { caption: { en: "Milling the tubes by hand", de: "Händisches Fräsen der Rohre", fr: "Fraisage des tubes à la main" }, src: "/images/front-suspension/milling.jpg" },
        { caption: { en: "Wishbones, uprights and tie rods, finished and laid out", de: "Querlenker, Radträger und Spurstangen, fertig und ausgelegt", fr: "Triangles, porte-moyeux et biellettes, terminés et disposés" }, src: "/images/front-suspension/parts-finished.jpg" },
      ],
    },
    hotspot: [0.52, 0.26, 0.3],
    modelNodes: ["Tubular Upper J Arm V2(Spiegeln)", "Tubular Lower Arm V2(Spiegeln)"],
  },

  {
    slug: "uprights",
    plain: { en: "Hold wheel and brake, and turn when you steer.", de: "Halten Rad und Bremse und drehen sich beim Lenken.", fr: "Portent la roue et le frein, et tournent quand on braque." },
    tilePhoto: "/images/uprights/uprights-welded.jpg",
    pos: 3,
    name: { en: "Uprights and hubs", de: "Achsschenkel", fr: "Porte-moyeux" },
    summary: {
      en: "The part that holds the front wheel, bearing and brake, and turns when you steer.",
      de: "Das Teil, das Vorderrad, Lager und Bremse trägt und sich beim Lenken dreht.",
      fr: "La pièce qui porte la roue avant, le roulement et le frein, et qui pivote quand on braque.",
    },
    keyDetail: {
      en: "Drift-car steering angles, brake packed into the hub",
      de: "Lenkwinkel wie im Drift-Auto, Bremse im engen Bauraum",
      fr: "Angles de braquage de voiture de drift, frein logé dans un espace réduit",
    },
    highlights: [
      { value: same("H7"), label: { en: "Bearing seat fit", de: "Passung Lagersitz", fr: "Ajustement du siège de roulement" } },
      { value: same("CNC"), label: { en: "Aluminium hub adapter", de: "Nabenadapter aus Aluminium", fr: "Adaptateur de moyeu en aluminium" } },
    ],
    specs: [
      {
        label: { en: "Design", de: "Konstruktion", fr: "Conception" },
        value: {
          en: "Own design, based on drift high-angle kits",
          de: "Eigenentwicklung nach Vorbild von Drift-High-Angle-Kits",
          fr: "Conception personnelle, inspirée des kits grand angle de drift",
        },
      },
      {
        label: { en: "Hub adapter", de: "Nabenadapter", fr: "Adaptateur de moyeu" },
        value: { en: "CNC-milled high-strength aluminium", de: "CNC-gefrästes hochfestes Aluminium", fr: "Aluminium haute résistance fraisé CNC" },
      },
      { label: { en: "Bearing seats", de: "Lagersitze", fr: "Sièges de roulement" }, value: { en: "H7 fit", de: "H7-Passung", fr: "Ajustement H7" } },
    ],
    skills: [
      { en: "Steering geometry", de: "Lenkgeometrie", fr: "Géométrie de direction" },
      { en: "Designing for CNC", de: "CNC-gerechtes Konstruieren", fr: "Conception pour l’usinage CNC" },
      { en: "Fits and tolerances", de: "Passungen und Toleranzen", fr: "Ajustements et tolérances" },
    ],
    concept: {
      status: "done",
      decisions: [
        {
          title: { en: "Steering angles like a drift car", de: "Lenkwinkel wie im Drift-Auto", fr: "Des angles de braquage de voiture de drift" },
          body: {
            en: "The geometry follows high-angle kits from professional drifting. High-misalignment spacers keep the spherical joints off their stops at full lock and full travel.",
            de: "Die Geometrie folgt High-Angle-Kits aus dem Profi-Driftsport. High-Misalignment-Spacer verhindern, dass die Uniball-Gelenke bei vollem Einschlag und Federweg anschlagen.",
            fr: "La géométrie suit les kits grand angle du drift professionnel. Des entretoises spéciales évitent que les rotules arrivent en butée au braquage et au débattement maximum.",
          },
          figures: [{ caption: { en: "Upright with wheel, inside view", de: "Radträger mit Rad, Innenansicht", fr: "Porte-moyeu avec roue, vue intérieure" }, src: "/images/uprights/upright-inside.png" }],
        },
        {
          title: { en: "A disc brake where none fits", de: "Eine Scheibenbremse, wo keine hinpasst", fr: "Un frein à disque là où il n’y a pas de place" },
          body: {
            en: "The brake doesn't fit inside a kart rim, which pushes the wheel outwards. I kept the scrub radius as small as possible anyway, and had a hub machined on a CNC mill just for that, so braking doesn't tug at the wheel.",
            de: "Die Bremse passt nicht in eine Kartfelge und drückt das Rad nach außen. Den Lenkrollradius habe ich trotzdem so klein wie möglich gehalten und dafür extra eine Radnabe CNC-fräsen lassen. So zerrt das Bremsen nicht am Lenkrad.",
            fr: "Le frein ne tient pas dans une jante de kart, ce qui décale la roue vers l’extérieur. J’ai quand même gardé un déport au sol aussi petit que possible et fait fraiser un moyeu CNC exprès pour cela. Ainsi, le freinage ne tire pas dans le volant.",
          },
          figures: [{ caption: { en: "Scrub radius", de: "Lenkrollradius", fr: "Déport au sol" }, srcByLang: { en: "/images/geometry/scrub-en.webp", de: "/images/geometry/scrub-de.webp", fr: "/images/geometry/scrub-fr.webp" }, aspect: "aspect-[5/6]" }],
        },
        {
          title: { en: "Steering that returns to centre", de: "Lenkung, die sich selbst zurückstellt", fr: "Une direction qui revient d’elle-même au centre" },
          body: {
            en: "Calculated kingpin inclination and mechanical trail give strong self-centring without much camber change. The tie-rod pickup is matched to the frame, so bumps barely steer the wheel.",
            de: "Berechnete Spreizung und Nachlaufstrecke geben ein kräftiges Rückstellmoment ohne starke Sturzänderung. Die Spurstangen-Anbindung ist auf den Rahmen abgestimmt, Bodenwellen lenken kaum mit.",
            fr: "L’inclinaison du pivot et la chasse au sol, calculées, donnent un fort rappel sans grande variation de carrossage. L’ancrage des biellettes est adapté au châssis : les bosses ne braquent presque pas les roues.",
          },
          figures: [{ caption: { en: "Kingpin inclination", de: "Spreizung", fr: "Inclinaison du pivot" }, srcByLang: { en: "/images/geometry/kpi-en.webp", de: "/images/geometry/kpi-de.webp", fr: "/images/geometry/kpi-fr.webp" }, aspect: "aspect-[5/6]" }, { caption: { en: "Mechanical trail", de: "Nachlaufstrecke", fr: "Chasse au sol" }, srcByLang: { en: "/images/geometry/trail-en.webp", de: "/images/geometry/trail-de.webp", fr: "/images/geometry/trail-fr.webp" }, aspect: "aspect-[5/6]" }],
        },
        {
          title: { en: "Ackermann starts at the upright", de: "Ackermann beginnt am Achsschenkel", fr: "L’Ackermann commence au porte-moyeu" },
          body: {
            en: "Seen from above, the line from the steering pivot to the tie-rod joint points slightly inwards. That is why the inner wheel turns further than the outer one in a corner. If both lines met in the middle of the rear axle, it would be 100 % Ackermann.",
            de: "Von oben gesehen zeigt die Linie vom Lenkpunkt zum Spurstangenpunkt leicht nach innen. Deshalb schlägt in der Kurve das innere Rad stärker ein als das äußere. Träfen sich beide Linien in der Mitte der Hinterachse, wären es 100 % Ackermann.",
            fr: "Vue de dessus, la ligne entre le pivot et le point d’attache de la biellette est légèrement orientée vers l’intérieur. C’est pourquoi, en virage, la roue intérieure braque plus que la roue extérieure. Si les deux lignes se croisaient au milieu de l’essieu arrière, ce serait 100 % d’Ackermann.",
          },
          figures: [{ caption: { en: "Line from the steering pivot to the tie-rod joint, top view", de: "Linie vom Lenkpunkt zum Spurstangenpunkt, Draufsicht", fr: "Ligne entre le pivot et le point d’attache de la biellette, vue de dessus" }, srcByLang: { en: "/images/geometry/arm-en.webp", de: "/images/geometry/arm-de.webp", fr: "/images/geometry/arm-fr.webp" }, aspect: "aspect-[5/6]" }, { caption: { en: "Both lines extended to the rear axle, top view", de: "Beide Linien bis zur Hinterachse verlängert, Draufsicht", fr: "Les deux lignes prolongées jusqu’à l’essieu arrière, vue de dessus" }, srcByLang: { en: "/images/geometry/armlines-en.webp", de: "/images/geometry/armlines-de.webp", fr: "/images/geometry/armlines-fr.webp" }, aspect: "aspect-[5/6]" }],
        },
      ],
      figures: [
      ],
    },
    build: {
      status: "done",
      steps: [
        {
          title: { en: "Weld the uprights", de: "Radträger schweißen", fr: "Souder les porte-moyeux" },
          body: {
            en: "Each upright is made of laser-cut plates that key into each other, welded together with the turned stub axle.",
            de: "Jeder Radträger besteht aus lasergeschnittenen Blechen, die ineinandergreifen und mit dem gedrehten Achszapfen verschweißt werden.",
            fr: "Chaque porte-moyeu est fait de tôles découpées au laser qui s’emboîtent et sont soudées avec la fusée tournée.",
          },
          figure: { caption: { en: "Welded uprights with stub axles", de: "Geschweißte Radträger mit Achszapfen", fr: "Porte-moyeux soudés avec leurs fusées" }, src: "/images/uprights/uprights-welded.jpg" },
        },
        {
          title: { en: "Machine the hub adapter", de: "Nabenadapter fräsen", fr: "Usiner l’adaptateur de moyeu" },
          body: {
            en: "Milled from high-strength aluminium on a multi-axis CNC machine, with H7 bearing seats.",
            de: "Aus hochfestem Aluminium mehrachsig CNC-gefräst, mit H7-Lagersitzen.",
            fr: "Fraisé dans un aluminium haute résistance sur une CNC multiaxe, avec des sièges de roulement H7.",
          },
          figure: { caption: { en: "CNC-milled hub adapters with brake discs", de: "CNC-gefräste Nabenadapter mit Bremsscheiben", fr: "Adaptateurs de moyeu fraisés CNC avec disques de frein" }, src: "/images/uprights/hub-adapters.jpg" },
        },
      ],
      figures: [
        { caption: { en: "Upright plates before welding, with the spherical joint test-fitted", de: "Radträger-Bleche vor dem Schweißen, Gelenklager zur Probe eingesetzt", fr: "Tôles du porte-moyeu avant soudage, rotule montée à blanc" }, src: "/images/uprights/upright-plates.jpg" },
        { caption: { en: "Upright with hub, brake disc and caliper", de: "Radträger mit Nabe, Bremsscheibe und Bremssattel", fr: "Porte-moyeu avec moyeu, disque et étrier de frein" }, src: "/images/uprights/upright-assembled.jpg" },
        { caption: { en: "Fit check with tyre and brake caliper", de: "Passprobe mit Reifen und Bremssattel", fr: "Contrôle de montage avec pneu et étrier" }, src: "/images/uprights/fit-check.jpg" },
      ],
    },
    hotspot: [0.55, 0.15, 0.53],
    modelNodes: ["Spindle V3(Mirror)"],
  },

  {
    slug: "steering",
    plain: { en: "Connects wheel and tyres, up to 70° lock for drifting.", de: "Verbindet Lenkrad und Räder, bis 70° Einschlag zum Driften.", fr: "Relie le volant aux roues, jusqu’à 70° de braquage pour le drift." },
    tilePhoto: "/images/steering/column-and-tie-rods.jpg",
    pos: 4,
    name: { en: "Steering", de: "Lenkung", fr: "Direction" },
    summary: {
      en: "Connects the steering wheel directly to the front wheels, adjustable for drifting or for racing.",
      de: "Verbindet das Lenkrad direkt mit den Vorderrädern, einstellbar fürs Driften oder fürs Rennen.",
      fr: "Relie directement le volant aux roues avant, réglable pour le drift ou la course.",
    },
    keyDetail: { en: "Up to 70° lock, adjustable ratio", de: "Bis 70° Einschlag, einstellbare Übersetzung", fr: "Jusqu’à 70° de braquage, démultiplication réglable" },
    highlights: [
      { value: same("70°"), label: { en: "Max. steering lock", de: "Max. Lenkeinschlag", fr: "Braquage max." } },
      { value: same("2"), label: { en: "Setups: drift and race", de: "Abstimmungen: Drift und Rennen", fr: "Réglages : drift et course" } },
    ],
    specs: [
      {
        label: { en: "Type", de: "Bauart", fr: "Type" },
        value: { en: "Direct, tie rods on the column", de: "Direkt, Spurstangen an der Lenksäule", fr: "Directe, biellettes sur la colonne" },
      },
      { label: { en: "Max. lock", de: "Max. Einschlag", fr: "Braquage max." }, value: { en: "70° (drift setup)", de: "70° (Drift-Abstimmung)", fr: "70° (réglage drift)" } },
      {
        label: { en: "Column mounts", de: "Lenksäulenaufnahme", fr: "Supports de colonne" },
        value: { en: "Rigid, welded to the frame", de: "Starr, mit dem Rahmen verschweißt", fr: "Rigides, soudés au châssis" },
      },
    ],
    skills: [
      { en: "Kinematic simulation", de: "Kinematik-Simulation", fr: "Simulation cinématique" },
      { en: "Prototyping and iteration", de: "Prototyping und Iteration", fr: "Prototypage et itération" },
    ],
    concept: {
      status: "done",
      decisions: [
        {
          title: { en: "Two setups in one", de: "Zwei Abstimmungen in einer", fr: "Deux réglages en un" },
          body: {
            en: "The steering ratio can be changed mechanically. One setting gives up to 70° of lock for drifting, another gives calmer steering for racing and off-road.",
            de: "Die Lenkübersetzung lässt sich mechanisch umstellen. Eine Abstimmung erlaubt bis zu 70° Einschlag zum Driften, eine andere lenkt ruhiger für Rennstrecke und Gelände.",
            fr: "La démultiplication se change mécaniquement. Un réglage permet jusqu’à 70° de braquage pour le drift, un autre donne une direction plus calme pour la piste et le tout-terrain.",
          },
        },
        {
          title: { en: "Ackermann, simulated and adjustable", de: "Ackermann, simuliert und einstellbar", fr: "Ackermann, simulé et réglable" },
          body: {
            en: "Simulated how much more the inner wheel turns than the outer one. Holes in the steering arm make it adjustable.",
            de: "Simuliert, wie viel stärker das kurveninnere Rad einschlägt als das äußere. Löcher am Lenkhebel machen das einstellbar.",
            fr: "J’ai simulé de combien la roue intérieure braque plus que la roue extérieure. Des trous dans le levier de direction permettent de le régler.",
          },
          figures: [{ caption: { en: "Ackermann at 40° lock", de: "Ackermann bei 40° Einschlag", fr: "Ackermann à 40° de braquage" }, srcByLang: { en: "/images/geometry/ackermann-en.webp", de: "/images/geometry/ackermann-de.webp", fr: "/images/geometry/ackermann-fr.webp" }, aspect: "aspect-[50/62]" }],
        },
      ],
      figures: [
        {
          caption: {
            en: "Ackermann: both steering axes aim at one point on the extended rear axle, so the inner wheel turns further (δ₁ > δ₂).",
            de: "Ackermann: Beide Lenkachsen zielen auf einen Punkt auf der verlängerten Hinterachse, das kurveninnere Rad schlägt stärker ein (δ₁ > δ₂).",
            fr: "Ackermann : les deux axes de braquage visent un point sur le prolongement de l’essieu arrière, la roue intérieure braque davantage (δ₁ > δ₂).",
          },
          src: "/images/diagrams/ackermann.png",
        },
        {
          caption: {
            en: "Steering arm at the bottom of the column, where the tie rods attach. The rows of holes set Ackermann and steering ratio.",
            de: "Lenkhebel unten an der Lenksäule, hier greifen die Spurstangen an. Die Lochreihen stellen Ackermann und Übersetzung ein.",
            fr: "Levier au bas de la colonne, où s’attachent les biellettes. Les rangées de trous règlent l’Ackermann et la démultiplication.",
          },
          src: "/images/steering/pivot-closeup.jpg",
        },
      ],
    },
    build: { status: "done", steps: [], figures: [] },
    hotspot: [0.4, 0.42, 0],
    modelNodes: ["Tie rod sim(Mirror)"],
  },

  {
    slug: "steering-wheel",
    plain: { en: "Throttle and both brakes on the wheel.", de: "Gas und beide Bremsen am Lenkrad.", fr: "Gaz et les deux freins au volant." },
    hero: "/images/steering-wheel/hero.webp",
    tilePhoto: "/images/steering-wheel/tile.jpg",
    lead: {
      title: { en: "Only two buttons on the wheel", de: "Nur zwei Taster am Lenkrad", fr: "Seulement deux boutons au volant" },
      body: {
        en: "On the wheel: the red emergency stop, which shuts the system off, and the yellow button for reverse, active only while held. Drive mode, light and main switch are on the electronics box at the front and set before driving.",
        de: "Am Lenkrad: der rote Not-Aus, der das System abschaltet, und der gelbe Taster für den Rückwärtsgang, der nur gedrückt wirkt. Fahrmodus, Licht und Hauptschalter sitzen auf der Elektronikbox vorne und werden vor der Fahrt eingestellt.",
        fr: "Au volant : l’arrêt d’urgence rouge, qui coupe le système, et le bouton jaune de marche arrière, actif seulement tant qu’il est pressé. Le mode de conduite, le phare et l’interrupteur principal sont sur le boîtier électronique à l’avant et se règlent avant de rouler.",
      },
      figures: [{ caption: { en: "Steering wheel: brakes, buttons and thumb throttle", de: "Lenkrad: Bremsen, Taster und Daumengas", fr: "Volant : freins, boutons et gaz au pouce" }, srcByLang: { en: "/images/steering-wheel/schematic-v2-en.webp", de: "/images/steering-wheel/schematic-v2-de.webp", fr: "/images/steering-wheel/schematic-v2-fr.webp" }, aspect: "aspect-[60/41]" }],
    },
    pos: 5,
    name: { en: "Steering wheel and controls", de: "Lenkrad und Bedienung", fr: "Volant et commandes" },
    summary: {
      en: "Throttle, both brakes, emergency stop and reverse are on the wheel. The hands never let go.",
      de: "Gas, beide Bremsen, Not-Aus und Rückwärtsgang sitzen am Lenkrad. Die Hände bleiben dran.",
      fr: "Gaz, freins, arrêt d’urgence et marche arrière sont au volant. Les mains ne le quittent jamais.",
    },
    keyDetail: {
      en: "No pedals, brake balance set by piston size",
      de: "Keine Pedale, Bremsbalance über Kolbengröße",
      fr: "Pas de pédales, répartition du freinage par la taille des pistons",
    },
    highlights: [],
    specs: [
      {
        label: { en: "Brakes", de: "Bremsen", fr: "Freins" },
        value: {
          en: "Motorcycle levers: left front, right rear",
          de: "Motorrad-Bremshebel: links vorne, rechts hinten",
          fr: "Leviers de moto : avant à gauche, arrière à droite",
        },
      },
      {
        label: { en: "Throttle", de: "Gas", fr: "Gaz" },
        value: { en: "Electric thumb throttle, right", de: "Elektrisches Daumengas, rechts", fr: "Commande électrique au pouce, à droite" },
      },
      {
        label: { en: "Base plate", de: "Basisplatte", fr: "Plaque de base" },
        value: { en: "3 mm steel, laser-cut", de: "3 mm Stahl, lasergeschnitten", fr: "Acier de 3 mm, découpé au laser" },
      },
    ],
    skills: [
      { en: "Ergonomics", de: "Ergonomie", fr: "Ergonomie" },
      { en: "Rapid prototyping", de: "Rapid Prototyping", fr: "Prototypage rapide" },
      { en: "Wiring", de: "Verkabelung", fr: "Câblage" },
    ],
    concept: {
      status: "done",
      decisions: [],
      figures: [],
    },
    build: {
      status: "done",
      steps: [
        {
          title: { en: "Prototype the grips", de: "Griffe als Prototypen", fr: "Prototyper les poignées" },
          body: {
            en: "Grips and switch housings printed and refined over several prototypes.",
            de: "Griffe und Schaltergehäuse gedruckt und über mehrere Prototypen verbessert.",
            fr: "Poignées et boîtiers de boutons imprimés, puis améliorés au fil de plusieurs prototypes.",
          },
          figure: { caption: { en: "3D-printed prototypes", de: "3D-gedruckte Prototypen", fr: "Prototypes imprimés en 3D" }, src: "/images/steering-wheel/printed-prototypes.jpg" },
        },
        {
          title: { en: "Order the base plate", de: "Basisplatte bestellen", fr: "Commander la plaque de base" },
          body: {
            en: "A 3 mm steel base plate (HRS46F40), laser-cut by 247TailorSteel.",
            de: "Eine 3-mm-Basisplatte aus Stahl (HRS46F40), lasergeschnitten von 247TailorSteel.",
            fr: "Une plaque en acier de 3 mm (HRS46F40), découpée au laser par 247TailorSteel.",
          },
          figure: { caption: { en: "Prototype with its harness", de: "Prototyp mit Kabelbaum", fr: "Prototype avec son faisceau" }, src: "/images/steering-wheel/finished-wheel.jpg" },
        },
      ],
      figures: [],
    },
    hotspot: [0.22, 0.6, 0],
    modelNodes: ["Steering Column V4 Mounts"],
  },

  {
    slug: "rear-suspension",
    plain: { en: "A sprung swingarm.", de: "Gefederte Schwinge.", fr: "Un bras oscillant suspendu." },
    hero: "/images/rear-suspension/hero.webp",
    tilePhoto: "/images/rear-suspension/swingarm-finished.jpg",
    pos: 6,
    name: { en: "Rear suspension", de: "Hinterachse", fr: "Suspension arrière" },
    summary: {
      en: "The rear axle sits on a sprung swingarm, so the rear has suspension too, without the chain going slack.",
      de: "Die Hinterachse hängt an einer gefederten Schwinge. So federt auch das Heck, ohne dass die Kette durchhängt.",
      fr: "L’essieu arrière est monté sur un bras oscillant suspendu. L’arrière est donc suspendu lui aussi, sans que la chaîne se détende.",
    },
    keyDetail: {
      en: "Swingarm pivot in line with the sprocket, pro-squat",
      de: "Schwingendrehpunkt in einer Linie mit dem Ritzel, Pro-Squat",
      fr: "Pivot du bras oscillant aligné avec le pignon, pro-squat",
    },
    highlights: [
      { value: same("14 / 29"), label: { en: "Chain drive", de: "Kettentrieb", fr: "Transmission par chaîne" } },
      { value: { en: "Pro-squat", de: "Pro-Squat", fr: "Pro-squat" }, label: { en: "Geometry for traction", de: "Geometrie für Traktion", fr: "Géométrie pour la motricité" } },
    ],
    specs: [
      {
        label: { en: "Type", de: "Bauart", fr: "Type" },
        value: { en: "Sprung swingarm, solid axle", de: "Gefederte Längsschwinge, Starrachse", fr: "Bras oscillant suspendu, essieu rigide" },
      },
      { label: { en: "Chain", de: "Kette", fr: "Chaîne" }, value: same("14 / 29") },
      {
        label: { en: "Chain tensioner", de: "Kettenspanner", fr: "Tendeur de chaîne" },
        value: { en: "CNC-milled UHMW-PE", de: "CNC-gefrästes UHMW-PE", fr: "UHMW-PE fraisé CNC" },
      },
    ],
    skills: [
      { en: "Suspension kinematics", de: "Fahrwerkskinematik", fr: "Cinématique de suspension" },
      { en: "Drivetrain packaging", de: "Antriebs-Packaging", fr: "Intégration de la transmission" },
      { en: "Designing for CNC", de: "CNC-gerechtes Konstruieren", fr: "Conception pour l’usinage CNC" },
    ],
    concept: {
      status: "done",
      decisions: [
        {
          title: { en: "Pivot in line with the sprocket", de: "Drehpunkt in einer Linie mit dem Ritzel", fr: "Pivot aligné avec le pignon" },
          body: {
            en: "Rear axle, swingarm pivot and motor sprocket lie on one line. The chain length stays almost constant over the whole travel.",
            de: "Hinterachse, Schwingendrehpunkt und Motorritzel liegen auf einer Linie. So bleibt die Kettenlänge über den ganzen Federweg nahezu gleich.",
            fr: "L’essieu arrière, le pivot du bras oscillant et le pignon du moteur sont sur une même ligne. La longueur de chaîne reste ainsi presque constante sur tout le débattement.",
          },
          figures: [{ caption: { en: "Chain length over the travel", de: "Kettenlänge über den Federweg", fr: "Longueur de chaîne selon le débattement" }, srcByLang: { en: "/images/geometry/chain-en.webp", de: "/images/geometry/chain-de.webp", fr: "/images/geometry/chain-fr.webp" }, aspect: "aspect-[31/25]" }],
        },
        {
          title: { en: "Pro-squat for traction", de: "Pro-Squat für Traktion", fr: "Pro-squat pour la motricité" },
          body: {
            en: "The pivot points are placed so that load transfer and chain pull push the rear into the ground when accelerating.",
            de: "Die Anlenkpunkte sind so gelegt, dass Radlastverschiebung und Kettenzug das Heck beim Beschleunigen in den Boden drücken.",
            fr: "Les points d’ancrage sont placés pour que le transfert de charge et la traction de la chaîne plaquent l’arrière au sol à l’accélération.",
          },
          figures: [{ caption: { en: "Pro-squat", de: "Pro-Squat", fr: "Pro-squat" }, srcByLang: { en: "/images/geometry/squat-en.webp", de: "/images/geometry/squat-de.webp", fr: "/images/geometry/squat-fr.webp" }, aspect: "aspect-[31/25]" }],
        },
        {
          title: { en: "A low-friction chain tensioner", de: "Ein reibungsarmer Kettenspanner", fr: "Un tendeur de chaîne à faible frottement" },
          body: {
            en: "Milled from UHMW polyethylene, with a shape optimised for low friction.",
            de: "Aus UHMW-Polyethylen gefräst, mit reibungsoptimierter Form.",
            fr: "Fraisé dans du polyéthylène UHMW, avec une forme optimisée pour réduire le frottement.",
          },
          figures: [{ caption: { en: "Chain tensioner, CNC-milled UHMW-PE", de: "Kettenspanner, CNC-gefrästes UHMW-PE", fr: "Tendeur de chaîne, UHMW-PE fraisé CNC" }, src: "/images/rear-suspension/chain-tensioner.png" }],
        },
      ],
      figures: [
        { caption: { en: "Pivot in printed TPU bushings", de: "Lagerung in gedruckten TPU-Lagern", fr: "Pivot dans des bagues TPU imprimées" }, src: "/images/rear-suspension/pivot-bushings.png" },
      ],
    },
    build: {
      status: "done",
      steps: [
        {
          title: { en: "Tack and weld the swingarm", de: "Schwinge heften und schweißen", fr: "Pointer et souder le bras oscillant" },
          body: {
            en: "Laser-cut tubes clamped on the welding table, the pivot held by printed blocks, then tacked, checked and welded.",
            de: "Lasergeschnittene Rohre auf dem Schweißtisch gespannt, der Drehpunkt von gedruckten Blöcken gehalten, dann geheftet, geprüft und verschweißt.",
            fr: "Tubes découpés au laser bridés sur la table de soudage, pivot maintenu par des blocs imprimés, puis pointage, contrôle et soudage.",
          },
          figure: { caption: { en: "Tacking the swingarm on the welding table", de: "Heften der Schwinge auf dem Schweißtisch", fr: "Pointage du bras oscillant sur la table de soudage" }, src: "/images/rear-suspension/swingarm-tacking.jpg" },
        },
        {
          title: { en: "Mount the swingarm in TPU bushings", de: "Schwinge in TPU-Lagern montieren", fr: "Monter le bras oscillant dans des bagues TPU" },
          body: {
            en: "The swingarm pivots in 3D-printed TPU bushings like the front shocks.",
            de: "Die Schwinge lagert wie die vorderen Dämpfer in 3D-gedruckten TPU-Lagern.",
            fr: "Comme les amortisseurs avant, le bras oscillant pivote dans des bagues TPU imprimées en 3D.",
          },
          figure: { caption: { en: "Welded swingarm with printed bushings", de: "Geschweißte Schwinge mit gedruckten Lagern", fr: "Bras oscillant soudé avec bagues imprimées" }, src: "/images/rear-suspension/swingarm-welded.jpg" },
        },
      ],
      figures: [
        { caption: { en: "Swingarm tubes and brackets laid out", de: "Rohre und Laschen der Schwinge ausgelegt", fr: "Tubes et pattes du bras oscillant disposés" }, src: "/images/rear-suspension/swingarm-parts.jpg" },
        { caption: { en: "Printed blocks hold the pivot in place", de: "Gedruckte Blöcke halten den Drehpunkt in Position", fr: "Des blocs imprimés maintiennent le pivot en place" }, src: "/images/rear-suspension/swingarm-jig.jpg" },
        { caption: { en: "Rear axle, hubs and sprocket test-fitted", de: "Hinterachse, Naben und Kettenrad zur Probe montiert", fr: "Essieu arrière, moyeux et couronne montés à blanc" }, src: "/images/rear-suspension/swingarm-axle.jpg" },
        { caption: { en: "Swingarm with shock and chain drive in the kart", de: "Schwinge mit Dämpfer und Kettenantrieb im Kart", fr: "Bras oscillant avec amortisseur et chaîne dans le kart" }, src: "/images/rear-suspension/swingarm-installed.jpg" },
        { caption: { en: "Finished swingarm with axle, brake disc and sprocket", de: "Fertige Schwinge mit Achse, Bremsscheibe und Kettenrad", fr: "Bras oscillant terminé avec essieu, disque de frein et couronne" }, src: "/images/rear-suspension/swingarm-finished.jpg" },
        { caption: { en: "Rear axle and chain drive in the finished frame", de: "Hinterachse und Kettenantrieb im fertigen Rahmen", fr: "Essieu arrière et chaîne dans le châssis terminé" }, src: "/images/rear-suspension/rear-chain-side.jpg" },
        { caption: { en: "Axle bearing and hub from close up", de: "Achslager und Nabe aus der Nähe", fr: "Roulement d’essieu et moyeu de près" }, src: "/images/rear-suspension/rear-axle-finished.jpg" },
      ],
    },
    hotspot: [-0.52, 0.2, 0.32],
    modelNodes: ["Swing Arm v60"],
  },

  {
    slug: "drivetrain",
    plain: { en: "96-volt battery, motor controller and electric motor.", de: "96-Volt-Akku, Motorcontroller und Elektromotor.", fr: "Batterie de 96 volts, contrôleur et moteur électrique." },
    tilePhoto: "/images/drivetrain/motor-tile-v2.jpg",
    pos: 7,
    name: { en: "Drivetrain electronics", de: "Antriebselektronik", fr: "Électronique de traction" },
    summary: {
      en: "Battery, VESC motor controller and motor: 96 volts from a custom battery for the electric motor.",
      de: "Akku, VESC-Motorcontroller und Motor: 96 Volt aus einem maßgefertigten Akku für den Elektromotor.",
      fr: "Batterie, contrôleur VESC et moteur : 96 volts d’une batterie sur mesure pour le moteur électrique.",
    },
    keyDetail: {
      en: "VESC controller, QS165 motor, 8.64 kWh battery",
      de: "VESC-Controller, QS165-Motor, 8,64-kWh-Akku",
      fr: "Contrôleur VESC, moteur QS165, batterie de 8,64 kWh",
    },
    highlights: [
      { value: same("50 kW"), label: { en: "Peak power (design)", de: "Spitzenleistung (Auslegung)", fr: "Puissance de crête (conception)" } },
      { value: { en: "8.64 kWh", de: "8,64 kWh", fr: "8,64 kWh" }, label: { en: "Battery, 96 V", de: "Akku, 96 V", fr: "Batterie, 96 V" } },
    ],
    specs: [
      {
        label: { en: "Motor", de: "Motor", fr: "Moteur" },
        value: {
          en: "QS165 V3, air-cooled PMSM, 2.37:1 gearbox",
          de: "QS165 V3, luftgekühlter PMSM, Getriebe 2,37:1",
          fr: "QS165 V3, PMSM refroidi par air, réducteur 2,37:1",
        },
      },
      {
        label: { en: "Battery", de: "Akku", fr: "Batterie" },
        value: {
          en: "AMORGE custom pack, EVE 50PL cells, 96 V, 90 Ah",
          de: "AMORGE-Maßanfertigung, EVE-50PL-Zellen, 96 V, 90 Ah",
          fr: "Pack AMORGE sur mesure, cellules EVE 50PL, 96 V, 90 Ah",
        },
      },
      {
        label: { en: "Battery current", de: "Akkustrom", fr: "Courant de batterie" },
        value: { en: "420 A continuous, 900 A peak", de: "420 A dauerhaft, 900 A Spitze", fr: "420 A en continu, 900 A en crête" },
      },
      {
        label: { en: "Controller", de: "Controller", fr: "Contrôleur" },
        value: same("VESC Maxim+ 120 V"),
      },
    ],
    skills: [
      { en: "Component selection", de: "Komponentenauswahl", fr: "Choix des composants" },
      { en: "High-voltage design", de: "Hochvolt-Auslegung", fr: "Conception haute tension" },
      { en: "Staged commissioning", de: "Inbetriebnahme in Stufen", fr: "Mise en service par étapes" },
    ],
    concept: {
      status: "done",
      decisions: [
        {
          title: { en: "The battery lies flat and low", de: "Der Akku liegt flach und tief", fr: "La batterie est à plat, tout en bas" },
          body: {
            en: "Custom pack from AMORGE with EVE 50PL cells: 96 V, 90 Ah, 8.64 kWh, 420 A continuous, 900 A peak. An ANT battery management system watches every cell. At 650 × 375 × 120 mm it lies flat and keeps the centre of gravity low.",
            de: "Maßgefertigter Akku von AMORGE mit EVE-50PL-Zellen: 96 V, 90 Ah, 8,64 kWh, 420 A dauerhaft, 900 A Spitze. Ein ANT-Batteriemanagementsystem überwacht jede Zelle. Mit 650 × 375 × 120 mm liegt er flach und hält den Schwerpunkt tief.",
            fr: "Pack sur mesure d’AMORGE avec cellules EVE 50PL : 96 V, 90 Ah, 8,64 kWh, 420 A en continu, 900 A en crête. Un système de gestion de batterie ANT surveille chaque cellule. Avec 650 × 375 × 120 mm, elle est posée à plat et garde le centre de gravité bas.",
          },
          figures: [{ caption: { en: "AMORGE 96 V custom battery", de: "AMORGE 96-V-Akku", fr: "Batterie AMORGE 96 V sur mesure" }, src: "/images/drivetrain/product-battery.jpg" }],
        },
        {
          title: { en: "A motor with its own gearbox", de: "Ein Motor mit eingebautem Getriebe", fr: "Un moteur avec réducteur intégré" },
          body: {
            en: "The QS165 V3 is an air-cooled permanent-magnet synchronous motor with a 2.37:1 reduction built in.",
            de: "Der QS165 V3 ist ein luftgekühlter Permanentmagnet-Synchronmotor mit eingebautem Reduktionsgetriebe 2,37:1.",
            fr: "Le QS165 V3 est un moteur synchrone à aimants permanents refroidi par air, avec un réducteur 2,37:1 intégré.",
          },
          figures: [{ caption: { en: "QS165 V3 motor", de: "QS165-V3-Motor", fr: "Moteur QS165 V3" }, src: "/images/drivetrain/product-motor.jpg" }],
        },
        {
          title: { en: "Designed for 50 kW, raised step by step", de: "Ausgelegt auf 50 kW, Schritt für Schritt erhöht", fr: "Dimensionné pour 50 kW, augmenté étape par étape" },
          body: {
            en: "Battery, cables and fuses are sized for 50 kW peak. The maker rates the motor at 20 kW peak at 72 V, so the limits rise in steps, with a temperature check in the logs after each. Highest value so far: 37 kW (50 hp).",
            de: "Akku, Leitungen und Sicherungen sind auf 50 kW Spitze ausgelegt. Der Hersteller gibt den Motor mit 20 kW Spitze bei 72 V an, deshalb steigen die Grenzen in Stufen, jeweils mit Blick auf die Temperaturen im Log. Höchster Wert bisher: 37 kW (50 PS).",
            fr: "Batterie, câbles et fusibles sont dimensionnés pour 50 kW en crête. Le fabricant donne 20 kW en crête à 72 V pour le moteur. Les limites montent donc par étapes, avec un contrôle des températures dans le journal à chaque fois. Valeur la plus haute à ce jour : 37 kW (50 ch).",
          },
          figures: [{ caption: { en: "Power: design, motor maker, measured so far", de: "Leistung: Auslegung, Motorhersteller, bisher gemessen", fr: "Puissance : dimensionnement, fabricant du moteur, mesure à ce jour" }, drawing: "power" }],
        },
        {
          title: { en: "First choice of controller", de: "Erste Wahl beim Controller", fr: "Le premier choix de contrôleur" },
          body: {
            en: "The concept used a Fardriver ND961800 with field-oriented control, up to 800 A battery current and 1800 A phase current.",
            de: "Im Konzept war ein Fardriver ND961800 mit feldorientierter Regelung vorgesehen, bis 800 A Akkustrom und 1800 A Phasenstrom.",
            fr: "Le concept prévoyait un Fardriver ND961800 à commande vectorielle, jusqu’à 800 A côté batterie et 1800 A côté phases.",
          },
          figures: [{ caption: { en: "Fardriver ND961800, the first choice", de: "Fardriver ND961800, die erste Wahl", fr: "Fardriver ND961800, le premier choix" }, src: "/images/drivetrain/product-fardriver.jpg" }],
        },
        {
          title: { en: "The VESC drives the kart", de: "Der VESC treibt das Kart an", fr: "Le VESC entraîne le kart" },
          body: {
            en: "The VESC Maxim+ 120 V talks CAN and runs my own scripts. That makes the control hub and the drive modes possible.",
            de: "Der VESC Maxim+ 120 V spricht CAN und führt eigene Skripte aus. Erst damit sind Schaltzentrale und Fahrmodi möglich.",
            fr: "Le VESC Maxim+ 120 V communique en CAN et exécute mes propres scripts. C’est ce qui rend possibles la centrale de commande et les modes de conduite.",
          },
          figures: [{ caption: { en: "VESC Maxim+ 120, the motor controller in the kart", de: "VESC Maxim+ 120, der Motorcontroller im Kart", fr: "VESC Maxim+ 120, le contrôleur monté dans le kart" }, src: "/images/drivetrain/product-vesc.jpg" }],
        },
        {
          title: { en: "When the BMS burnt out", de: "Als das BMS durchbrannte", fr: "Quand le BMS a grillé" },
          body: {
            en: "A fault with the Fardriver burnt out the electronic switches (MOSFETs) in the battery management system. After that no current could flow back into the battery: letting go of the throttle pushed the voltage up to 116 V, close to the controller's 120 V limit.",
            de: "Ein Fehler mit dem Fardriver hat die elektronischen Schalter (MOSFETs) im Batteriemanagementsystem durchgebrannt. Danach konnte kein Strom mehr zurück in den Akku: Beim Gaswegnehmen stieg die Spannung bis auf 116 V, kurz vor die 120-V-Grenze des Controllers.",
            fr: "Un défaut avec le Fardriver a grillé les interrupteurs électroniques (MOSFET) du système de gestion de batterie. Ensuite, plus aucun courant ne pouvait revenir dans la batterie : en lâchant les gaz, la tension montait jusqu’à 116 V, tout près de la limite de 120 V du contrôleur.",
          },
          figures: [{ caption: { en: "Working on the open battery with insulating gloves", de: "Arbeit am offenen Akku mit Isolierhandschuhen", fr: "Travail sur la batterie ouverte avec des gants isolants" }, src: "/images/drivetrain/battery-work.jpg" }],
        },
        {
          title: { en: "The bypass", de: "Der Bypass", fr: "La dérivation" },
          body: {
            en: "The drive current now runs past the BMS and flows freely in both directions. The BMS only monitors the cells. The two contactors do the switching off.",
            de: "Der Fahrstrom läuft jetzt am BMS vorbei und fließt frei in beide Richtungen. Das BMS überwacht nur noch die Zellen. Das Abschalten übernehmen die zwei Schütze.",
            fr: "Le courant de traction contourne maintenant le BMS et circule librement dans les deux sens. Le BMS ne fait plus que surveiller les cellules. Ce sont les deux contacteurs qui coupent.",
          },
          figures: [{ caption: { en: "BMS bypass: the drive current runs past the faulty switches", de: "BMS-Bypass: Der Fahrstrom läuft an den defekten Schaltern vorbei", fr: "Dérivation du BMS : le courant de traction contourne les interrupteurs défectueux" }, drawing: "bms-bypass" }],
        },
      ],
      figures: [],
    },
    build: { status: "done", steps: [], figures: [] },
    hotspot: [0.15, 0.23, -0.12],
    modelNodes: ["QS165 V3 60H"],
  },

  {
    slug: "control-system",
    plain: { en: "My own electronics that switch the battery on safely.", de: "Eigene Elektronik, die den Akku sicher zuschaltet.", fr: "Ma propre électronique, qui connecte la batterie en sécurité." },
    hero: "/images/control-system/hero.webp",
    tilePhoto: "/images/control-system/electronics-box.jpg",
    pos: 8,
    name: { en: "12 V control hub", de: "12-V-Schaltzentrale", fr: "Centrale de commande 12 V" },
    summary: {
      en: "The electronics that switch 96 volts on safely, watch for faults and decide when the throttle may work.",
      de: "Die Elektronik, die 96 Volt sicher zuschaltet, Fehler überwacht und entscheidet, wann das Gas wirken darf.",
      fr: "L’électronique qui connecte les 96 volts en sécurité, surveille les défauts et décide quand les gaz peuvent agir.",
    },
    keyDetail: {
      en: "ESP32 safety controller, precharge, CAN, drive modes",
      de: "ESP32-Sicherheitssteuerung, Vorladung, CAN, Fahrmodi",
      fr: "Contrôleur de sécurité ESP32, précharge, CAN, modes de conduite",
    },
    highlights: [],
    specs: [
      {
        label: { en: "Safety controller", de: "Sicherheitssteuerung", fr: "Contrôleur de sécurité" },
        value: same("ESP32-S3 (Waveshare 8DI-8RO)"),
      },
      {
        label: { en: "Contactors", de: "Schütze", fr: "Contacteurs" },
        value: { en: "TE EV200, plus precharge relay", de: "TE EV200, dazu Vorladerelais", fr: "TE EV200, plus un relais de précharge" },
      },
      {
        label: { en: "Main fuse", de: "Hauptsicherung", fr: "Fusible principal" },
        value: same("Eaton AMH 500 A"),
      },
      {
        label: { en: "Current sensor", de: "Stromsensor", fr: "Capteur de courant" },
        value: same("LEM DHAB S/137"),
      },
      {
        label: { en: "Software", de: "Software", fr: "Logiciel" },
        value: {
          en: "C++ on the ESP32, Lisp on the VESC",
          de: "C++ auf dem ESP32, Lisp auf dem VESC",
          fr: "C++ sur l’ESP32, Lisp sur le VESC",
        },
      },
    ],
    skills: [
      { en: "Embedded C++", de: "Embedded C++", fr: "C++ embarqué" },
      { en: "CAN bus", de: "CAN-Bus", fr: "Bus CAN" },
      { en: "Safety concepts", de: "Sicherheitskonzepte", fr: "Concepts de sécurité" },
      { en: "Test and validation", de: "Test und Validierung", fr: "Test et validation" },
      { en: "Log analysis", de: "Log-Analyse", fr: "Analyse de journaux" },
      { en: "AI-assisted development", de: "KI-gestützte Entwicklung", fr: "Développement assisté par IA" },
    ],
    concept: {
      status: "done",
      decisions: [
        {
          title: { en: "High voltage switched on in the right order", de: "Hochvolt in der richtigen Reihenfolge", fr: "La haute tension connectée dans le bon ordre" },
          body: {
            en: "The ESP32 closes the contactors in order: negative side, then precharge through a resistor until the controller's capacitors are charged, then the main contactor. This prevents an inrush current that would weld the contacts.",
            de: "Der ESP32 schließt die Schütze der Reihe nach: Minus-Seite, dann Vorladung über einen Widerstand, bis die Kondensatoren im Controller geladen sind, dann das Hauptschütz. Das verhindert einen Einschaltstrom, der die Kontakte verschweißen würde.",
            fr: "L’ESP32 ferme les contacteurs dans l’ordre : le côté moins, puis la précharge à travers une résistance jusqu’à ce que les condensateurs du contrôleur soient chargés, puis le contacteur principal. Cela évite un courant d’appel qui souderait les contacts.",
          },
        },
        {
          title: { en: "Faults are caught before they matter", de: "Fehler werden erkannt, bevor sie schaden", fr: "Les défauts sont détectés avant de faire des dégâts" },
          body: {
            en: "Before every start it checks that no contactor is welded shut. While driving it checks emergency stop, CAN, voltage and current every 10 ms. Over 700 A for 2 s or 900 A for 0.1 s, the contactors open.",
            de: "Vor jedem Start prüft er, ob ein Schütz verklebt ist. Im Betrieb prüft er alle 10 ms Not-Aus, CAN, Spannung und Strom. Über 700 A für 2 s oder 900 A für 0,1 s öffnen die Schütze.",
            fr: "Avant chaque démarrage, il vérifie qu’aucun contacteur n’est collé. En roulant, il contrôle toutes les 10 ms l’arrêt d’urgence, le CAN, la tension et le courant. Au-delà de 700 A pendant 2 s ou de 900 A pendant 0,1 s, les contacteurs s’ouvrent.",
          },
        },
        {
          title: { en: "No heartbeat, no throttle", de: "Ohne Herzschlag kein Gas", fr: "Sans signal de vie, pas de gaz" },
          body: {
            en: "The ESP32 sends a heartbeat over CAN every 10 ms. A script on the motor controller releases the throttle only if the heartbeat is fresh and fault-free and the throttle was let go once. If the ESP32 crashes, the kart can't accelerate.",
            de: "Der ESP32 sendet alle 10 ms einen Heartbeat über CAN. Ein Skript im Motorcontroller gibt das Gas nur frei, wenn der Heartbeat aktuell und fehlerfrei ist und das Gas einmal losgelassen wurde. Stürzt der ESP32 ab, beschleunigt das Kart nicht.",
            fr: "L’ESP32 envoie un signal de vie sur le CAN toutes les 10 ms. Un script dans le contrôleur ne libère les gaz que si ce signal est récent et sans défaut, et si les gaz ont été relâchés une fois. Si l’ESP32 plante, le kart ne peut pas accélérer.",
          },
        },
        {
          title: { en: "Three drive modes, one for kids", de: "Drei Fahrmodi, einer für Kinder", fr: "Trois modes de conduite, dont un pour enfants" },
          body: {
            en: "A switch on the electronics box selects Kids (125 A, 25 km/h), Normal (200 A, 45 km/h) or Sport. Reverse is limited to 100 A and 6 km/h in every mode. A broken wire falls back to Kids.",
            de: "Ein Schalter auf der Elektronikbox wählt Kinder (125 A, 25 km/h), Normal (200 A, 45 km/h) oder Sport. Rückwärts ist in jedem Modus auf 100 A und 6 km/h begrenzt. Ein Kabelbruch schaltet auf Kinder.",
            fr: "Un sélecteur sur le boîtier électronique choisit Enfant (125 A, 25 km/h), Normal (200 A, 45 km/h) ou Sport. La marche arrière est limitée à 100 A et 6 km/h dans tous les modes. Un fil coupé ramène au mode Enfant.",
          },
        },
        {
          title: { en: "Two electrical worlds, kept apart", de: "Zwei Stromkreise, sauber getrennt", fr: "Deux mondes électriques, bien séparés" },
          body: {
            en: "12 V side and high-voltage side meet at three insulated points only: contactor coils, current sensor and CAN. Every plug is a sealed Superseal connector.",
            de: "12-V-Seite und Hochvolt-Seite treffen sich nur an drei isolierten Stellen: Schützspulen, Stromsensor und CAN. Alle Stecker sind dichte Superseal-Stecker.",
            fr: "Le côté 12 V et le côté haute tension ne se rencontrent qu’en trois points isolés : les bobines des contacteurs, le capteur de courant et le CAN. Tous les connecteurs sont des Superseal étanches.",
          },
        },
        {
          title: { en: "Tested before it touched the battery", de: "Getestet, bevor der Akku dran war", fr: "Testé avant de toucher la batterie" },
          body: {
            en: "53 start and fault scenarios simulated on the PC, a test mode for typed-in voltages and currents, and a second ESP32 standing in for the motor controller on the bench.",
            de: "53 Start- und Fehlerszenarien am PC simuliert, ein Testmodus für eingetippte Spannungen und Ströme und ein zweiter ESP32, der auf dem Prüfstand den Motorcontroller ersetzt.",
            fr: "53 scénarios de démarrage et de défaut simulés sur PC, un mode test pour saisir tensions et courants, et un second ESP32 qui remplace le contrôleur sur le banc.",
          },
        },
      ],
      figures: [
        { caption: { en: "Electronics box with contactors, main fuse and relay board", de: "Elektronikbox mit Schützen, Hauptsicherung und Relaisplatine", fr: "Boîtier électronique avec contacteurs, fusible principal et carte à relais" }, src: "/images/control-system/electronics-box.jpg" },
      ],
    },
    build: { status: "done", steps: [], figures: [] },
    hotspot: [-0.46, 0.33, 0.16],
    modelNodes: ["Electronics mount"],
  },
];

export const getComponent = (slug: string) => components.find((c) => c.slug === slug);
