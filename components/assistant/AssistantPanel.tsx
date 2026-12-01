"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bot, Maximize2, Mic, RotateCcw, Send, Trash2, X } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useT } from "@/context/LanguageContext";
import { BRAND } from "@/lib/brand";
import { welcomeText } from "@/lib/assistant/knowledge";
import { SPEECH_LOCALE } from "@/lib/voice/commands";
import { isSpeechRecognitionSupported, listenOnce, stopListening } from "@/lib/voice/speech";
import { useAssistant } from "./useAssistant";

interface AssistantPanelProps {
  variant: "widget" | "page";
  onClose?: () => void;
  /** Widget: true while open (orders are only loaded then). */
  active?: boolean;
}

/** The one help assistant: used by the floating widget and full screen on /chat. */
export default function AssistantPanel({ variant, onClose, active = true }: AssistantPanelProps) {
  const { t } = useT();
  const { messages, pending, chips, lang, askTopic, send, clear } = useAssistant(active);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [canDictate, setCanDictate] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => setCanDictate(isSpeechRecognitionSupported()), []);
  useEffect(() => () => stopListening(), []);
  useEffect(() => {
    if (active) inputRef.current?.focus();
  }, [active]);

  // Auto-scroll to the newest message / typing indicator.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, pending]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (pending || !input.trim()) return;
    void send(input);
    setInput("");
  };

  const dictate = async () => {
    if (listening) {
      stopListening();
      setListening(false);
      return;
    }
    setListening(true);
    const outcome = await listenOnce({ lang: SPEECH_LOCALE[lang], interimResults: true, maxAlternatives: 1, onInterim: setInput });
    setListening(false);
    if (outcome.alternatives[0]) setInput(outcome.alternatives[0]);
    inputRef.current?.focus();
  };

  const chipList = (
    <div className="flex flex-wrap gap-2">
      {chips.map((chip) => (
        <button
          key={chip.topicId}
          type="button"
          lang={lang}
          onClick={() => askTopic(chip.topicId, chip.label)}
          className="cursor-pointer rounded-full border border-brand-border bg-white px-3 py-1.5 text-left text-xs font-semibold text-textPrimary shadow-sm transition hover:border-primary hover:bg-primaryLight hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {chip.label}
        </button>
      ))}
    </div>
  );

  const page = variant === "page";

  return (
    <section
      className={`flex flex-col overflow-hidden bg-white ${page ? "min-h-[calc(100dvh-7rem)] lg:min-h-[calc(100dvh-9rem)]" : "h-full rounded-2xl border border-honeyBrown/25 shadow-[0_18px_55px_rgba(26,22,20,0.22)]"}`}
      aria-label={t("{brand} Assistant", { brand: BRAND.name })}
      data-testid="assistant-panel"
    >
      <header className="flex items-center gap-2 bg-primary px-3 py-2.5 text-white">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20">
          <Bot className="h-4 w-4" aria-hidden />
        </span>
        {/* In the small widget the header is busy (language switch + buttons): title for screen readers only. */}
        <h2 className={page ? "min-w-0 flex-1 truncate text-sm font-bold" : "sr-only"}>{t("{brand} Assistant", { brand: BRAND.name })}</h2>
        {page ? null : <span className="flex-1" aria-hidden />}
        <LanguageSwitcher className="scale-90" />
        <button type="button" onClick={clear} title={t("Clear chat")} aria-label={t("Clear chat")} className="rounded-full p-1.5 transition hover:bg-white/15">
          <Trash2 className="h-4 w-4" aria-hidden />
        </button>
        {!page ? (
          <>
            <Link href="/chat" onClick={onClose} title={t("Open full screen")} aria-label={t("Open full screen")} className="rounded-full p-1.5 transition hover:bg-white/15">
              <Maximize2 className="h-4 w-4" aria-hidden />
            </Link>
            <button type="button" onClick={onClose} aria-label={t("Close chat")} className="rounded-full p-1.5 transition hover:bg-white/15">
              <X className="h-4 w-4" aria-hidden />
            </button>
          </>
        ) : null}
      </header>

      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-creamBrown/35 p-3" aria-live="polite">
        {/* Start of every conversation: welcome + quick replies (work offline). */}
        <div className="space-y-2" lang={lang}>
          <p className="max-w-[88%] rounded-2xl rounded-bl-md bg-white px-3 py-2 text-sm leading-6 text-textPrimary shadow-sm">{welcomeText(lang, BRAND.name)}</p>
          {chipList}
        </div>

        {messages.map((message) =>
          message.role === "user" ? (
            <div key={message.id} className="flex justify-end">
              <p className="max-w-[85%] whitespace-pre-line rounded-2xl rounded-br-md bg-primary px-3 py-2 text-sm leading-6 text-white shadow-sm">{message.text}</p>
            </div>
          ) : (
            <div key={message.id} className="space-y-2">
              {message.failedQuestion ? (
                <div className="max-w-[88%] rounded-2xl rounded-bl-md border border-brand-border bg-white px-3 py-2 text-sm leading-6 text-textPrimary shadow-sm">
                  <p>{t("Couldn't reach the helper. Check your internet and try again.")}</p>
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => void send(message.failedQuestion!, { retry: true })}
                    className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-brand-brown px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-brown-dark disabled:opacity-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                    {t("Retry")}
                  </button>
                </div>
              ) : (
                <p className="max-w-[88%] whitespace-pre-line rounded-2xl rounded-bl-md bg-white px-3 py-2 text-sm leading-6 text-textPrimary shadow-sm">{message.text}</p>
              )}
              {message.actions?.length ? (
                <div className="flex flex-wrap gap-2">
                  {message.actions.map((action) => (
                    <Link
                      key={action.href}
                      href={action.href}
                      onClick={page ? undefined : onClose}
                      className="inline-flex items-center gap-1.5 rounded-full bg-brand-terracotta px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-brown"
                    >
                      {action.label}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  ))}
                </div>
              ) : null}
              {message.chips ? chipList : null}
            </div>
          ),
        )}

        {pending ? (
          <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-white px-3 py-3 shadow-sm" style={{ width: "fit-content" }} role="status" aria-label={t("The helper is typing")}>
            {[0, 150, 300].map((delay) => (
              <span key={delay} className="h-2 w-2 rounded-full bg-textSecondary/60 motion-safe:animate-bounce" style={{ animationDelay: `${delay}ms` }} />
            ))}
          </div>
        ) : null}
      </div>

      <form onSubmit={submit} className="flex gap-2 border-t border-border bg-white p-3">
        <input
          ref={inputRef}
          value={input}
          maxLength={500}
          lang={lang}
          onChange={(event) => setInput(event.target.value)}
          placeholder={t("Ask a question…")}
          aria-label={t("Ask a question…")}
          className="min-w-0 flex-1 rounded-full border border-border px-4 py-2 text-sm outline-none transition focus:border-primary"
        />
        {canDictate ? (
          <button
            type="button"
            onClick={() => void dictate()}
            aria-pressed={listening}
            aria-label={listening ? t("Stop listening") : t("Speak your question")}
            title={listening ? t("Stop listening") : t("Speak your question")}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition ${listening ? "border-brand-terracotta bg-brand-terracotta text-white motion-safe:animate-pulse" : "border-border text-textPrimary hover:border-primary hover:text-primary"}`}
          >
            <Mic className="h-4 w-4" aria-hidden />
          </button>
        ) : null}
        <button
          type="submit"
          disabled={pending || !input.trim()}
          aria-label={t("Send message")}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-brown text-white transition hover:bg-brand-brown-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send className="h-4 w-4" aria-hidden />
        </button>
      </form>
    </section>
  );
}
