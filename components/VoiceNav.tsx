"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AlertCircle, Loader2, Mic, MicOff, RotateCcw } from "lucide-react";
import BottomSheet from "@/components/BottomSheet";
import { useT } from "@/context/LanguageContext";
import { translate, type TKey } from "@/lib/i18n";
import { EXAMPLES, INTENTS, matchCommand, matchLanguage, SPEECH_LOCALE, VOICE_LANGUAGES, type Intent, type IntentId, type VoiceLang } from "@/lib/voice/commands";
import { isSpeechRecognitionSupported, listenOnce, speak, stopListening, type ListenError } from "@/lib/voice/speech";

const OPEN_EVENT = "ac:voice-open";
/** Fired when "add product" is said while already on the products page (no remount there). */
export const ADD_PRODUCT_EVENT = "ac:add-product";
const SESSION_KEY = "ac-voice-lang";
const OPENING_MS = 600;

/** Opens the voice sheet from anywhere on an artisan page; with an intent it runs that command directly. */
export function openVoiceNav(intent?: IntentId) {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { intent } }));
}

type Step = "language" | "listening" | "opening" | "nomatch" | "error" | "unsupported";

const ERROR_TEXT: Record<ListenError, TKey> = {
  "not-allowed": "The microphone is blocked. Click the lock icon next to the address bar, allow Microphone, then tap Try again.",
  "no-speech": "I didn't hear anything. Tap Try again and speak when the mic is on.",
  network: "Voice needs an internet connection. Check it and try again.",
  "audio-capture": "No microphone was found on this device.",
  unsupported: "Voice works in Chrome. You can still tap a command below.",
  other: "Something went wrong with voice. You can tap a command below.",
};

function readSessionLang(): VoiceLang | null {
  try {
    const saved = window.sessionStorage.getItem(SESSION_KEY);
    return saved === "en" || saved === "te" || saved === "hi" ? saved : null;
  } catch {
    return null;
  }
}

function saveSessionLang(lang: VoiceLang) {
  try {
    window.sessionStorage.setItem(SESSION_KEY, lang);
  } catch {
    // Not remembered; the app language is preselected next time.
  }
}

