// Voice navigation commands for artisans: pure, dependency-free matching (unit-tested in commands.test.ts).
// Telugu / Hindi keywords live here on purpose (lib file, UTF-8 without BOM).

export type VoiceLang = "en" | "te" | "hi";

export type IntentId = "dashboard" | "orders" | "products" | "addProduct" | "workshops" | "earnings" | "profile" | "back";

export interface Intent {
  id: IntentId;
  /** null = router.back() */
  route: string | null;
  /** English label, used as the dictionary key for "Opening {page}..." */
  label: string;
}

export const INTENTS: Record<IntentId, Intent> = {
  dashboard: { id: "dashboard", route: "/dashboard", label: "Dashboard" },
  orders: { id: "orders", route: "/artisan/orders", label: "Orders" },
  products: { id: "products", route: "/artisan/products", label: "Products" },
  addProduct: { id: "addProduct", route: "/artisan/products?new=1", label: "Add Product" },
  workshops: { id: "workshops", route: "/artisan/workshops", label: "Workshops" },
  earnings: { id: "earnings", route: "/artisan/earnings", label: "Earnings" },
  profile: { id: "profile", route: "/artisan/profile", label: "Profile" },
  back: { id: "back", route: null, label: "Back" },
};

// Keywords for every language are checked whatever language was chosen: Chrome often returns
// English loanwords or romanized text inside Telugu / Hindi results.
const KEYWORDS: Record<Exclude<IntentId, "addProduct">, string[]> = {
  dashboard: [
    "dashboard", "dash board", "home",
    "డాష్‌బోర్డ్", "డాష్ బోర్డ్", "డ్యాష్‌బోర్డ్", "హోమ్",
    "डैशबोर्ड", "डेशबोर्ड", "होम",
  ],
  orders: [
    "order", "aarder", "arder",
    "ఆర్డర్", "ఆర్డర్లు", "ఆర్డర్స్", "ఆర్డరు",
    "ऑर्डर", "आर्डर", "ऑडर",
  ],
  products: [
    "product", "item", "vastuvulu", "vastuvu", "saman", "samaan", "utpad",
    // Stems: "ఉత్పత్త" covers ఉత్పత్తి / ఉత్పత్తులు, "వస్తువ" covers వస్తువు / వస్తువులు.
    "వస్తువ", "ప్రొడక్ట్", "ప్రోడక్ట్", "ఉత్పత్త", "ఐటమ్",
    "प्रोडक्ट", "प्रॉडक्ट", "सामान", "उत्पाद", "आइटम",
  ],
  workshops: [
    "workshop", "work shop", "varkshop",
    "వర్క్‌షాప్", "వర్క్ షాప్", "వర్క్షాప్",
    "वर्कशॉप", "वर्कशाप", "वर्क शॉप",
  ],
  earnings: [
    "earning", "income", "money", "payment", "payout", "aadayam", "aadaayam", "dabbu", "sampadana", "kamai", "kamaai", "paise", "aamdani",
    "ఆదాయం", "డబ్బు", "డబ్బులు", "సంపాదన", "పేమెంట్",
    "कमाई", "पैसे", "पैसा", "आमदनी", "पेमेंट",
  ],
  profile: [
    "profile", "account", "profail",
    "ప్రొఫైల్", "ప్రోఫైల్", "అకౌంట్",
    "प्रोफाइल", "प्रोफ़ाइल", "अकाउंट", "खाता",
  ],
  back: [
    "back", "previous", "venakki", "vapas", "wapas", "peeche",
    "వెనక్కి", "వెనుకకు", "వెనక్కు",
    "वापस", "पीछे",
  ],
};

// "add product" = an add / new verb + a product word.
const ADD_WORDS = [
  "add", "new", "create", "upload", "kotha", "jodinchu", "jodinchandi", "naya", "nayi", "jodo", "jod",
  "కొత్త", "జోడించ", "జోడిం", "చేర్చ", "యాడ్",
  "नया", "नई", "जोड़", "जोड़ो", "जोड़ें", "ऐड",
];

// Priority for ties (earlier wins). "back" is last so a real page name always beats it.
const PRIORITY: IntentId[] = ["addProduct", "orders", "products", "workshops", "earnings", "profile", "dashboard", "back"];

