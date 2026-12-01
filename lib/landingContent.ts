// All landing-page copy lives here. Telugu and Hindi text is allowed ONLY in this file.
// Saved as UTF-8 without BOM. Use \u20B9 for the rupee sign (never paste the glyph).

export const RUPEE = "\u20B9";

export type LangCode = "en" | "te" | "hi";

export const ROUTES = {
  login: "/auth",
  artisanSignup: "/auth?mode=signup&role=artisan",
  consumerSignup: "/auth?mode=signup&role=consumer",
} as const;

export const nav = {
  links: [
    { label: "For Artisans", href: "#artisans" },
    { label: "For Buyers", href: "#buyers" },
    { label: "Languages", href: "#languages" },
    { label: "AI Guide", href: "#ai-guide" },
    { label: "How it works", href: "#how" },
  ],
  login: "Log in",
  artisanCta: "I'm an Artisan",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  homeLabel: "home",
} as const;

export const hero = {
  eyebrow: "Handmade in India · Sold by the hands that made it",
  headlines: [
    { lang: "en" as LangCode, text: "Your craft. Your shop." },
    { lang: "te" as LangCode, text: "మీ కళ. మీ దుకాణం." },
    { lang: "hi" as LangCode, text: "आपकी कला. आपकी दुकान." },
  ],
  subhead:
    "Sell your handmade work online without waiting for a big marketplace to notice you. No middlemen, no complicated seller rules — just you, your story, and buyers who care.",
  doors: {
    artisan: { title: "I'm an Artisan", line: "Open your shop from your phone, in your language." },
    shopper: { title: "I'm Shopping", line: "Discover real makers and the heritage behind every piece." },
  },
  photos: [
    { src: "/images/workshops/w1-1.webp", alt: "A potter's hands shaping clay on a spinning wheel", width: 960, height: 1135 },
    { src: "/images/products/p1-1.webp", alt: "A finished hand-painted blue pottery vase", width: 960, height: 1510 },
    { src: "/images/workshops/w2-1.webp", alt: "Two weavers working threads on a wooden handloom", width: 1200, height: 1600 },
  ],
  chips: {
    order: "New order · Blue terracotta vase",
    listing: "Listing created in Telugu",
  },
  promises: ["0 middlemen", "3 languages", "Pickup or delivery"],
} as const;

export const craftRibbon = [
  "Pottery",
  "Handloom",
  "Block print",
  "Madhubani",
  "Bamboo & cane",
  "Leather craft",
  "Embroidery",
  "Doll making",
  "Jewellery",
] as const;

export const forArtisans = {
  label: "FOR ARTISANS",
  title: "You don't need a big marketplace's approval to go online.",
  intro:
    "Big platforms are built for factories and big sellers. Catalog rules, approvals, price wars — and your work ends up as one more listing in a million. Here, your shop is yours from day one.",
  leftHeader: "On big marketplaces",
  rightHeader: (brand: string) => `On ${brand}`,
  rows: [
    ["Long seller approval and catalog rules", "Open your shop in minutes from your phone"],
    ["Your craft buried among mass-made products", "Only handmade work, by real makers"],
    ["Price wars push you to sell cheap", "You set your price — buyers see why it's worth it"],
    ["Customers never know who made it", "Your name, face and story on every product"],
    ["English-only seller tools", "Use it in Telugu, Hindi or English"],
  ] as const,
} as const;

export const noMiddlemen = {
  title: "From your hands to their home. Nobody in between.",
  chain: ["Maker", "Agent", "Wholesaler", "Retailer", "Buyer"],
  direct: ["Maker", "Buyer"],
  diagramLabel:
    "Diagram: the usual chain goes Maker, Agent, Wholesaler, Retailer, Buyer. Here the agent, wholesaler and retailer are removed, so it goes straight from Maker to Buyer.",
  cards: [
    { title: "You set the price.", body: "No one marks it up or forces it down." },
    { title: "You talk to your buyers.", body: "Orders, questions and workshop bookings come straight to you." },
    { title: "You get paid for your work.", body: "The value of your skill stays with you — not with the middle of the chain." },
  ],
} as const;

export const heritage = {
  title: "Your craft carries centuries. We make sure people see it.",
  intro: (brand: string) =>
    `Every product on ${brand} comes with its story — the technique, the region, the family that kept it alive. Buyers don't just see a price; they see the hands and the history.`,
  productId: "p1",
  cardTitle: "Blue Glazed Terracotta Vase",
  byPrefix: "by",
  flipHint: "Tap to see its story",
  flipBackHint: "Tap to turn back",
  backLabels: {
    origin: "Craft origin",
    technique: "Technique",
    madeBy: "Made by",
    days: "Days to make",
    story: "The story behind this piece…",
  },
  // Placeholders: lib/mockData.ts has no technique / days-to-make / city-free story fields for p1.
  placeholders: {
    technique: "Wheel-thrown, hand-glazed",
    days: "About a week",
    story:
      "Shaped by hand on the wheel, dried in the sun and fired in a small kiln, then glazed in a blue that has been passed down through three generations of potters.",
  },
  bullets: [
    "Your profile tells your story, in your words",
    "Every product links back to you, the maker",
    "Share your process through reels and posts",
    "Host workshops and teach your craft",
  ],
} as const;

