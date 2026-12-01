"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { useTilt } from "@/hooks/useTilt";
import { featured, ROUTES } from "@/lib/landingContent";
import { focusRing } from "./styles";

export interface CarouselItem {
  id: string;
  title: string;
  image: string;
  maker: string;
  craft: string;
  price: string;
}

function CraftCard({ item }: { item: CarouselItem }) {
  const { ref, onPointerMove, onPointerLeave } = useTilt<HTMLElement>(4);
  const [saved, setSaved] = useState(false);
  const [pop, setPop] = useState(false);

  return (
    <article
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="lp-tilt group relative h-full overflow-hidden rounded-3xl border border-landing-line bg-landing-white shadow-landing transition-[border-color,box-shadow,transform] duration-200 ease-out hover:border-landing-saffron hover:shadow-landing-glow"
    >
      <Link href={ROUTES.consumerSignup} className={`block rounded-3xl ${focusRing}`}>
        <span className="relative block aspect-square overflow-hidden bg-landing-line">
          <Image src={item.image} alt={item.title} fill sizes="(min-width: 1280px) 290px, (min-width: 768px) 31vw, (min-width: 640px) 45vw, 78vw" className="object-cover transition-transform duration-200 ease-out group-hover:scale-105" />
        </span>
        <span className="block p-5">
          <span className="inline-flex rounded-full bg-landing-marigold/20 px-3 py-1 text-xs font-bold text-landing-clay">{item.craft}</span>
          <span className="mt-3 block font-display text-lg font-bold leading-snug text-landing-ink">{item.title}</span>
          <span className="mt-1 block text-sm text-landing-muted">
            {featured.byPrefix} {item.maker}
          </span>
          <span className="mt-3 block text-lg font-bold text-landing-saffron">{item.price}</span>
        </span>
      </Link>
      <button
        type="button"
        aria-pressed={saved}
        aria-label={featured.save(item.title)}
        onClick={() => {
          setSaved((v) => !v);
          setPop(true);
        }}
        onAnimationEnd={() => setPop(false)}
        className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-landing-white/90 text-landing-saffron shadow-md backdrop-blur ${focusRing} ${pop ? "lp-heart-pop" : ""}`}
      >
        <Heart className="h-5 w-5" fill={saved ? "currentColor" : "none"} aria-hidden />
      </button>
    </article>
  );
}

export default function CraftCarousel({ items }: { items: CarouselItem[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setEdges({
      start: track.scrollLeft <= 4,
      end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    const first = track?.querySelector("li");
    if (!track || !first) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * (first.offsetWidth + gap), behavior: reduce ? "auto" : "smooth" });
  };

  const arrow = `hidden h-12 w-12 items-center justify-center rounded-full border border-landing-line bg-landing-white text-landing-ink shadow-landing transition duration-200 hover:border-landing-saffron hover:text-landing-saffron disabled:cursor-not-allowed disabled:opacity-40 md:flex ${focusRing}`;

  return (
    <div className="mt-12 md:mt-16">
      <div className="mb-5 flex justify-end gap-3">
        <button type="button" className={arrow} onClick={() => scrollByCard(-1)} disabled={edges.start} aria-label={featured.prev} aria-controls="craft-track">
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <button type="button" className={arrow} onClick={() => scrollByCard(1)} disabled={edges.end} aria-label={featured.next} aria-controls="craft-track">
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <ul
        id="craft-track"
        ref={trackRef}
        onScroll={updateEdges}
        aria-label={featured.carouselLabel}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-6 pt-2 md:-mx-8 md:scroll-px-8 md:px-8"
      >
        {items.map((item) => (
          <li key={item.id} className="w-[78%] shrink-0 snap-start sm:w-[45%] md:w-[31%] xl:w-[calc(25%-15px)]">
            <CraftCard item={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}