const ZWNJ = String.fromCharCode(0x200c);
const ZWJ = String.fromCharCode(0x200d);
const NUKTA = String.fromCharCode(0x093c);
const PUNCTUATION = /[.,!?;:"'`~()[\]{}<>\/\\|@#$%^&*_+=…।॥“”‘’-]/g;

/** Lowercase, strip punctuation / ZWJ / ZWNJ / Devanagari nukta, collapse spaces. */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .split(NUKTA).join("")
    .normalize("NFC")
    .split(ZWNJ).join("")
    .split(ZWJ).join("")
    .toLowerCase()
    .replace(PUNCTUATION, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const isLatin = (keyword: string) => /^[a-z ]+$/.test(keyword);

/** Latin keywords match at the start of a word ("orders" -> "order"); Indic ones anywhere, ignoring spaces.
 *  `text` must already be normalize()d. Also used by the help assistant (lib/assistant). */
export function hits(text: string, keywords: string[]): number {
  const padded = ` ${text}`;
  const compact = text.split(" ").join("");
  let count = 0;
  for (const raw of keywords) {
    const keyword = normalize(raw);
    const found = isLatin(keyword) ? padded.includes(` ${keyword}`) : compact.includes(keyword.split(" ").join(""));
    if (found) count++;
  }
  return count;
}

export interface MatchResult {
  intent: Intent;
  score: number;
  /** The recognition alternative that matched. */
  transcript: string;
}

function scoreOne(transcript: string): { id: IntentId; score: number } | null {
  const text = normalize(transcript);
  if (!text) return null;
  const scores = {} as Record<IntentId, number>;
  for (const id of Object.keys(KEYWORDS) as (keyof typeof KEYWORDS)[]) scores[id] = hits(text, KEYWORDS[id]);
  const addHits = hits(text, ADD_WORDS);
  // An add verb next to a product word beats plain "products".
  scores.addProduct = scores.products > 0 && addHits > 0 ? scores.products + addHits + 1 : 0;

  let best: { id: IntentId; score: number } | null = null;
  for (const id of PRIORITY) {
    if (scores[id] > 0 && (!best || scores[id] > best.score)) best = { id, score: scores[id] };
  }
  return best;
}

/**
 * Best intent across ALL recognition alternatives (highest score; on a tie the earlier, more
 * confident alternative wins). Returns null when nothing matched.
 */
export function matchCommand(alternatives: string[]): MatchResult | null {
  let best: MatchResult | null = null;
  for (const transcript of alternatives) {
    const scored = scoreOne(transcript);
    if (scored && (!best || scored.score > best.score)) best = { intent: INTENTS[scored.id], score: scored.score, transcript };
  }
  return best;
}

// ---------- Choosing the language by voice ----------
const LANGUAGE_WORDS: Record<VoiceLang, string[]> = {
  en: ["english", "inglish", "angrezi", "ఇంగ్లీష్", "ఇంగ్లిష్", "अंग्रेज़ी", "अंग्रेजी", "इंग्लिश"],
  te: ["telugu", "telgu", "తెలుగు", "तेलुगु", "तेलगू"],
  hi: ["hindi", "హిందీ", "हिंदी", "हिन्दी"],
};

/** "english" / "telugu" / "hindi" (also in Telugu / Hindi script) from any alternative. */
export function matchLanguage(alternatives: string[]): VoiceLang | null {
  for (const transcript of alternatives) {
    const text = normalize(transcript);
    for (const lang of ["te", "hi", "en"] as VoiceLang[]) {
      if (hits(text, LANGUAGE_WORDS[lang]) > 0) return lang;
    }
  }
  return null;
}

// ---------- Tappable examples (always work, even without speech) ----------
export const EXAMPLES: Record<VoiceLang, { intent: IntentId; phrase: string }[]> = {
  en: [
    { intent: "dashboard", phrase: "Go to dashboard" },
    { intent: "orders", phrase: "Show my orders" },
    { intent: "products", phrase: "Show my products" },
    { intent: "addProduct", phrase: "Add new product" },
    { intent: "workshops", phrase: "Open workshops" },
    { intent: "earnings", phrase: "Show earnings" },
    { intent: "profile", phrase: "Go to profile" },
    { intent: "back", phrase: "Go back" },
  ],
  te: [
    { intent: "dashboard", phrase: "డాష్‌బోర్డ్ కి వెళ్ళు" },
    { intent: "orders", phrase: "ఆర్డర్లు చూపించు" },
    { intent: "products", phrase: "వస్తువులు చూపించు" },
    { intent: "addProduct", phrase: "కొత్త వస్తువు జోడించు" },
    { intent: "workshops", phrase: "వర్క్‌షాప్ చూపించు" },
    { intent: "earnings", phrase: "ఆదాయం చూపించు" },
    { intent: "profile", phrase: "ప్రొఫైల్ కి వెళ్ళు" },
    { intent: "back", phrase: "వెనక్కి వెళ్ళు" },
  ],
  hi: [
    { intent: "dashboard", phrase: "डैशबोर्ड पर जाओ" },
    { intent: "orders", phrase: "ऑर्डर दिखाओ" },
    { intent: "products", phrase: "सामान दिखाओ" },
    { intent: "addProduct", phrase: "नया प्रोडक्ट जोड़ो" },
    { intent: "workshops", phrase: "वर्कशॉप दिखाओ" },
    { intent: "earnings", phrase: "कमाई दिखाओ" },
    { intent: "profile", phrase: "प्रोफाइल पर जाओ" },
    { intent: "back", phrase: "वापस जाओ" },
  ],
};

/** Big language buttons in the voice sheet (each written in its own script). */
export const VOICE_LANGUAGES: { lang: VoiceLang; label: string }[] = [
  { lang: "en", label: "English" },
  { lang: "te", label: "తెలుగు" },
  { lang: "hi", label: "हिंदी" },
];

/** BCP-47 tag for SpeechRecognition / speechSynthesis. */
export const SPEECH_LOCALE: Record<VoiceLang, string> = { en: "en-IN", te: "te-IN", hi: "hi-IN" };
