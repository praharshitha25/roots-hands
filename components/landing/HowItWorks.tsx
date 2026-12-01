"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import { howItWorks } from "@/lib/landingContent";
import SectionHeading from "./SectionHeading";
import { container, primaryButton, section } from "./styles";

type LaneKey = keyof typeof howItWorks.lanes;
const laneKeys: LaneKey[] = ["artisan", "buyer"];

function Lane({ laneKey }: { laneKey: LaneKey }) {
  const lane = howItWorks.lanes[laneKey];
  const { ref, state } = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <div ref={ref} data-anim={state} className="rounded-3xl border border-landing-line bg-landing-white p-6 shadow-landing md:p-8">
      <h3 className="font-display text-2xl font-bold text-landing-ink">{lane.heading}</h3>
      <ol className="relative mt-6">
        {/* Dashed connector, revealed top to bottom */}
        <span aria-hidden className="lp-connector absolute bottom-6 left-6 top-6 w-px -translate-x-1/2">
          <svg className="h-full w-[2px] overflow-visible" preserveAspectRatio="none" viewBox="0 0 2 100">
            <line x1="1" y1="0" x2="1" y2="100" strokeWidth="2" strokeDasharray="5 6" vectorEffect="non-scaling-stroke" className="stroke-landing-saffron" />
          </svg>
        </span>
        {lane.steps.map((step, i) => (
          <li key={step.title} className="lp-step relative flex gap-4 pb-6 last:pb-0" style={{ "--i": i } as CSSProperties}>
            <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-landing-saffron font-display text-lg font-bold text-landing-white ring-4 ring-landing-white">
              {i + 1}
            </span>
            <span className="pt-1.5">
              <span className="block font-bold text-landing-ink md:text-lg">{step.title}</span>
              {step.body ? <span className="mt-0.5 block leading-6 text-landing-muted">{step.body}</span> : null}
            </span>
          </li>
        ))}
      </ol>
      <Link href={lane.href} className={`${primaryButton} mt-8`}>
        {lane.cta}
        <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </div>
  );
}

export default function HowItWorks() {
  const [active, setActive] = useState<LaneKey>("artisan");
  const tabRefs = useRef<Record<LaneKey, HTMLButtonElement | null>>({ artisan: null, buyer: null });
  const activeIndex = laneKeys.indexOf(active);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next: LaneKey = event.key === "Home" ? "artisan" : event.key === "End" ? "buyer" : active === "artisan" ? "buyer" : "artisan";
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="how" aria-labelledby="how-title" className={`${section} bg-landing-white/60`}>
      <div className={container}>
        <SectionHeading id="how-title" title={howItWorks.title} />

        {/* Segmented toggle (hidden at >= 1280px, where both lanes show side by side) */}
        <div className="mt-10 flex justify-center xl:hidden">
          <div role="tablist" aria-label={howItWorks.toggleLabel} className="relative grid w-full max-w-sm grid-cols-2 rounded-full border border-landing-line bg-landing-white p-1 shadow-landing">
            <span
              aria-hidden
              className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-landing-saffron transition-transform duration-300 ease-out"
              style={{ transform: `translateX(${activeIndex * 100}%)` }}
            />
            {laneKeys.map((key) => (
              <button
                key={key}
                ref={(el) => {
                  tabRefs.current[key] = el;
                }}
                id={`how-tab-${key}`}
                type="button"
                role="tab"
                aria-selected={active === key}
                aria-controls={`how-panel-${key}`}
                tabIndex={active === key ? 0 : -1}
                onClick={() => setActive(key)}
                onKeyDown={onKeyDown}
                className={`relative z-10 rounded-full px-4 py-2.5 text-sm font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-saffron focus-visible:ring-offset-2 ${
                  active === key ? "text-landing-white" : "text-landing-ink"
                }`}
              >
                {howItWorks.lanes[key].tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-8 grid max-w-2xl gap-8 xl:mt-14 xl:max-w-none xl:grid-cols-2">
          {laneKeys.map((key) => (
            <div key={key} id={`how-panel-${key}`} role="tabpanel" aria-labelledby={`how-tab-${key}`} className={active === key ? "" : "hidden xl:block"}>
              <Lane laneKey={key} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