export const languages = {
  title: "Speak in your language. We handle the rest.",
  tabsLabel: "Choose app language",
  tabs: [
    { lang: "en" as LangCode, label: "English" },
    { lang: "te" as LangCode, label: "తెలుగు" },
    { lang: "hi" as LangCode, label: "हिंदी" },
  ],
  screens: {
    en: { shop: "My shop", items: ["Add product", "My orders", "Earnings"], product: "Blue terracotta vase", status: "Live" },
    te: { shop: "నా దుకాణం", items: ["ఉత్పత్తి జోడించండి", "నా ఆర్డర్లు", "ఆదాయం"], product: "నీలి టెర్రకోట పూలకుండీ", status: "లైవ్" },
    hi: { shop: "मेरी दुकान", items: ["प्रोडक्ट जोड़ें", "मेरे ऑर्डर", "कमाई"], product: "नीला टेराकोटा फूलदान", status: "लाइव" },
  } as Record<LangCode, { shop: string; items: string[]; product: string; status: string }>,
  productImage: { src: "/images/products/p1-1.webp", alt: "Blue terracotta vase" },
  cards: [
    { title: "The app in your language.", body: "Menus, buttons and help — all in Telugu, Hindi or English." },
    { title: "Speak, don't type.", body: "Describe your product by voice and the app writes the listing for you." },
    { title: "Reach every buyer.", body: "Your listing is shown in the buyer's language too." },
  ],
} as const;

export const aiGuide = {
  title: "A friendly guide, always one tap away.",
  intro:
    "First time online? Our AI guide walks you through everything — setting up your shop, adding a product, handling an order — in your language, by text or voice.",
  chatTitle: "AI Guide",
  chatStatus: "Online",
  replay: "Replay",
  chatLabel: "Example conversation with the AI guide",
  script: [
    { from: "user" as const, lang: "te" as LangCode, text: "నా ఉత్పత్తిని ఎలా జోడించాలి?" },
    {
      from: "bot" as const,
      lang: "te" as LangCode,
      text: 'సులభం! 1) "ఉత్పత్తి జోడించండి" నొక్కండి 2) ఫోటో తీయండి 3) మీ ఉత్పత్తి గురించి మాట్లాడండి.',
    },
    { from: "user" as const, lang: "en" as LangCode, text: "How do I know someone ordered?" },
    {
      from: "bot" as const,
      lang: "en" as LangCode,
      text: "You'll see it in My Orders with a notification. Tap it to accept and start making.",
    },
  ],
  chips: ["Step-by-step help", "Works by voice", "Answers in 3 languages"],
  shopperLine: "Shopping? The same guide helps you find crafts, track orders and book workshops.",
} as const;

export const forBuyers = {
  label: "FOR BUYERS",
  title: "Don't just buy a product. Know your heritage.",
  intro:
    "Behind every handmade piece is a family, a village, a technique passed down for generations. When you buy here, you know exactly who made it — and you help keep that craft alive.",
  cards: [
    {
      title: "Meet the maker.",
      body: "See who made it, how, and where. Follow artisans like you follow friends.",
      image: { src: "/images/posts/post3-1.webp", alt: "An artisan pressing a carved wooden block onto cloth" },
    },
    {
      title: "Real, handmade, direct.",
      body: "No factory copies. Every piece comes straight from the artisan's hands.",
      image: { src: "/images/posts/post1-1.webp", alt: "Clay-covered hands steadying a pot on a potter's wheel" },
    },
    {
      title: "Experience the craft.",
      body: "Book a pottery day, a weaving demo or a block-print class with the artisans themselves.",
      image: { src: "/images/workshops/w5-1.webp", alt: "Large handwoven bamboo baskets outside a maker's workshop" },
    },
  ],
  quote: "“Every purchase keeps a tradition alive.”",
} as const;

export const howItWorks = {
  title: "How it works",
  toggleLabel: "Show steps for",
  lanes: {
    artisan: {
      tab: "I'm an Artisan",
      heading: "For artisans",
      cta: "Open your shop",
      href: ROUTES.artisanSignup,
      steps: [
        { title: "Sign up", body: "in your language" },
        { title: "Snap & speak", body: "take a photo, describe your product" },
        { title: "AI writes it", body: "title, description, caption — ready for you to check" },
        { title: "Approve & sell", body: "you decide what goes live" },
        { title: "Get orders", body: "home delivery or buyer pickup" },
      ],
    },
    buyer: {
      tab: "I'm Shopping",
      heading: "For buyers",
      cta: "Start discovering",
      href: ROUTES.consumerSignup,
      steps: [
        { title: "Discover", body: "crafts and stories in your feed" },
        { title: "Know the maker", body: "their story, their technique" },
        { title: "Buy or book", body: "products or workshops" },
        { title: "Pick up or get it delivered", body: "" },
      ],
    },
  },
} as const;

export const featured = {
  title: "Made by hand. Ready for your home.",
  productIds: ["p1", "p5", "p8", "p11", "p13", "p17", "p3", "p14"],
  byPrefix: "by",
  prev: "Previous products",
  next: "Next products",
  save: (title: string) => `Save ${title}`,
  carouselLabel: "Featured handmade products",
} as const;

export const finalCta = {
  title: "Your craft deserves to be seen. Your home deserves real craft.",
  artisan: "I'm an Artisan",
  shopper: "I'm Shopping",
  note: "Free to join · Available in English, తెలుగు, हिंदी",
} as const;

export const footer = {
  tagline: "Handmade in India, sold by the hands that made it.",
  columns: [
    {
      title: "For Artisans",
      links: [
        { label: "Open your shop", href: ROUTES.artisanSignup },
        { label: "AI Guide", href: "#ai-guide" },
        { label: "How it works", href: "#how" },
      ],
    },
    {
      title: "For Buyers",
      links: [
        { label: "Discover crafts", href: ROUTES.consumerSignup },
        { label: "Workshops", href: "#buyers" },
        { label: "Know the maker", href: "#buyers" },
      ],
    },
  ],
  company: { title: "Company", about: "About", contact: "Contact", credits: "Photo credits" },
  langChips: ["EN", "తె", "हि"],
} as const;
