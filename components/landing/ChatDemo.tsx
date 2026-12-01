"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Bot, Mic, RotateCcw } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { aiGuide } from "@/lib/landingContent";

const TYPING_MS = 700;
const CHAR_MS = 25;
const PAUSE_MS = 600;

const script = aiGuide.script;
const ALL = { shown: script.length, typing: -1, chars: Infinity };

interface Progress {
  /** Number of messages that have started appearing. */
  shown: number;
  /** Index of the bot message currently showing the 3-dot indicator, or -1. */
  typing: number;
  /** Characters revealed of the last shown message (Infinity = all). */
  chars: number;
}

/** Split into user-perceived characters so Telugu/Hindi syllables never render half-typed. */
function graphemes(text: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    return Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

const wait = (ms: number, signal: { cancelled: boolean }) =>
  new Promise<boolean>((resolve) => setTimeout(() => resolve(!signal.cancelled), ms));

/**
 * Plays the scripted chat once when it scrolls into view. Every bubble is always rendered at full size
 * (unshown ones are invisible), so nothing below moves while messages appear. Screen readers get a static transcript.
 */
export default function ChatDemo() {
  const { ref, state } = useInView<HTMLDivElement>({ threshold: 0.35 });
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState<Progress>(ALL);
  const [playing, setPlaying] = useState(false);
  const run = useRef({ cancelled: false });

  const play = useCallback(async () => {
    run.current.cancelled = true;
    const signal = { cancelled: false };
    run.current = signal;
    setPlaying(true);
    setProgress({ shown: 0, typing: -1, chars: 0 });
    if (!(await wait(300, signal))) return;

    for (let i = 0; i < script.length; i++) {
      const message = script[i];
      if (message.from === "user") {
        setProgress({ shown: i + 1, typing: -1, chars: Infinity });
        if (!(await wait(PAUSE_MS, signal))) return;
        continue;
      }
      setProgress({ shown: i + 1, typing: i, chars: 0 });
      if (!(await wait(TYPING_MS, signal))) return;
      const length = graphemes(message.text).length;
      for (let c = 1; c <= length; c++) {
        setProgress({ shown: i + 1, typing: -1, chars: c });
        if (!(await wait(CHAR_MS, signal))) return;
      }
      setProgress({ shown: i + 1, typing: -1, chars: Infinity });
      if (!(await wait(PAUSE_MS, signal))) return;
    }
    setPlaying(false);
  }, []);

  useEffect(() => {
    if (reduced) {
      run.current.cancelled = true;
      setProgress(ALL);
      setPlaying(false);
      return;
    }
    if (state === "armed") setProgress({ shown: 0, typing: -1, chars: 0 });
    if (state === "in") void play();
  }, [state, reduced, play]);

  useEffect(() => () => {
    run.current.cancelled = true;
  }, []);

  return (
    <div ref={ref} className="mx-auto w-full max-w-lg">
      <div className="overflow-hidden rounded-3xl bg-landing-white text-landing-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
        <div className="flex items-center gap-3 border-b border-landing-line px-5 py-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-landing-indigo text-landing-white">
            <Bot className="h-5 w-5" aria-hidden />
          </span>
          <span className="flex-1">
            <span className="block font-bold">{aiGuide.chatTitle}</span>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-landing-leaf">
              <span className="h-1.5 w-1.5 rounded-full bg-landing-leaf" aria-hidden />
              {aiGuide.chatStatus}
            </span>
          </span>
          {!reduced ? (
            <button
              type="button"
              onClick={() => void play()}
              disabled={playing}
              className="inline-flex items-center gap-1.5 rounded-full border border-landing-line px-3 py-1.5 text-xs font-bold text-landing-ink transition-colors hover:border-landing-saffron hover:text-landing-saffron focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-saffron disabled:cursor-default disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden />
              {aiGuide.replay}
            </button>
          ) : null}
        </div>

        {/* Static transcript for assistive tech */}
        <ol className="sr-only" aria-label={aiGuide.chatLabel}>
          {script.map((message, i) => (
            <li key={i} lang={message.lang}>
              {message.text}
            </li>
          ))}
        </ol>

        <ol aria-hidden className="flex flex-col gap-3 bg-landing-cream px-4 py-5 sm:px-5">
          {script.map((message, i) => {
            const visible = i < progress.shown;
            const isTyping = progress.typing === i;
            const isLast = i === progress.shown - 1;
            const typed = isLast && Number.isFinite(progress.chars) ? graphemes(message.text).slice(0, progress.chars).join("") : message.text;
            const user = message.from === "user";
            return (
              <li key={i} className={`flex ${user ? "justify-end" : "justify-start"} ${visible ? "lp-msg" : "invisible"}`}>
                <span
                  lang={message.lang}
                  className={`relative max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-6 ${
                    user ? "rounded-br-md bg-landing-saffron text-landing-white" : "rounded-bl-md border border-landing-line bg-landing-white text-landing-ink"
                  }`}
                >
                  {/* Full text reserves the final size; the typed text sits on top. */}
                  <span className={isTyping || typed !== message.text ? "invisible" : undefined}>{message.text}</span>
                  {typed !== message.text && !isTyping ? <span className="absolute inset-0 px-4 py-2.5">{typed}</span> : null}
                  {isTyping ? (
                    <span className="absolute inset-0 flex items-center gap-1 px-4">
                      <span className="lp-dot h-2 w-2 rounded-full bg-landing-muted" />
                      <span className="lp-dot h-2 w-2 rounded-full bg-landing-muted" />
                      <span className="lp-dot h-2 w-2 rounded-full bg-landing-muted" />
                    </span>
                  ) : null}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Decorative voice input */}
      <div aria-hidden className="mt-8 flex items-center justify-center gap-5">
        <span className="lp-pulse relative flex h-16 w-16 items-center justify-center rounded-full bg-landing-marigold text-landing-ink">
          <Mic className="relative h-7 w-7" />
        </span>
        <span className="flex h-10 items-center gap-1.5">
          {[0, 1, 2, 3, 4].map((bar) => (
            <span key={bar} className="lp-wave block h-full w-1.5 rounded-full bg-landing-marigold" style={{ animationDelay: `${bar * 120}ms` }} />
          ))}
        </span>
      </div>
    </div>
  );
}
