"use client";

import { useState } from "react";

interface PlaceholderMediaProps {
  label: string;
  ratio?: "square" | "video" | "wide";
  tone?: "amber" | "clay" | "green" | "rose";
  src?: string;
}

const ratioClass: Record<NonNullable<PlaceholderMediaProps["ratio"]>, string> = {
  square: "aspect-square",
  video: "aspect-video",
  wide: "aspect-[4/3]",
};

const toneClass: Record<NonNullable<PlaceholderMediaProps["tone"]>, string> = {
  amber: "from-amber-100 via-orange-100 to-yellow-200 text-amber-900",
  clay: "from-creamBrown via-white to-sandBrown text-honeyBrown",
  green: "from-emerald-100 via-lime-100 to-teal-200 text-emerald-900",
  rose: "from-rose-100 via-orange-100 to-pink-200 text-rose-900",
};

export default function PlaceholderMedia({ label, ratio = "square", tone = "amber", src }: PlaceholderMediaProps) {
  // Remember which src failed so a new src (e.g. the next gallery slide) gets a fresh try.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (src && src !== failedSrc) {
    return (
      <div className={`${ratioClass[ratio]} w-full overflow-hidden bg-primaryLight`}>
        <img src={src} alt={label} className="h-full w-full object-cover" loading="lazy" onError={() => setFailedSrc(src)} />
      </div>
    );
  }

  return (
    <div className={`${ratioClass[ratio]} flex w-full items-center justify-center bg-gradient-to-br ${toneClass[tone]}`}>
      <span className="px-4 text-center text-sm font-semibold">{label}</span>
    </div>
  );
}
