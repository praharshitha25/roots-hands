// Thin wrapper around the browser Web Speech API (no dependencies). Only one recognition runs at a time.

// Minimal typings: SpeechRecognition is not in TypeScript's DOM lib.
interface RecognitionAlternative {
  transcript: string;
}
interface RecognitionResult {
  readonly length: number;
  readonly isFinal: boolean;
  [index: number]: RecognitionAlternative;
}
interface RecognitionEvent {
  readonly resultIndex: number;
  readonly results: { readonly length: number; [index: number]: RecognitionResult };
}
interface RecognitionErrorEvent {
  readonly error: string;
}
interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: ((event: RecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
type RecognitionCtor = new () => Recognition;

function getCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getCtor() !== null;
}

/** Normalised error kinds the UI shows messages for. */
export type ListenError = "not-allowed" | "no-speech" | "network" | "audio-capture" | "unsupported" | "other";

export interface ListenOptions {
  lang: string;
  interimResults?: boolean;
  maxAlternatives?: number;
  onInterim?: (text: string) => void;
}

export interface ListenOutcome {
  /** Every alternative of every final result, most confident first. Empty if nothing was heard. */
  alternatives: string[];
  error: ListenError | null;
  aborted: boolean;
}

let active: { recognition: Recognition; finish: (outcome: ListenOutcome) => void } | null = null;

/** Stops whatever is listening right now (sheet closed, route change, unmount). */
export function stopListening() {
  if (!active) return;
  const current = active;
  active = null;
  try {
    current.recognition.abort();
  } catch {
    // Already stopped.
  }
  current.finish({ alternatives: [], error: null, aborted: true });
}

/** Listens for one utterance. Starting a new one aborts the previous one. */
export function listenOnce({ lang, interimResults = true, maxAlternatives = 5, onInterim }: ListenOptions): Promise<ListenOutcome> {
  stopListening();
  const Ctor = getCtor();
  if (!Ctor) return Promise.resolve({ alternatives: [], error: "unsupported", aborted: false });

  return new Promise<ListenOutcome>((resolve) => {
    let settled = false;
    const finals: string[] = [];
    let error: ListenError | null = null;
    const finish = (outcome: ListenOutcome) => {
      if (settled) return;
      settled = true;
      resolve(outcome);
    };

    let recognition: Recognition;
    try {
      recognition = new Ctor();
    } catch {
      finish({ alternatives: [], error: "unsupported", aborted: false });
      return;
    }
    recognition.lang = lang;
    recognition.continuous = false;
    recognition.interimResults = interimResults;
    recognition.maxAlternatives = maxAlternatives;

    recognition.onresult = (event) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          for (let a = 0; a < result.length; a++) if (result[a]?.transcript) finals.push(result[a].transcript);
        } else {
          interim += result[0]?.transcript ?? "";
        }
      }
      onInterim?.(interim || finals[0] || "");
    };
    recognition.onerror = (event) => {
      const map: Record<string, ListenError> = {
        "not-allowed": "not-allowed",
        "service-not-allowed": "not-allowed",
        "no-speech": "no-speech",
        network: "network",
        "audio-capture": "audio-capture",
      };
      if (event.error !== "aborted") error = map[event.error] ?? "other";
    };
    recognition.onend = () => {
      if (active?.recognition === recognition) active = null;
      finish({ alternatives: finals, error: finals.length ? null : error, aborted: false });
    };

    active = { recognition, finish };
    try {
      recognition.start();
    } catch {
      active = null;
      finish({ alternatives: [], error: "other", aborted: false });
    }
  });
}

/** Short spoken confirmation in the same language; silently skipped when no matching voice exists. */
export function speak(text: string, lang: string) {
  try {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const prefix = lang.slice(0, 2).toLowerCase();
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ?? voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
    if (!voice) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = 1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  } catch {
    // Never let speech output break navigation.
  }
}
