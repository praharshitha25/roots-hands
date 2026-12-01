"use client";

import type { CSSProperties, ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
}

/** Fade-up 16px / 500ms on first scroll into view. Visible by default; CSS lives under .landing in globals.css. */
export default function Reveal({ children, delay = 0, className, as: Tag = "div" }: RevealProps) {
  const { ref, state } = useInView<HTMLDivElement>();
  return (
    <Tag
      ref={ref as React.Ref<never>}
      data-reveal={state}
      className={className}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
