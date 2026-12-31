// "Problems solved" on the home page.
import type { L } from "@/i18n/config";


export const problems: { title: L; problem: L; solution: L; icon: "bolt" | "wrench" | "sensor" | "pulse" }[] = [
  {
    icon: "bolt",
    title: { en: "Controller drawing overcurrent", de: "Controller zieht Überstrom", fr: "Le contrôleur tire trop de courant" },
    problem: {
      en: "The planned Fardriver controller drew overcurrent several times without a clear cause. One of these events damaged the battery management system.",
      de: "Der geplante Fardriver-Controller hat mehrmals ohne erkennbaren Grund Überstrom gezogen. Dabei wurde das Batteriemanagement beschädigt.",
      fr: "Le contrôleur Fardriver prévu a provoqué plusieurs surintensités sans cause apparente. L’une d’elles a endommagé le système de gestion de batterie.",
    },
    solution: {
      en: "Switched to a VESC controller and built my own ESP32 safety controller that measures the battery current and opens the contactors at 700 A for 2 s or 900 A for 0.1 s.",
      de: "Wechsel auf einen VESC-Controller und eine eigene ESP32-Sicherheitssteuerung. Sie misst den Akkustrom und öffnet die Schütze bei 700 A für 2 s oder 900 A für 0,1 s.",
      fr: "Passage à un contrôleur VESC et construction de mon propre contrôleur de sécurité ESP32. Il mesure le courant de batterie et ouvre les contacteurs à 700 A pendant 2 s ou 900 A pendant 0,1 s.",
    },
  },
  {
    icon: "wrench",
    title: { en: "Steering column mounts gave way", de: "Lenksäulenaufnahmen geben nach", fr: "Les supports de colonne ont cédé" },
    problem: {
      en: "The 3D-printed column mounts with a built-in breaking point didn't hold up to the real steering forces.",
      de: "Die 3D-gedruckten Lenksäulenaufnahmen mit Sollbruchstelle haben den echten Lenkkräften nicht standgehalten.",
      fr: "Les supports de colonne imprimés en 3D, avec point de rupture prévu, n’ont pas résisté aux efforts réels de direction.",
    },
    solution: {
      en: "Redesigned the mount: rigid and welded to the frame.",
      de: "Aufnahme neu konstruiert, jetzt starr mit dem Rahmen verschweißt.",
      fr: "Support redessiné : rigide et soudé au châssis.",
    },
  },
  {
    icon: "sensor",
    title: { en: "Current sensor showing phantom current", de: "Stromsensor zeigt Strom, der nicht fließt", fr: "Le capteur affiche un courant fantôme" },
    problem: {
      en: "On the bench the sensor read −0.9 A with nothing connected as soon as the relays switched. The precharge would have finished too early.",
      de: "Auf dem Prüftisch zeigte der Sensor −0,9 A ohne Last, sobald die Relais schalteten. Die Vorladung wäre zu früh beendet worden.",
      fr: "Sur le banc, le capteur affichait −0,9 A sans rien de branché dès que les relais commutaient. La précharge se serait terminée trop tôt.",
    },
    solution: {
      en: "Found the cause: the sensor's 5 V supply sagged with the relays. The firmware now measures the supply and corrects the zero point.",
      de: "Ursache gefunden: Die 5-V-Versorgung des Sensors brach mit den Relais ein. Die Firmware misst jetzt die Versorgung und korrigiert den Nullpunkt.",
      fr: "Cause trouvée : l’alimentation 5 V du capteur chutait avec les relais. Le programme mesure maintenant l’alimentation et corrige le zéro.",
    },
  },
  {
    icon: "pulse",
    title: { en: "Short cut-outs while driving", de: "Kurze Aussetzer beim Fahren", fr: "De brèves coupures en roulant" },
    problem: {
      en: "On the first test drives the motor cut out for half a second under high load.",
      de: "Bei den ersten Testfahrten setzte der Motor unter hoher Last für eine halbe Sekunde aus.",
      fr: "Lors des premiers essais, le moteur se coupait une demi-seconde sous forte charge.",
    },
    solution: {
      en: "Found in the data log: the motor current briefly overshot the limit because the current control in the controller was too slow. Control and limits retuned, and the drive with 37 kW ran without a cut-out.",
      de: "Im Datenlog gefunden: Der Motorstrom schoss kurz über die Grenze, weil die Stromregelung im Controller zu langsam war. Regelung und Grenzen angepasst, die Fahrt mit 37 kW lief ohne Aussetzer.",
      fr: "Trouvé dans le journal : le courant moteur dépassait brièvement la limite, car la régulation du contrôleur était trop lente. Régulation et limites ajustées, et l’essai à 37 kW s’est déroulé sans coupure.",
    },
  },
];
