// Short explanations of technical terms. On the site the first mention of a term in a
// paragraph gets a dotted underline; hovering or tapping it shows the explanation.
// `match` lists the exact spellings to look for (all languages, case-sensitive).
import type { L } from "@/i18n/config";

export const glossary: { match: string[]; text: L }[] = [
  {
    match: ["Pro-squat", "pro-squat", "Pro-Squat"],
    text: {
      en: "Suspension geometry that pushes the rear down when accelerating instead of letting it lift, for more grip.",
      de: "Fahrwerksgeometrie, die das Heck beim Beschleunigen nach unten drückt statt es anzuheben, für mehr Grip.",
      fr: "Géométrie de suspension qui plaque l’arrière au sol à l’accélération au lieu de le laisser se lever, pour plus d’adhérence.",
    },
  },
  {
    match: ["Ackermann"],
    text: {
      en: "In a corner the inner front wheel turns more than the outer one, because it drives a tighter circle.",
      de: "In der Kurve schlägt das innere Vorderrad stärker ein als das äußere, weil es einen engeren Kreis fährt.",
      fr: "En virage, la roue avant intérieure braque plus que la roue extérieure, car elle décrit un cercle plus serré.",
    },
  },
  {
    match: ["motion ratio", "motion ratios", "Übersetzungsverhältnis (Motion Ratio)", "Motion Ratio"],
    text: {
      en: "How far the shock moves compared to the wheel. It decides how stiff the springs feel at the wheel.",
      de: "Wie weit sich der Dämpfer im Verhältnis zum Rad bewegt. Davon hängt ab, wie hart die Feder am Rad wirkt.",
      fr: "Le déplacement de l’amortisseur par rapport à celui de la roue. Il détermine la fermeté du ressort ressentie à la roue.",
    },
  },
  {
    match: ["wheel rate", "raideur à la roue", "Radrate"],
    text: {
      en: "The spring stiffness as the wheel actually feels it, after the lever effect of the wishbone.",
      de: "Die Federhärte, die am Rad tatsächlich ankommt, nach der Hebelwirkung des Querlenkers.",
      fr: "La raideur du ressort telle que la roue la ressent, après l’effet de levier du triangle.",
    },
  },
  {
    match: ["scrub radius", "déport au sol", "Lenkrollradius"],
    text: {
      en: "Distance on the ground between the tyre contact patch and the steering axis. Small means braking doesn't pull at the steering.",
      de: "Abstand am Boden zwischen Reifenaufstand und Lenkachse. Klein heißt: Bremsen zerrt nicht an der Lenkung.",
      fr: "Distance au sol entre le contact du pneu et l’axe de pivot. Petite, elle évite que le freinage tire dans la direction.",
    },
  },
  {
    match: ["kingpin inclination", "inclinaison du pivot", "Spreizung"],
    text: {
      en: "Inward tilt of the steering axis. Together with trail it makes the steering return to centre by itself.",
      de: "Neigung der Lenkachse nach innen. Zusammen mit dem Nachlauf stellt sich die Lenkung von selbst zurück.",
      fr: "Inclinaison de l’axe de pivot vers l’intérieur. Avec la chasse, elle ramène la direction au centre.",
    },
  },
  {
    match: ["mechanical trail", "chasse au sol", "Nachlaufstrecke"],
    text: {
      en: "The tyre runs slightly behind the steering axis, like a shopping-trolley wheel. That keeps the kart running straight.",
      de: "Der Reifen läuft etwas hinter der Lenkachse, wie ein Einkaufswagenrad. Das hält das Kart in der Spur.",
      fr: "Le pneu roule un peu en arrière de l’axe de pivot, comme une roue de chariot. Cela garde le kart en ligne droite.",
    },
  },
  {
    match: ["bump steer", "Bump-Steer", "Bump Steer"],
    text: {
      en: "When a wheel steers by itself as it moves up and down over bumps. Unwanted, so the geometry is tuned to avoid it.",
      de: "Wenn ein Rad beim Ein- und Ausfedern von selbst mitlenkt. Unerwünscht, deshalb ist die Geometrie darauf abgestimmt.",
      fr: "Quand une roue braque d’elle-même sur les bosses. C’est indésirable, la géométrie est donc réglée pour l’éviter.",
    },
  },
  {
    match: ["wishbones", "Double triangulation", "triangles", "triangle", "Triangles", "wishbone", "Querlenker"],
    text: {
      en: "A triangular arm that connects the wheel to the frame and guides it up and down.",
      de: "Ein dreieckiger Arm, der das Rad mit dem Rahmen verbindet und beim Federn führt.",
      fr: "Un bras triangulaire qui relie la roue au châssis et la guide dans son débattement.",
    },
  },
  {
    match: ["spherical joints", "rotules", "Rotules", "Uniball"],
    text: {
      en: "Ball joints that can swivel in all directions without any play, used in race cars.",
      de: "Kugelgelenke, die in alle Richtungen schwenken und kein Spiel haben, wie im Rennsport.",
      fr: "Des articulations à bille qui pivotent dans toutes les directions sans jeu, comme en compétition.",
    },
  },
  {
    match: ["TPU"],
    text: {
      en: "A rubber-like, flexible plastic that can be 3D-printed. Good for bushings that damp vibration.",
      de: "Ein gummiartiger, flexibler Kunststoff, der sich 3D-drucken lässt. Gut für Lager, die Vibrationen dämpfen.",
      fr: "Un plastique souple, proche du caoutchouc, imprimable en 3D. Idéal pour des bagues qui amortissent les vibrations.",
    },
  },
  {
    match: ["Shore 95A"],
    text: {
      en: "A hardness scale for rubber. 95A is firm, roughly like a skateboard wheel.",
      de: "Eine Härteskala für Gummi. 95A ist fest, etwa wie eine Skateboardrolle.",
      fr: "Une échelle de dureté du caoutchouc. 95A est ferme, à peu près comme une roue de skateboard.",
    },
  },
  {
    match: ["finite element analysis", "éléments finis", "Finite-Elemente-Methode", "FEM"],
    text: {
      en: "A computer simulation that splits a part into tiny pieces to calculate where it bends and how strong it is.",
      de: "Eine Computersimulation, die ein Bauteil in winzige Stücke zerlegt, um zu berechnen, wo es sich verformt und wie stabil es ist.",
      fr: "Une simulation qui découpe une pièce en tout petits éléments pour calculer où elle se déforme et sa résistance.",
    },
  },
  {
    match: ["precharge", "précharge", "Vorladezweig", "Vorladung"],
    text: {
      en: "Slowly charging the controller's capacitors through a resistor before switching on the full 96 V. Avoids a damaging spark.",
      de: "Die Kondensatoren im Controller erst langsam über einen Widerstand laden, bevor die vollen 96 V zugeschaltet werden. Verhindert einen schädlichen Funken.",
      fr: "Charger lentement les condensateurs du contrôleur à travers une résistance avant de connecter les 96 V. Évite une étincelle destructrice.",
    },
  },
  {
    match: ["contactors", "contacteurs", "contacteur", "contactor", "Schütze", "Schütz"],
    text: {
      en: "Heavy-duty electrical switches, operated by a small coil, that connect or cut the high-voltage battery.",
      de: "Starke elektrische Schalter, über eine kleine Spule betätigt, die den Hochvolt-Akku zu- oder abschalten.",
      fr: "De gros interrupteurs électriques, actionnés par une petite bobine, qui connectent ou coupent la batterie haute tension.",
    },
  },
  {
    match: ["CAN"],
    text: {
      en: "The data bus used in cars. Here the safety controller and the motor controller talk over it.",
      de: "Der Datenbus aus dem Auto. Hier unterhalten sich Sicherheitssteuerung und Motorcontroller darüber.",
      fr: "Le bus de données utilisé dans l’automobile. Ici, le contrôleur de sécurité et le contrôleur moteur s’en servent pour communiquer.",
    },
  },
  {
    match: ["heartbeat", "signal de vie", "Heartbeat"],
    text: {
      en: "A short 'I'm OK' message sent every 10 ms. If it stops, the throttle is blocked.",
      de: "Eine kurze „Alles ok“-Nachricht alle 10 ms. Bleibt sie aus, wird das Gas gesperrt.",
      fr: "Un court message « tout va bien » envoyé toutes les 10 ms. S’il s’arrête, les gaz sont bloqués.",
    },
  },
  {
    match: ["permanent-magnet synchronous motor", "moteur synchrone à aimants permanents", "Permanentmagnet-Synchronmotor"],
    text: {
      en: "An efficient electric motor type with magnets in the rotor, as used in most electric cars.",
      de: "Ein effizienter Elektromotor mit Magneten im Läufer, wie in den meisten Elektroautos.",
      fr: "Un moteur électrique efficace avec des aimants dans le rotor, comme dans la plupart des voitures électriques.",
    },
  },
  {
    match: ["field-oriented control", "commande vectorielle", "feldorientierter Regelung"],
    text: {
      en: "A control method that drives the motor smoothly and efficiently by steering the magnetic field precisely.",
      de: "Ein Regelverfahren, das den Motor durch genaues Führen des Magnetfelds ruhig und effizient antreibt.",
      fr: "Une méthode de commande qui pilote précisément le champ magnétique pour un moteur souple et efficace.",
    },
  },
  {
    match: ["UHMW"],
    text: {
      en: "Ultra-high-molecular-weight polyethylene: an extremely slippery, wear-resistant plastic.",
      de: "Ultrahochmolekulares Polyethylen: ein sehr gleitfähiger, verschleißfester Kunststoff.",
      fr: "Polyéthylène à ultra-haut poids moléculaire : un plastique très glissant et résistant à l’usure.",
    },
  },
  {
    match: ["H7"],
    text: {
      en: "A standard tolerance for holes, so a bearing sits exactly as tight as it should.",
      de: "Eine genormte Toleranz für Bohrungen, damit ein Lager genau so fest sitzt wie vorgesehen.",
      fr: "Une tolérance normalisée pour les alésages, afin qu’un roulement soit serré exactement comme il faut.",
    },
  },
  {
    match: ["battery management system", "système de gestion de batterie", "Batteriemanagement", "BMS"],
    text: {
      en: "Battery management system: the electronics inside the battery that watch every cell's voltage and temperature and log them.",
      de: "Batteriemanagementsystem: die Elektronik im Akku, die Spannung und Temperatur jeder Zelle überwacht und aufzeichnet.",
      fr: "Système de gestion de batterie : l’électronique qui surveille et enregistre la tension et la température de chaque cellule.",
    },
  },
  {
    match: ["swingarm", "bras oscillant", "Schwinge"],
    text: {
      en: "A pivoting arm that holds the rear axle and lets it move up and down, like on a motorbike.",
      de: "Ein schwenkbarer Arm, der die Hinterachse hält und federn lässt, wie beim Motorrad.",
      fr: "Un bras pivotant qui porte l’essieu arrière et lui permet de débattre, comme sur une moto.",
    },
  },
  {
    match: ["Torsional stiffness", "Torsionssteifigkeit"],
    text: {
      en: "How much the frame resists twisting. A stiff frame lets the suspension do its job.",
      de: "Wie stark sich der Rahmen gegen Verdrehen wehrt. Ein steifer Rahmen lässt die Federung arbeiten.",
      fr: "La résistance du châssis à la torsion. Un châssis rigide laisse travailler la suspension.",
    },
  },
];