/** Floating mic + voice sheet for artisan pages (mounted by the artisan AppShell). */
export default function VoiceNav() {
  const router = useRouter();
  const pathname = usePathname();
  const { t, lang: appLang } = useT();

  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("language");
  const [voiceLang, setVoiceLang] = useState<VoiceLang>("en");
  const [interim, setInterim] = useState("");
  const [heard, setHeard] = useState("");
  const [error, setError] = useState<ListenError>("other");
  const [opening, setOpening] = useState<Intent | null>(null);
  const run = useRef(0); // bumps on every start / close so late results from an old recognition are ignored
  const timer = useRef<number>(0);

  // Text inside the sheet follows the chosen voice language once one is picked.
  const vt = useCallback((key: TKey, vars?: Record<string, string>) => translate(voiceLang, key, vars), [voiceLang]);

  const close = useCallback(() => {
    run.current++;
    window.clearTimeout(timer.current);
    stopListening();
    setOpen(false);
  }, []);

  const go = useCallback(
    (intent: Intent, lang: VoiceLang) => {
      run.current++;
      stopListening();
      setOpening(intent);
      setStep("opening");
      const message = intent.route ? translate(lang, "Opening {page}…", { page: translate(lang, intent.label) }) : translate(lang, "Going back…");
      speak(message, SPEECH_LOCALE[lang]);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        if (!intent.route) router.back();
        else {
          router.push(intent.route);
          if (intent.id === "addProduct") window.dispatchEvent(new Event(ADD_PRODUCT_EVENT));
        }
        close();
      }, OPENING_MS);
    },
    [router, close],
  );

  const listenForCommand = useCallback(
    async (lang: VoiceLang) => {
      const token = ++run.current;
      setVoiceLang(lang);
      saveSessionLang(lang);
      setInterim("");
      setHeard("");
      setStep("listening");
      const outcome = await listenOnce({ lang: SPEECH_LOCALE[lang], interimResults: true, maxAlternatives: 5, onInterim: (text) => token === run.current && setInterim(text) });
      if (token !== run.current || outcome.aborted) return;
      if (outcome.error) {
        setError(outcome.error);
        setStep(outcome.error === "unsupported" ? "unsupported" : "error");
        return;
      }
      const match = matchCommand(outcome.alternatives);
      if (match) go(match.intent, lang);
      else {
        setHeard(outcome.alternatives[0] ?? "");
        setStep("nomatch");
      }
    },
    [go],
  );

  const start = useCallback(
    async (intent?: IntentId) => {
      const preselect = readSessionLang() ?? appLang;
      setVoiceLang(preselect);
      setOpen(true);
      if (intent) {
        go(INTENTS[intent], appLang);
        return;
      }
      if (!isSpeechRecognitionSupported()) {
        setError("unsupported");
        setStep("unsupported");
        return;
      }
      setStep("language");
      // Short listen in English for the language name; tapping a button works at any time.
      const token = ++run.current;
      const outcome = await listenOnce({ lang: "en-IN", interimResults: false, maxAlternatives: 5 });
      if (token !== run.current || outcome.aborted) return;
      if (outcome.error === "not-allowed" || outcome.error === "audio-capture") {
        setError(outcome.error);
        setStep("error");
        return;
      }
      const spoken = matchLanguage(outcome.alternatives);
      if (spoken) void listenForCommand(spoken);
    },
    [appLang, go, listenForCommand],
  );

  // External openers (dashboard button / chips).
  useEffect(() => {
    const onOpen = (event: Event) => void start((event as CustomEvent<{ intent?: IntentId }>).detail?.intent);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, [start]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Stop listening on route change and unmount.
  useEffect(() => {
    close();
  }, [pathname, close]);
  useEffect(() => () => {
    window.clearTimeout(timer.current);
    stopListening();
  }, []);

  const chipLang: VoiceLang = step === "unsupported" ? appLang : voiceLang;
  const chips = (
    <div className="mt-4">
      <p className="text-sm font-semibold text-textSecondary">{translate(chipLang, "Try one of these:")}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {EXAMPLES[chipLang].map((example) => (
          <button
            key={example.intent}
            type="button"
            lang={chipLang}
            onClick={() => go(INTENTS[example.intent], chipLang)}
            className="cursor-pointer rounded-full border border-brand-border bg-white px-3 py-2 text-sm font-semibold text-textPrimary shadow-sm transition hover:border-primary hover:bg-primaryLight hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {example.phrase}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => void start()}
        aria-label={t("Voice navigation")}
        title={t("Voice navigation")}
        className="fixed bottom-[5.5rem] right-6 z-[80] flex h-12 w-12 items-center justify-center rounded-full bg-brand-terracotta text-white shadow-[0_12px_30px_rgba(196,98,45,0.4)] transition hover:-translate-y-0.5 hover:bg-brand-brown focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primaryLight lg:bottom-24"
      >
        <Mic className="h-5 w-5" aria-hidden />
      </button>

      <BottomSheet open={open} onClose={close} title="Voice Command">
        <div className="py-4" aria-live="polite">
          {step === "language" ? (
            <div>
              <h3 className="text-center text-xl font-bold">{t("Which language?")}</h3>
              <p className="mt-1 text-center text-sm text-textSecondary">{t("Tap a language or say its name")}</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {VOICE_LANGUAGES.map((option) => {
                  const selected = option.lang === voiceLang;
                  return (
                    <button
                      key={option.lang}
                      type="button"
                      lang={option.lang}
                      aria-pressed={selected}
                      onClick={() => void listenForCommand(option.lang)}
                      className={`cursor-pointer rounded-2xl border-2 px-4 py-5 text-xl font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primaryLight ${
                        selected ? "border-brand-brown bg-brand-brown text-white shadow-md" : "border-brand-border bg-white text-textPrimary hover:border-primary"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 flex items-center justify-center gap-2 text-xs text-textSecondary">
                <Mic className="h-3.5 w-3.5 motion-safe:animate-pulse" aria-hidden />
                {t("Listening for the language…")}
              </p>
            </div>
          ) : null}

          {step === "listening" ? (
            <div className="text-center" lang={voiceLang}>
              <h3 className="text-3xl font-bold">{vt("Speak now…")}</h3>
              <div className="relative mx-auto mt-6 flex h-24 w-24 items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-brand-terracotta/30 motion-safe:animate-ping" aria-hidden />
                <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-brand-terracotta text-white">
                  <Mic className="h-9 w-9" aria-hidden />
                </span>
              </div>
              <p className="mt-5 min-h-[3rem] text-lg font-semibold text-textPrimary">{interim}</p>
              <button
                type="button"
                onClick={() => {
                  run.current++;
                  stopListening();
                  setStep("language");
                }}
                className="mt-2 cursor-pointer text-sm font-semibold text-primary underline-offset-2 hover:underline">
                {vt("Change language")}
              </button>
            </div>
          ) : null}

          {step === "opening" && opening ? (
            <div className="flex flex-col items-center py-6 text-center" lang={voiceLang}>
              <Loader2 className="h-10 w-10 text-primary motion-safe:animate-spin" aria-hidden />
              <p className="mt-4 text-2xl font-bold">
                {opening.route ? vt("Opening {page}…", { page: vt(opening.label as TKey) }) : vt("Going back…")}
              </p>
            </div>
          ) : null}

          {step === "nomatch" ? (
            <div lang={voiceLang}>
              <div className="flex items-center gap-2 text-lg font-bold">
                <AlertCircle className="h-5 w-5 text-brand-terracotta" aria-hidden />
                {vt("Sorry, I didn't catch that")}
              </div>
              {heard ? <p className="mt-2 text-textSecondary">{vt("You said: \"{text}\"", { text: heard })}</p> : null}
              {chips}
              <TryAgain label={vt("Try again")} onClick={() => void listenForCommand(voiceLang)} />
            </div>
          ) : null}

          {step === "error" || step === "unsupported" ? (
            <div lang={chipLang}>
              <div className="flex items-start gap-2 rounded-xl bg-primaryLight/60 p-3 font-semibold text-textPrimary" role="alert">
                <MicOff className="mt-0.5 h-5 w-5 shrink-0 text-brand-terracotta" aria-hidden />
                <span>{translate(chipLang, ERROR_TEXT[error])}</span>
              </div>
              {chips}
              {step === "error" ? <TryAgain label={vt("Try again")} onClick={() => void listenForCommand(voiceLang)} /> : null}
            </div>
          ) : null}
        </div>
      </BottomSheet>
    </>
  );
}

function TryAgain({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-brown px-4 py-3 font-semibold text-white transition hover:bg-brand-brown-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primaryLight"
    >
      <RotateCcw className="h-4 w-4" aria-hidden />
      {label}
    </button>
  );
}
