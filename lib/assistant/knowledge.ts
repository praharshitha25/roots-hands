// Help-assistant knowledge base: step-by-step guides to the CURRENT app in English / Telugu / Hindi.
// Button names match what the pages show (English keys + their entries in translations.json).
// Used three ways: quick-reply chips (offline), keyword fallback (offline), and grounding text for Gemini.
// Telugu / Hindi text lives here on purpose (lib file, UTF-8 without BOM).

import { translate } from "@/lib/i18n";
import { productCategories } from "@/lib/mockData";
import { hits, normalize } from "@/lib/voice/commands";

export type AssistantLang = "en" | "te" | "hi";
export type Audience = "artisan" | "buyer";
type L = Record<AssistantLang, string>;

export interface AssistantAction {
  label: string;
  href: string;
}

interface Topic {
  id: string;
  audience: Audience | "both";
  /** Quick-reply chip text (only topics with a chip are shown as chips). */
  chip?: L;
  keywords: string[];
  answer: L;
  actions?: { label: L; href: string }[];
}

const CATEGORY_LINE: L = {
  en: productCategories.join(", "),
  te: productCategories.map((c) => translate("te", c)).join(", "),
  hi: productCategories.map((c) => translate("hi", c)).join(", "),
};

const TOPICS: Topic[] = [
  // ---------------- Artisan ----------------
  {
    id: "upload-product",
    audience: "artisan",
    chip: { en: "How do I upload a product?", te: "ఉత్పత్తిని ఎలా అప్‌లోడ్ చేయాలి?", hi: "प्रोडक्ट कैसे अपलोड करूँ?" },
    keywords: [
      "upload", "add product", "new product", "list product", "listing", "sell", "publish", "photo", "image",
      "అప్‌లోడ్", "అప్లోడ్", "జోడించ", "కొత్త ఉత్పత్తి", "కొత్త వస్తువు", "లిస్ట్", "ఫోటో", "అమ్మ",
      "अपलोड", "जोड़", "नया प्रोडक्ट", "लिस्ट", "फ़ोटो", "फोटो", "बेच",
    ],
    answer: {
      en: `To add a product:
1. Open Products in the bottom bar and tap "Add Product".
2. Fill in Product title, Description and Price. Pick a Category and add Materials (type one and press Enter).
3. Add at least one photo in Cover Image. You can add more images, a Craft Reel video and the Heritage / Story too.
4. Set Stock quantity and how many days it Ships in.
5. Under Visibility choose "Publish now" or "Save as Draft", then tap "Publish Product".
Tip: you can also say "add new product" to the mic button.`,
      te: `ఉత్పత్తి జోడించడానికి:
1. కింద బార్‌లో "ఉత్పత్తులు" తెరిచి "ఉత్పత్తి జోడించండి" నొక్కండి.
2. "ఉత్పత్తి పేరు", "వివరణ", "ధర" నింపండి. "వర్గం" ఎంచుకుని, "పదార్థాలు" టైప్ చేసి Enter నొక్కండి.
3. "కవర్ చిత్రం"లో కనీసం ఒక ఫోటో పెట్టండి. ఇంకా ఫోటోలు, "హస్తకళ రీల్" వీడియో, "వారసత్వం / కథ" కూడా జోడించవచ్చు.
4. "స్టాక్ పరిమాణం", ఎన్ని రోజుల్లో పంపుతారో నింపండి.
5. Visibility దగ్గర "ఇప్పుడే ప్రచురించండి" లేదా "డ్రాఫ్ట్‌గా సేవ్ చేయండి" ఎంచుకుని, "ఉత్పత్తిని ప్రచురించండి" నొక్కండి.
చిట్కా: మైక్ బటన్‌కి "కొత్త వస్తువు జోడించు" అని చెప్పినా సరిపోతుంది.`,
      hi: `प्रोडक्ट जोड़ने के लिए:
1. नीचे की बार में "प्रोडक्ट" खोलें और "प्रोडक्ट जोड़ें" दबाएँ।
2. "प्रोडक्ट का नाम", "विवरण" और "कीमत" भरें। "श्रेणी" चुनें और "सामग्री" लिखकर Enter दबाएँ।
3. "कवर इमेज" में कम से कम एक फ़ोटो डालें। चाहें तो और फ़ोटो, "शिल्प रील" वीडियो और "विरासत / कहानी" भी जोड़ें।
4. "स्टॉक मात्रा" और कितने दिन में भेजेंगे, यह भरें।
5. Visibility में "अभी प्रकाशित करें" या "ड्राफ़्ट के रूप में सेव करें" चुनें, फिर "प्रोडक्ट प्रकाशित करें" दबाएँ।
टिप: माइक बटन से "नया प्रोडक्ट जोड़ो" बोलकर भी कर सकते हैं।`,
    },
    actions: [{ label: { en: "Add a product", te: "ఉత్పత్తి జోడించండి", hi: "प्रोडक्ट जोड़ें" }, href: "/artisan/products?new=1" }],
  },
  {
    id: "handle-order",
    audience: "artisan",
    chip: { en: "How do I track/handle an order?", te: "ఆర్డర్‌ను ఎలా చూసుకోవాలి?", hi: "ऑर्डर कैसे संभालूँ?" },
    keywords: [
      "order", "track", "handle", "status", "ship", "packed", "deliver",
      "ఆర్డర్", "ట్రాక్", "ప్యాక్", "డెలివరీ", "పంప",
      "ऑर्डर", "आर्डर", "ट्रैक", "पैक", "डिलीवरी", "भेज",
    ],
    answer: {
      en: `1. Open Orders in the bottom bar. Use the tabs All Orders, To Ship, In Progress and Completed.
2. Each order card shows the buyer, the amount and its current step.
3. Move it forward with the button on the card: "Mark as Being Made", then "Mark as Packed".
4. Home delivery (Hyperlocal Delivery): after Packed a local delivery partner is assigned. Tap "Handed Over to Delivery", then "Mark Delivered".
5. Pickup (Click & Collect): tap "Mark Ready for Pickup", then check the buyer's 4-digit PIN with "Verify PIN" to complete the order.`,
      te: `1. కింద బార్‌లో "ఆర్డర్లు" తెరవండి. "అన్ని ఆర్డర్లు", "పంపాల్సినవి", "జరుగుతోంది", "పూర్తయింది" ట్యాబ్‌లు వాడండి.
2. ప్రతి ఆర్డర్ కార్డ్‌లో కొనుగోలుదారు, మొత్తం, ఇప్పుడు ఏ దశలో ఉందో కనిపిస్తుంది.
3. కార్డ్‌లోని బటన్‌తో ముందుకు జరపండి: "తయారవుతోందని గుర్తించండి", తర్వాత "ప్యాక్ అయిందని గుర్తించండి".
4. ఇంటికి డెలివరీ (హైపర్‌లోకల్ డెలివరీ): ప్యాక్ అయ్యాక డెలివరీ పార్ట్‌నర్ వస్తారు. "డెలివరీకి అప్పగించండి", తర్వాత "డెలివరీ అయిందని గుర్తించండి" నొక్కండి.
5. పికప్ (క్లిక్ & కలెక్ట్): "పికప్‌కు సిద్ధంగా ఉందని గుర్తించండి" నొక్కి, కొనుగోలుదారు చెప్పే 4 అంకెల PIN ను "PIN ధృవీకరించండి"లో చెక్ చేసి ఆర్డర్ పూర్తి చేయండి.`,
      hi: `1. नीचे की बार में "ऑर्डर" खोलें। "सभी ऑर्डर", "भेजने हैं", "प्रगति में" और "पूरा हुआ" टैब इस्तेमाल करें।
2. हर ऑर्डर कार्ड पर खरीदार, रकम और अभी की स्थिति दिखती है।
3. कार्ड के बटन से आगे बढ़ाएँ: "'बन रहा है' मार्क करें", फिर "'पैक हो गया' मार्क करें"।
4. घर पर डिलीवरी (हाइपरलोकल डिलीवरी): पैक होने के बाद डिलीवरी पार्टनर तय होता है। "डिलीवरी को सौंपें", फिर "डिलीवर मार्क करें" दबाएँ।
5. पिकअप (क्लिक और कलेक्ट): "पिकअप के लिए तैयार मार्क करें" दबाएँ, फिर खरीदार का 4 अंकों का PIN "PIN जाँचें" में मिलाकर ऑर्डर पूरा करें।`,
    },
    actions: [{ label: { en: "Open Orders", te: "ఆర్డర్లు తెరవండి", hi: "ऑर्डर खोलें" }, href: "/artisan/orders" }],
  },
  {
    id: "categories",
    audience: "artisan",
    chip: { en: "What categories can I sell?", te: "ఏ రకాల వస్తువులు అమ్మవచ్చు?", hi: "कौन-सी श्रेणियाँ बेच सकते हैं?" },
    keywords: [
      // "can I sell X?" is a categories question; plain "sell" also appears in upload-product.
      "category", "categories", "what can i sell", "can i sell", "sell", "saree", "type", "kind",
      "వర్గ", "రకాల", "ఏమి అమ్మ", "ఏం అమ్మ", "అమ్మవచ్చ", "అమ్మొచ్చ", "చీర",
      "श्रेणी", "कैटेगरी", "क्या बेच", "बेच सक", "किस तरह", "साड़ी",
    ],
    answer: {
      en: `When you add a product you pick one of these categories:\n${CATEGORY_LINE.en}.\nChoose it in the "Category" box of the product form. Put your craft's own story in Heritage / Story.`,
      te: `ఉత్పత్తి జోడించేటప్పుడు ఈ వర్గాల్లో ఒకటి ఎంచుకోవాలి:\n${CATEGORY_LINE.te}.\nఉత్పత్తి ఫారమ్‌లో "వర్గం" దగ్గర ఎంచుకోండి. మీ కళ కథను "వారసత్వం / కథ"లో రాయండి.`,
      hi: `प्रोडक्ट जोड़ते समय इनमें से एक श्रेणी चुननी होती है:\n${CATEGORY_LINE.hi}।\nप्रोडक्ट फ़ॉर्म में "श्रेणी" में चुनें। अपने शिल्प की कहानी "विरासत / कहानी" में लिखें।`,
    },
    actions: [{ label: { en: "Add a product", te: "ఉత్పత్తి జోడించండి", hi: "प्रोडक्ट जोड़ें" }, href: "/artisan/products?new=1" }],
  },
  {
    id: "workshops",
    audience: "artisan",
    chip: { en: "How do workshops work?", te: "వర్క్‌షాప్‌లు ఎలా పనిచేస్తాయి?", hi: "वर्कशॉप कैसे काम करती हैं?" },
    keywords: ["workshop", "class", "seat", "teach", "వర్క్‌షాప్", "వర్క్ షాప్", "క్లాస్", "సీట్", "నేర్ప", "वर्कशॉप", "क्लास", "सीट", "सिखा"],
    answer: {
      en: `1. Open Workshops in the bottom bar.
2. Tap "Create Workshop", fill in title, description, date, time, duration, price, seats and location, then tap "Create".
3. Your workshops show under Upcoming with how many seats are booked. Past shows earlier ones.
4. Buyers see workshops on the Home feed and on your shop's Workshops tab, and book with "Book Seat".
Note: in this version a new workshop stays only on this screen until you leave it.`,
      te: `1. కింద బార్‌లో "వర్క్‌షాప్‌లు" తెరవండి.
2. "వర్క్‌షాప్ సృష్టించండి" నొక్కి పేరు, వివరణ, తేదీ, సమయం, ఎంతసేపు, ధర, సీట్లు, చోటు నింపి "సృష్టించండి" నొక్కండి.
3. మీ వర్క్‌షాప్‌లు "రాబోయేవి"లో ఎన్ని సీట్లు బుక్ అయ్యాయో చూపిస్తాయి. పాతవి "గతంలోవి"లో ఉంటాయి.
4. కొనుగోలుదారులు హోమ్ ఫీడ్‌లో, మీ షాప్‌లోని వర్క్‌షాప్‌లు ట్యాబ్‌లో చూసి "సీటు బుక్ చేయండి"తో బుక్ చేస్తారు.
గమనిక: ఈ వెర్షన్‌లో కొత్త వర్క్‌షాప్ మీరు ఆ పేజీ వదిలే వరకు మాత్రమే ఉంటుంది.`,
      hi: `1. नीचे की बार में "वर्कशॉप" खोलें।
2. "वर्कशॉप बनाएँ" दबाएँ, नाम, विवरण, तारीख़, समय, कितनी देर, कीमत, सीटें और जगह भरें, फिर "बनाएँ" दबाएँ।
3. आपकी वर्कशॉप "आगामी" में दिखती हैं, कितनी सीटें बुक हुईं यह भी। पुरानी "पिछले" में दिखती हैं।
4. खरीदार होम फ़ीड पर और आपकी दुकान के वर्कशॉप टैब में देखकर "सीट बुक करें" से बुक करते हैं।
ध्यान दें: इस वर्ज़न में नई वर्कशॉप तभी तक रहती है जब तक आप वह पेज नहीं छोड़ते।`,
    },
    actions: [{ label: { en: "Open Workshops", te: "వర్క్‌షాప్‌లు తెరవండి", hi: "वर्कशॉप खोलें" }, href: "/artisan/workshops" }],
  },
  {
    id: "get-paid",
    audience: "artisan",
    chip: { en: "How do I get paid?", te: "నాకు డబ్బు ఎలా వస్తుంది?", hi: "मुझे पैसे कैसे मिलेंगे?" },
    keywords: [
      "paid", "payment", "payout", "money", "earning", "withdraw", "bank",
      "డబ్బు", "చెల్లింపు", "సంపాదన", "ఆదాయం", "విత్‌డ్రా", "బ్యాంక్",
      "पैसे", "पैसा", "भुगतान", "पेमेंट", "कमाई", "पेआउट", "निकाल", "बैंक",
    ],
    answer: {
      en: `1. Buyers pay when they check out (UPI, Card or Net Banking).
2. See your money on the Earnings & Payouts page: This Month, Weekly earnings and your Payouts list.
3. Tap "Withdraw Earnings" to ask for a payout.
The Earnings page is not in the bottom bar: use the button below, or say "earnings" to the mic.
Note: payments are simulated in this version, so no real money moves yet.`,
      te: `1. కొనుగోలుదారులు చెక్అవుట్‌లో UPI, కార్డ్ లేదా నెట్ బ్యాంకింగ్‌తో చెల్లిస్తారు.
2. మీ డబ్బు "సంపాదన & చెల్లింపులు" పేజీలో కనిపిస్తుంది: "ఈ నెల", వారపు సంపాదన, "చెల్లింపులు" జాబితా.
3. డబ్బు తీసుకోవడానికి "సంపాదన విత్‌డ్రా చేయండి" నొక్కండి.
సంపాదన పేజీ కింద బార్‌లో లేదు: కింద ఉన్న బటన్ నొక్కండి, లేదా మైక్‌కి "ఆదాయం" అని చెప్పండి.
గమనిక: ఈ వెర్షన్‌లో చెల్లింపులు డెమో మాత్రమే, అసలు డబ్బు రాదు.`,
      hi: `1. खरीदार चेकआउट पर UPI, कार्ड या नेट बैंकिंग से पैसे देते हैं।
2. आपकी कमाई "कमाई और पेआउट" पेज पर दिखती है: "इस महीने", हफ़्ते की कमाई और "पेआउट" की लिस्ट।
3. पैसे निकालने के लिए "कमाई निकालें" दबाएँ।
कमाई का पेज नीचे की बार में नहीं है: नीचे दिया बटन दबाएँ, या माइक से "कमाई" बोलें।
ध्यान दें: इस वर्ज़न में पेमेंट सिर्फ़ डेमो है, असली पैसा नहीं आता-जाता।`,
    },
    actions: [{ label: { en: "Open Earnings", te: "సంపాదన తెరవండి", hi: "कमाई खोलें" }, href: "/artisan/earnings" }],
  },
  {
    id: "pickup-pin-artisan",
    audience: "artisan",
    chip: { en: "How does pickup PIN work?", te: "పికప్ PIN ఎలా పనిచేస్తుంది?", hi: "पिकअप PIN कैसे काम करता है?" },
    keywords: ["pin", "pickup", "pick up", "collect", "పిన్", "PIN", "పికప్", "కలెక్ట్", "पिन", "पिकअप", "कलेक्ट"],
    answer: {
      en: `The pickup PIN is for Click & Collect orders (the buyer chose "I'll Pick It Up").
1. The buyer gets a 4-digit PIN after paying. It also shows in their My Orders when the order is ready.
2. Make the order, then tap "Mark as Packed" and "Mark Ready for Pickup".
3. When the buyer comes, ask for the PIN, type it under "Verify PIN" on the order and tap "Verify".
4. If it matches, the order is completed. If it does not match, do not hand over the item.`,
      te: `పికప్ PIN "క్లిక్ & కలెక్ట్" ఆర్డర్లకు (కొనుగోలుదారు "నేనే తీసుకుంటాను" ఎంచుకున్నప్పుడు).
1. చెల్లించిన తర్వాత కొనుగోలుదారుకి 4 అంకెల PIN వస్తుంది. ఆర్డర్ సిద్ధమయ్యాక వాళ్ల "నా ఆర్డర్లు"లో కూడా కనిపిస్తుంది.
2. వస్తువు తయారు చేసి, "ప్యాక్ అయిందని గుర్తించండి", "పికప్‌కు సిద్ధంగా ఉందని గుర్తించండి" నొక్కండి.
3. కొనుగోలుదారు వచ్చినప్పుడు PIN అడిగి, ఆర్డర్‌లోని "PIN ధృవీకరించండి"లో టైప్ చేసి "ధృవీకరించండి" నొక్కండి.
4. సరిపోతే ఆర్డర్ పూర్తవుతుంది. సరిపోకపోతే వస్తువు ఇవ్వకండి.`,
      hi: `पिकअप PIN "क्लिक और कलेक्ट" ऑर्डर के लिए है (जब खरीदार "मैं खुद ले लूँगा" चुनता है)।
1. पेमेंट के बाद खरीदार को 4 अंकों का PIN मिलता है। ऑर्डर तैयार होने पर यह उनके "मेरे ऑर्डर" में भी दिखता है।
2. सामान बनाएँ, फिर "'पैक हो गया' मार्क करें" और "पिकअप के लिए तैयार मार्क करें" दबाएँ।
3. खरीदार आए तो PIN पूछें, ऑर्डर पर "PIN जाँचें" में लिखें और "जाँचें" दबाएँ।
4. PIN मिल गया तो ऑर्डर पूरा हो जाता है। न मिले तो सामान न दें।`,
    },
    actions: [{ label: { en: "Open Orders", te: "ఆర్డర్లు తెరవండి", hi: "ऑर्डर खोलें" }, href: "/artisan/orders" }],
  },
  {
    id: "voice",
    audience: "artisan",
    keywords: ["voice", "mic", "speak", "talk", "వాయిస్", "మైక్", "మాట్లాడ", "చెప్ప", "आवाज़", "आवाज", "वॉइस", "माइक", "बोल"],
    answer: {
      en: `Tap the round mic button (just above the chat button) on any seller page. Choose English, Telugu or Hindi, then say where to go: dashboard, orders, products, add new product, workshops, earnings, profile or back.`,
      te: `ఏ సెల్లర్ పేజీలోనైనా గుండ్రటి మైక్ బటన్ (చాట్ బటన్ పైన) నొక్కండి. ఇంగ్లీష్, తెలుగు లేదా హిందీ ఎంచుకుని, ఎక్కడికి వెళ్లాలో చెప్పండి: డాష్‌బోర్డ్, ఆర్డర్లు, వస్తువులు, కొత్త వస్తువు జోడించు, వర్క్‌షాప్, ఆదాయం, ప్రొఫైల్ లేదా వెనక్కి.`,
      hi: `किसी भी सेलर पेज पर गोल माइक बटन (चैट बटन के ऊपर) दबाएँ। अंग्रेज़ी, तेलुगु या हिंदी चुनें, फिर बोलें कहाँ जाना है: डैशबोर्ड, ऑर्डर, प्रोडक्ट, नया प्रोडक्ट जोड़ो, वर्कशॉप, कमाई, प्रोफ़ाइल या वापस।`,
    },
  },

  // ---------------- Buyer ----------------
  {
    id: "track-order",
    audience: "buyer",
    chip: { en: "How do I track my order?", te: "నా ఆర్డర్ ఎలా ట్రాక్ చేయాలి?", hi: "मेरा ऑर्डर कैसे ट्रैक करूँ?" },
    keywords: ["track", "order", "where", "status", "ట్రాక్", "ఆర్డర్", "ఎక్కడ", "स्थिति", "ट्रैक", "ऑर्डर", "आर्डर", "कहाँ", "कहां"],
    answer: {
      en: `1. Tap Orders in the bottom bar to open My Orders.
2. Each order shows its steps: Ordered, Being Made, Packed, Out for Delivery, Delivered. For pickup orders: Ready for Pickup, then Completed.
3. Tap "View Details" for more. Right after paying you can also tap "Track Order".`,
      te: `1. కింద బార్‌లో "ఆర్డర్లు" నొక్కితే "నా ఆర్డర్లు" తెరుచుకుంటుంది.
2. ప్రతి ఆర్డర్ దశలు చూపిస్తుంది: ఆర్డర్ చేయబడింది, తయారవుతోంది, ప్యాక్ అయింది, డెలివరీకి బయలుదేరింది, డెలివరీ అయింది. పికప్ ఆర్డర్లకు: పికప్‌కు సిద్ధం, తర్వాత పూర్తయింది.
3. ఇంకా వివరాలకు "వివరాలు చూడండి" నొక్కండి. చెల్లించిన వెంటనే "ఆర్డర్ ట్రాక్ చేయండి" కూడా నొక్కవచ్చు.`,
      hi: `1. नीचे की बार में "ऑर्डर" दबाएँ, "मेरे ऑर्डर" खुल जाएगा।
2. हर ऑर्डर अपनी स्थिति दिखाता है: ऑर्डर हुआ, बन रहा है, पैक हो गया, डिलीवरी के लिए निकला, डिलीवर हो गया। पिकअप ऑर्डर में: पिकअप के लिए तैयार, फिर पूरा हुआ।
3. ज़्यादा जानकारी के लिए "विवरण देखें" दबाएँ। पेमेंट के तुरंत बाद "ऑर्डर ट्रैक करें" भी दबा सकते हैं।`,
    },
    actions: [{ label: { en: "Open My Orders", te: "నా ఆర్డర్లు తెరవండి", hi: "मेरे ऑर्डर खोलें" }, href: "/orders" }],
  },
  {
    id: "pickup-buyer",
    audience: "buyer",
    chip: { en: "How does pickup work?", te: "పికప్ ఎలా పనిచేస్తుంది?", hi: "पिकअप कैसे होता है?" },
    keywords: ["pickup", "pick up", "collect", "pin", "పికప్", "కలెక్ట్", "పిన్", "తీసుకు", "पिकअप", "कलेक्ट", "पिन", "खुद ले"],
    answer: {
      en: `1. At checkout, under "Choose Delivery Flow", pick "I'll Pick It Up" (Click & Collect, no delivery fee).
2. Pay. Your 4-digit Pickup PIN is shown on the order screen.
3. When the artisan marks the order Ready for Pickup, the PIN also shows in My Orders.
4. Go to the artisan's workshop address shown with the order and tell them the PIN. They check it and hand over your item.`,
      te: `1. చెక్అవుట్‌లో "డెలివరీ విధానం ఎంచుకోండి" దగ్గర "నేనే తీసుకుంటాను" (క్లిక్ & కలెక్ట్, డెలివరీ ఛార్జ్ లేదు) ఎంచుకోండి.
2. చెల్లించండి. మీ 4 అంకెల "పికప్ PIN" ఆర్డర్ స్క్రీన్‌లో కనిపిస్తుంది.
3. కళాకారుడు ఆర్డర్‌ను "పికప్‌కు సిద్ధం" అని మార్క్ చేశాక, PIN "నా ఆర్డర్లు"లో కూడా కనిపిస్తుంది.
4. ఆర్డర్‌తో చూపించిన వర్క్‌షాప్ చిరునామాకు వెళ్లి PIN చెప్పండి. వాళ్లు చెక్ చేసి మీ వస్తువు ఇస్తారు.`,
      hi: `1. चेकआउट में "डिलीवरी का तरीका चुनें" पर "मैं खुद ले लूँगा" (क्लिक और कलेक्ट, कोई डिलीवरी फ़ीस नहीं) चुनें।
2. पेमेंट करें। आपका 4 अंकों का "पिकअप PIN" ऑर्डर स्क्रीन पर दिखेगा।
3. जब कारीगर ऑर्डर को "पिकअप के लिए तैयार" मार्क करते हैं, PIN "मेरे ऑर्डर" में भी दिखता है।
4. ऑर्डर के साथ दिखे वर्कशॉप के पते पर जाएँ और PIN बताएँ। वे PIN जाँचकर आपका सामान देंगे।`,
    },
    actions: [{ label: { en: "Open My Orders", te: "నా ఆర్డర్లు తెరవండి", hi: "मेरे ऑर्डर खोलें" }, href: "/orders" }],
  },
  {
    id: "book-workshop",
    audience: "buyer",
    chip: { en: "How do I book a workshop?", te: "వర్క్‌షాప్ ఎలా బుక్ చేయాలి?", hi: "वर्कशॉप कैसे बुक करूँ?" },
    keywords: ["workshop", "book", "class", "seat", "వర్క్‌షాప్", "బుక్", "క్లాస్", "సీట్", "वर्कशॉप", "बुक", "क्लास", "सीट"],
    answer: {
      en: `1. On the Home feed, look for the workshop cards, or open an artisan's shop and tap the Workshops tab.
2. Check the date, time, price and how many seats are left.
3. Tap "Book Seat" and finish the payment at checkout.`,
      te: `1. హోమ్ ఫీడ్‌లో వర్క్‌షాప్ కార్డులు చూడండి, లేదా కళాకారుడి షాప్ తెరిచి వర్క్‌షాప్‌లు ట్యాబ్ నొక్కండి.
2. తేదీ, సమయం, ధర, ఎన్ని సీట్లు మిగిలాయో చూడండి.
3. "సీటు బుక్ చేయండి" నొక్కి, చెక్అవుట్‌లో చెల్లింపు పూర్తి చేయండి.`,
      hi: `1. होम फ़ीड पर वर्कशॉप कार्ड देखें, या किसी कारीगर की दुकान खोलकर वर्कशॉप टैब दबाएँ।
2. तारीख़, समय, कीमत और कितनी सीटें बची हैं, देख लें।
3. "सीट बुक करें" दबाएँ और चेकआउट पर पेमेंट पूरा करें।`,
    },
    actions: [{ label: { en: "Open Home feed", te: "హోమ్ తెరవండి", hi: "होम खोलें" }, href: "/feed" }],
  },
  {
    id: "find-artisans",
    audience: "buyer",
    chip: { en: "How do I find artisans near me?", te: "నా దగ్గర కళాకారులను ఎలా వెతకాలి?", hi: "पास के कारीगर कैसे ढूँढूँ?" },
    keywords: ["near", "nearby", "find", "artisan", "search", "maker", "దగ్గర", "వెతక", "కళాకార", "पास", "ढूँढ", "ढूंढ", "खोज", "कारीगर"],
    answer: {
      en: `The app can't sort artisans by distance yet. To find makers:
1. Tap Search in the bottom bar and type a product, craft or artisan name, or tap a category like Pottery or Handloom.
2. See Trending Artisans on the same page.
3. Open a shop and check its About tab for the artisan's town. For pickup orders, checkout shows the distance to the workshop.`,
      te: `ఇప్పటికి యాప్ దూరం బట్టి కళాకారులను చూపించదు. కళాకారులను వెతకడానికి:
1. కింద బార్‌లో "వెతకండి" నొక్కి వస్తువు, కళ లేదా కళాకారుడి పేరు టైప్ చేయండి, లేదా "కుమ్మరి కళ", "చేనేత" లాంటి వర్గం నొక్కండి.
2. అదే పేజీలో "ట్రెండింగ్ కళాకారులు" చూడండి.
3. షాప్ తెరిచి About ట్యాబ్‌లో వాళ్ల ఊరు చూడండి. పికప్ ఆర్డర్లకు చెక్అవుట్‌లో వర్క్‌షాప్ ఎంత దూరమో కనిపిస్తుంది.`,
      hi: `अभी ऐप दूरी के हिसाब से कारीगर नहीं दिखाता। कारीगर ढूँढने के लिए:
1. नीचे की बार में "खोजें" दबाएँ और प्रोडक्ट, शिल्प या कारीगर का नाम लिखें, या "मिट्टी के बर्तन", "हथकरघा" जैसी श्रेणी दबाएँ।
2. उसी पेज पर "ट्रेंडिंग कारीगर" देखें।
3. दुकान खोलकर About टैब में कारीगर का शहर देखें। पिकअप ऑर्डर में चेकआउट पर वर्कशॉप की दूरी दिखती है।`,
    },
    actions: [{ label: { en: "Open Search", te: "వెతకండి తెరవండి", hi: "खोज खोलें" }, href: "/search" }],
  },
  {
    id: "buy",
    audience: "buyer",
    keywords: ["buy", "purchase", "cart", "checkout", "pay", "కొన", "కార్ట్", "చెల్లి", "खरीद", "कार्ट", "चेकआउट", "पेमेंट"],
    answer: {
      en: `1. Open a product and tap "Buy Now" (or "Add to Cart").
2. At checkout choose a delivery flow: "Bring It to Me" (home delivery) or "I'll Pick It Up", then tap "Next".
3. Pick UPI, Card or Net Banking and tap "Pay Securely". Payments are simulated in this version.`,
      te: `1. వస్తువు తెరిచి "ఇప్పుడే కొనండి" (లేదా "కార్ట్‌కు జోడించండి") నొక్కండి.
2. చెక్అవుట్‌లో "నాకు తెచ్చివ్వండి" (ఇంటికి డెలివరీ) లేదా "నేనే తీసుకుంటాను" ఎంచుకుని "తదుపరి" నొక్కండి.
3. UPI, కార్డ్ లేదా నెట్ బ్యాంకింగ్ ఎంచుకుని చెల్లించండి. ఈ వెర్షన్‌లో చెల్లింపులు డెమో మాత్రమే.`,
      hi: `1. प्रोडक्ट खोलकर "अभी खरीदें" (या "कार्ट में डालें") दबाएँ।
2. चेकआउट में "मेरे पास पहुँचाएँ" (घर पर डिलीवरी) या "मैं खुद ले लूँगा" चुनें, फिर "आगे" दबाएँ।
3. UPI, कार्ड या नेट बैंकिंग चुनकर पेमेंट करें। इस वर्ज़न में पेमेंट सिर्फ़ डेमो है।`,
    },
  },

  // ---------------- Both ----------------
  {
    id: "delivery",
    audience: "both",
    keywords: ["delivery", "deliver", "courier", "fee", "డెలివరీ", "ఛార్జ్", "డెలివరీ ఫీ", "डिलीवरी", "फ़ीस", "फीस", "कूरियर"],
    answer: {
      en: `Home delivery is "Bring It to Me" (Hyperlocal Delivery). The fee depends on the distance to the artisan and is shown at checkout. A local delivery partner is assigned once the artisan marks the order Packed. This version simulates delivery; there is no live courier tracking.`,
      te: `ఇంటికి డెలివరీ అంటే "నాకు తెచ్చివ్వండి" (హైపర్‌లోకల్ డెలివరీ). ఛార్జ్ కళాకారుడి దగ్గరి నుండి దూరం బట్టి ఉంటుంది, చెక్అవుట్‌లో కనిపిస్తుంది. కళాకారుడు ఆర్డర్‌ను ప్యాక్ అయిందని మార్క్ చేశాక డెలివరీ పార్ట్‌నర్ వస్తారు. ఈ వెర్షన్‌లో డెలివరీ డెమో మాత్రమే, లైవ్ ట్రాకింగ్ లేదు.`,
      hi: `घर पर डिलीवरी का मतलब "मेरे पास पहुँचाएँ" (हाइपरलोकल डिलीवरी)। फ़ीस कारीगर से दूरी पर निर्भर है और चेकआउट पर दिखती है। कारीगर के ऑर्डर को पैक मार्क करने के बाद डिलीवरी पार्टनर तय होता है। इस वर्ज़न में डिलीवरी डेमो है, लाइव ट्रैकिंग नहीं है।`,
    },
  },
  {
    id: "language",
    audience: "both",
    keywords: ["language", "telugu", "hindi", "english", "భాష", "తెలుగు", "హిందీ", "ఇంగ్లీష్", "भाषा", "तेलुगु", "हिंदी", "अंग्रेज़ी", "अंग्रेजी"],
    answer: {
      en: `Change the language with the EN | తె | हि switch: on your Profile page, on the sign-in page and at the top of this chat (sellers also see it at the top of the page on a computer). Your choice is saved on your account.`,
      te: `భాషను EN | తె | हि స్విచ్‌తో మార్చండి: మీ ప్రొఫైల్ పేజీలో, సైన్-ఇన్ పేజీలో, ఈ చాట్ పైన (సెల్లర్లకు కంప్యూటర్‌లో పేజీ పైన కూడా). మీ ఎంపిక మీ అకౌంట్‌లో సేవ్ అవుతుంది.`,
      hi: `भाषा EN | తె | हि स्विच से बदलें: अपने प्रोफ़ाइल पेज पर, साइन-इन पेज पर और इस चैट के ऊपर (सेलर को कंप्यूटर पर पेज के ऊपर भी)। आपकी पसंद आपके अकाउंट में सेव रहती है।`,
    },
  },
  {
    id: "profile",
    audience: "both",
    keywords: ["profile", "logout", "log out", "sign out", "account", "ప్రొఫైల్", "లాగ్ అవుట్", "అకౌంట్", "प्रोफ़ाइल", "प्रोफाइल", "लॉग आउट", "अकाउंट"],
    answer: {
      en: `Open Profile in the bottom bar. There you can change the language and tap "Log Out". Shop and bank settings in the profile list are marked "Coming soon" in this version.`,
      te: `కింద బార్‌లో "ప్రొఫైల్" తెరవండి. అక్కడ భాష మార్చవచ్చు, "లాగ్ అవుట్" నొక్కవచ్చు. షాప్, బ్యాంక్ సెట్టింగ్‌లు ఈ వెర్షన్‌లో ఇంకా రాలేదు.`,
      hi: `नीचे की बार में "प्रोफ़ाइल" खोलें। वहाँ भाषा बदल सकते हैं और "लॉग आउट" दबा सकते हैं। दुकान और बैंक की सेटिंग इस वर्ज़न में अभी नहीं आई हैं।`,
    },
  },
];

