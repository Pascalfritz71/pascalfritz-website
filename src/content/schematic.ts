// Wiring diagram section on the technical page. Simplified from "GO KART Schaltplan" Rev. I.
import type { L } from "@/i18n/config";

export const schematic: {
  title: L;
  intro: L;
  link: L;
  hv: { title: L; caption: L };
  lv: { title: L; caption: L };
  isolation: { title: L; intro: L; items: { title: L; text: L }[] };
  legend: { hv: L; lv: L; mech: L };
} = {
  title: { en: "Wiring diagram", de: "Schaltplan" },
  intro: {
    en: "Two separate circuits: high voltage drives the motor, 12 V switches and monitors. Simplified, without pin assignments.",
    de: "Zwei getrennte Kreise: Hochvolt treibt den Motor, 12 V schaltet und überwacht. Vereinfacht, ohne Pinbelegung.",
  },
  link: { en: "Wiring diagram", de: "Zum Schaltplan" },
  hv: {
    title: { en: "High-voltage circuit, 96 V", de: "Hochvolt-Kreis, 96 V" },
    caption: {
      en: "Two contactors disconnect both poles, because the BMS cannot switch off. Before HV+ closes, the precharge branch (F2, R1, PRE) charges the capacitors in the controller. A3 measures the current without contact.",
      de: "Zwei Schütze trennen beide Pole, weil das BMS nicht abschalten kann. Bevor HV+ schließt, lädt der Vorladezweig (F2, R1, PRE) die Kondensatoren im Controller. A3 misst den Strom berührungslos.",
    },
  },
  lv: {
    title: { en: "12 V control", de: "12-V-Steuerung" },
    caption: {
      en: "The master switch interrupts SAFE_12V and with it every contactor coil, in hardware. The ESP32 closes the relays in a fixed order and opens them on any fault.",
      de: "Der Master-Schalter unterbricht SAFE_12V und damit alle Schützspulen, in Hardware. Der ESP32 schließt die Relais in fester Reihenfolge und öffnet sie bei jedem Fehler.",
    },
  },
  isolation: {
    title: { en: "Where the two circuits meet", de: "Wo sich die Kreise berühren" },
    intro: {
      en: "Only at three points, each galvanically isolated. The high-voltage side floats: neither pole touches the frame.",
      de: "Nur an drei Stellen, jede galvanisch getrennt. Die Hochvolt-Seite schwebt: Kein Pol berührt den Rahmen.",
    },
    items: [
      { title: { en: "CAN bus", de: "CAN-Bus" }, text: { en: "Isolated inside the controller", de: "Im Controller isoliert" } },
      { title: { en: "Contactors", de: "Schütze" }, text: { en: "Coil on 12 V, contact on high voltage", de: "Spule an 12 V, Kontakt im Hochvolt-Kreis" } },
      { title: { en: "Current sensor", de: "Stromsensor" }, text: { en: "Measures the magnetic field around the cable", de: "Misst das Magnetfeld um das Kabel" } },
    ],
  },
  legend: {
    hv: { en: "High voltage", de: "Hochvolt" },
    lv: { en: "12 V", de: "12 V" },
    mech: { en: "Mechanically coupled", de: "Mechanisch gekoppelt" },
  },
};
