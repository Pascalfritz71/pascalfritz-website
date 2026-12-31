// Texts for the page of the 12 V control hub (assembly 8): wiring diagram, precharge, protection.
import type { L } from "@/i18n/config";

const same = (v: string): L => ({ en: v, de: v, fr: v });

export type HubPart = { n: number; name: L; role: L; model: string };

export const hub = {
  modesTitle: { en: "Three drive modes, one for kids", de: "Drei Fahrmodi, einer für Kinder", fr: "Trois modes de conduite, dont un pour enfants" } as L,
  modes: [
    { name: { en: "Kids", de: "Kinder", fr: "Enfant" }, speed: same("25 km/h"), current: same("125 A") },
    { name: { en: "Normal", de: "Normal", fr: "Normal" }, speed: same("45 km/h"), current: same("200 A") },
    { name: { en: "Sport", de: "Sport", fr: "Sport" }, speed: { en: "Maximum", de: "Maximal", fr: "Maximum" }, current: { en: "Full power", de: "Volle Leistung", fr: "Pleine puissance" } },
    { name: { en: "Reverse", de: "Rückwärts", fr: "Marche arrière" }, speed: same("6 km/h"), current: same("100 A") },
  ] as { name: L; speed: L; current: L }[],

  schematicTitle: { en: "How it is wired", de: "So ist sie verschaltet", fr: "Le schéma de câblage" } as L,
  schematicIntro: {
    en: "Two circuits that only meet at insulated points. On the left of the diagram the 12 V side with the control hub, on the right the 96 V side that drives the kart. The control hub never touches high voltage itself: it only switches the coils of the contactors.",
    de: "Zwei Stromkreise, die sich nur an isolierten Stellen treffen. Links im Schaltplan die 12-V-Seite mit der Schaltzentrale, rechts die 96-V-Seite, die das Kart antreibt. Die Schaltzentrale berührt selbst keine Hochvolt-Leitung: Sie schaltet nur die Spulen der Schütze.",
    fr: "Deux circuits qui ne se rencontrent qu’en des points isolés. À gauche du schéma, le côté 12 V avec la centrale ; à droite, le côté 96 V qui fait avancer le kart. La centrale ne touche jamais la haute tension : elle ne commande que les bobines des contacteurs.",
  } as L,
  labels: {
    lv: { en: "12 V", de: "12 V", fr: "12 V" } as L,
    hv: { en: "96 V", de: "96 V", fr: "96 V" } as L,
    coils: { en: "coils", de: "Spulen", fr: "bobines" } as L,
    can: { en: "CAN heartbeat", de: "CAN-Herzschlag", fr: "signal de vie CAN" } as L,
    current: { en: "current", de: "Strom", fr: "courant" } as L,
    safe: { en: "power for the coils", de: "Strom für die Spulen", fr: "alimentation des bobines" } as L,
    phases: { en: "3 phases", de: "3 Phasen", fr: "3 phases" } as L,
    legendHv: { en: "High voltage", de: "Hochvolt", fr: "Haute tension" } as L,
    legendLv: { en: "12 V", de: "12 V", fr: "12 V" } as L,
    legendSig: { en: "Signal", de: "Signal", fr: "Signal" } as L,
  },
  parts: [
    { n: 1, name: { en: "12 V battery", de: "12-V-Akku", fr: "Batterie 12 V" }, role: { en: "Supplies the control electronics", de: "Versorgt die Steuerung", fr: "Alimente l’électronique de commande" }, model: "LiPo 3S, F11 20 A" },
    { n: 2, name: { en: "Main switch", de: "Hauptschalter", fr: "Interrupteur" }, role: { en: "Turns the kart on", de: "Schaltet das Kart ein", fr: "Met le kart en marche" }, model: "S1" },
    { n: 3, name: { en: "Control hub", de: "Schaltzentrale", fr: "Centrale" }, role: { en: "ESP32 with relays, runs the start sequence and watches for faults", de: "ESP32 mit Relais, steuert den Start und überwacht", fr: "ESP32 avec relais, gère le démarrage et surveille les défauts" }, model: "Waveshare ESP32-S3" },
    { n: 4, name: { en: "Emergency stop", de: "Not-Aus", fr: "Arrêt d’urgence" }, role: { en: "Cuts the power to all contactor coils", de: "Trennt den Strom aller Schützspulen", fr: "Coupe l’alimentation de toutes les bobines" }, model: "S2" },
    { n: 5, name: { en: "Battery", de: "Fahrakku", fr: "Batterie" }, role: { en: "96 V, 90 Ah, with its own BMS", de: "96 V, 90 Ah, mit eigenem BMS", fr: "96 V, 90 Ah, avec son propre BMS" }, model: "AMORGE, EVE 50PL" },
    { n: 6, name: { en: "Main contactor HV+", de: "Hauptschütz HV+", fr: "Contacteur principal HV+" }, role: { en: "Connects the positive side", de: "Schaltet die Plus-Seite", fr: "Connecte le côté plus" }, model: "TE EV200" },
    { n: 7, name: { en: "Precharge", de: "Vorladung", fr: "Précharge" }, role: { en: "Small relay and resistor, bypass around HV+", de: "Kleines Relais mit Widerstand, Umweg um HV+", fr: "Petit relais et résistance, en parallèle de HV+" }, model: "PRE, R1 47 Ω, F2 5 A" },
    { n: 8, name: { en: "Main fuse", de: "Hauptsicherung", fr: "Fusible principal" }, role: { en: "Last line of defence against a short circuit", de: "Letzte Absicherung bei Kurzschluss", fr: "Dernière protection en cas de court-circuit" }, model: "Eaton AMH 500 A" },
    { n: 9, name: { en: "Motor controller", de: "Motorcontroller", fr: "Contrôleur moteur" }, role: { en: "Turns battery power into motor current", de: "Macht aus Akkustrom Motorstrom", fr: "Transforme le courant de batterie en courant moteur" }, model: "VESC Maxim+ 120" },
    { n: 10, name: { en: "Motor", de: "Motor", fr: "Moteur" }, role: { en: "Up to 50 kW", de: "Bis 50 kW", fr: "Jusqu’à 50 kW" }, model: "QS165 V3" },
    { n: 11, name: { en: "Contactor HV−", de: "Schütz HV−", fr: "Contacteur HV−" }, role: { en: "Connects the negative side", de: "Schaltet die Minus-Seite", fr: "Connecte le côté moins" }, model: "TE EV200" },
    { n: 12, name: { en: "Current sensor", de: "Stromsensor", fr: "Capteur de courant" }, role: { en: "Measures the battery current without contact", de: "Misst den Akkustrom berührungslos", fr: "Mesure le courant de batterie sans contact" }, model: "LEM DHAB S/137" },
  ] as HubPart[],

  prechargeTitle: { en: "Precharge: switching on gently", de: "Vorladung: sanft zuschalten", fr: "Précharge : connecter en douceur" } as L,
  prechargeWhy: {
    en: "The motor controller has large capacitors inside. Connect 96 V straight to them and for a moment a huge current flows, enough to weld the contacts of the contactor shut. So the capacitors are first charged slowly through a resistor, and only then does the main contactor close.",
    de: "Im Motorcontroller sitzen große Kondensatoren. Schaltet man 96 V direkt drauf, fließt für einen Moment ein riesiger Strom, genug um die Kontakte des Schützes zu verschweißen. Deshalb werden die Kondensatoren erst langsam über einen Widerstand geladen, und erst dann schließt das Hauptschütz.",
    fr: "Le contrôleur contient de gros condensateurs. Si on y branche directement 96 V, un courant énorme passe pendant un instant, assez pour souder les contacts du contacteur. Les condensateurs sont donc d’abord chargés lentement à travers une résistance, et seulement ensuite le contacteur principal se ferme.",
  } as L,
  chart: {
    precharge: { en: "Precharge", de: "Vorladung", fr: "Précharge" } as L,
    closed: { en: "HV+ closes", de: "HV+ schließt", fr: "HV+ se ferme" } as L,
    voltage: { en: "Voltage at the controller", de: "Spannung am Controller", fr: "Tension au contrôleur" } as L,
    current: { en: "Charging current", de: "Ladestrom", fr: "Courant de charge" } as L,
    time: { en: "time", de: "Zeit", fr: "temps" } as L,
    note: { en: "Schematic, not to scale", de: "Schematisch, nicht maßstäblich", fr: "Schématique, pas à l’échelle" } as L,
  },

  protectionTitle: { en: "Protection", de: "Schutzfunktionen", fr: "Protections" } as L,
  protections: [
    {
      icon: "stop",
      title: { en: "Emergency stop", de: "Not-Aus", fr: "Arrêt d’urgence" },
      body: {
        en: "Cuts the power to the contactor coils directly, without any software. All contactors drop out at once.",
        de: "Trennt den Strom der Schützspulen direkt, ganz ohne Software. Alle Schütze fallen sofort ab.",
        fr: "Coupe directement l’alimentation des bobines, sans aucun logiciel. Tous les contacteurs s’ouvrent aussitôt.",
      },
    },
    {
      icon: "bolt",
      title: { en: "Overcurrent", de: "Überstrom", fr: "Surintensité" },
      body: {
        en: "The current sensor measures every 10 ms. Over 700 A for 2 s or 900 A for 0.1 s, the contactors open.",
        de: "Der Stromsensor misst alle 10 ms. Über 700 A für 2 s oder 900 A für 0,1 s öffnen die Schütze.",
        fr: "Le capteur mesure toutes les 10 ms. Au-delà de 700 A pendant 2 s ou de 900 A pendant 0,1 s, les contacteurs s’ouvrent.",
      },
    },
    {
      icon: "weld",
      title: { en: "Welded contactor", de: "Verklebtes Schütz", fr: "Contacteur collé" },
      body: {
        en: "Checked before every start. If a contactor is stuck closed, the kart does not start.",
        de: "Wird vor jedem Start geprüft. Klebt ein Schütz, startet das Kart nicht.",
        fr: "Vérifié avant chaque démarrage. Si un contacteur est collé, le kart ne démarre pas.",
      },
    },
    {
      icon: "pulse",
      title: { en: "Heartbeat", de: "Herzschlag", fr: "Signal de vie" },
      body: {
        en: "Without the heartbeat over CAN the controller gives no throttle. If the controller goes silent for 0.3 s, the contactors open.",
        de: "Ohne Herzschlag über CAN gibt der Controller kein Gas. Meldet sich der Controller 0,3 s nicht, öffnen die Schütze.",
        fr: "Sans signal de vie sur le CAN, le contrôleur ne donne pas de gaz. Si le contrôleur se tait pendant 0,3 s, les contacteurs s’ouvrent.",
      },
    },
    {
      icon: "battery",
      title: { en: "Undervoltage", de: "Unterspannung", fr: "Sous-tension" },
      body: {
        en: "Below 60 V the control hub switches off. The BMS also monitors every cell.",
        de: "Unter 60 V schaltet die Zentrale ab. Das BMS überwacht zusätzlich jede Zelle.",
        fr: "En dessous de 60 V, la centrale coupe. Le BMS surveille en plus chaque cellule.",
      },
    },
    {
      icon: "fuse",
      title: { en: "Main fuse", de: "Hauptsicherung", fr: "Fusible principal" },
      body: {
        en: "500 A. If everything else fails, it melts in a short circuit.",
        de: "500 A. Wenn alles andere versagt, schmilzt sie bei einem Kurzschluss.",
        fr: "500 A. Si tout le reste échoue, il fond en cas de court-circuit.",
      },
    },
  ] as { icon: "stop" | "bolt" | "weld" | "pulse" | "battery" | "fuse"; title: L; body: L }[],
};
