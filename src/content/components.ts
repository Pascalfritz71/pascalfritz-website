// The components of the kart. Each one gets its own page at /en/components/<slug>.
//
// How to edit:
// - Texts always come in pairs { en, de }.
// - Photos: put the file in public/images/<slug>/ and set `src: "/images/<slug>/file.jpg"`.
//   Without `src` the page shows a placeholder with the caption.
// - `hotspot` is the position of the numbered balloon in the 3D viewer (x forward, y up, z left, metres).
// - `modelNodes`: names of the parts in the Fusion assembly. Once the real model is in,
//   the balloon sits on the centre of these parts automatically.
//
// TODO Pascal: read everything once. Marked with "TODO" are places where I had no information.
import type { L } from "@/i18n/config";

export type Status = "done" | "in-progress" | "planned";

/** `srcByLang` for a diagram with text in it; `wide` spans the full row. */
export type Figure = { caption: L; src?: string; srcByLang?: L; wide?: boolean };

export type Decision = { title: L; body: L };

export type Step = { title: L; body: L; date?: string };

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
  /** Two headline figures (technical details) */
  highlights: { value: L; label: L }[];
  specs: { label: L; value: L }[];
  skills: L[];
  concept: { status: Status; decisions: Decision[]; figures: Figure[] };
  build: { status: Status; steps: Step[]; figures: Figure[] };
  hotspot: [number, number, number];
  modelNodes?: string[];
  /** Show the wiring diagram (HV and 12 V circuit) at the end of the concept panel */
  circuits?: boolean;
};

const same = (text: string): L => ({ en: text, de: text });

