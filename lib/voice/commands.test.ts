// Run: npx tsx lib/voice/commands.test.ts   (no test framework; exits 1 on any failure)
import { EXAMPLES, matchCommand, matchLanguage, normalize, type IntentId, type VoiceLang } from "./commands";

const ZWNJ = String.fromCharCode(0x200c);

const cases: [string | string[], IntentId | null][] = [
  // English
  ["go to dashboard", "dashboard"],
  ["Take me home", "dashboard"],
  ["go to orders", "orders"],
  ["Show my orders!", "orders"],
  ["show my products", "products"],
  ["open my items", "products"],
  ["add new product", "addProduct"],
  ["create a product", "addProduct"],
  ["open workshops", "workshops"],
  ["show my earnings", "earnings"],
  ["how much money did I make", "earnings"],
  ["open my account", "profile"],
  ["go to profile", "profile"],
  ["go back", "back"],
  ["new order", "orders"],
  // Telugu
  ["డాష్‌బోర్డ్ కి వెళ్ళు", "dashboard"],
  ["డాష్ బోర్డ్ కి వెళ్ళు", "dashboard"],
  [`డాష్${ZWNJ}బోర్డ్`, "dashboard"],
  ["ఆర్డర్లు చూపించు", "orders"],
  ["నా ఆర్డర్స్", "orders"],
  ["వస్తువులు చూపించు", "products"],
  ["ఉత్పత్తులు చూపించు", "products"],
  ["కొత్త వస్తువు జోడించు", "addProduct"],
  ["ప్రొడక్ట్ జోడించండి", "addProduct"],
  ["వర్క్‌షాప్ చూపించు", "workshops"],
  ["వర్క్ షాప్", "workshops"],
  ["నా ఆదాయం ఎంత", "earnings"],
  ["డబ్బులు చూపించు", "earnings"],
  ["ప్రొఫైల్ కి వెళ్ళు", "profile"],
  ["వెనక్కి వెళ్ళు", "back"],
  ["vastuvulu chupinchu", "products"],
  ["orders chupinchu", "orders"],
  ["నా dashboard", "dashboard"],
  // Hindi
  ["डैशबोर्ड पर जाओ", "dashboard"],
  ["होम पर चलो", "dashboard"],
  ["ऑर्डर दिखाओ", "orders"],
  ["मेरे आर्डर दिखाओ", "orders"],
  ["सामान दिखाओ", "products"],
  ["मेरे उत्पाद", "products"],
  ["नया प्रोडक्ट जोड़ो", "addProduct"],
  ["प्रोडक्ट जोड़ें", "addProduct"],
  ["वर्कशॉप दिखाओ", "workshops"],
  ["मेरी कमाई दिखाओ", "earnings"],
  ["पैसे कितने आए", "earnings"],
  ["प्रोफाइल पर जाओ", "profile"],
  ["प्रोफ़ाइल खोलो", "profile"],
  ["वापस जाओ", "back"],
  ["samaan dikhao", "products"],
  ["kamai dikhao", "earnings"],
  // Alternatives: the best one wins, not just the first
  [["what is the weather", "show my orders"], "orders"],
  [["show products", "add new product"], "addProduct"],
  // No match
  ["what is the weather today", null],
  ["నమస్తే", null],
  ["", null],
];

const languageCases: [string, VoiceLang | null][] = [
  ["English", "en"],
  ["telugu", "te"],
  ["Hindi please", "hi"],
  ["తెలుగు", "te"],
  ["हिंदी", "hi"],
  ["हिन्दी", "hi"],
  ["french", null],
];

let failed = 0;
for (const [input, expected] of cases) {
  const alternatives = Array.isArray(input) ? input : [input];
  const got = matchCommand(alternatives)?.intent.id ?? null;
  if (got !== expected) {
    failed++;
    console.error(`FAIL  ${JSON.stringify(alternatives)} -> ${got} (expected ${expected}) [normalized: ${alternatives.map(normalize).join(" | ")}]`);
  }
}
for (const [input, expected] of languageCases) {
  const got = matchLanguage([input]);
  if (got !== expected) {
    failed++;
    console.error(`FAIL  language ${JSON.stringify(input)} -> ${got} (expected ${expected})`);
  }
}
// Every tappable example must match its own intent.
let examples = 0;
for (const lang of Object.keys(EXAMPLES) as VoiceLang[]) {
  for (const example of EXAMPLES[lang]) {
    examples++;
    const got = matchCommand([example.phrase])?.intent.id ?? null;
    if (got !== example.intent) {
      failed++;
      console.error(`FAIL  example (${lang}) ${JSON.stringify(example.phrase)} -> ${got} (expected ${example.intent})`);
    }
  }
}

const total = cases.length + languageCases.length + examples;
if (failed) {
  console.error(`\n${failed} of ${total} checks failed`);
  process.exit(1);
}
console.log(`voice commands ok: ${cases.length} phrases, ${languageCases.length} language names, ${examples} examples (${total} checks)`);