const FALLBACK: L = {
  en: "I can help with products, orders, workshops and payments. Pick a question below or ask in your own words.",
  te: "ఉత్పత్తులు, ఆర్డర్లు, వర్క్‌షాప్‌లు, చెల్లింపుల గురించి సహాయం చేయగలను. కింద ఒక ప్రశ్న ఎంచుకోండి లేదా మీ మాటల్లో అడగండి.",
  hi: "मैं प्रोडक्ट, ऑर्डर, वर्कशॉप और पेमेंट में मदद कर सकता हूँ। नीचे कोई सवाल चुनें या अपने शब्दों में पूछें।",
};

const WELCOME: L = {
  en: "Hi! I'm the {brand} helper. Tap a question below or type your own.",
  te: "నమస్తే! నేను {brand} సహాయకుడిని. కింద ఒక ప్రశ్న నొక్కండి లేదా మీ ప్రశ్న టైప్ చేయండి.",
  hi: "नमस्ते! मैं {brand} सहायक हूँ। नीचे कोई सवाल दबाएँ या अपना सवाल लिखें।",
};

const ORDERS_HEADER: L = {
  en: "Here are your recent orders:",
  te: "మీ ఇటీవలి ఆర్డర్లు:",
  hi: "आपके हाल के ऑर्डर:",
};

