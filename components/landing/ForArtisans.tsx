import type { CSSProperties } from "react";
import { X } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { forArtisans } from "@/lib/landingContent";
import SectionHeading from "./SectionHeading";
import Stagger from "./Stagger";
import { container, section } from "./styles";

function DrawnCheck() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden>
      <circle cx="12" cy="12" r="11" className="fill-landing-leaf/10" />
      <path
        d="M6.5 12.5l3.5 3.5 7.5-8"
        fill="none"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lp-draw stroke-landing-leaf"
        style={{ "--len": 18 } as CSSProperties}
      />
    </svg>
  );
}

export default function ForArtisans() {
  const ours = forArtisans.rightHeader(BRAND.name);

  return (
    <section id="artisans" aria-labelledby="artisans-title" className={section}>
      <div className={container}>
        <SectionHeading id="artisans-title" label={forArtisans.label} title={forArtisans.title} intro={forArtisans.intro} />

        <div className="relative mx-auto mt-12 max-w-5xl rounded-3xl border border-landing-line bg-landing-white p-3 shadow-landing md:mt-16 md:p-4">
          {/* Highlight frame around our column (desktop) */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-3 right-3 hidden w-[calc(50%-0.75rem)] rounded-2xl border-2 border-landing-saffron bg-landing-cream/60 shadow-landing-glow md:inset-y-4 md:right-4 md:block md:w-[calc(50%-1rem)]"
          />

          <div className="relative hidden grid-cols-2 md:grid" aria-hidden>
            <p className="px-6 py-4 text-sm font-bold uppercase tracking-wider text-landing-muted">{forArtisans.leftHeader}</p>
            <p className="px-6 py-4 text-sm font-bold uppercase tracking-wider text-landing-saffron">{ours}</p>
          </div>

          <Stagger as="ul" step={120} className="relative space-y-3 md:space-y-0">
            {forArtisans.rows.map(([theirs, mine]) => (
              <div key={mine} className="grid gap-2 md:grid-cols-2 md:gap-0 md:border-t md:border-landing-line/70">
                <p className="flex items-start gap-3 rounded-2xl bg-landing-cream px-4 py-3 text-sm leading-6 text-landing-muted md:rounded-none md:bg-transparent md:px-6 md:py-5 md:text-base">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-landing-muted/70" aria-hidden />
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-wider md:sr-only">{forArtisans.leftHeader}</span>
                    {theirs}
                  </span>
                </p>
                <p className="flex items-start gap-3 rounded-2xl border-2 border-landing-saffron bg-landing-white px-4 py-3 text-sm font-semibold leading-6 text-landing-ink md:rounded-none md:border-0 md:bg-transparent md:px-6 md:py-5 md:text-base">
                  <span className="mt-0.5">
                    <DrawnCheck />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-landing-saffron md:sr-only">{ours}</span>
                    {mine}
                  </span>
                </p>
              </div>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