export const components: KartComponent[] = [
  {
    slug: "frame",
    plain: { en: "The backbone: welded steel tubes that carry everything.", de: "Das Grundgerüst: geschweißte Stahlrohre, die alles tragen." },
    tilePhoto: "/images/frame/frame-finished.jpg",
    pos: 1,
    name: { en: "Frame", de: "Rahmen" },
    summary: {
      en: "The backbone of the kart: a welded space frame of steel tubes that carries the driver, battery, motor and both axles.",
      de: "Das Rückgrat des Karts: ein geschweißter Gitterrohrrahmen aus Stahl, der Fahrer, Akku, Motor und beide Achsen trägt.",
    },
    keyDetail: {
      en: "Laser-cut 25 mm steel tubes, checked with FEM",
      de: "Lasergeschnittene 25-mm-Stahlrohre, per FEM geprüft",
    },
    highlights: [
      { value: same("25 mm"), label: { en: "Precision steel tube", de: "Präzisionsstahlrohr" } },
      { value: same("120 kg"), label: { en: "Vehicle mass", de: "Fahrzeugmasse" } },
    ],
    specs: [
      {
        label: { en: "Material", de: "Werkstoff" },
        value: {
          en: "Precision steel tube E235, EN 10305-1, 25 mm",
          de: "Präzisionsstahlrohr E235, EN 10305-1, 25 mm",
        },
      },
      {
        label: { en: "Process", de: "Verfahren" },
        value: {
          en: "Laser-cut and bent parts, welded by hand",
          de: "Laser- und Biegeteile, von Hand verschweißt",
        },
      },
      {
        label: { en: "Suppliers", de: "Zulieferer" },
        value: same("247TailorSteel, Rohrbiegen-Bremen"),
      },
      {
        label: { en: "Coating", de: "Beschichtung" },
        value: { en: "Zinc-aluminium", de: "Zink-Alu" },
      },
    ],
    skills: [
      { en: "CAD design", de: "CAD-Konstruktion" },
      { en: "FEM simulation", de: "FEM-Simulation" },
      { en: "Welding", de: "Schweißen" },
      { en: "Working with suppliers", de: "Arbeit mit Zulieferern" },
    ],
    concept: {
      status: "done",
      decisions: [
        {
          title: { en: "A stiff space frame", de: "Ein steifer Gitterrohrrahmen" },
          body: {
            en: "With suspension on all four wheels, the springs should move, not the frame. A triangulated space frame of thin tubes is stiff and light.",
            de: "Bei Federung an allen vier Rädern sollen die Federn arbeiten, nicht der Rahmen. Ein verstrebtes Gitter aus dünnen Rohren ist steif und leicht.",
          },
        },
        {
          title: { en: "Simulated before any steel was cut", de: "Simuliert, bevor Stahl geschnitten wurde" },
          body: {
            en: "Torsional stiffness and load paths checked with FEM in Fusion 360. Changing a tube in CAD costs a click, after welding a day.",
            de: "Torsionssteifigkeit und Lastpfade per FEM in Fusion 360 geprüft. Ein Rohr im CAD zu ändern kostet einen Klick, nach dem Schweißen einen Tag.",
          },
        },
        {
          title: { en: "Parts that arrive ready to weld", de: "Teile, die schweißfertig ankommen" },
          body: {
            en: "Every tube and sheet part is drawn in CAD and ordered laser-cut or bent to size. The hand work is left for fitting and welding.",
            de: "Jedes Rohr und Blechteil ist im CAD gezeichnet und maßgenau gelasert oder gekantet bestellt. Die Handarbeit bleibt fürs Anpassen und Schweißen.",
          },
        },
        {
          title: { en: "Fits in an estate car", de: "Passt in einen Kombi" },
          body: {
            en: "Requirement for the overall size: the kart fits in the boot of an estate car.",
            de: "Vorgabe für die Außenmaße: Das Kart passt in den Kofferraum eines Kombis.",
          },
        },
      ],
      figures: [
        {
          caption: { en: "Frame without attachments (CAD)", de: "Rahmen ohne Anbauteile (CAD)" },
          src: "/images/frame/frame-cad.png",
        },
      ],
    },
    build: {
      status: "done",
      steps: [
        {
          title: { en: "Order the laser-cut parts", de: "Laserteile bestellen" },
          body: {
            en: "Tubes and sheet parts from 247TailorSteel arrive cut to length, with notches and holes already in place.",
            de: "Rohre und Blechteile von 247TailorSteel kommen auf Länge geschnitten, mit fertigen Ausklinkungen und Bohrungen.",
          },
        },
        {
          title: { en: "Have the side tubes bent", de: "Seitenrohre biegen lassen" },
          body: {
            en: "The two mirrored side tubes were bent by Rohrbiegen-Bremen GmbH.",
            de: "Die zwei gespiegelten Seitenrohre hat die Rohrbiegen-Bremen GmbH gebogen.",
          },
        },
        {
          title: { en: "Tack and weld", de: "Heften und verschweißen" },
          body: {
            en: "Tubes clamped in fixtures, tacked, checked against the CAD, then fully welded.",
            de: "Rohre in Vorrichtungen gespannt, geheftet, gegen das CAD geprüft, dann verschweißt.",
          },
        },
      ],
      figures: [
        { caption: { en: "Laser-cut tubes and sheet parts as delivered", de: "Lasergeschnittene Rohre und Blechteile bei der Lieferung" }, src: "/images/frame/parts-delivered.jpg" },
        { caption: { en: "Side tubes, bent and mirrored", de: "Seitenrohre, gespiegelt gebogen" }, src: "/images/frame/side-tubes.jpg" },
        { caption: { en: "Marking a joint with a printed template", de: "Anzeichnen einer Verbindung mit gedruckter Schablone" }, src: "/images/frame/marking-notch.jpg" },
        { caption: { en: "Battery bay test-fitted on the floor rails", de: "Batteriefach auf den Bodenrohren zur Probe montiert" }, src: "/images/frame/battery-bay.jpg" },
        { caption: { en: "Frame clamped on the welding table", de: "Rahmen auf dem Schweißtisch gespannt" }, src: "/images/frame/welding-table.jpg" },
        { caption: { en: "Frame after tacking", de: "Rahmen nach dem Heften" }, src: "/images/frame/frame-tacked.jpg" },
        { caption: { en: "The finished frame, zinc-aluminium coated", de: "Der fertige Rahmen, zink-alu-beschichtet" }, src: "/images/frame/frame-finished.jpg" },
        { caption: { en: "With the finished frame in the workshop", de: "Mit dem fertigen Rahmen in der Werkstatt" }, src: "/images/workshop/pascal-frame.jpg" },
      ],
    },
    hotspot: [0.05, 0.36, 0.34],
    modelNodes: ["Tube Frame"],
  },

  {
    slug: "front-suspension",
    plain: { en: "Each front wheel has its own suspension, like on a race car.", de: "Jedes Vorderrad federt einzeln, wie bei einem Rennwagen." },
    tilePhoto: "/images/front-suspension/welding-fixture.jpg",
    pos: 2,
    name: { en: "Front suspension", de: "Vorderachse" },
    summary: {
      en: "Each front wheel moves on its own, guided by two wishbones and sprung by a mountain-bike shock.",
      de: "Jedes Vorderrad federt einzeln, geführt von zwei Querlenkern und gefedert von einem Mountainbike-Dämpfer.",
    },
    keyDetail: {
      en: "Double wishbones, bike shocks, printed TPU bushings",
      de: "Doppelquerlenker, MTB-Dämpfer, gedruckte TPU-Lager",
    },
    highlights: [
      { value: same("350 lbs/in"), label: { en: "Spring rate", de: "Federrate" } },
      { value: same("M10"), label: { en: "Spherical joints, no play", de: "Uniball-Gelenke, spielfrei" } },
    ],
    specs: [
      { label: { en: "Type", de: "Bauart" }, value: { en: "Double wishbone", de: "Doppelquerlenker" } },
      {
        label: { en: "Joints", de: "Gelenke" },
        value: { en: "M10 spherical joints (uniball), no play", de: "M10-Uniball-Gelenklager, spielfrei" },
      },
      {
        label: { en: "Springs", de: "Federn" },
        value: { en: "Mountain-bike shocks, 350 lbs/in", de: "Mountainbike-Federbeine, 350 lbs/in" },
      },
      {
        label: { en: "Bushings", de: "Lager" },
        value: { en: "3D-printed TPU, Shore 95A", de: "3D-gedrucktes TPU, Shore 95A" },
      },
    ],
    skills: [
      { en: "Suspension kinematics", de: "Fahrwerkskinematik" },
      { en: "AI-assisted calculation", de: "KI-gestützte Berechnung" },
      { en: "3D printing with TPU", de: "3D-Druck mit TPU" },
      { en: "Fixture design", de: "Vorrichtungsbau" },
    ],
    concept: {
      status: "done",
      decisions: [
        {
          title: { en: "Two wishbones per wheel", de: "Zwei Querlenker pro Rad" },
          body: {
            en: "Two wishbones keep the wheel upright as it moves up and down. M10 spherical joints have no play, so the steering stays precise.",
            de: "Zwei Querlenker halten das Rad aufrecht, während es ein- und ausfedert. M10-Uniball-Gelenke haben kein Spiel, die Lenkung bleibt präzise.",
          },
        },
        {
          title: { en: "The motion ratio sets the feel", de: "Das Übersetzungsverhältnis bestimmt das Fahrgefühl" },
          body: {
            en: "Where the shock sits on the wishbone sets how stiff the wheel feels. I calculated the mounts via the motion ratio, with AI support: the right wheel rate for the planned travel and enough ground clearance off-road.",
            de: "Wo der Dämpfer am Querlenker sitzt, bestimmt, wie hart das Rad federt. Die Anlenkpunkte habe ich über die Motion Ratio mit KI-Unterstützung berechnet: passende Radrate für den Federweg und genug Bodenfreiheit fürs Gelände.",
          },
        },
        {
          title: { en: "Printed bushings protect the shocks", de: "Gedruckte Lager schützen die Dämpfer" },
          body: {
            en: "Mountain-bike shocks only take loads along their axis. Every shock mount has a bushing I designed and printed from TPU (Shore 95A). It damps vibration, evens out tolerances and keeps side loads off the piston rod.",
            de: "Mountainbike-Dämpfer vertragen nur Kräfte in Längsrichtung. Jede Dämpferaufnahme hat ein selbst konstruiertes Lager aus TPU (Shore 95A). Es dämpft Vibrationen, gleicht Toleranzen aus und hält Querkräfte von der Kolbenstange fern.",
          },
        },
      ],
      figures: [
        {
          caption: {
            en: "Motion ratio: the shock sits at distance a from the inner pivot, the wheel at distance b. The wheel rate grows with MR².",
            de: "Übersetzungsverhältnis: Der Dämpfer sitzt im Abstand a vom inneren Drehpunkt, das Rad im Abstand b. Die Radrate wächst mit MR².",
          },
          src: "/images/diagrams/motion-ratio.png",
        },
        {
          caption: { en: "3D-printed TPU bushing (Shore 95A)", de: "3D-gedrucktes TPU-Lager (Shore 95A)" },
          src: "/images/front-suspension/tpu-bushing.png",
        },
        {
          caption: {
            en: "Lower wishbone with TPU bushing and M8 shock mount",
            de: "Unterer Querlenker mit TPU-Lager und M8-Anbindung für den Dämpfer",
          },
          src: "/images/front-suspension/lower-wishbone.png",
        },
        { caption: { en: "Upper wishbone (J-arm)", de: "Oberer Querlenker (J-Arm)" }, src: "/images/front-suspension/upper-wishbone.png" },
      ],
    },
    build: {
      status: "done",
      steps: [
        {
          title: { en: "Mark out from a printed template", de: "Mit gedruckter Schablone anzeichnen" },
          body: {
            en: "A 3D-printed template transfers the contour onto the tube.",
            de: "Eine 3D-gedruckte Schablone überträgt die Kontur aufs Rohr.",
          },
        },
        {
          title: { en: "Notch the tubes by hand", de: "Rohre von Hand bearbeiten" },
          body: {
            en: "Fish-mouth notches are milled by hand so the wishbone tubes sit tight against each other before welding.",
            de: "Wolfsmaul-Ausklinkungen werden von Hand gefräst, damit die Lenkerrohre vor dem Schweißen satt anliegen.",
          },
        },
        {
          title: { en: "Design and print a welding fixture", de: "Schweißvorrichtung konstruieren und drucken" },
          body: {
            en: "A fixture designed in CAD and 3D-printed holds every tube in place for tacking.",
            de: "Eine im CAD konstruierte, 3D-gedruckte Vorrichtung hält jedes Rohr zum Heften in Position.",
          },
        },
        {
          title: { en: "Cut the threads for the joints", de: "Gewinde für die Gelenke schneiden" },
          body: {
            en: "The M10 threads for the spherical joints are cut by hand.",
            de: "Die M10-Gewinde für die Gelenklager werden von Hand geschnitten.",
          },
        },
      ],
      figures: [
        { caption: { en: "Marking out with a printed template", de: "Anzeichnen mit gedruckter Schablone" }, src: "/images/front-suspension/marking-template.jpg" },
        { caption: { en: "Fish-mouth notches on the wishbone tubes", de: "Wolfsmaul-Form an den Lenkerrohren" }, src: "/images/front-suspension/notched-tubes.jpg" },
        { caption: { en: "Milling the tubes by hand", de: "Händisches Fräsen der Rohre" }, src: "/images/front-suspension/milling.jpg" },
        { caption: { en: "Printed welding fixtures and the tacked wishbones", de: "Gedruckte Schweißvorrichtungen und geheftete Querlenker" }, src: "/images/front-suspension/welding-fixture.jpg" },
        { caption: { en: "Spherical joint in the hand-cut M10 thread", de: "Gelenklager im handgeschnittenen M10-Gewinde" }, src: "/images/front-suspension/spherical-joint.jpg" },
        { caption: { en: "Wishbones, uprights and tie rods, finished and laid out", de: "Querlenker, Radträger und Spurstangen, fertig und ausgelegt" }, src: "/images/front-suspension/parts-finished.jpg" },
      ],
    },
    hotspot: [0.52, 0.26, 0.3],
    modelNodes: ["Tubular Upper J Arm V2(Spiegeln)", "Tubular Lower Arm V2(Spiegeln)"],
  },

  {
    slug: "uprights",
    plain: { en: "Hold wheel and brake, and turn when you steer.", de: "Halten Rad und Bremse und drehen sich beim Lenken." },
    tilePhoto: "/images/uprights/uprights-welded.jpg",
    pos: 3,
    name: { en: "Uprights and hubs", de: "Achsschenkel" },
    summary: {
      en: "The part that holds the front wheel, bearing and brake, and turns when you steer.",
      de: "Das Teil, das Vorderrad, Lager und Bremse trägt und sich beim Lenken dreht.",
    },
    keyDetail: {
      en: "Drift-car steering angles, brake packed into the hub",
      de: "Lenkwinkel wie im Drift-Auto, Bremse im engen Bauraum",
    },
    highlights: [
      { value: same("H7"), label: { en: "Bearing seat fit", de: "Passung Lagersitz" } },
      { value: same("CNC"), label: { en: "Aluminium hub adapter", de: "Nabenadapter aus Aluminium" } },
    ],
    specs: [
      {
        label: { en: "Design", de: "Konstruktion" },
        value: {
          en: "Own design, based on drift high-angle kits",
          de: "Eigenentwicklung nach Vorbild von Drift-High-Angle-Kits",
        },
      },
      {
        label: { en: "Hub adapter", de: "Nabenadapter" },
        value: { en: "CNC-milled high-strength aluminium", de: "CNC-gefrästes hochfestes Aluminium" },
      },
      { label: { en: "Bearing seats", de: "Lagersitze" }, value: { en: "H7 fit", de: "H7-Passung" } },
    ],
    skills: [
      { en: "Steering geometry", de: "Lenkgeometrie" },
      { en: "Designing for CNC", de: "CNC-gerechtes Konstruieren" },
      { en: "Fits and tolerances", de: "Passungen und Toleranzen" },
    ],
    concept: {
      status: "done",
      decisions: [
        {
          title: { en: "Steering angles like a drift car", de: "Lenkwinkel wie im Drift-Auto" },
          body: {
            en: "The geometry follows high-angle kits from professional drifting. High-misalignment spacers keep the spherical joints off their stops at full lock and full travel.",
            de: "Die Geometrie folgt High-Angle-Kits aus dem Profi-Driftsport. High-Misalignment-Spacer verhindern, dass die Uniball-Gelenke bei vollem Einschlag und Federweg anschlagen.",
          },
        },
        {
          title: { en: "A disc brake where none fits", de: "Eine Scheibenbremse, wo keine hinpasst" },
          body: {
            en: "The brake doesn't fit inside a kart rim. The pivot points leave room for it and keep the scrub radius small, so braking doesn't tug at the wheel.",
            de: "Die Bremse passt nicht in eine Kartfelge. Die Anlenkpunkte lassen ihr Platz und halten den Lenkrollradius klein, so zerrt das Bremsen nicht am Lenkrad.",
          },
        },
        {
          title: { en: "Steering that returns to centre", de: "Lenkung, die sich selbst zurückstellt" },
          body: {
            en: "Calculated kingpin inclination and mechanical trail give strong self-centring without much camber change. The tie-rod pickup is matched to the frame, so bumps barely steer the wheel.",
            de: "Berechnete Spreizung und Nachlaufstrecke geben ein kräftiges Rückstellmoment ohne starke Sturzänderung. Die Spurstangen-Anbindung ist auf den Rahmen abgestimmt, Bodenwellen lenken kaum mit.",
          },
        },
        {
          title: { en: "A machined hub adapter", de: "Ein gefräster Nabenadapter" },
          body: {
            en: "An aluminium adapter connects kart rim and brake disc to the upright. It is milled on a multi-axis CNC machine, the bearing seats have H7 fits.",
            de: "Ein Aluminium-Adapter verbindet Kartfelge und Bremsscheibe mit dem Radträger. Er wird mehrachsig CNC-gefräst, die Radlagersitze haben H7-Passungen.",
          },
        },
      ],
      figures: [
        {
          caption: {
            en: "Caster: the steering axis meets the ground ahead of the tyre contact patch (trail n, caster angle τ). This creates the self-centring torque.",
            de: "Nachlauf: Die Lenkachse trifft den Boden vor dem Reifenaufstand (Nachlaufstrecke n, Nachlaufwinkel τ). Das erzeugt das Rückstellmoment.",
          },
          src: "/images/diagrams/caster-trail.png",
        },
        { caption: { en: "Upright with wheel, inside view", de: "Radträger mit Rad, Innenansicht" }, src: "/images/uprights/upright-inside.png" },
        {
          caption: { en: "Upright with brake disc and CNC hub adapter", de: "Radträger mit Bremsscheibe und CNC-Nabenadapter" },
          src: "/images/uprights/upright-hub.png",
        },
      ],
    },
    build: {
      status: "done",
      steps: [
        {
          title: { en: "Weld the uprights", de: "Radträger schweißen" },
          body: {
            en: "Each upright is made of laser-cut plates that key into each other, welded together with the turned stub axle.",
            de: "Jeder Radträger besteht aus lasergeschnittenen Blechen, die ineinandergreifen und mit dem gedrehten Achszapfen verschweißt werden.",
          },
        },
        {
          title: { en: "Machine the hub adapter", de: "Nabenadapter fräsen" },
          body: {
            en: "Milled from high-strength aluminium on a multi-axis CNC machine, with H7 bearing seats.",
            de: "Aus hochfestem Aluminium mehrachsig CNC-gefräst, mit H7-Lagersitzen.",
          },
        },
      ],
      figures: [
        { caption: { en: "Upright plates before welding, with the spherical joint test-fitted", de: "Radträger-Bleche vor dem Schweißen, Gelenklager zur Probe eingesetzt" }, src: "/images/uprights/upright-plates.jpg" },
        { caption: { en: "Welded uprights with stub axles", de: "Geschweißte Radträger mit Achszapfen" }, src: "/images/uprights/uprights-welded.jpg" },
        { caption: { en: "CNC-milled hub adapters with brake discs", de: "CNC-gefräste Nabenadapter mit Bremsscheiben" }, src: "/images/uprights/hub-adapters.jpg" },
        { caption: { en: "Upright with hub, brake disc and caliper", de: "Radträger mit Nabe, Bremsscheibe und Bremssattel" }, src: "/images/uprights/upright-assembled.jpg" },
        { caption: { en: "Fit check with tyre and brake caliper", de: "Passprobe mit Reifen und Bremssattel" }, src: "/images/uprights/fit-check.jpg" },
      ],
    },
    hotspot: [0.55, 0.15, 0.53],
    modelNodes: ["Spindle V3(Mirror)"],
  },

  {
    slug: "steering",
    plain: { en: "Connects wheel and tyres, up to 70° lock for drifting.", de: "Verbindet Lenkrad und Räder, bis 70° Einschlag zum Driften." },
    tilePhoto: "/images/steering/column-and-tie-rods.jpg",
    pos: 4,
    name: { en: "Steering", de: "Lenkung" },
    summary: {
      en: "Connects the steering wheel directly to the front wheels, adjustable for drifting or for racing.",
      de: "Verbindet das Lenkrad direkt mit den Vorderrädern, einstellbar fürs Driften oder fürs Rennen.",
    },
    keyDetail: { en: "Up to 70° lock, adjustable ratio", de: "Bis 70° Einschlag, einstellbare Übersetzung" },
    highlights: [
      { value: same("70°"), label: { en: "Max. steering lock", de: "Max. Lenkeinschlag" } },
      { value: same("2"), label: { en: "Setups: drift and race", de: "Abstimmungen: Drift und Rennen" } },
    ],
    specs: [
      {
        label: { en: "Type", de: "Bauart" },
        value: { en: "Direct, tie rods on the column", de: "Direkt, Spurstangen an der Lenksäule" },
      },
      { label: { en: "Max. lock", de: "Max. Einschlag" }, value: { en: "70° (drift setup)", de: "70° (Drift-Abstimmung)" } },
      {
        label: { en: "Column mounts", de: "Lenksäulenaufnahme" },
        value: { en: "Rigid, bolted to the frame", de: "Starr, fest mit dem Rahmen verschraubt" },
      },
    ],
    skills: [
      { en: "Kinematic simulation", de: "Kinematik-Simulation" },
      { en: "Prototyping and iteration", de: "Prototyping und Iteration" },
    ],
    concept: {
      status: "done",
      decisions: [
        {
          title: { en: "Two setups in one", de: "Zwei Abstimmungen in einer" },
          body: {
            en: "The steering ratio can be changed mechanically. One setting gives up to 70° of lock for drifting, another gives calmer steering for racing and off-road.",
            de: "Die Lenkübersetzung lässt sich mechanisch umstellen. Eine Abstimmung erlaubt bis zu 70° Einschlag zum Driften, eine andere lenkt ruhiger für Rennstrecke und Gelände.",
          },
        },
        {
          title: { en: "Ackermann, simulated and adjustable", de: "Ackermann, simuliert und einstellbar" },
          body: {
            en: "Simulated how much more the inner wheel turns than the outer one. Holes in the steering arm make it adjustable.",
            de: "Simuliert, wie viel stärker das kurveninnere Rad einschlägt als das äußere. Löcher am Lenkhebel machen das einstellbar.",
          },
        },
      ],
      figures: [
        {
          caption: {
            en: "Ackermann: both steering axes aim at one point on the extended rear axle, so the inner wheel turns further (δ₁ > δ₂).",
            de: "Ackermann: Beide Lenkachsen zielen auf einen Punkt auf der verlängerten Hinterachse, das kurveninnere Rad schlägt stärker ein (δ₁ > δ₂).",
          },
          src: "/images/diagrams/ackermann.png",
        },
        {
          caption: {
            en: "Steering arm at the bottom of the column, where the tie rods attach. The rows of holes set Ackermann and steering ratio.",
            de: "Lenkhebel unten an der Lenksäule, hier greifen die Spurstangen an. Die Lochreihen stellen Ackermann und Übersetzung ein.",
          },
          src: "/images/steering/pivot-closeup.jpg",
        },
      ],
    },
    build: {
      status: "done",
      steps: [
        {
          title: { en: "From printed to rigid column mounts", de: "Von gedruckten zu festen Lenksäulenaufnahmen" },
          body: {
            en: "The first column mounts were printed from PLA+ with a breaking point. They didn't hold the steering forces, so the column is now bolted rigidly to the frame.",
            de: "Die ersten Lenksäulenaufnahmen waren aus PLA+ gedruckt, mit Sollbruchstelle. Sie hielten den Lenkkräften nicht stand, jetzt ist die Säule fest mit dem Rahmen verschraubt.",
          },
        },
        {
          title: { en: "Try the tie rods on track", de: "Spurstangen auf der Strecke testen" },
          date: "2026-11-27",
          body: {
            en: "375 mm tie rods tested on a 4-minute drive with up to 42 km/h.",
            de: "Spurstangen mit 375 mm auf einer 4-Minuten-Fahrt mit bis zu 42 km/h getestet.",
          },
        },
      ],
      figures: [
        { caption: { en: "Rigid steering column and tie rods in the frame", de: "Feste Lenksäule und Spurstangen im Rahmen" }, src: "/images/steering/column-and-tie-rods.jpg" },
      ],
    },
    hotspot: [0.4, 0.42, 0],
    modelNodes: ["Tie rod sim(Mirror)"],
  },

  {
    slug: "steering-wheel",
    plain: { en: "Throttle and both brakes on the wheel, no pedals.", de: "Gas und beide Bremsen am Lenkrad, keine Pedale." },
    tilePhoto: "/images/steering-wheel/final-wheel.jpg",
    pos: 5,
    name: { en: "Steering wheel and controls", de: "Lenkrad und Bedienung" },
    summary: {
      en: "Throttle, both brakes, master switch and reverse are on the wheel. The hands never let go.",
      de: "Gas, beide Bremsen, Master-Schalter und Rückwärtsgang sitzen am Lenkrad. Die Hände bleiben dran.",
    },
    keyDetail: {
      en: "No pedals, brake balance set by piston size",
      de: "Keine Pedale, Bremsbalance über Kolbengröße",
    },
    highlights: [
      { value: same("0"), label: { en: "Pedals, all on the wheel", de: "Pedale, alles am Lenkrad" } },
      { value: same("2"), label: { en: "Buttons on the wheel", de: "Taster am Lenkrad" } },
    ],
    specs: [
      {
        label: { en: "Brakes", de: "Bremsen" },
        value: {
          en: "Motorcycle levers: left front, right rear",
          de: "Motorrad-Bremshebel: links vorne, rechts hinten",
        },
      },
      {
        label: { en: "Throttle", de: "Gas" },
        value: { en: "Electric thumb throttle, right", de: "Elektrisches Daumengas, rechts" },
      },
      {
        label: { en: "Base plate", de: "Basisplatte" },
        value: { en: "3 mm steel, laser-cut", de: "3 mm Stahl, lasergeschnitten" },
      },
    ],
    skills: [
      { en: "Ergonomics", de: "Ergonomie" },
      { en: "Rapid prototyping", de: "Rapid Prototyping" },
      { en: "Wiring", de: "Verkabelung" },
    ],
    concept: {
      status: "done",
      decisions: [
        {
          title: { en: "No pedals", de: "Keine Pedale" },
          body: {
            en: "The footwell is tight, and off-road both hands should stay in control. So throttle and brakes are on the wheel.",
            de: "Der Fußraum ist eng, und im Gelände sollen beide Hände die Kontrolle behalten. Deshalb sitzen Gas und Bremsen am Lenkrad.",
          },
        },
        {
          title: { en: "Brake balance without an adjuster", de: "Bremsbalance ohne Verstellung" },
          body: {
            en: "Two motorcycle brake levers on the 22 mm tubes: left front, right rear. Different piston sizes in the master cylinders set the brake balance.",
            de: "Zwei Motorrad-Bremshebel an den 22-mm-Rohren: links vorn, rechts hinten. Unterschiedliche Kolbengrößen der Bremszylinder legen die Bremsbalance fest.",
          },
        },
        {
          title: { en: "Only two buttons on the wheel", de: "Nur zwei Taster am Lenkrad" },
          body: {
            en: "On the wheel: the red master switch, which shuts the system off, and reverse, active only while held. Drive mode, light and main switch are on the electronics box at the front and set before driving.",
            de: "Am Lenkrad: der rote Master-Schalter, der das System abschaltet, und der Rückwärtsgang, der nur gedrückt wirkt. Fahrmodus, Licht und Hauptschalter sitzen auf der Elektronikbox vorne und werden vor der Fahrt eingestellt.",
          },
        },
      ],
      figures: [
        {
          caption: {
            en: "Steering wheel with printed grips and controls",
            de: "Lenkrad mit gedruckten Griffen und Bedienelementen",
          },
        },
      ],
    },
    build: {
      status: "done",
      steps: [
        {
          title: { en: "Prototype the grips", de: "Griffe als Prototypen" },
          body: {
            en: "Grips and switch housings printed and refined over several prototypes.",
            de: "Griffe und Schaltergehäuse gedruckt und über mehrere Prototypen verbessert.",
          },
        },
        {
          title: { en: "Order the base plate", de: "Basisplatte bestellen" },
          body: {
            en: "A 3 mm steel base plate (HRS46F40), laser-cut by 247TailorSteel.",
            de: "Eine 3-mm-Basisplatte aus Stahl (HRS46F40), lasergeschnitten von 247TailorSteel.",
          },
        },
        {
          title: { en: "Keep the two electrical sides apart", de: "Die zwei Stromkreise trennen" },
          body: {
            en: "The reverse button belongs to the high-voltage side, the master switch to the 12 V side. Each gets its own sealed connector so they never meet.",
            de: "Der Rückwärtstaster gehört zur Hochvolt-Seite, der Master-Schalter zur 12-V-Seite. Jeder bekommt einen eigenen dichten Stecker, damit sie sich nie berühren.",
          },
        },
      ],
      figures: [
        { caption: { en: "3D-printed prototypes", de: "3D-gedruckte Prototypen" }, src: "/images/steering-wheel/printed-prototypes.jpg" },
        { caption: { en: "Printed steering wheel, fully assembled", de: "Gedrucktes Lenkrad, komplett montiert" }, src: "/images/steering-wheel/printed-wheel.jpg" },
        { caption: { en: "Laser-cut steel plate, wired on the bench", de: "Lasergeschnittene Stahlplatte, auf der Werkbank verdrahtet" }, src: "/images/steering-wheel/metal-plate-wired.jpg" },
        { caption: { en: "Finished steering wheel with its harness", de: "Fertiges Lenkrad mit Kabelbaum" }, src: "/images/steering-wheel/finished-wheel.jpg" },
        { caption: { en: "The final steering wheel with buttons and paddle", de: "Das finale Lenkrad mit Tastern und Schaltwippe" }, src: "/images/steering-wheel/final-wheel.jpg" },
      ],
    },
    hotspot: [0.22, 0.6, 0],
    modelNodes: ["Steering Column V4 Mounts"],
  },

  {
    slug: "rear-suspension",
    plain: { en: "A sprung swingarm, driven by chain.", de: "Gefederte Schwinge, angetrieben per Kette." },
    tilePhoto: "/images/rear-suspension/swingarm-finished.jpg",
    pos: 6,
    name: { en: "Rear suspension", de: "Hinterachse" },
    summary: {
      en: "The rear axle sits on a sprung swingarm, so the rear has suspension too, without the chain going slack.",
      de: "Die Hinterachse hängt an einer gefederten Schwinge. So federt auch das Heck, ohne dass die Kette durchhängt.",
    },
    keyDetail: {
      en: "Swingarm pivot on the sprocket axis, pro-squat",
      de: "Schwingendrehpunkt auf der Ritzelachse, Pro-Squat",
    },
    highlights: [
      { value: same("14 / 29"), label: { en: "Chain drive", de: "Kettentrieb" } },
      { value: { en: "Pro-squat", de: "Pro-Squat" }, label: { en: "Geometry for traction", de: "Geometrie für Traktion" } },
    ],
    specs: [
      {
        label: { en: "Type", de: "Bauart" },
        value: { en: "Sprung swingarm, solid axle", de: "Gefederte Längsschwinge, Starrachse" },
      },
      { label: { en: "Chain", de: "Kette" }, value: same("14 / 29") },
      {
        label: { en: "Chain tensioner", de: "Kettenspanner" },
        value: { en: "CNC-milled UHMW-PE", de: "CNC-gefrästes UHMW-PE" },
      },
    ],
    skills: [
      { en: "Suspension kinematics", de: "Fahrwerkskinematik" },
      { en: "Drivetrain packaging", de: "Antriebs-Packaging" },
      { en: "Designing for CNC", de: "CNC-gerechtes Konstruieren" },
    ],
    concept: {
      status: "done",
      decisions: [
        {
          title: { en: "Pivot on the sprocket axis", de: "Drehpunkt auf der Ritzelachse" },
          body: {
            en: "The swingarm pivots around the motor sprocket axis. The chain length stays constant over the whole travel.",
            de: "Die Schwinge dreht sich um die Achse des Motorritzels. Die Kettenlänge bleibt über den ganzen Federweg gleich.",
          },
        },
        {
          title: { en: "Pro-squat for traction", de: "Pro-Squat für Traktion" },
          body: {
            en: "The pivot points are placed so that load transfer and chain pull push the rear into the ground when accelerating.",
            de: "Die Anlenkpunkte sind so gelegt, dass Radlastverschiebung und Kettenzug das Heck beim Beschleunigen in den Boden drücken.",
          },
        },
        {
          title: { en: "A low-friction chain tensioner", de: "Ein reibungsarmer Kettenspanner" },
          body: {
            en: "Milled from UHMW polyethylene, with a shape optimised for low friction.",
            de: "Aus UHMW-Polyethylen gefräst, mit reibungsoptimierter Form.",
          },
        },
      ],
      figures: [
        {
          caption: {
            en: "Pivot on the sprocket axis: motor sprocket and both swingarm bearings on one axis (left top view, right side view). The chain length L stays the same over the whole travel.",
            de: "Drehpunkt auf der Ritzelachse: Motorritzel und beide Schwingenlager liegen auf einer Achse (links Draufsicht, rechts Seitenansicht). Die Kettenlänge L bleibt über den ganzen Federweg gleich.",
          },
          src: "/images/diagrams/rear-pivot-axis.png",
        },
        {
          caption: {
            en: "Pro-squat: the line from the tyre contact patch through the swingarm pivot ends above the centre of gravity height at the front axle (100 % line). Under acceleration the rear tyre is pushed into the ground.",
            de: "Pro-Squat: Die Linie vom Reifenaufstand durch den Schwingendrehpunkt endet an der Vorderachse über der Schwerpunkthöhe (100-%-Linie). Beim Beschleunigen wird der Hinterreifen in den Boden gedrückt.",
          },
          src: "/images/diagrams/pro-squat.png",
        },
        { caption: { en: "Rear axle overview", de: "Hinterachse, Gesamtansicht" }, src: "/images/rear-suspension/rear-axle.png" },
        { caption: { en: "Pivot in printed TPU bushings", de: "Lagerung in gedruckten TPU-Lagern" }, src: "/images/rear-suspension/pivot-bushings.png" },
        {
          caption: { en: "Chain tensioner, CNC-milled UHMW-PE", de: "Kettenspanner, CNC-gefrästes UHMW-PE" },
          src: "/images/rear-suspension/chain-tensioner.png",
        },
      ],
    },
    build: {
      status: "done",
      steps: [
        {
          title: { en: "Tack and weld the swingarm", de: "Schwinge heften und schweißen" },
          body: {
            en: "Laser-cut tubes clamped on the welding table, the pivot held by printed blocks, then tacked, checked and welded.",
            de: "Lasergeschnittene Rohre auf dem Schweißtisch gespannt, der Drehpunkt von gedruckten Blöcken gehalten, dann geheftet, geprüft und verschweißt.",
          },
        },
        {
          title: { en: "Mount the swingarm in TPU bushings", de: "Schwinge in TPU-Lagern montieren" },
          body: {
            en: "The swingarm pivots in 3D-printed TPU bushings like the front shocks.",
            de: "Die Schwinge lagert wie die vorderen Dämpfer in 3D-gedruckten TPU-Lagern.",
          },
        },
      ],
      figures: [
        { caption: { en: "Swingarm tubes and brackets laid out", de: "Rohre und Laschen der Schwinge ausgelegt" }, src: "/images/rear-suspension/swingarm-parts.jpg" },
        { caption: { en: "Tacking the swingarm on the welding table", de: "Heften der Schwinge auf dem Schweißtisch" }, src: "/images/rear-suspension/swingarm-tacking.jpg" },
        { caption: { en: "Printed blocks hold the pivot in place", de: "Gedruckte Blöcke halten den Drehpunkt in Position" }, src: "/images/rear-suspension/swingarm-jig.jpg" },
        { caption: { en: "Welded swingarm with printed bushings", de: "Geschweißte Schwinge mit gedruckten Lagern" }, src: "/images/rear-suspension/swingarm-welded.jpg" },
        { caption: { en: "Rear axle, hubs and sprocket test-fitted", de: "Hinterachse, Naben und Kettenrad zur Probe montiert" }, src: "/images/rear-suspension/swingarm-axle.jpg" },
        { caption: { en: "Swingarm with shock and chain drive in the kart", de: "Schwinge mit Dämpfer und Kettenantrieb im Kart" }, src: "/images/rear-suspension/swingarm-installed.jpg" },
        { caption: { en: "Finished swingarm with axle, brake disc and sprocket", de: "Fertige Schwinge mit Achse, Bremsscheibe und Kettenrad" }, src: "/images/rear-suspension/swingarm-finished.jpg" },
        { caption: { en: "Rear axle and chain drive in the finished frame", de: "Hinterachse und Kettenantrieb im fertigen Rahmen" }, src: "/images/rear-suspension/rear-chain-side.jpg" },
        { caption: { en: "Axle bearing and hub from close up", de: "Achslager und Nabe aus der Nähe" }, src: "/images/rear-suspension/rear-axle-finished.jpg" },
      ],
    },
    hotspot: [-0.52, 0.2, 0.32],
    modelNodes: ["Swing Arm v60"],
  },

  {
    slug: "drivetrain",
    plain: { en: "96-volt battery, motor controller and electric motor.", de: "96-Volt-Akku, Motorcontroller und Elektromotor." },
    tilePhoto: "/images/drivetrain/motor-finished.jpg",
    pos: 7,
    name: { en: "Drivetrain electronics", de: "Antriebselektronik" },
    summary: {
      en: "Battery, VESC motor controller and motor: 96 volts from a custom battery to an electric motor that drives the rear axle by chain. With the wiring diagram for the high-voltage and 12 V circuits.",
      de: "Akku, VESC-Motorcontroller und Motor: 96 Volt aus einem maßgefertigten Akku für einen Elektromotor, der die Hinterachse per Kette antreibt. Dazu der Schaltplan für Hochvolt- und 12-V-Kreis.",
    },
    keyDetail: {
      en: "VESC controller, QS165 motor, 8.64 kWh battery, HV and 12 V circuit",
      de: "VESC-Controller, QS165-Motor, 8,64-kWh-Akku, HV- und 12-V-Kreis",
    },
    highlights: [
      { value: same("50 kW"), label: { en: "Peak power (design)", de: "Spitzenleistung (Auslegung)" } },
      { value: { en: "8.64 kWh", de: "8,64 kWh" }, label: { en: "Battery, 96 V", de: "Akku, 96 V" } },
    ],
    specs: [
      {
        label: { en: "Motor", de: "Motor" },
        value: {
          en: "QS165 V3, air-cooled PMSM, 2.37:1 gearbox",
          de: "QS165 V3, luftgekühlter PMSM, Getriebe 2,37:1",
        },
      },
      {
        label: { en: "Battery", de: "Akku" },
        value: {
          en: "AMORGE custom pack, EVE 50PL cells, 96 V, 90 Ah",
          de: "AMORGE-Maßanfertigung, EVE-50PL-Zellen, 96 V, 90 Ah",
        },
      },
      {
        label: { en: "Battery current", de: "Akkustrom" },
        value: { en: "420 A continuous, 900 A peak", de: "420 A dauerhaft, 900 A Spitze" },
      },
      {
        label: { en: "Controller", de: "Controller" },
        value: same("VESC Maxim+ 120 V"),
      },
    ],
    skills: [
      { en: "Component selection", de: "Komponentenauswahl" },
      { en: "High-voltage design", de: "Hochvolt-Auslegung" },
      { en: "Staged commissioning", de: "Inbetriebnahme in Stufen" },
    ],
    concept: {
      status: "done",
      decisions: [
        {
          title: { en: "The battery lies flat and low", de: "Der Akku liegt flach und tief" },
          body: {
            en: "Custom pack from AMORGE with EVE 50PL cells: 96 V, 90 Ah, 8.64 kWh, 420 A continuous, 900 A peak. An ANT battery management system watches every cell. At 650 × 375 × 120 mm it lies flat and keeps the centre of gravity low.",
            de: "Maßgefertigter Akku von AMORGE mit EVE-50PL-Zellen: 96 V, 90 Ah, 8,64 kWh, 420 A dauerhaft, 900 A Spitze. Ein ANT-Batteriemanagementsystem überwacht jede Zelle. Mit 650 × 375 × 120 mm liegt er flach und hält den Schwerpunkt tief.",
          },
        },
        {
          title: { en: "A motor with its own gearbox", de: "Ein Motor mit eingebautem Getriebe" },
          body: {
            en: "The QS165 V3 is an air-cooled permanent-magnet synchronous motor with a 2.37:1 reduction built in. A chain with 14 and 29 teeth drives the rear axle.",
            de: "Der QS165 V3 ist ein luftgekühlter Permanentmagnet-Synchronmotor mit eingebautem Reduktionsgetriebe 2,37:1. Eine Kette mit 14 und 29 Zähnen treibt die Hinterachse an.",
          },
        },
        {
          title: { en: "Designed for 50 kW, raised step by step", de: "Ausgelegt auf 50 kW, Schritt für Schritt erhöht" },
          body: {
            en: "Battery, cables and fuses are sized for 50 kW peak. The maker rates the motor at 20 kW peak at 72 V, so the limits rise in steps, with a temperature check in the logs after each.",
            de: "Akku, Leitungen und Sicherungen sind auf 50 kW Spitze ausgelegt. Der Hersteller gibt den Motor mit 20 kW Spitze bei 72 V an, deshalb steigen die Grenzen in Stufen, jeweils mit Blick auf die Temperaturen im Log.",
          },
        },
        {
          title: { en: "First choice of controller", de: "Erste Wahl beim Controller" },
          body: {
            en: "The concept used a Fardriver ND961800 with field-oriented control, up to 800 A battery current and 1800 A phase current.",
            de: "Im Konzept war ein Fardriver ND961800 mit feldorientierter Regelung vorgesehen, bis 800 A Akkustrom und 1800 A Phasenstrom.",
          },
        },
      ],
      figures: [
        { caption: { en: "QS165 V3 motor", de: "QS165-V3-Motor" }, src: "/images/drivetrain/motor.png" },
        { caption: { en: "AMORGE 96 V custom battery", de: "AMORGE 96-V-Akku" }, src: "/images/drivetrain/battery.png" },
        {
          caption: { en: "VESC Maxim+ 120, the motor controller in the kart", de: "VESC Maxim+ 120, der Motorcontroller im Kart" },
          src: "/images/drivetrain/vesc-maxim.jpg",
        },
      ],
    },
    build: {
      status: "done",
      steps: [
        {
          title: { en: "Switch to a VESC controller", de: "Wechsel auf einen VESC-Controller" },
          body: {
            en: "The Fardriver drew overcurrent several times without a clear cause, which damaged the battery management system. I replaced it with a VESC Maxim+ 120 V. It talks CAN and runs scripts, the basis for the safety controller and the drive modes.",
            de: "Der Fardriver zog mehrmals ohne erkennbaren Grund Überstrom, dabei wurde das Batteriemanagement beschädigt. Ersetzt durch einen VESC Maxim+ 120 V: Er spricht CAN und führt Skripte aus, die Basis für Sicherheitssteuerung und Fahrmodi.",
          },
        },
        {
          title: { en: "Measure the motor", de: "Motor einmessen" },
          date: "2026-11-21",
          body: {
            en: "Motor parameters measured with the VESC Tool: 1.9 mΩ, 18.4 µH, Hall sensors detected. Throttle calibrated.",
            de: "Motorparameter mit dem VESC Tool gemessen: 1,9 mΩ, 18,4 µH, Hall-Sensoren erkannt. Gas kalibriert.",
          },
        },
        {
          title: { en: "Raise the power in steps", de: "Leistung in Stufen erhöhen" },
          date: "2026-11-27",
          body: {
            en: "Measured on test drives: up to 19.3 kW, 411 A motor current and 52 km/h on GPS, with the controller at 46 °C at most.",
            de: "Gemessen bei Testfahrten: bis 19,3 kW, 411 A Motorstrom und 52 km/h laut GPS, der Controller blieb unter 46 °C.",
          },
        },
      ],
      figures: [
        { caption: { en: "Motor test-fitted on the floor rails", de: "Motor zur Probe auf den Bodenrohren" }, src: "/images/drivetrain/motor-test-fit.jpg" },
        { caption: { en: "Motor in the tacked frame", de: "Motor im gehefteten Rahmen" }, src: "/images/drivetrain/motor-in-frame.jpg" },
        { caption: { en: "Motor and controller in the finished frame", de: "Motor und Controller im fertigen Rahmen" }, src: "/images/drivetrain/motor-finished.jpg" },
        { caption: { en: "Frame with motor and high-voltage cables", de: "Rahmen mit Motor und Hochvoltkabeln" }, src: "/images/drivetrain/motor-frame-workshop.jpg" },
        { caption: { en: "Working on the battery with insulating gloves", de: "Arbeit am Akku mit Isolierhandschuhen" }, src: "/images/drivetrain/battery-work.jpg" },
      ],
    },
    hotspot: [0.15, 0.23, -0.12],
    modelNodes: ["QS165 V3 60H"],
    circuits: true,
  },

  {
    slug: "control-system",
    plain: { en: "My own electronics that switch the battery on safely.", de: "Eigene Elektronik, die den Akku sicher zuschaltet." },
    tilePhoto: "/images/control-system/electronics-box.jpg",
    pos: 8,
    name: { en: "Safety control", de: "Sicherheitssteuerung" },
    summary: {
      en: "The electronics that switch 96 volts on safely, watch for faults and decide when the throttle may work.",
      de: "Die Elektronik, die 96 Volt sicher zuschaltet, Fehler überwacht und entscheidet, wann das Gas wirken darf.",
    },
    keyDetail: {
      en: "ESP32 safety controller, precharge, CAN, drive modes",
      de: "ESP32-Sicherheitssteuerung, Vorladung, CAN, Fahrmodi",
    },
    highlights: [
      { value: same("10 ms"), label: { en: "Safety check cycle", de: "Takt der Sicherheitsprüfung" } },
      { value: same("53"), label: { en: "Fault scenarios simulated", de: "Fehlerszenarien simuliert" } },
    ],
    specs: [
      {
        label: { en: "Safety controller", de: "Sicherheitssteuerung" },
        value: same("ESP32-S3 (Waveshare 8DI-8RO)"),
      },
      {
        label: { en: "Contactors", de: "Schütze" },
        value: { en: "TE EV200, plus precharge relay", de: "TE EV200, dazu Vorladerelais" },
      },
      {
        label: { en: "Main fuse", de: "Hauptsicherung" },
        value: same("Eaton AMH 500 A"),
      },
      {
        label: { en: "Current sensor", de: "Stromsensor" },
        value: same("LEM DHAB S/137"),
      },
      {
        label: { en: "Software", de: "Software" },
        value: {
          en: "C++ on the ESP32, Lisp on the VESC",
          de: "C++ auf dem ESP32, Lisp auf dem VESC",
        },
      },
    ],
    skills: [
      { en: "Embedded C++", de: "Embedded C++" },
      { en: "CAN bus", de: "CAN-Bus" },
      { en: "Safety concepts", de: "Sicherheitskonzepte" },
      { en: "Test and validation", de: "Test und Validierung" },
      { en: "Log analysis", de: "Log-Analyse" },
      { en: "AI-assisted development", de: "KI-gestützte Entwicklung" },
    ],
    concept: {
      status: "done",
      decisions: [
        {
          title: { en: "High voltage switched on in the right order", de: "Hochvolt in der richtigen Reihenfolge" },
          body: {
            en: "The ESP32 closes the contactors in order: negative side, then precharge through a resistor until the controller's capacitors are charged, then the main contactor. This prevents an inrush current that would weld the contacts.",
            de: "Der ESP32 schließt die Schütze der Reihe nach: Minus-Seite, dann Vorladung über einen Widerstand, bis die Kondensatoren im Controller geladen sind, dann das Hauptschütz. Das verhindert einen Einschaltstrom, der die Kontakte verschweißen würde.",
          },
        },
        {
          title: { en: "Faults are caught before they matter", de: "Fehler werden erkannt, bevor sie schaden" },
          body: {
            en: "Before every start it checks that no contactor is welded shut. While driving it checks emergency stop, CAN, voltage and current every 10 ms. Over 700 A for 2 s or 900 A for 0.1 s, the contactors open.",
            de: "Vor jedem Start prüft er, ob ein Schütz verklebt ist. Im Betrieb prüft er alle 10 ms Not-Aus, CAN, Spannung und Strom. Über 700 A für 2 s oder 900 A für 0,1 s öffnen die Schütze.",
          },
        },
        {
          title: { en: "No heartbeat, no throttle", de: "Ohne Herzschlag kein Gas" },
          body: {
            en: "The ESP32 sends a heartbeat over CAN every 10 ms. A script on the motor controller releases the throttle only if the heartbeat is fresh and fault-free and the throttle was let go once. If the ESP32 crashes, the kart can't accelerate.",
            de: "Der ESP32 sendet alle 10 ms einen Heartbeat über CAN. Ein Skript im Motorcontroller gibt das Gas nur frei, wenn der Heartbeat aktuell und fehlerfrei ist und das Gas einmal losgelassen wurde. Stürzt der ESP32 ab, beschleunigt das Kart nicht.",
          },
        },
        {
          title: { en: "Three drive modes, one for kids", de: "Drei Fahrmodi, einer für Kinder" },
          body: {
            en: "A switch on the electronics box selects Kids (125 A, 25 km/h), Normal (200 A, 45 km/h) or Sport. Reverse is limited to 100 A and 6 km/h in every mode. A broken wire falls back to Kids.",
            de: "Ein Schalter auf der Elektronikbox wählt Kinder (125 A, 25 km/h), Normal (200 A, 45 km/h) oder Sport. Rückwärts ist in jedem Modus auf 100 A und 6 km/h begrenzt. Ein Kabelbruch schaltet auf Kinder.",
          },
        },
        {
          title: { en: "Two electrical worlds, kept apart", de: "Zwei Stromkreise, sauber getrennt" },
          body: {
            en: "12 V side and high-voltage side meet at three insulated points only: contactor coils, current sensor and CAN. Every plug is a sealed Superseal connector.",
            de: "12-V-Seite und Hochvolt-Seite treffen sich nur an drei isolierten Stellen: Schützspulen, Stromsensor und CAN. Alle Stecker sind dichte Superseal-Stecker.",
          },
        },
        {
          title: { en: "Tested before it touched the battery", de: "Getestet, bevor der Akku dran war" },
          body: {
            en: "53 start and fault scenarios simulated on the PC, a test mode for typed-in voltages and currents, and a second ESP32 standing in for the motor controller on the bench.",
            de: "53 Start- und Fehlerszenarien am PC simuliert, ein Testmodus für eingetippte Spannungen und Ströme und ein zweiter ESP32, der auf dem Prüfstand den Motorcontroller ersetzt.",
          },
        },
      ],
      figures: [
        {
          caption: {
            en: "How it fits together: the safety controller on the 12 V side closes the three contactors through its relays, the emergency stop cuts their power, the current sensor reports back, and the motor controller only accepts throttle while the CAN heartbeat arrives.",
            de: "So hängt alles zusammen: Die Sicherheitssteuerung auf der 12-V-Seite schließt über ihre Relais die drei Schütze, der Not-Aus nimmt ihnen den Strom, der Stromsensor meldet zurück, und der Motorcontroller nimmt nur Gas an, solange der CAN-Herzschlag ankommt.",
          },
          srcByLang: { en: "/images/diagrams/safety-en.png", de: "/images/diagrams/safety-de.png" },
          wide: true,
        },
        { caption: { en: "Electronics box with contactors, main fuse and relay board", de: "Elektronikbox mit Schützen, Hauptsicherung und Relaisplatine" }, src: "/images/control-system/electronics-box.jpg" },
      ],
    },
    build: {
      status: "done",
      steps: [
        {
          title: { en: "First bench test", de: "Erster Tischtest" },
          date: "2026-11-09",
          body: {
            en: "Controller board, relays, emergency stop and current sensor on the bench, without high voltage.",
            de: "Steuerplatine, Relais, Not-Aus und Stromsensor auf dem Tisch, noch ohne Hochvolt.",
          },
        },
        {
          title: { en: "Fix a sensor offset", de: "Sensorversatz beheben" },
          date: "2026-11-13",
          body: {
            en: "With the relays on, the sensor read −0.9 A at zero current because its 5 V supply sagged. The firmware now measures the supply and corrects the zero point.",
            de: "Mit eingeschalteten Relais zeigte der Sensor −0,9 A ohne Strom, weil seine 5-V-Versorgung einbrach. Die Firmware misst jetzt die Versorgung und korrigiert den Nullpunkt.",
          },
        },
        {
          title: { en: "Contactors on the bench", de: "Schütze auf dem Tisch" },
          date: "2026-11-15",
          body: {
            en: "The real contactors switched by the firmware, the full precharge sequence run end to end.",
            de: "Die echten Schütze von der Firmware geschaltet, der komplette Vorladeablauf durchgespielt.",
          },
        },
        {
          title: { en: "Motor controller on a lab supply", de: "Motorcontroller am Labornetzteil" },
          date: "2026-11-18",
          body: {
            en: "Measured that the controller needs 7.5 s to boot, not 1.5 s as assumed, and adapted the start sequence to it.",
            de: "Gemessen, dass der Controller 7,5 s zum Hochfahren braucht statt der angenommenen 1,5 s, und den Startablauf angepasst.",
          },
        },
        {
          title: { en: "First start on the battery", de: "Erster Start am Akku" },
          date: "2026-11-21",
          body: {
            en: "Precharge in 7.8 s, then the main contactor closed with a jump of only 1.6 V.",
            de: "Vorladung in 7,8 s, danach schloss das Hauptschütz mit einem Sprung von nur 1,6 V.",
          },
        },
        {
          title: { en: "First test drives", de: "Erste Testfahrten" },
          date: "2026-11-23",
          body: {
            en: "The logs showed short cut-outs from the controller's overcurrent protection. Cause found in the settings, limits retuned. Drive modes and reverse tested on 24 and 27 November.",
            de: "Die Logs zeigten kurze Aussetzer durch den Überstromschutz des Controllers. Ursache in den Einstellungen gefunden, Grenzen angepasst. Fahrmodi und Rückwärtsgang am 24. und 27. November getestet.",
          },
        },
      ],
      figures: [
        { caption: { en: "Crimping the Superseal connectors", de: "Crimpen der Superseal-Stecker" }, src: "/images/control-system/crimping.jpg" },
        { caption: { en: "Electronics plate and high-voltage wiring in the kart", de: "Elektronikplatte und Hochvolt-Verkabelung im Kart" }, src: "/images/control-system/electronics-plate.jpg" },
        { caption: { en: "Final assembly on the workbench", de: "Endmontage auf dem Werktisch" }, src: "/images/control-system/assembly-table.jpg" },
      ],
    },
    hotspot: [-0.46, 0.33, 0.16],
    modelNodes: ["Electronics mount"],
  },
];

export const getComponent = (slug: string) => components.find((c) => c.slug === slug);
