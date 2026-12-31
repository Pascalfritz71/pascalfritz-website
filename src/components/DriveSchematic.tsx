// The drive electronics as a simple wiring drawing: battery, contactors, fuse, controller, motor.
import type { Locale } from "@/i18n/config";
import { Battery, Contactor, Fuse, HV, INK, Motor, Vesc } from "./schematic";

const text = {
  en: { alt: "Drive electronics: battery, contactors, main fuse, motor controller and motor", battery: "Battery", contactors: "Contactors", fuse: "Fuse", controller: "Controller", motor: "Motor", kwh: "8.64 kWh", phases: "3 phases" },
  de: { alt: "Antriebselektronik: Akku, Schütze, Hauptsicherung, Motorcontroller und Motor", battery: "Akku", contactors: "Schütze", fuse: "Sicherung", controller: "Controller", motor: "Motor", kwh: "8,64 kWh", phases: "3 Phasen" },
  fr: { alt: "Électronique de traction : batterie, contacteurs, fusible principal, contrôleur et moteur", battery: "Batterie", contactors: "Contacteurs", fuse: "Fusible", controller: "Contrôleur", motor: "Moteur", kwh: "8,64 kWh", phases: "3 phases" },
};

export function DriveSchematic({ locale, labels = true, className = "" }: { locale: Locale; labels?: boolean; className?: string }) {
  const t = text[locale];
  return (
    <svg viewBox={labels ? "0 0 1200 500" : "0 40 1200 340"} className={className} role={labels ? "img" : undefined} aria-label={labels ? t.alt : undefined} aria-hidden={labels ? undefined : true}>
      <g fill="none" stroke={HV} strokeWidth={9}>
        <path d="M222 132H680M222 272H680" />
        <path d="M900 170H990M900 202H990M900 234H990" strokeWidth={7} />
      </g>
      <Battery x={24} y={70} k={1.32} plus={[150, 47]} minus={[150, 153]} />
      <Contactor x={300} y={84} k={1.3} />
      <Contactor x={300} y={224} k={1.3} />
      <Fuse x={496} y={104} k={1.27} />
      <Vesc x={672} y={90} k={1.52} />
      <Motor x={1074} y={202} k={1.6} />
      {labels && (
        <>
          <g textAnchor="middle" fontSize={30} fontWeight={720} fill={INK}>
            <text x={365} y={212}>{t.contactors}</text>
            <text x={560} y={204}>{t.fuse}</text>
          </g>
          {[
            [123, t.battery, t.kwh],
            [787, t.controller, "Maxim+ 120"],
            [1074, t.motor, "QS165 V3"],
          ].map(([x, name, sub]) => (
            <g key={name} textAnchor="middle">
              <text x={x} y={412} fontSize={40} fontWeight={760} fill={INK}>{name}</text>
              <text x={x} y={456} fontSize={33} fontWeight={560} fill="#55585f">{sub}</text>
            </g>
          ))}
        </>
      )}
    </svg>
  );
}
