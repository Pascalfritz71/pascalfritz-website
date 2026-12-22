// Short explanations of technical terms. On the site the first mention of a term in a
// paragraph gets a dotted underline; hovering or tapping it shows the explanation.
// `match` lists the exact spellings to look for (English and German, case-sensitive).
import type { L } from "@/i18n/config";

export const glossary: { match: string[]; text: L }[] = [
  {
    match: ["Pro-squat", "pro-squat", "Pro-Squat"],
    text: {
      en: "Suspension geometry that pushes the rear down when accelerating instead of letting it lift, for more grip.",
      de: "Fahrwerksgeometrie, die das Heck beim Beschleunigen nach unten drückt statt es anzuheben, für mehr Grip.",
    },
  },
  {
    match: ["Ackermann"],
    text: {
      en: "In a corner the inner front wheel turns more than the outer one, because it drives a tighter circle.",
      de: "In der Kurve schlägt das innere Vorderrad stärker ein als das äußere, weil es einen engeren Kreis fährt.",
    },
  },
  {
    match: ["motion ratio", "Übersetzungsverhältnis (Motion Ratio)", "Motion Ratio"],
    text: {
      en: "How far the shock moves compared to the wheel. It decides how stiff the springs feel at the wheel.",
      de: "Wie weit sich der Dämpfer im Verhältnis zum Rad bewegt. Davon hängt ab, wie hart die Feder am Rad wirkt.",
    },
  },
  {
    match: ["wheel rate", "Radrate"],
    text: {
      en: "The spring stiffness as the wheel actually feels it, after the lever effect of the wishbone.",
      de: "Die Federhärte, die am Rad tatsächlich ankommt, nach der Hebelwirkung des Querlenkers.",
    },
  },
  {
    match: ["scrub radius", "Lenkrollradius"],
    text: {
      en: "Distance on the ground between the tyre contact patch and the steering axis. Small means braking doesn't pull at the steering.",
      de: "Abstand am Boden zwischen Reifenaufstand und Lenkachse. Klein heißt: Bremsen zerrt nicht an der Lenkung.",
    },
  },
  {
    match: ["kingpin inclination", "Spreizung"],
    text: {
      en: "Inward tilt of the steering axis. Together with trail it makes the steering return to centre by itself.",
      de: "Neigung der Lenkachse nach innen. Zusammen mit dem Nachlauf stellt sich die Lenkung von selbst zurück.",
    },
  },
  {
    match: ["mechanical trail", "Nachlaufstrecke"],
    text: {
      en: "The tyre runs slightly behind the steering axis, like a shopping-trolley wheel. That keeps the kart running straight.",
      de: "Der Reifen läuft etwas hinter der Lenkachse, wie ein Einkaufswagenrad. Das hält das Kart in der Spur.",
    },
  },
  {
    match: ["bump steer", "Bump-Steer", "Bump Steer"],
    text: {
      en: "When a wheel steers by itself as it moves up and down over bumps. Unwanted, so the geometry is tuned to avoid it.",
      de: "Wenn ein Rad beim Ein- und Ausfedern von selbst mitlenkt. Unerwünscht, deshalb ist die Geometrie darauf abgestimmt.",
    },
  },
  {
    match: ["wishbones", "wishbone", "Querlenker"],
    text: {
      en: "A triangular arm that connects the wheel to the frame and guides it up and down.",
      de: "Ein dreieckiger Arm, der das Rad mit dem Rahmen verbindet und beim Federn führt.",
    },
  },
  {
    match: ["spherical joints", "Uniball"],
    text: {
      en: "Ball joints that can swivel in all directions without any play, used in race cars.",
      de: "Kugelgelenke, die in alle Richtungen schwenken und kein Spiel haben, wie im Rennsport.",
    },
  },
  {
    match: ["TPU"],
    text: {
      en: "A rubber-like, flexible plastic that can be 3D-printed. Good for bushings that damp vibration.",
      de: "Ein gummiartiger, flexibler Kunststoff, der sich 3D-drucken lässt. Gut für Lager, die Vibrationen dämpfen.",
    },
  },
  {
    match: ["Shore 95A"],
    text: {
      en: "A hardness scale for rubber. 95A is firm, roughly like a skateboard wheel.",
      de: "Eine Härteskala für Gummi. 95A ist fest, etwa wie eine Skateboardrolle.",
    },
  },
  {
    match: ["finite element analysis", "Finite-Elemente-Methode", "FEM"],
    text: {
      en: "A computer simulation that splits a part into tiny pieces to calculate where it bends and how strong it is.",
      de: "Eine Computersimulation, die ein Bauteil in winzige Stücke zerlegt, um zu berechnen, wo es sich verformt und wie stabil es ist.",
    },
  },
  {
    match: ["precharge", "Vorladezweig", "Vorladung"],
    text: {
      en: "Slowly charging the controller's capacitors through a resistor before switching on the full 96 V. Avoids a damaging spark.",
      de: "Die Kondensatoren im Controller erst langsam über einen Widerstand laden, bevor die vollen 96 V zugeschaltet werden. Verhindert einen schädlichen Funken.",
    },
  },
  {
    match: ["contactors", "contactor", "Schütze", "Schütz"],
    text: {
      en: "Heavy-duty electrical switches, operated by a small coil, that connect or cut the high-voltage battery.",
      de: "Starke elektrische Schalter, über eine kleine Spule betätigt, die den Hochvolt-Akku zu- oder abschalten.",
    },
  },
  {
    match: ["CAN"],
    text: {
      en: "The data bus used in cars. Here the safety controller and the motor controller talk over it.",
      de: "Der Datenbus aus dem Auto. Hier unterhalten sich Sicherheitssteuerung und Motorcontroller darüber.",
    },
  },
  {
    match: ["heartbeat", "Heartbeat"],
    text: {
      en: "A short 'I'm OK' message sent every 10 ms. If it stops, the throttle is blocked.",
      de: "Eine kurze „Alles ok“-Nachricht alle 10 ms. Bleibt sie aus, wird das Gas gesperrt.",
    },
  },
  {
    match: ["permanent-magnet synchronous motor", "Permanentmagnet-Synchronmotor"],
    text: {
      en: "An efficient electric motor type with magnets in the rotor, as used in most electric cars.",
      de: "Ein effizienter Elektromotor mit Magneten im Läufer, wie in den meisten Elektroautos.",
    },
  },
  {
    match: ["field-oriented control", "feldorientierter Regelung"],
    text: {
      en: "A control method that drives the motor smoothly and efficiently by steering the magnetic field precisely.",
      de: "Ein Regelverfahren, das den Motor durch genaues Führen des Magnetfelds ruhig und effizient antreibt.",
    },
  },
  {
    match: ["UHMW"],
    text: {
      en: "Ultra-high-molecular-weight polyethylene: an extremely slippery, wear-resistant plastic.",
      de: "Ultrahochmolekulares Polyethylen: ein sehr gleitfähiger, verschleißfester Kunststoff.",
    },
  },
  {
    match: ["H7"],
    text: {
      en: "A standard tolerance for holes, so a bearing sits exactly as tight as it should.",
      de: "Eine genormte Toleranz für Bohrungen, damit ein Lager genau so fest sitzt wie vorgesehen.",
    },
  },
  {
    match: ["battery management system", "Batteriemanagement", "BMS"],
    text: {
      en: "Battery management system: the electronics inside the battery that watch every cell's voltage and temperature and log them.",
      de: "Batteriemanagementsystem: die Elektronik im Akku, die Spannung und Temperatur jeder Zelle überwacht und aufzeichnet.",
    },
  },
  {
    match: ["swingarm", "Schwinge"],
    text: {
      en: "A pivoting arm that holds the rear axle and lets it move up and down, like on a motorbike.",
      de: "Ein schwenkbarer Arm, der die Hinterachse hält und federn lässt, wie beim Motorrad.",
    },
  },
  {
    match: ["Torsional stiffness", "Torsionssteifigkeit"],
    text: {
      en: "How much the frame resists twisting. A stiff frame lets the suspension do its job.",
      de: "Wie stark sich der Rahmen gegen Verdrehen wehrt. Ein steifer Rahmen lässt die Federung arbeiten.",
    },
  },
];
