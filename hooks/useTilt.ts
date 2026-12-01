"use client";

import { useCallback, useRef } from "react";

/**
 * Subtle 3D tilt toward the cursor. Desktop (fine pointer + hover) only, skipped under reduced motion.
 * Writes the transform straight to the element so moving the mouse never re-renders React.
 */
export function useTilt<T extends HTMLElement>(maxDeg = 6) {
  const ref = useRef<T>(null);
  const frame = useRef<number>(0);

  const allowed = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onPointerMove = useCallback(
    (event: React.PointerEvent<T>) => {
      const el = ref.current;
      if (!el || event.pointerType !== "mouse" || !allowed()) return;
      const { clientX, clientY } = event;
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const x = (clientX - rect.left) / rect.width - 0.5;
        const y = (clientY - rect.top) / rect.height - 0.5;
        el.style.setProperty("--tilt-x", `${(-y * 2 * maxDeg).toFixed(2)}deg`);
        el.style.setProperty("--tilt-y", `${(x * 2 * maxDeg).toFixed(2)}deg`);
      });
    },
    [maxDeg],
  );

  const onPointerLeave = useCallback(() => {
    const el = ref.current;
    cancelAnimationFrame(frame.current);
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  }, []);

  return { ref, onPointerMove, onPointerLeave };
}
