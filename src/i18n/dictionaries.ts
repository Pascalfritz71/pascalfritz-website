// All interface texts (buttons, labels, headings) in both languages.
// Content about the projects lives in src/content/.
import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";

const en = {
  meta: {
    title: "Pascal Fritz | Vehicles, designed and built myself",
    description:
      "Projects by Pascal Fritz: an electric go-kart, a drift quad, RC chassis and more, from the CAD model to the first test drive.",
  },
  nav: {
    projects: "Projects",
    about: "About me",
    contact: "Contact",
    cv: "CV",
    switchTo: "DE",
    switchLabel: "Diese Seite auf Deutsch",
    skip: "Skip to content",
  },
  home: {
    viewProjects: "View projects",
    cvPdf: "CV as PDF",
    projectsTitle: "Projects.",
    projectsIntro: "All private projects, from the first sketch to the finished vehicle.",
    of: "of",
    previous: "Previous project",
    next: "Next project",
    highlights: "Highlights",
    viewProject: "View project",
    allTitle: "All projects at a glance.",
    vehicles: "Full-scale vehicles",
    models: "Model building",
    aboutLabel: "About me",
    aboutTitle: "From CAD to test drive.",
    contactTitle: "Let's talk.",
    contactText: "Questions about a project, or interested in a conversation? I reply quickly.",
    writeMe: "Write to me",
  },
  kart: {
    title: "Designed myself. Built myself.",
    subtitle: "An electric go-kart with a high-voltage drive, its own tube frame and suspension on all four wheels.",
    eyebrow: "Project 1 of 6, 2024 to 2026",
    leaders: [
      { value: "52 km/h", label: "Top speed, measured" },
      { value: "68 hp", label: "High-voltage drive" },
      { value: "≈ 120 kg", label: "Steel space frame" },
      { value: "Suspended", label: "Double wishbones front" },
    ],
    techButton: "View the tech",
    videoButton: "Test-drive video",
    aboutLabel: "About the project",
    videoCaption: "Test drive with 19 kW peak power",
    stepsTitle: "From idea to reality.",
    step: "Step",
    steps: [
      { title: "Designed", text: "Every part drawn in CAD" },
      { title: "Welded", text: "Frame and suspension welded myself" },
      { title: "Wired and programmed", text: "Own firmware for the safety controller" },
      { title: "Driven", text: "Up to 52 km/h measured" },
    ],
    overviewLabel: "Technical overview",
    overviewTitle: "Eight assemblies. All my own.",
    viewerHint: "Drag to rotate, scroll to zoom, click a number.",
    suspensionButton: "Show suspension",
    viewerLoading: "Loading 3D model",
    viewerNoWebgl: "Your browser can't display the 3D model.",
    heroAlt: "The finished electric go-kart, cut out",
    partsTitle: "The assemblies.",
    partsIntro: "Each tile opens its own page with design, build and photos.",
    skillsTitle: "What I learned along the way.",
    aiTitle: "AI-assisted engineering",
    aiIntro: "Claude (Anthropic) and Gemini as engineering partners, used for:",
    problemsTitle: "What went wrong. And how I solved it.",
    problem: "Problem",
    solution: "Solution",
    timelineTitle: "27 months. Seven stages.",
    stage: "Stage",
    ctaTitle: "Questions about the kart?",
    nextProject: "Next project",
  },
  parts: {
    pos: "Pos.",
  },
  components: {
    title: "Assemblies",
    all: "All assemblies",
    backToKart: "Back to the e-kart",
    ofEight: "Assembly {n} of 8",
    design: "Design",
    designIntro: "Requirements, calculations and decisions, with drawings from Fusion 360.",
    build: "Build",
    buildIntro: "From CAD to metal, step by step.",
    previous: "Previous assembly",
    next: "Next assembly",
    nextLabel: "Next assembly",
    continue: "Continue",
  },
  component: {
    skills: "Skills used",
    photoPending: "Photo follows",
    overviewCaption: "{name}, highlighted in the full CAD model",
  },
  project: {
    all: "All projects",
    facts: "Key data",
    photos: "Photos",
    videoTitle: "Video",
    statsTitle: "Response",
    nextProject: "Next project",
  },
  video: {
    play: "Load and play video",
    notice: "The video is hosted on YouTube. It loads only after you click, and YouTube (Google) then receives data such as your IP address.",
    watchOn: "Watch on YouTube",
    by: "Presented by",
  },
  contact: {
    title: "Contact",
    linkedin: "Or find me on LinkedIn",
    intro: "Write to me about a project, a job opening or anything else. I'll reply by email.",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send message",
    sending: "Sending",
    success: "Message sent. I'll get back to you soon.",
    privacyNote: "I only use your details to answer your message.",
    privacyLink: "Privacy policy",
    errors: {
      name: "Enter your name.",
      email: "Enter a valid email address.",
      message: "Write at least 10 characters.",
      server: "The message couldn't be sent. Try again in a few minutes.",
      config: "Sending isn't set up yet: RESEND_API_KEY and CONTACT_TO_EMAIL are missing.",
    },
  },
  footer: {
    privacy: "Privacy",
  },
  notFound: {
    title: "This page doesn't exist.",
    back: "Back to the start page",
  },
};

