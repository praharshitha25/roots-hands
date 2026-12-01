"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Languages } from "lucide-react";
import { hero } from "@/lib/landingContent";

// Per-photo parallax strength (max 20px of travel) and frame rotation.
const frames = [
  { depth: 20, rotate: -4, className: "left-0 top-6 w-[58%] z-10", sizes: "(min-width: 1024px) 340px, 58vw" },
  { depth: 10, rotate: 3, className: "right-0 top-0 w-[44%] z-20", sizes: "(min-width: 1024px) 260px, 44vw" },
  { depth: 16, rotate: -2, className: "right-[6%] bottom-0 w-[48%] z-30", sizes: "(min-width: 1024px) 280px, 48vw" },
];

export default function HeroCollage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const photoRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = rootRef.current;
      if (!root) return;
      const rect = root.getBoundingClientRect();
      // -1 when the collage centre is at the bottom of the viewport, +1 at the top.
      const progress = Math.max(-1, Math.min(1, 1 - (rect.top + rect.height / 2) / (window.innerHeight / 2)));
      photoRefs.current.forEach((el, i) => {
        if (el) el.style.translate = `0 ${(-progress * frames[i].depth).toFixed(1)}px`;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative mx-auto aspect-[1/1] w-full max-w-[560px] sm:aspect-[6/5] lg:aspect-[1/1]">
      {/* Soft marigold glow behind the photos */}
      <div aria-hidden className="absolute inset-[8%] -z-10 rounded-full bg-[radial-gradient(circle,rgba(245,165,36,0.45),rgba(245,165,36,0)_70%)] blur-2xl" />

      {hero.photos.map((photo, i) => (
        <div key={photo.src} ref={(el) => { photoRefs.current[i] = el; }} className={`lp-parallax absolute ${frames[i].className}`}>
          <div
            className="overflow-hidden rounded-3xl border-4 border-landing-white bg-landing-line shadow-landing"
            style={{ transform: `rotate(${frames[i].rotate}deg)` }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes={frames[i].sizes}
              priority={i === 0}
              className="aspect-[4/5] h-auto w-full object-cover"
            />
          </div>
        </div>
      ))}

      <div className="lp-bob absolute left-[2%] bottom-[14%] z-40 flex items-center gap-2 rounded-full border border-landing-white/70 bg-landing-white/80 px-3.5 py-2 text-xs font-semibold text-landing-ink shadow-landing backdrop-blur-md sm:text-sm">
        <span className="h-2.5 w-2.5 rounded-full bg-landing-leaf" aria-hidden />
        {hero.chips.order}
      </div>
      <div className="lp-bob lp-bob-delay absolute right-[2%] top-[42%] z-40 flex items-center gap-2 rounded-full border border-landing-white/70 bg-landing-white/80 px-3.5 py-2 text-xs font-semibold text-landing-ink shadow-landing backdrop-blur-md sm:text-sm">
        <Languages className="h-4 w-4 text-landing-saffron" aria-hidden />
        {hero.chips.listing}
      </div>
    </div>
  );
}
