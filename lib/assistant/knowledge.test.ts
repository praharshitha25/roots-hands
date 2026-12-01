// Run: npx tsx lib/assistant/knowledge.test.ts   (no test framework; exits 1 on any failure)
import { answerTopic, findTopicId, isOrderStatusQuestion, offlineAnswer, ordersReply, quickReplies, type AssistantLang, type Audience } from "./knowledge";

let failed = 0;
let total = 0;
const check = (ok: boolean, message: string) => {
  total++;
  if (!ok) {
    failed++;
    console.error(`FAIL  ${message}`);
  }
};

const SCRIPT: Record<AssistantLang, RegExp> = { en: /^[\x00-\x7F—’]*$/, te: /[ఀ-౿]/, hi: /[ऀ-ॿ]/ };

// 1. Every quick-reply chip answers, offline, in every language, in the right script.
for (const audience of ["artisan", "buyer"] as Audience[]) {
  for (const lang of ["en", "te", "hi"] as AssistantLang[]) {
    const chips = quickReplies(audience, lang);
    check(chips.length === (audience === "artisan" ? 6 : 4), `${audience}/${lang}: chip count ${chips.length}`);
    for (const chip of chips) {
      const answer = answerTopic(chip.topicId, lang);
      check(!!answer && answer.reply.length > 40, `${audience}/${lang}: chip "${chip.label}" has an answer`);
      if (lang !== "en") check(!!answer && SCRIPT[lang].test(answer.reply), `${audience}/${lang}: chip "${chip.label}" answer is in ${lang}`);
      // Chip text typed back in still finds the same topic.
      check(findTopicId(chip.label, audience) === chip.topicId, `${audience}/${lang}: typed chip "${chip.label}" -> ${findTopicId(chip.label, audience)}`);
    }
  }
}

// 2. Typed questions -> topic (keyword fallback, any language).
const typed: [Audience, string, string | null][] = [
  ["artisan", "how to add product", "upload-product"],
  ["artisan", "How do I upload photos of my product?", "upload-product"],
  ["artisan", "ఉత్పత్తి ఎలా జోడించాలి?", "upload-product"],
  ["artisan", "నా వస్తువును ఎలా అప్‌లోడ్ చేయాలి", "upload-product"],
  ["artisan", "प्रोडक्ट कैसे जोड़ें?", "upload-product"],
  ["artisan", "प्रोडक्ट कैसे अपलोड करूँ?", "upload-product"],
  ["artisan", "can I sell sarees?", "categories"],
  ["artisan", "ఏ రకాల వస్తువులు అమ్మవచ్చు", "categories"],
  ["artisan", "मैं साड़ी बेच सकती हूँ क्या?", "categories"],
  ["artisan", "how do I mark an order packed", "handle-order"],
  ["artisan", "నాకు డబ్బులు ఎలా వస్తాయి", "get-paid"],
  ["artisan", "कमाई कैसे निकालें", "get-paid"],
  ["artisan", "pickup PIN kaise kaam karta hai", "pickup-pin-artisan"],
  ["artisan", "వర్క్‌షాప్ ఎలా పెట్టాలి", "workshops"],
  ["artisan", "how do I use voice", "voice"],
  ["buyer", "how do i book a workshop", "book-workshop"],
  ["buyer", "वर्कशॉप कैसे बुक करें", "book-workshop"],
  ["buyer", "పికప్ ఎలా చేయాలి", "pickup-buyer"],
  ["buyer", "पास के कारीगर कैसे ढूँढें", "find-artisans"],
  ["buyer", "how do I pay", "buy"],
  ["buyer", "change language to telugu", "language"],
  ["buyer", "what is the weather today", null],
  ["artisan", "tell me a joke", null],
];
for (const [audience, question, expected] of typed) {
  const got = findTopicId(question, audience);
  check(got === expected, `${audience}: "${question}" -> ${got} (expected ${expected})`);
}

// 3. "Where is my order?" uses only the user's own orders.
const orders = [
  { id: "ORD-1", product: "Blue Glazed Terracotta Vase", status: "being_made", date: "Jun 23, 2026", fulfilment: "delivery" as const },
  { id: "ORD-2", product: "Bamboo Basket", status: "ready_for_pickup", date: "Jun 20, 2026", fulfilment: "pickup" as const },
];
for (const [question, expected] of [
  ["where is my order?", true],
  ["నా ఆర్డర్ ఎక్కడ ఉంది?", true],
  ["मेरा ऑर्डर कहाँ है?", true],
  ["how do I handle an order", false],
  ["how do I upload a product", false],
] as [string, boolean][]) {
  check(isOrderStatusQuestion(question) === expected, `order-status question "${question}" -> ${!expected}`);
}
const te = offlineAnswer("నా ఆర్డర్ ఎక్కడ ఉంది?", "te", "buyer", orders);
check(te.reply.includes("ORD-1") && te.reply.includes("తయారవుతోంది") && te.reply.includes("పికప్‌కు సిద్ధం"), `te order answer lists real orders with Telugu statuses: ${te.reply}`);
check(ordersReply([], "hi").length > 0 && !ordersReply([], "hi").includes("ORD"), "no orders -> polite empty answer");

// 4. Nothing matches -> chips + "I can help with ...".
for (const lang of ["en", "te", "hi"] as AssistantLang[]) {
  const answer = offlineAnswer("asdf qwerty", lang, "buyer", []);
  check(answer.chips === true && answer.reply.length > 20, `${lang}: unmatched question falls back to chips`);
}

if (failed) {
  console.error(`\n${failed} of ${total} checks failed`);
  process.exit(1);
}
console.log(`assistant knowledge ok: ${total} checks`);