export type Dictionary = typeof en;

const de: Dictionary = {
  meta: {
    title: "Pascal Fritz | Fahrzeuge, selbst entwickelt und gebaut",
    description:
      "Projekte von Pascal Fritz: ein Elektro-Go-Kart, ein Drift-Quad, RC-Chassis und mehr, vom CAD-Modell bis zur ersten Testfahrt.",
  },
  nav: {
    projects: "Projekte",
    about: "Über mich",
    contact: "Kontakt",
    cv: "Lebenslauf",
    switchTo: "EN",
    switchLabel: "This page in English",
    skip: "Zum Inhalt springen",
  },
  home: {
    viewProjects: "Projekte ansehen",
    cvPdf: "Lebenslauf als PDF",
    projectsTitle: "Projekte.",
    projectsIntro: "Alles private Projekte, von der ersten Skizze bis zum fertigen Fahrzeug.",
    of: "von",
    previous: "Vorheriges Projekt",
    next: "Nächstes Projekt",
    highlights: "Highlights",
    viewProject: "Projekt ansehen",
    allTitle: "Alle Projekte auf einen Blick.",
    vehicles: "Fahrzeuge in Originalgröße",
    models: "Modellbau",
    aboutLabel: "Über mich",
    aboutTitle: "Vom CAD bis zur Testfahrt.",
    contactTitle: "Lass uns sprechen.",
    contactText: "Fragen zu einem Projekt oder Interesse an einem Gespräch? Ich antworte schnell.",
    writeMe: "Schreib mir",
  },
  kart: {
    title: "Selbst entwickelt. Selbst gebaut.",
    subtitle: "Ein Elektro-Go-Kart mit Hochvolt-Antrieb, eigenem Gitterrohrrahmen und Federung an allen vier Rädern.",
    eyebrow: "Projekt 1 von 6, 2024 bis 2026",
    leaders: [
      { value: "52 km/h", label: "Höchstgeschwindigkeit, gemessen" },
      { value: "68 PS", label: "Hochvolt-Antrieb" },
      { value: "≈ 120 kg", label: "Gitterrohrrahmen, Stahl" },
      { value: "Vollgefedert", label: "Doppelquerlenker vorn" },
    ],
    techButton: "Technik ansehen",
    videoButton: "Video der Testfahrt",
    aboutLabel: "Über das Projekt",
    videoCaption: "Testfahrt mit 19 kW Spitzenleistung",
    stepsTitle: "Von der Idee zur Realität.",
    step: "Schritt",
    steps: [
      { title: "Konstruiert", text: "Jedes Teil im CAD gezeichnet" },
      { title: "Geschweißt", text: "Rahmen und Fahrwerk selbst geschweißt" },
      { title: "Verkabelt und programmiert", text: "Eigene Firmware für die Sicherheitssteuerung" },
      { title: "Gefahren", text: "Bis 52 km/h gemessen" },
    ],
    overviewLabel: "Technische Übersicht",
    overviewTitle: "Acht Baugruppen. Alles selbst.",
    viewerHint: "Ziehen zum Drehen, scrollen zum Zoomen, Nummer anklicken.",
    suspensionButton: "Federung zeigen",
    viewerLoading: "3D-Modell wird geladen",
    viewerNoWebgl: "Dein Browser kann das 3D-Modell nicht anzeigen.",
    heroAlt: "Das fertige Elektro-Go-Kart, freigestellt",
    partsTitle: "Die Baugruppen.",
    partsIntro: "Jede Kachel öffnet eine eigene Seite mit Konstruktion, Bau und Fotos.",
    skillsTitle: "Was ich dabei gelernt habe.",
    aiTitle: "KI-gestütztes Engineering",
    aiIntro: "Claude (Anthropic) und Gemini als Engineering-Partner, eingesetzt für:",
    problemsTitle: "Was schiefging. Und wie ich es gelöst habe.",
    problem: "Problem",
    solution: "Lösung",
    timelineTitle: "27 Monate. Sieben Etappen.",
    stage: "Etappe",
    ctaTitle: "Fragen zum Kart?",
    nextProject: "Nächstes Projekt",
  },
  parts: {
    pos: "Pos.",
  },
  components: {
    title: "Baugruppen",
    all: "Alle Baugruppen",
    backToKart: "Zurück zum E-Kart",
    ofEight: "Baugruppe {n} von 8",
    design: "Konstruktion",
    designIntro: "Anforderungen, Berechnungen und Entscheidungen, mit Zeichnungen aus Fusion 360.",
    build: "Fertigung",
    buildIntro: "Vom CAD zum Metall, Schritt für Schritt.",
    previous: "Vorherige Baugruppe",
    next: "Nächste Baugruppe",
    nextLabel: "Nächste Baugruppe",
    continue: "Weiter",
  },
  component: {
    skills: "Eingesetzte Fähigkeiten",
    photoPending: "Foto folgt",
    overviewCaption: "{name}, im CAD-Gesamtmodell hervorgehoben",
  },
  project: {
    all: "Alle Projekte",
    facts: "Eckdaten",
    photos: "Fotos",
    videoTitle: "Video",
    statsTitle: "Resonanz",
    nextProject: "Nächstes Projekt",
  },
  video: {
    play: "Video laden und abspielen",
    notice: "Das Video liegt bei YouTube. Es lädt erst nach deinem Klick, dann erhält YouTube (Google) Daten wie deine IP-Adresse.",
    watchOn: "Auf YouTube ansehen",
    by: "Vorgestellt von",
  },
  contact: {
    title: "Kontakt",
    linkedin: "Oder auf LinkedIn",
    intro: "Schreib mir zu einem Projekt, zu einer Stelle oder zu etwas ganz anderem. Ich antworte per E-Mail.",
    name: "Name",
    email: "E-Mail",
    message: "Nachricht",
    send: "Nachricht senden",
    sending: "Wird gesendet",
    success: "Nachricht gesendet. Ich melde mich bald.",
    privacyNote: "Deine Angaben nutze ich nur, um dir zu antworten.",
    privacyLink: "Datenschutzerklärung",
    errors: {
      name: "Gib deinen Namen ein.",
      email: "Gib eine gültige E-Mail-Adresse ein.",
      message: "Schreib mindestens 10 Zeichen.",
      server: "Die Nachricht konnte nicht gesendet werden. Versuch es in ein paar Minuten noch einmal.",
      config: "Der Versand ist noch nicht eingerichtet: RESEND_API_KEY und CONTACT_TO_EMAIL fehlen.",
    },
  },
  footer: {
    privacy: "Datenschutz",
  },
  notFound: {
    title: "Diese Seite gibt es nicht.",
    back: "Zur Startseite",
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, de };

/** Current language from the URL (/en/..., /de/...). Server Components only. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

/** Interface texts for the current language. Server Components only. */
export async function getDictionary() {
  const locale = await getLocale();
  return { locale, dict: dictionaries[locale] };
}
