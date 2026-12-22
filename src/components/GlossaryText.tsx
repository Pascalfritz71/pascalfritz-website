// Renders a text and gives the first mention of each glossary term a tooltip.
// Works without JavaScript: the explanation opens on hover and on keyboard focus.
// On phones it appears as a strip at the bottom of the screen (tap the word), so it never sticks out sideways.
import { glossary } from "@/content/glossary";
import type { Locale } from "@/i18n/config";

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const entries = glossary.flatMap((g, id) => g.match.map((m) => ({ m, id })));
entries.sort((a, b) => b.m.length - a.m.length);
const pattern = new RegExp(
  `(?<![\\p{L}\\d-])(${entries.map((e) => escape(e.m)).join("|")})(?![\\p{L}\\d])`,
  "gu",
);
const idOf = (word: string) => entries.find((e) => e.m === word)?.id;

export function GlossaryText({ text, locale }: { text: string; locale: Locale }) {
  const used = new Set<number>();
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const id = idOf(match[0]);
    if (id === undefined || used.has(id)) continue;
    used.add(id);
    parts.push(text.slice(last, match.index));
    parts.push(
      <span key={match.index} className="group/term relative inline">
        <span
          tabIndex={0}
          className="cursor-help underline decoration-cad/70 decoration-dotted decoration-[1.5px] underline-offset-[0.22em] outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-cad"
        >
          {match[0]}
        </span>
        <span
          role="tooltip"
          className="pointer-events-none invisible fixed inset-x-4 bottom-4 z-30 border border-line-strong bg-panel-hi px-3 py-2 text-[0.875rem] leading-snug font-normal text-fg opacity-0 shadow-lg transition-opacity group-hover/term:visible group-hover/term:opacity-100 group-focus-within/term:visible group-focus-within/term:opacity-100 sm:absolute sm:inset-x-auto sm:bottom-full sm:left-0 sm:mb-2 sm:w-[17rem]"
        >
          {glossary[id].text[locale]}
        </span>
      </span>,
    );
    last = match.index! + match[0].length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}
