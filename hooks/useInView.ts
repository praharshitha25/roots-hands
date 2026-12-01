"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Reveal state for scroll-triggered animation.
 * - "static": nothing to animate (SSR, no IntersectionObserver, or already on screen at mount) - show final state.
 * - "armed":  off screen and waiting - render the hidden start state.
 * - "in":     scrolled into view - play the entrance animation once.
 * Content is visible by default, so it never disappears if JS or IntersectionObserver is missing.
 */
export type RevealState = "static" | "armed" | "in";

interface Options {
  rootMargin?: string;
  threshold?: number;
}

export function useInView<T extends Element = HTMLDivElement>({ rootMargin = "0px 0px -10% 0px", threshold = 0.15 }: Options = {}) {
  const ref = useRef<T>(null);
  const [state, setState] = useState<RevealState>("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined" || !("IntersectionObserver" in window)) return;

    const rect = el.getBoundingClientRect();
    // Already visible on first paint: keep it static so it never flashes out and back in.
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    setState("armed");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState("in");
          observer.disconnect(); // once: true
        }
      },
      { rootMargin, threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, threshold]);

  return { ref, state, inView: state !== "armed" };
}
