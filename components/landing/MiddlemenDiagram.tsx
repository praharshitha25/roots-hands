"use client";

import { Fragment } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import { noMiddlemen, RUPEE } from "@/lib/landingContent";

const MIDDLE = new Set([1, 2, 3]);

function Node({ label, strong = false }: { label: string; strong?: boolean }) {
  return (
    <span
      className={`inline-flex min-w-[7.5rem] items-center justify-center rounded-full px-4 py-2.5 text-sm font-bold md:min-w-0 ${
        strong ? "bg-landing-saffron text-landing-white" : "border border-landing-line bg-landing-white text-landing-ink"
      }`}
    >
      {label}
    </span>
  );
}

export default function MiddlemenDiagram() {
  const { ref, state } = useInView<HTMLDivElement>({ threshold: 0.4 });

  return (
    <div ref={ref} data-anim={state} role="img" aria-label={noMiddlemen.diagramLabel} className="mx-auto mt-12 max-w-4xl md:mt-16">
      <div aria-hidden className="grid gap-6 md:gap-10">
        {/* Usual chain */}
        <div className="rounded-3xl border border-landing-line bg-landing-cream p-5 md:p-7">
          <ol className="flex flex-col items-center gap-2 md:flex-row md:justify-between md:gap-2">
            {noMiddlemen.chain.map((label, index) => (
              <Fragment key={label}>
                {index > 0 ? (
                  <li className="text-landing-muted">
                    <ArrowRight className="hidden h-4 w-4 md:block" />
                    <ArrowDown className="h-4 w-4 md:hidden" />
                  </li>
                ) : null}
                <li className={MIDDLE.has(index) ? "lp-middle relative" : "relative"}>
                  <Node label={label} strong={!MIDDLE.has(index)} />
                  {MIDDLE.has(index) ? (
                    <span className="lp-strike absolute left-[-6%] top-1/2 h-[3px] w-[112%] -translate-y-1/2 -rotate-6 rounded-full bg-red-600" />
                  ) : null}
                </li>
              </Fragment>
            ))}
          </ol>
        </div>

        {/* Direct */}
        <div className="rounded-3xl border-2 border-landing-saffron bg-landing-white p-5 shadow-landing-glow md:p-7">
          <div className="flex flex-col items-center gap-2 md:flex-row md:gap-4">
            <Node label={noMiddlemen.direct[0]} strong />
            <div className="relative h-28 w-8 md:h-8 md:w-auto md:flex-1">
              {/* Line draws Maker to Buyer: left to right on desktop, top to bottom on mobile */}
              <span className="lp-direct-line absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 rounded-full bg-landing-saffron md:left-0 md:top-1/2 md:h-[3px] md:w-full md:-translate-y-1/2 md:translate-x-0" />
              <span className="lp-coin absolute top-0 flex h-8 w-8 items-center justify-center rounded-full bg-landing-marigold text-sm font-extrabold text-landing-ink shadow-md">
                {RUPEE}
              </span>
            </div>
            <Node label={noMiddlemen.direct[1]} strong />
          </div>
        </div>
      </div>
    </div>
  );
}
