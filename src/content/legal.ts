// Privacy policy. Not legal advice; have it checked if in doubt.
import type { L } from "@/i18n/config";

type Section = { title: L; body: L[] };

export const privacy: { title: L; sections: Section[] } = {
  title: { en: "Privacy policy", de: "Datenschutzerklärung" },
  sections: [
    {
      title: { en: "Who is responsible", de: "Verantwortlicher" },
      body: [
        {
          en: "Pascal Fritz, pascalfritz71@gmail.com",
          de: "Pascal Fritz, pascalfritz71@gmail.com",
        },
      ],
    },
    {
      title: { en: "Hosting", de: "Hosting" },
      body: [
        {
          en: "This site is hosted by Vercel Inc. When you open it, your browser sends technical data such as your IP address, which Vercel processes to deliver the site (Art. 6 (1) (f) GDPR).",
          de: "Diese Seite wird bei Vercel Inc. gehostet. Beim Aufruf übermittelt dein Browser technische Daten wie deine IP-Adresse, die Vercel zur Auslieferung der Seite verarbeitet (Art. 6 Abs. 1 lit. f DSGVO).",
        },
      ],
    },
    {
      title: { en: "Contact form", de: "Kontaktformular" },
      body: [
        {
          en: "If you send a message, your name, email address and message are sent to me by email via Resend (Resend, Inc.). I only use them to answer you and delete them when they are no longer needed (Art. 6 (1) (b) and (f) GDPR).",
          de: "Wenn du eine Nachricht sendest, werden Name, E-Mail-Adresse und Nachricht per E-Mail über Resend (Resend, Inc.) an mich übermittelt. Ich nutze sie nur, um dir zu antworten, und lösche sie, sobald sie nicht mehr benötigt werden (Art. 6 Abs. 1 lit. b und f DSGVO).",
        },
      ],
    },
    {
      title: { en: "YouTube videos", de: "YouTube-Videos" },
      body: [
        {
          en: "Videos are embedded from YouTube (Google Ireland Limited) in privacy-enhanced mode and load only after you click on them. Only then does your browser connect to YouTube, which receives data such as your IP address and may set cookies (Art. 6 (1) (a) GDPR, your click is the consent).",
          de: "Videos sind von YouTube (Google Ireland Limited) im erweiterten Datenschutzmodus eingebunden und laden erst, wenn du sie anklickst. Erst dann verbindet sich dein Browser mit YouTube; YouTube erhält Daten wie deine IP-Adresse und kann Cookies setzen (Art. 6 Abs. 1 lit. a DSGVO, dein Klick ist die Einwilligung).",
        },
      ],
    },
    {
      title: { en: "No tracking", de: "Kein Tracking" },
      body: [
        {
          en: "This site sets no cookies, uses no analytics and loads no fonts or scripts from third parties.",
          de: "Diese Seite setzt keine Cookies, nutzt keine Analyse-Tools und lädt keine Schriften oder Skripte von Dritten.",
        },
      ],
    },
    {
      title: { en: "Your rights", de: "Deine Rechte" },
      body: [
        {
          en: "You have the right to access, correction, deletion, restriction of processing, data portability and objection, and the right to complain to a data protection authority.",
          de: "Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde.",
        },
      ],
    },
  ],
};