const NO_ORDERS: L = {
  en: "I can't see any orders on your account yet.",
  te: "మీ అకౌంట్‌లో ఇంకా ఆర్డర్లు కనిపించడం లేదు.",
  hi: "आपके अकाउंट में अभी कोई ऑर्डर नहीं दिख रहा।",
};

// ---------------- Public helpers ----------------

export interface KnowledgeAnswer {
  topicId: string;
  reply: string;
  actions: AssistantAction[];
}

const forAudience = (audience: Audience) => TOPICS.filter((topic) => topic.audience === audience || topic.audience === "both");

export function welcomeText(lang: AssistantLang, brand: string): string {
  return WELCOME[lang].replace("{brand}", brand);
}

export function fallbackText(lang: AssistantLang): string {
  return FALLBACK[lang];
}

/** Quick-reply chips for this audience, in the given language. */
export function quickReplies(audience: Audience, lang: AssistantLang): { topicId: string; label: string }[] {
  return forAudience(audience)
    .filter((topic) => topic.chip)
    .map((topic) => ({ topicId: topic.id, label: topic.chip![lang] }));
}

export function answerTopic(topicId: string, lang: AssistantLang): KnowledgeAnswer | null {
  const topic = TOPICS.find((item) => item.id === topicId);
  if (!topic) return null;
  return {
    topicId: topic.id,
    reply: topic.answer[lang],
    actions: (topic.actions ?? []).map((action) => ({ label: action.label[lang], href: action.href })),
  };
}

