// Privacy policy. Not legal advice; have it checked if in doubt.
import type { L } from "@/i18n/config";

type Section = { title: L; body: L[] };

export const privacy: { title: L; sections: Section[] } = {
  title: { en: "Privacy policy", de: "Datenschutzerklärung", fr: "Politique de confidentialité" },
  sections: [
    {
      title: { en: "Who is responsible", de: "Verantwortlicher", fr: "Responsable du traitement" },
      body: [
        {
          en: "Pascal Fritz, pascalfritz71@gmail.com",
          de: "Pascal Fritz, pascalfritz71@gmail.com",
          fr: "Pascal Fritz, pascalfritz71@gmail.com",
        },
      ],
    },
    {
      title: { en: "Hosting", de: "Hosting", fr: "Hébergement" },
      body: [
        {
          en: "This site is hosted by Vercel Inc. When you open it, your browser sends technical data such as your IP address, which Vercel processes to deliver the site (Art. 6 (1) (f) GDPR).",
          de: "Diese Seite wird bei Vercel Inc. gehostet. Beim Aufruf übermittelt dein Browser technische Daten wie deine IP-Adresse, die Vercel zur Auslieferung der Seite verarbeitet (Art. 6 Abs. 1 lit. f DSGVO).",
          fr: "Ce site est hébergé par Vercel Inc. Quand vous l’ouvrez, votre navigateur transmet des données techniques comme votre adresse IP, que Vercel traite pour fournir le site (art. 6, par. 1, point f, RGPD).",
        },
      ],
    },
    {
      title: { en: "Contact form", de: "Kontaktformular", fr: "Formulaire de contact" },
      body: [
        {
          en: "If you send a message, your name, email address and message are sent to me by email via Resend (Resend, Inc.). I only use them to answer you and delete them when they are no longer needed (Art. 6 (1) (b) and (f) GDPR).",
          de: "Wenn du eine Nachricht sendest, werden Name, E-Mail-Adresse und Nachricht per E-Mail über Resend (Resend, Inc.) an mich übermittelt. Ich nutze sie nur, um dir zu antworten, und lösche sie, sobald sie nicht mehr benötigt werden (Art. 6 Abs. 1 lit. b und f DSGVO).",
          fr: "Si vous envoyez un message, votre nom, votre adresse e-mail et le message me sont transmis par e-mail via Resend (Resend, Inc.). Je les utilise uniquement pour vous répondre et je les supprime dès qu’ils ne sont plus nécessaires (art. 6, par. 1, points b et f, RGPD).",
        },
      ],
    },
    {
      title: { en: "YouTube videos", de: "YouTube-Videos", fr: "Vidéos YouTube" },
      body: [
        {
          en: "Videos are embedded from YouTube (Google Ireland Limited) in privacy-enhanced mode and load only after you click on them. Only then does your browser connect to YouTube, which receives data such as your IP address and may set cookies (Art. 6 (1) (a) GDPR, your click is the consent).",
          de: "Videos sind von YouTube (Google Ireland Limited) im erweiterten Datenschutzmodus eingebunden und laden erst, wenn du sie anklickst. Erst dann verbindet sich dein Browser mit YouTube; YouTube erhält Daten wie deine IP-Adresse und kann Cookies setzen (Art. 6 Abs. 1 lit. a DSGVO, dein Klick ist die Einwilligung).",
          fr: "Les vidéos sont intégrées depuis YouTube (Google Ireland Limited) en mode de confidentialité avancé et ne se chargent qu’après votre clic. C’est seulement alors que votre navigateur se connecte à YouTube, qui reçoit des données comme votre adresse IP et peut déposer des cookies (art. 6, par. 1, point a, RGPD ; votre clic vaut consentement).",
        },
      ],
    },
    {
      title: { en: "No tracking", de: "Kein Tracking", fr: "Pas de suivi" },
      body: [
        {
          en: "This site sets no cookies, uses no analytics and loads no fonts or scripts from third parties.",
          de: "Diese Seite setzt keine Cookies, nutzt keine Analyse-Tools und lädt keine Schriften oder Skripte von Dritten.",
          fr: "Ce site ne dépose aucun cookie, n’utilise aucun outil d’analyse et ne charge ni police ni script de tiers.",
        },
      ],
    },
    {
      title: { en: "Your rights", de: "Deine Rechte", fr: "Vos droits" },
      body: [
        {
          en: "You have the right to access, correction, deletion, restriction of processing, data portability and objection, and the right to complain to a data protection authority.",
          de: "Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde.",
          fr: "Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation du traitement, de portabilité des données et d’opposition, ainsi que du droit d’introduire une réclamation auprès d’une autorité de protection des données.",
        },
      ],
    },
  ],
};
