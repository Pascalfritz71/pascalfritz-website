// Texts for the page of the 12 V control hub (assembly 8): wiring diagram, precharge, protection.
import type { L } from "@/i18n/config";

export type HubPart = { n: number; name: L; role: L; model: string };

export const hub = {
  modesTitle: { en: "Three drive modes, one for kids", de: "Drei Fahrmodi, einer für Kinder" } as L,
  modesBody: {
    en: "A switch on the electronics box selects Kids, Normal or Sport. A broken wire falls back to Kids.",
    de: "Ein Schalter an der Elektronikbox wählt Kinder, Normal oder Sport. Ein Kabelbruch schaltet auf Kinder.",
  } as L,
  modes: [
    { name: { en: "Kids", de: "Kinder" }, speed: "25 km/h", current: "125 A" },
    { name: { en: "Normal", de: "Normal" }, speed: "45 km/h", current: "200 A" },
    { name: { en: "Reverse", de: "Rückwärts" }, speed: "6 km/h", current: "100 A" },
  ] as { name: L; speed: string; current: string }[],

  schematicTitle: { en: "How it is wired", de: "So ist sie verschaltet" } as L,
  schematicIntro: {
    en: "Two circuits that only meet at insulated points. On the left the 12 V side with the control hub, on the right the 96 V side that drives the kart. The control hub never touches high voltage itself: it only switches the coils of the contactors.",
    de: "Zwei Stromkreise, die sich nur an isolierten Stellen treffen. Links die 12-V-Seite mit der Schaltzentrale, rechts die 96-V-Seite, die das Kart antreibt. Die Schaltzentrale berührt selbst keine Hochvolt-Leitung: Sie schaltet nur die Spulen der Schütze.",
  } as L,
  labels: {
    lv: { en: "12 V", de: "12 V" } as L,
    hv: { en: "96 V", de: "96 V" } as L,
    coils: { en: "coils", de: "Spulen" } as L,
    can: { en: "CAN heartbeat", de: "CAN-Herzschlag" } as L,
    current: { en: "current", de: "Strom" } as L,
    safe: { en: "power for the coils", de: "Strom für die Spulen" } as L,
    phases: { en: "3 phases", de: "3 Phasen" } as L,
    legendHv: { en: "High voltage", de: "Hochvolt" } as L,
    legendLv: { en: "12 V", de: "12 V" } as L,
    legendSig: { en: "Signal", de: "Signal" } as L,
  },
  parts: [
    { n: 1, name: { en: "12 V battery", de: "12-V-Akku" }, role: { en: "Supplies the control electronics", de: "Versorgt die Steuerung" }, model: "LiPo 3S, F11 20 A" },
    { n: 2, name: { en: "Main switch", de: "Hauptschalter" }, role: { en: "Turns the kart on", de: "Schaltet das Kart ein" }, model: "S1" },
    { n: 3, name: { en: "Control hub", de: "Schaltzentrale" }, role: { en: "ESP32 with relays, runs the start sequence and watches for faults", de: "ESP32 mit Relais, steuert den Start und überwacht" }, model: "Waveshare ESP32-S3" },
    { n: 4, name: { en: "Emergency stop", de: "Not-Aus" }, role: { en: "Cuts the power to all contactor coils", de: "Trennt den Strom aller Schützspulen" }, model: "S2" },
    { n: 5, name: { en: "Battery", de: "Fahrakku" }, role: { en: "96 V, 90 Ah, with its own BMS", de: "96 V, 90 Ah, mit eigenem BMS" }, model: "AMORGE, EVE 50PL" },
    { n: 6, name: { en: "Main contactor HV+", de: "Hauptschütz HV+" }, role: { en: "Connects the positive side", de: "Schaltet die Plus-Seite" }, model: "TE EV200" },
    { n: 7, name: { en: "Precharge", de: "Vorladung" }, role: { en: "Small relay and resistor, bypass around HV+", de: "Kleines Relais mit Widerstand, Umweg um HV+" }, model: "PRE, R1 47 Ω, F2 5 A" },
    { n: 8, name: { en: "Main fuse", de: "Hauptsicherung" }, role: { en: "Last line of defence against a short circuit", de: "Letzte Absicherung bei Kurzschluss" }, model: "Eaton AMH 500 A" },
    { n: 9, name: { en: "Motor controller", de: "Motorcontroller" }, role: { en: "Turns battery power into motor current", de: "Macht aus Akkustrom Motorstrom" }, model: "VESC Maxim+ 120" },
    { n: 10, name: { en: "Motor", de: "Motor" }, role: { en: "Up to 50 kW", de: "Bis 50 kW" }, model: "QS165 V3" },
    { n: 11, name: { en: "Contactor HV−", de: "Schütz HV−" }, role: { en: "Connects the negative side", de: "Schaltet die Minus-Seite" }, model: "TE EV200" },
    { n: 12, name: { en: "Current sensor", de: "Stromsensor" }, role: { en: "Measures the battery current without contact", de: "Misst den Akkustrom berührungslos" }, model: "LEM DHAB S/137" },
  ] as HubPart[],

  prechargeTitle: { en: "Precharge: switching on gently", de: "Vorladung: sanft zuschalten" } as L,
  prechargeWhy: {
    en: "The motor controller has large capacitors inside. Connect 96 V straight to them and for a moment a huge current flows, enough to weld the contacts of the contactor shut. So the capacitors are first charged slowly through a resistor, and only then does the main contactor close.",
    de: "Im Motorcontroller sitzen große Kondensatoren. Schaltet man 96 V direkt drauf, fließt für einen Moment ein riesiger Strom, genug um die Kontakte des Schützes zu verschweißen. Deshalb werden die Kondensatoren erst langsam über einen Widerstand geladen, und erst dann schließt das Hauptschütz.",
  } as L,
  steps: [
    {
      title: { en: "Check", de: "Prüfen" },
      body: {
        en: "Emergency stop released, current sensor at zero. HV− closes alone. If the controller still sees voltage, a contactor is welded: start aborted.",
        de: "Not-Aus entriegelt, Stromsensor auf null. HV− schließt allein. Sieht der Controller trotzdem Spannung, klebt ein Schütz: Start abgebrochen.",
      },
      closed: ["HV−"],
    },
    {
      title: { en: "Precharge", de: "Vorladen" },
      body: {
        en: "The precharge relay closes. Current flows through the resistor and charges the controller's capacitors slowly.",
        de: "Das Vorladerelais schließt. Der Strom fließt durch den Widerstand und lädt die Kondensatoren im Controller langsam.",
      },
      closed: ["HV−", "PRE"],
    },
    {
      title: { en: "Connect", de: "Zuschalten" },
      body: {
        en: "Above 60 V and with almost no current left (below 0.2 A), HV+ closes. 100 ms later the precharge relay opens.",
        de: "Über 60 V und fast ohne Strom (unter 0,2 A) schließt HV+. 100 ms später öffnet das Vorladerelais.",
      },
      closed: ["HV−", "HV+"],
    },
    {
      title: { en: "Ready", de: "Bereit" },
      body: {
        en: "The heartbeat over CAN starts, the throttle is released. Green light, two beeps.",
        de: "Der Herzschlag über CAN startet, das Gas ist frei. Grünes Licht, zwei Pieptöne.",
      },
      closed: ["HV−", "HV+"],
    },
  ] as { title: L; body: L; closed: string[] }[],
  chart: {
    voltage: { en: "Voltage at the controller", de: "Spannung am Controller" } as L,
    current: { en: "Charging current", de: "Ladestrom" } as L,
    time: { en: "time", de: "Zeit" } as L,
    note: { en: "Schematic, not to scale", de: "Schematisch, nicht maßstäblich" } as L,
  },

  protectionTitle: { en: "Protection", de: "Schutzfunktionen" } as L,
  protectionIntro: {
    en: "Several layers, from software to a plain piece of metal that melts. Each fault opens the contactors and shows a code on the light, the buzzer and the USB log.",
    de: "Mehrere Ebenen, von der Software bis zum einfachen Stück Metall, das durchschmilzt. Jeder Fehler öffnet die Schütze und zeigt einen Code über Licht, Summer und USB-Log.",
  } as L,
  protections: [
    {
      icon: "stop",
      title: { en: "Emergency stop", de: "Not-Aus" },
      body: {
        en: "Cuts the power to the contactor coils directly, without any software. All contactors drop out at once.",
        de: "Trennt den Strom der Schützspulen direkt, ganz ohne Software. Alle Schütze fallen sofort ab.",
      },
    },
    {
      icon: "bolt",
      title: { en: "Overcurrent", de: "Überstrom" },
      body: {
        en: "The current sensor measures every 10 ms. Over 700 A for 2 s or 900 A for 0.1 s, the contactors open.",
        de: "Der Stromsensor misst alle 10 ms. Über 700 A für 2 s oder 900 A für 0,1 s öffnen die Schütze.",
      },
    },
    {
      icon: "weld",
      title: { en: "Welded contactor", de: "Verklebtes Schütz" },
      body: {
        en: "Checked before every start. If a contactor is stuck closed, the kart does not start.",
        de: "Wird vor jedem Start geprüft. Klebt ein Schütz, startet das Kart nicht.",
      },
    },
    {
      icon: "pulse",
      title: { en: "Heartbeat", de: "Herzschlag" },
      body: {
        en: "Without the heartbeat over CAN the controller gives no throttle. If the controller goes silent for 0.3 s, the contactors open.",
        de: "Ohne Herzschlag über CAN gibt der Controller kein Gas. Meldet sich der Controller 0,3 s nicht, öffnen die Schütze.",
      },
    },
    {
      icon: "battery",
      title: { en: "Undervoltage", de: "Unterspannung" },
      body: {
        en: "Below 60 V the control hub switches off. The BMS inside the battery also protects every cell.",
        de: "Unter 60 V schaltet die Zentrale ab. Das BMS im Akku schützt zusätzlich jede Zelle.",
      },
    },
    {
      icon: "fuse",
      title: { en: "Main fuse", de: "Hauptsicherung" },
      body: {
        en: "500 A. If everything else fails, it melts in a short circuit.",
        de: "500 A. Wenn alles andere versagt, schmilzt sie bei einem Kurzschluss.",
      },
    },
  ] as { icon: "stop" | "bolt" | "weld" | "pulse" | "battery" | "fuse"; title: L; body: L }[],
};
