# Pascal Fritz – Website

Persönliche Website mit allen Projekten: Elektro-Go-Kart (mit 3D-Viewer und einer Seite pro Baugruppe), Mini-Drift-Quad, Handbremse MX-5, Compcorde, Fan-Car und PRC 3. Englisch und Deutsch mit Umschalter.

Gebaut mit Next.js 16, React 19, Tailwind CSS 4, three.js (React Three Fiber) und Resend.

## Seiten

| Adresse | Inhalt |
|---|---|
| `/en`, `/de` | Startseite: Porträt, Projekt-Bühne mit Pfeilen, alle Projekte als Kacheln, Über mich, Kontakt |
| `/de/projects/ekart` | E-Kart: 3D-Viewer, Baugruppen, Skills, gelöste Probleme, Zeitleiste |
| `/de/projects/ekart/frame` | Eine Baugruppe des Karts: Konstruktion und Fertigung |
| `/de/projects/compcorde` | Weitere Projekte, gleicher Aufbau (`drift-quad`, `mx5-handbrake`, `fan-car`, `prc3`) |
| `/de/contact` | Kontaktformular |
| `/de/privacy` | Datenschutz |

Adressen der alten Kart-Seite (`/components/...`) leiten auf die passenden Seiten hier weiter.

## Lokal starten

```bash
npm install
npm run dev
```

Dann http://localhost:3000 öffnen.

## Inhalte bearbeiten

Alle Texte stehen in `src/content/`, immer als Paar `{ en: "...", de: "..." }`:

| Datei | Inhalt |
|---|---|
| `portfolio.ts` | Name, E-Mail, LinkedIn, Lebenslauf-PDF, Texte der Startseite, Skills |
| `projects.ts` | Alle Projekte: Kachel, Bühne und die Projektseiten (außer E-Kart) |
| `site.ts` | E-Kart: Kenndaten, Skills, 3D-Modell, Video |
| `components.ts` | Die 8 Baugruppen des Karts |
| `about.ts`, `story.ts`, `timeline.ts` | E-Kart: Über das Projekt, gelöste Probleme, Zeitleiste |
| `legal.ts` | Datenschutzerklärung |

Lebenslauf: PDF nach `public/` legen und in `portfolio.ts` bei `cv` den Pfad eintragen, dann erscheinen die Knöpfe.

Freigestellte Projektbilder liegen in `public/images/projects/`, Fotos in `public/images/<projekt>/`.

## Kontaktformular

In Vercel unter Settings → Environment Variables eintragen (siehe `.env.example`): `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, optional `CONTACT_FROM_EMAIL`.
