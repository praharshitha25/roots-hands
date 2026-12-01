"use client";

import { useState } from "react";
import Image from "next/image";
import { CalendarDays, Hammer, MapPin, RotateCcw, ScrollText, UserRound } from "lucide-react";
import { heritage } from "@/lib/landingContent";

interface HeritageCardProps {
  title: string;
  maker: string;
  price: string;
  image: string;
  origin: string;
  technique: string;
  days: string;
  story: string;
}

/**
 * Flips on hover (fine pointers, via CSS), on keyboard focus, and on tap/click/Enter/Space.
 * Under reduced motion the flip becomes a crossfade (globals.css).
 */
export default function HeritageCard({ title, maker, price, image, origin, technique, days, story }: HeritageCardProps) {
  const [flipped, setFlipped] = useState(false);
  const labels = heritage.backLabels;
  const facts = [
    { icon: MapPin, label: labels.origin, value: origin },
    { icon: Hammer, label: labels.technique, value: technique },
    { icon: UserRound, label: labels.madeBy, value: maker },
    { icon: CalendarDays, label: labels.days, value: days },
  ];

  return (
    <div className="lp-flip mx-auto w-full max-w-md" data-flipped={flipped}>
      <button
        type="button"
        aria-pressed={flipped}
        onClick={() => setFlipped((v) => !v)}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) setFlipped(true);
        }}
        onBlur={() => setFlipped(false)}
        className="lp-flip-inner w-full rounded-3xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-saffron focus-visible:ring-offset-4 focus-visible:ring-offset-landing-cream"
      >
        {/* Front */}
        <span className="lp-face lp-front block overflow-hidden rounded-3xl border border-landing-line bg-landing-white shadow-landing">
          <span className="relative block aspect-[4/5] overflow-hidden bg-landing-line">
            <Image src={image} alt={title} fill sizes="(min-width: 1024px) 448px, 90vw" className="object-cover" />
          </span>
          <span className="flex items-end justify-between gap-4 p-6">
            <span>
              <span className="block font-display text-2xl font-bold text-landing-ink">{title}</span>
              <span className="mt-1 block text-sm text-landing-muted">
                {heritage.byPrefix} {maker}
              </span>
            </span>
            <span className="font-display text-2xl font-bold text-landing-saffron">{price}</span>
          </span>
          <span className="flex items-center gap-2 border-t border-landing-line px-6 py-3 text-xs font-semibold text-landing-muted">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden />
            {heritage.flipHint}
          </span>
        </span>

        {/* Back */}
        <span className="lp-face lp-back flex flex-col rounded-3xl border-2 border-landing-saffron bg-landing-white p-7 shadow-landing-glow">
          <span className="block font-display text-2xl font-bold text-landing-ink">{title}</span>
          <span className="mt-6 grid gap-4">
            {facts.map(({ icon: Icon, label, value }) => (
              <span key={label} className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-landing-marigold/20 text-landing-clay">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-wider text-landing-muted">{label}</span>
                  <span className="block font-semibold text-landing-ink">{value}</span>
                </span>
              </span>
            ))}
          </span>
          <span className="mt-6 block rounded-2xl bg-landing-cream p-5">
            <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-landing-muted">
              <ScrollText className="h-4 w-4 text-landing-clay" aria-hidden />
              {labels.story}
            </span>
            <span className="mt-2 block leading-7 text-landing-ink">{story}</span>
          </span>
          <span className="mt-auto flex items-center gap-2 pt-5 text-xs font-semibold text-landing-muted">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden />
            {heritage.flipBackHint}
          </span>
        </span>
      </button>
    </div>
  );
}
