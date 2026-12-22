// "Problems solved" on the home page.
import type { L } from "@/i18n/config";


export const problems: { title: L; problem: L; solution: L; icon: "bolt" | "wrench" | "sensor" | "pulse" }[] = [
  {
    icon: "bolt",
    title: { en: "Controller drawing overcurrent", de: "Controller zieht Überstrom" },
    problem: {
      en: "The planned Fardriver controller drew overcurrent several times without a clear cause. One of these events damaged the battery management system.",
      de: "Der geplante Fardriver-Controller hat mehrmals ohne erkennbaren Grund Überstrom gezogen. Dabei wurde das Batteriemanagement beschädigt.",
    },
    solution: {
      en: "Switched to a VESC controller and built my own ESP32 safety controller that measures the battery current and opens the contactors at 700 A for 2 s or 900 A for 0.1 s.",
      de: "Wechsel auf einen VESC-Controller und eine eigene ESP32-Sicherheitssteuerung. Sie misst den Akkustrom und öffnet die Schütze bei 700 A für 2 s oder 900 A für 0,1 s.",
    },
  },
  {
    icon: "wrench",
    title: { en: "Steering column mounts gave way", de: "Lenksäulenaufnahmen geben nach" },
    problem: {
      en: "The 3D-printed column mounts with a built-in breaking point didn't hold up to the real steering forces.",
      de: "Die 3D-gedruckten Lenksäulenaufnahmen mit Sollbruchstelle haben den echten Lenkkräften nicht standgehalten.",
    },
    solution: {
      en: "Redesigned the mount: rigid and bolted to the frame. Printed parts stay where they work well, like the TPU bushings.",
      de: "Aufnahme neu konstruiert, jetzt starr mit dem Rahmen verschraubt. Gedruckte Teile bleiben dort, wo sie sich bewähren, etwa als TPU-Lager.",
    },
  },
  {
    icon: "sensor",
    title: { en: "Current sensor showing phantom current", de: "Stromsensor zeigt Strom, der nicht fließt" },
    problem: {
      en: "On the bench the sensor read −0.9 A with nothing connected as soon as the relays switched. The precharge would have finished too early.",
      de: "Auf dem Prüftisch zeigte der Sensor −0,9 A ohne Last, sobald die Relais schalteten. Die Vorladung wäre zu früh beendet worden.",
    },
    solution: {
      en: "Found the cause: the sensor's 5 V supply sagged with the relays. The firmware now measures the supply and corrects the zero point.",
      de: "Ursache gefunden: Die 5-V-Versorgung des Sensors brach mit den Relais ein. Die Firmware misst jetzt die Versorgung und korrigiert den Nullpunkt.",
    },
  },
  {
    icon: "pulse",
    title: { en: "Short cut-outs while driving", de: "Kurze Aussetzer beim Fahren" },
    problem: {
      en: "On the first test drives the drive cut out for half a second, mostly at full throttle from a standstill.",
      de: "Bei den ersten Testfahrten setzte der Antrieb für eine halbe Sekunde aus, meist bei Vollgas aus dem Stand.",
    },
    solution: {
      en: "Traced in the data log to a current limit that hadn't been raised with the motor current. Limits retuned.",
      de: "Im Datenlog auf eine Stromgrenze zurückgeführt, die beim Erhöhen des Motorstroms nicht mitgezogen wurde. Grenzen angepasst.",
    },
  },
];