/** Keyword match (any language / script) against this audience's topics. Best score wins; ties keep list order. */
export function findTopicId(question: string, audience: Audience): string | null {
  const text = normalize(question);
  if (!text) return null;
  let best: { id: string; score: number } | null = null;
  for (const topic of forAudience(audience)) {
    const chipHit = topic.chip && Object.values(topic.chip).some((label) => normalize(label) === text) ? 10 : 0;
    const score = chipHit + hits(text, topic.keywords);
    if (score > 0 && (!best || score > best.score)) best = { id: topic.id, score };
  }
  return best?.id ?? null;
}

// ---------------- Orders (summary sent by the client; never read on the server) ----------------

export interface OrderSummary {
  id: string;
  product: string;
  /** Order["status"] value, e.g. "being_made" */
  status: string;
  date: string;
  fulfilment: "delivery" | "pickup";
}

const STATUS_KEYS: Record<string, string> = {
  ordered: "Ordered",
  being_made: "Being Made",
  packed: "Packed",
  ready_for_pickup: "Ready for Pickup",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
  completed: "Completed",
};

const ORDER_STATUS_WORDS = [
  "where", "status", "my order", "when will", "arrive", "ekkada", "kahan",
  "ఎక్కడ", "స్థితి", "ఎప్పుడు వస్తుంది", "ఎప్పుడు",
  "कहाँ", "कहां", "स्थिति", "कब आएगा", "कब",
];

