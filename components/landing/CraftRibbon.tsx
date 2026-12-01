import { craftRibbon } from "@/lib/landingContent";

function Items({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={duplicate || undefined} data-dup={duplicate || undefined}>
      {craftRibbon.map((craft) => (
        <li key={craft} className="flex items-center whitespace-nowrap px-5 text-sm font-semibold tracking-wide text-landing-ink md:text-base">
          {craft}
          <span className="ml-10 h-1.5 w-1.5 rounded-full bg-landing-clay" aria-hidden />
        </li>
      ))}
    </ul>
  );
}

/** Thin marigold band; the list is duplicated for a seamless loop (static and wrapped under reduced motion). */
export default function CraftRibbon() {
  return (
    <div className="lp-marquee-wrap overflow-hidden border-y border-landing-marigold bg-landing-marigold py-3">
      <p className="sr-only">Crafts on the platform:</p>
      <div className="lp-marquee">
        <Items />
        <Items duplicate />
      </div>
    </div>
  );
}
