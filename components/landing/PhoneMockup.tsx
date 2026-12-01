"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ClipboardList, PlusCircle, Wallet } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { languages, type LangCode } from "@/lib/landingContent";

const itemIcons = [PlusCircle, ClipboardList, Wallet];

export default function PhoneMockup() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [userPicked, setUserPicked] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabs = languages.tabs;
  const lang: LangCode = tabs[index].lang;
  const screen = languages.screens[lang];

  // Auto-cycle every 3.5s until the user picks a tab (never under reduced motion).
  useEffect(() => {
    if (userPicked || reduced) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % tabs.length), 3500);
    return () => window.clearInterval(id);
  }, [userPicked, reduced, tabs.length]);

  const pick = (next: number, focus = false) => {
    setUserPicked(true);
    setIndex(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = tabs.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (event.key in moves) {
      event.preventDefault();
      pick(moves[event.key], true);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[320px]">
      <div className="rounded-[2.5rem] border-[10px] border-landing-ink bg-landing-ink p-0 shadow-[0_30px_60px_-30px_rgba(42,26,16,0.6)]">
        <div className="overflow-hidden rounded-[1.9rem] bg-landing-cream">
          {/* Notch */}
          <div className="flex justify-center bg-landing-cream pt-2">
            <span className="h-1.5 w-16 rounded-full bg-landing-ink/20" aria-hidden />
          </div>

          <div role="tablist" aria-label={languages.tabsLabel} className="mx-3 mt-3 grid grid-cols-3 gap-1 rounded-full bg-landing-line/70 p-1">
            {tabs.map((tab, i) => (
              <button
                key={tab.lang}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`phone-tab-${tab.lang}`}
                type="button"
                role="tab"
                lang={tab.lang}
                aria-selected={i === index}
                aria-controls="phone-panel"
                tabIndex={i === index ? 0 : -1}
                onClick={() => pick(i)}
                onKeyDown={onKeyDown}
                className={`rounded-full px-2 py-1.5 text-xs font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-saffron ${
                  i === index ? "bg-landing-saffron text-landing-white" : "text-landing-ink hover:bg-landing-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div id="phone-panel" role="tabpanel" aria-labelledby={`phone-tab-${lang}`} lang={lang} className="min-h-[420px] px-4 pb-6 pt-5">
            <div key={lang} className="lp-fade-in">
              <p className="text-lg font-bold text-landing-ink">{screen.shop}</p>
              <ul className="mt-4 grid gap-2.5">
                {screen.items.map((item, i) => {
                  const Icon = itemIcons[i];
                  return (
                    <li key={item} className="flex items-center gap-3 rounded-2xl border border-landing-line bg-landing-white px-3.5 py-3 text-sm font-semibold text-landing-ink">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-landing-marigold/25 text-landing-clay">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      {item}
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-landing-line bg-landing-white p-2.5">
                <Image src={languages.productImage.src} alt={languages.productImage.alt} width={56} height={56} className="h-14 w-14 rounded-xl object-cover" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-landing-ink">{screen.product}</span>
                  <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-landing-leaf/10 px-2 py-0.5 text-[11px] font-bold text-landing-leaf">
                    <span className="h-1.5 w-1.5 rounded-full bg-landing-leaf" aria-hidden />
                    {screen.status}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