/** "Where is my order?"-type question (as opposed to "how do orders work?"). */
export function isOrderStatusQuestion(question: string): boolean {
  const text = normalize(question);
  return hits(text, ["order", "ఆర్డర్", "ऑर्डर", "आर्डर"]) > 0 && hits(text, ORDER_STATUS_WORDS) > 0;
}

export function statusLabel(status: string, lang: AssistantLang): string {
  return translate(lang, STATUS_KEYS[status] ?? status);
}

/** Plain list of the user's own orders with translated statuses (offline answer). */
export function ordersReply(orders: OrderSummary[], lang: AssistantLang): string {
  if (!orders.length) return NO_ORDERS[lang];
  const lines = orders.slice(0, 5).map((order) => `- ${order.product} (${order.id}): ${statusLabel(order.status, lang)}${order.date ? `, ${order.date}` : ""}`);
  return `${ORDERS_HEADER[lang]}\n${lines.join("\n")}`;
}

export interface OfflineAnswer {
  reply: string;
  actions?: AssistantAction[];
  /** Nothing matched: show the quick-reply chips. */
  chips?: boolean;
}

/** Answer without the network: order status from the user's own orders, else the best knowledge topic, else the chips. */
export function offlineAnswer(message: string, lang: AssistantLang, audience: Audience, orders: OrderSummary[]): OfflineAnswer {
  if (isOrderStatusQuestion(message)) {
    const ordersTopic = answerTopic(audience === "artisan" ? "handle-order" : "track-order", lang);
    return { reply: ordersReply(orders, lang), actions: ordersTopic?.actions };
  }
  const topicId = findTopicId(message, audience);
  const topic = topicId ? answerTopic(topicId, lang) : null;
  if (topic) return { reply: topic.reply, actions: topic.actions };
  return { reply: fallbackText(lang), chips: true };
}

