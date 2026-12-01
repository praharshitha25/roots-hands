"use client";

import Link from "next/link";
import { ArrowRight, Palette, ShoppingBag } from "lucide-react";
import { useTilt } from "@/hooks/useTilt";

interface DoorCardProps {
  href: string;
  title: string;
  line: string;
  icon: "palette" | "bag";
  tone: "saffron" | "marigold";
}

// Saffron fill carries white text (5.2:1); marigold fill keeps ink text - never white on marigold.
const tones = {
  saffron: {
    card: "hover:bg-landing-saffron hover:border-landing-saffron focus-visible:bg-landing-saffron focus-visible:border-landing-saffron",
    text: "group-hover:text-landing-white group-focus-visible:text-landing-white",
    icon: "bg-landing-saffron/10 text-landing-saffron group-hover:bg-landing-white/20 group-hover:text-landing-white group-focus-visible:bg-landing-white/20 group-focus-visible:text-landing-white",
  },
  marigold: {
    card: "hover:bg-landing-marigold hover:border-landing-marigold focus-visible:bg-landing-marigold focus-visible:border-landing-marigold",
    text: "group-hover:text-landing-ink group-focus-visible:text-landing-ink",
    icon: "bg-landing-marigold/20 text-landing-clay group-hover:bg-landing-white/40 group-hover:text-landing-ink group-focus-visible:bg-landing-white/40 group-focus-visible:text-landing-ink",
  },
} as const;

const icons = { palette: Palette, bag: ShoppingBag } as const;

export default function DoorCard({ href, title, line, icon, tone }: DoorCardProps) {
  const Icon = icons[icon];
  const { ref, onPointerMove, onPointerLeave } = useTilt<HTMLAnchorElement>(6);
  const t = tones[tone];

  return (
    <Link
      ref={ref}
      href={href}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`lp-tilt group flex min-h-[160px] flex-col justify-between rounded-3xl border border-landing-line bg-landing-white p-5 shadow-landing transition-[background-color,border-color,box-shadow,transform] duration-200 ease-out hover:shadow-landing-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-landing-cream ${t.card}`}
    >
      <span className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-colors duration-200 ${t.icon}`}>
        <Icon className="h-6 w-6" aria-hidden />
      </span>
      <span className="mt-4 block">
        <span className={`flex items-center justify-between gap-3 font-display text-xl font-bold text-landing-ink transition-colors duration-200 ${t.text}`}>
          {title}
          <ArrowRight className="h-5 w-5 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1" aria-hidden />
        </span>
        <span className={`mt-1 block text-sm leading-6 text-landing-muted transition-colors duration-200 ${t.text}`}>{line}</span>
      </span>
    </Link>
  );
}
