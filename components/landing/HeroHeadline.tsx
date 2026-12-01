"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { hero } from "@/lib/landingContent";

/**
 * The h1 cycles EN / TE / HI every 3s. All three lines share one grid cell, so the box is always as tall
 * as the tallest line and cycling never shifts layout. Screen readers only get the English line.
 */
export default function HeroHeadline() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduced) {
      setActive(0);
      return;
    }
    const id = window.setInterval(() => setActive((current) => (current + 1) % hero.headlines.length), 3000);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <h1
      id="hero-title"
      aria-live="off"
      className="lp-headline mt-6 text-[2.6rem] font-extrabold leading-[1.12] text-landing-ink sm:text-6xl md:text-[4.25rem] lg:text-[4.5rem]"
    >
      {hero.headlines.map((line, index) => (
        <span
          key={line.lang}
          lang={line.lang}
          aria-hidden={index === 0 ? undefined : true}
          data-active={index === active}
          className={line.lang === "en" ? "" : "font-bold leading-[1.3]"}
        >
          {line.text}
        </span>
      ))}
    </h1>
  );
}