/** Topic whose app links fit this question (buttons under a model answer). */
export function actionsFor(message: string, lang: AssistantLang, audience: Audience): AssistantAction[] | undefined {
  const topicId = isOrderStatusQuestion(message) ? (audience === "artisan" ? "handle-order" : "track-order") : findTopicId(message, audience);
  return topicId ? answerTopic(topicId, lang)?.actions : undefined;
}

/**
 * Knowledge text for grounding the model: every topic this audience can see, in English, plus the same
 * guide in the reply language so the model uses the app's real on-screen button names in Telugu / Hindi.
 */
export function knowledgeForPrompt(audience: Audience, lang: AssistantLang = "en"): string {
  const topics = forAudience(audience);
  const english = topics
    .map((topic) => `### ${topic.chip?.en ?? topic.id}\n${topic.answer.en}${topic.actions?.length ? `\n(App link: ${topic.actions.map((a) => `${a.label.en} -> ${a.href}`).join(", ")})` : ""}`)
    .join("\n\n");
  if (lang === "en") return english;
  const local = topics.map((topic) => `### ${topic.chip?.[lang] ?? topic.id}\n${topic.answer[lang]}`).join("\n\n");
  return `${english}\n\n--- SAME GUIDE IN THE REPLY LANGUAGE (copy button and screen names exactly as written here) ---\n\n${local}`;
}
