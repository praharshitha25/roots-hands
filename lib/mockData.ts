import {
  Bell,
  Boxes,
  CalendarDays,
  LayoutDashboard,
  Heart,
  Home,
  Package,
  Search,
  User,
  type LucideIcon,
} from "lucide-react";

export type CraftType =
  | "Pottery"
  | "Handloom Weaving"
  | "Block Printing"
  | "Madhubani Painting"
  | "Bamboo Craft"
  | "Leather Work";

export interface Artisan {
  id: string;
  name: string;
  shopName: string;
  city: string;
  state: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  posts: number;
  isVerified: boolean;
  craftType: CraftType;
}

export interface Product {
  id: string;
  artisanId: string;
  title: string;
  price: number;
  images: string[];
  category: string;
  materials: string[];
  heritage_info: string;
  stock: number;
  rating: number;
  reviewCount: number;
}

export interface Post {
  id: string;
  artisanId: string;
  mediaType: "reel" | "image";
  caption: string;
  likes: number;
  comments: number;
  taggedProducts: string[];
  createdAt: string;
  thumbnail: string;
}

export interface Workshop {
  id: string;
  artisanId: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  price: number;
  totalSeats: number;
  bookedSeats: number;
  location: string;
  image: string;
  description: string;
}

export interface Order {
  id: string;
  productId: string;
  artisanId: string;
  status: "ordered" | "being_made" | "packed" | "out_for_delivery" | "delivered";
  deliveryType: string;
  totalAmount: number;
  createdAt: string;
  productName: string;
  artisanName: string;
  buyerName?: string;
  buyerPhone?: string;
  quantity?: number;
}

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface CheckoutAddress {
  id: string;
  label: string;
  name: string;
  address: string;
  phone: string;
}

export interface DeliveryMethod {
  id: "delivery" | "pickup";
  title: string;
  icon: string;
  subtitle: string;
  details: string[];
  fee: number;
}

export interface PaymentOption {
  id: string;
  label: string;
}

export interface OrderStep {
  key: Order["status"];
  label: string;
}

export interface Review {
  id: string;
  productName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Announcement {
  id: string;
  type: "booking" | "payout" | "message";
  title: string;
  detail: string;
  createdAt: string;
}

export interface Payout {
  id: string;
  amount: number;
  date: string;
  status: "Processing" | "Success";
}

export interface EarningsPoint {
  label: string;
  amount: number;
  height: number;
}

export interface ShopSetting {
  id: string;
  label: string;
  icon: "shop" | "bank" | "location" | "palette" | "notification" | "password";
}
export const artisans: Artisan[] = [
  {
    id: "a1",
    name: "Meera Kumhar",
    shopName: "Mitti Mahal",
    city: "Jaipur",
    state: "Rajasthan",
    avatar: "MK",
    bio: "Third-generation potter making hand-thrown pieces with natural mineral glazes.",
    followers: 12800,
    following: 142,
    posts: 86,
    isVerified: true,
    craftType: "Pottery",
  },
  {
    id: "a2",
    name: "Rafiq Ansari",
    shopName: "Banaras Looms",
    city: "Varanasi",
    state: "Uttar Pradesh",
    avatar: "RA",
    bio: "Silk and cotton weaver preserving Banarasi handloom patterns.",
    followers: 9400,
    following: 98,
    posts: 64,
    isVerified: true,
    craftType: "Handloom Weaving",
  },
  {
    id: "a3",
    name: "Kavita Chhipa",
    shopName: "Bagru Blocks",
    city: "Bagru",
    state: "Rajasthan",
    avatar: "KC",
    bio: "Natural dye block printer working with teak blocks and river-washed cotton.",
    followers: 7600,
    following: 121,
    posts: 73,
    isVerified: true,
    craftType: "Block Printing",
  },
  {
    id: "a4",
    name: "Sita Jha",
    shopName: "Mithila Lines",
    city: "Madhubani",
    state: "Bihar",
    avatar: "SJ",
    bio: "Madhubani painter documenting ritual motifs, fish, lotus, and village stories.",
    followers: 15100,
    following: 173,
    posts: 112,
    isVerified: true,
    craftType: "Madhubani Painting",
  },
  {
    id: "a5",
    name: "Tashi Lepcha",
    shopName: "Green Cane Studio",
    city: "Gangtok",
    state: "Sikkim",
    avatar: "TL",
    bio: "Bamboo craftsperson shaping baskets and homeware from sustainably harvested cane.",
    followers: 5200,
    following: 88,
    posts: 41,
    isVerified: false,
    craftType: "Bamboo Craft",
  },
  {
    id: "a6",
    name: "Imran Qureshi",
    shopName: "Kutch Hideworks",
    city: "Bhuj",
    state: "Gujarat",
    avatar: "IQ",
    bio: "Leather artisan making hand-stitched bags with mirrorwork and vegetable tanning.",
    followers: 6800,
    following: 134,
    posts: 58,
    isVerified: false,
    craftType: "Leather Work",
  },
];

export const products: Product[] = [
  {
    id: "p1",
    artisanId: "a1",
    title: "Blue Glazed Terracotta Vase",
    price: 1890,
    images: ["vase-blue-1", "vase-blue-2", "vase-blue-3"],
    category: "Vases",
    materials: ["Terracotta", "Mineral glaze", "Natural clay"],
    heritage_info:
      "Jaipur blue pottery draws from Persian glazing traditions and local clay craft. This vase is shaped by hand, sun dried, and fired in a small batch kiln.",
    stock: 8,
    rating: 4.8,
    reviewCount: 124,
  },
  {
    id: "p2",
    artisanId: "a1",
    title: "Marigold Table Vase",
    price: 1450,
    images: ["vase-marigold-1", "vase-marigold-2", "vase-marigold-3"],
    category: "Vases",
    materials: ["Clay", "Lead-free glaze"],
    heritage_info:
      "Inspired by temple flower offerings, this piece carries soft hand-painted marigold petals over wheel-thrown clay.",
    stock: 12,
    rating: 4.6,
    reviewCount: 89,
  },
  {
    id: "p3",
    artisanId: "a2",
    title: "Banarasi Cotton Silk Stole",
    price: 2490,
    images: ["stole-silk-1", "stole-silk-2", "stole-silk-3"],
    category: "Stoles",
    materials: ["Cotton silk", "Zari thread"],
    heritage_info:
      "The stole uses a small jacquard motif adapted from Banarasi borders, woven slowly on a handloom over two days.",
    stock: 6,
    rating: 4.9,
    reviewCount: 156,
  },
  {
    id: "p4",
    artisanId: "a2",
    title: "Indigo Handloom Stole",
    price: 1990,
    images: ["stole-indigo-1", "stole-indigo-2", "stole-indigo-3"],
    category: "Stoles",
    materials: ["Organic cotton", "Natural indigo"],
    heritage_info:
      "Natural indigo dyeing gives each stole gentle tonal variation, while the weave follows a traditional extra-weft pattern.",
    stock: 9,
    rating: 4.7,
    reviewCount: 73,
  },
  {
    id: "p5",
    artisanId: "a3",
    title: "Bagru Block Print Wall Art",
    price: 1280,
    images: ["wall-bagru-1", "wall-bagru-2", "wall-bagru-3"],
    category: "Wall Art",
    materials: ["Cotton canvas", "Natural dye", "Teak block print"],
    heritage_info:
      "Bagru printing is known for mud resist, natural dye baths, and hand-carved blocks. This panel layers three classic floral blocks.",
    stock: 15,
    rating: 4.5,
    reviewCount: 61,
  },
  {
    id: "p6",
    artisanId: "a3",
    title: "Madder Red Block Print Tote",
    price: 980,
    images: ["bag-block-1", "bag-block-2", "bag-block-3"],
    category: "Bags",
    materials: ["Cotton", "Madder dye", "Wood block print"],
    heritage_info:
      "Printed by hand in Bagru using madder and iron-rich black, each repeat carries the small variations of human pressure.",
    stock: 22,
    rating: 4.4,
    reviewCount: 47,
  },
  {
    id: "p7",
    artisanId: "a4",
    title: "Madhubani Fish Painting",
    price: 3200,
    images: ["painting-fish-1", "painting-fish-2", "painting-fish-3"],
    category: "Paintings",
    materials: ["Handmade paper", "Natural pigment", "Ink"],
    heritage_info:
      "Fish symbolize fertility and prosperity in Mithila art. The dense linework is drawn freehand and filled with natural pigments.",
    stock: 4,
    rating: 4.9,
    reviewCount: 112,
  },
  {
    id: "p8",
    artisanId: "a4",
    title: "Tree of Life Wall Painting",
    price: 4100,
    images: ["painting-tree-1", "painting-tree-2", "painting-tree-3"],
    category: "Paintings",
    materials: ["Lokta paper", "Vegetable pigment"],
    heritage_info:
      "The tree of life is a recurring Mithila motif representing continuity, shelter, and community memory.",
    stock: 3,
    rating: 5,
    reviewCount: 94,
  },
  {
    id: "p9",
    artisanId: "a5",
    title: "Handwoven Bamboo Basket",
    price: 1190,
    images: ["basket-cane-1", "basket-cane-2", "basket-cane-3"],
    category: "Baskets",
    materials: ["Bamboo", "Cane binding"],
    heritage_info:
      "The basket uses a hill weave pattern from Sikkim, combining flexible bamboo strips with a reinforced rim.",
    stock: 18,
    rating: 4.6,
    reviewCount: 58,
  },
  {
    id: "p10",
    artisanId: "a5",
    title: "Cane Storage Hamper",
    price: 2250,
    images: ["basket-hamper-1", "basket-hamper-2", "basket-hamper-3"],
    category: "Baskets",
    materials: ["Cane", "Bamboo", "Cotton liner"],
    heritage_info:
      "Made with split cane and a cross-lock base, this hamper adapts regional carrying basket techniques for modern homes.",
    stock: 7,
    rating: 4.7,
    reviewCount: 36,
  },
  {
    id: "p11",
    artisanId: "a6",
    title: "Kutch Leather Sling Bag",
    price: 2890,
    images: ["bag-leather-1", "bag-leather-2", "bag-leather-3"],
    category: "Bags",
    materials: ["Vegetable-tanned leather", "Cotton thread", "Mirrorwork"],
    heritage_info:
      "Kutch leatherwork blends sturdy saddle stitching with embroidered mirror accents, historically used on travel and pastoral gear.",
    stock: 10,
    rating: 4.8,
    reviewCount: 81,
  },
  {
    id: "p12",
    artisanId: "a6",
    title: "Embossed Leather Journal",
    price: 1350,
    images: ["journal-leather-1", "journal-leather-2", "journal-leather-3"],
    category: "Leather Work",
    materials: ["Leather", "Recycled cotton paper"],
    heritage_info:
      "The embossed border is pressed by hand using brass tools, echoing the ornate frames seen in Kutch craft objects.",
    stock: 14,
    rating: 4.5,
    reviewCount: 29,
  },
];

export const posts: Post[] = [
  {
    id: "post1",
    artisanId: "a1",
    mediaType: "reel",
    caption: "Fresh from the wheel: a blue glazed vase taking shape before the first firing.",
    likes: 1834,
    comments: 92,
    taggedProducts: ["p1"],
    createdAt: "2h",
    thumbnail: "thumb-pottery",
  },
  {
    id: "post2",
    artisanId: "a2",
    mediaType: "image",
    caption: "A closer look at the tiny zari motifs woven into this soft cotton silk stole.",
    likes: 1420,
    comments: 61,
    taggedProducts: ["p3"],
    createdAt: "4h",
    thumbnail: "thumb-loom",
  },
  {
    id: "post3",
    artisanId: "a3",
    mediaType: "reel",
    caption: "Block by block, madder red finds its rhythm on cotton.",
    likes: 980,
    comments: 44,
    taggedProducts: ["p6"],
    createdAt: "6h",
    thumbnail: "thumb-block",
  },
  {
    id: "post4",
    artisanId: "a4",
    mediaType: "image",
    caption: "Fish, lotus, and fine lines from today in the Mithila studio.",
    likes: 2210,
    comments: 140,
    taggedProducts: ["p7"],
    createdAt: "8h",
    thumbnail: "thumb-paint",
  },
  {
    id: "post5",
    artisanId: "a5",
    mediaType: "image",
    caption: "Splitting bamboo for a set of nesting baskets.",
    likes: 704,
    comments: 28,
    taggedProducts: ["p9"],
    createdAt: "10h",
    thumbnail: "thumb-bamboo",
  },
  {
    id: "post6",
    artisanId: "a6",
    mediaType: "reel",
    caption: "Hand stitching a leather sling, one waxed thread pass at a time.",
    likes: 1188,
    comments: 53,
    taggedProducts: ["p11"],
    createdAt: "12h",
    thumbnail: "thumb-leather",
  },
  {
    id: "post7",
    artisanId: "a1",
    mediaType: "image",
    caption: "Marigold motifs drying after glaze detailing.",
    likes: 811,
    comments: 31,
    taggedProducts: ["p2"],
    createdAt: "1d",
    thumbnail: "thumb-marigold",
  },
  {
    id: "post8",
    artisanId: "a2",
    mediaType: "reel",
    caption: "The shuttle moves fastest when the pattern is in the hands.",
    likes: 1344,
    comments: 74,
    taggedProducts: ["p4"],
    createdAt: "1d",
    thumbnail: "thumb-indigo",
  },
  {
    id: "post9",
    artisanId: "a3",
    mediaType: "image",
    caption: "Natural black and red blocks ready for a wall panel.",
    likes: 659,
    comments: 25,
    taggedProducts: ["p5"],
    createdAt: "2d",
    thumbnail: "thumb-wall",
  },
  {
    id: "post10",
    artisanId: "a4",
    mediaType: "image",
    caption: "A tree of life painting before the border is filled.",
    likes: 1763,
    comments: 88,
    taggedProducts: ["p8"],
    createdAt: "2d",
    thumbnail: "thumb-tree",
  },
];

export const workshops: Workshop[] = [
  {
    id: "w1",
    artisanId: "a1",
    title: "Wheel Pottery Basics",
    date: "Jul 03",
    time: "11:00 AM",
    duration: "2 hours",
    price: 899,
    totalSeats: 12,
    bookedSeats: 8,
    location: "Jaipur Studio",
    image: "workshop-pottery",
    description: "Learn centering, pulling, and shaping a small bowl on the wheel.",
  },
  {
    id: "w2",
    artisanId: "a2",
    title: "Handloom Motif Weaving",
    date: "Jul 05",
    time: "3:00 PM",
    duration: "90 mins",
    price: 1299,
    totalSeats: 10,
    bookedSeats: 6,
    location: "Varanasi Loom Room",
    image: "workshop-loom",
    description: "Try a small extra-weft motif on a guided table loom.",
  },
  {
    id: "w3",
    artisanId: "a3",
    title: "Bagru Block Printing",
    date: "Jul 07",
    time: "10:30 AM",
    duration: "2.5 hours",
    price: 1099,
    totalSeats: 16,
    bookedSeats: 11,
    location: "Bagru Courtyard",
    image: "workshop-block",
    description: "Print a cotton scarf using natural dyes and carved wooden blocks.",
  },
  {
    id: "w4",
    artisanId: "a4",
    title: "Madhubani Linework",
    date: "Jul 09",
    time: "5:00 PM",
    duration: "2 hours",
    price: 799,
    totalSeats: 14,
    bookedSeats: 9,
    location: "Online",
    image: "workshop-madhubani",
    description: "Draw fish and lotus motifs with traditional double-line detailing.",
  },
  {
    id: "w5",
    artisanId: "a5",
    title: "Bamboo Basket Weaving",
    date: "Jul 11",
    time: "12:00 PM",
    duration: "3 hours",
    price: 1499,
    totalSeats: 8,
    bookedSeats: 5,
    location: "Gangtok Craft Center",
    image: "workshop-bamboo",
    description: "Build a small basket and learn safe bamboo strip handling.",
  },
  {
    id: "w6",
    artisanId: "a6",
    title: "Leather Stitching Lab",
    date: "Jul 13",
    time: "4:00 PM",
    duration: "2 hours",
    price: 1199,
    totalSeats: 10,
    bookedSeats: 4,
    location: "Bhuj Studio",
    image: "workshop-leather",
    description: "Practice saddle stitch and assemble a small leather card sleeve.",
  },
];

export const orders: Order[] = [
  {
    id: "ORD-2401",
    productId: "p1",
    artisanId: "a1",
    status: "ordered",
    deliveryType: "Hyper-local delivery",
    totalAmount: 1955,
    createdAt: "Jun 23, 2026",
    productName: "Blue Glazed Terracotta Vase",
    artisanName: "Meera Kumhar",
  },
  {
    id: "ORD-2398",
    productId: "p3",
    artisanId: "a2",
    status: "being_made",
    deliveryType: "Click & Collect",
    totalAmount: 2490,
    createdAt: "Jun 21, 2026",
    productName: "Banarasi Cotton Silk Stole",
    artisanName: "Rafiq Ansari",
  },
  {
    id: "ORD-2388",
    productId: "p6",
    artisanId: "a3",
    status: "packed",
    deliveryType: "Hyper-local delivery",
    totalAmount: 1045,
    createdAt: "Jun 19, 2026",
    productName: "Madder Red Block Print Tote",
    artisanName: "Kavita Chhipa",
  },
  {
    id: "ORD-2377",
    productId: "p11",
    artisanId: "a6",
    status: "out_for_delivery",
    deliveryType: "Hyper-local delivery",
    totalAmount: 2955,
    createdAt: "Jun 16, 2026",
    productName: "Kutch Leather Sling Bag",
    artisanName: "Imran Qureshi",
  },
  {
    id: "ORD-2355",
    productId: "p7",
    artisanId: "a4",
    status: "delivered",
    deliveryType: "Click & Collect",
    totalAmount: 3200,
    createdAt: "Jun 10, 2026",
    productName: "Madhubani Fish Painting",
    artisanName: "Sita Jha",
  },
];

export const navItems: NavItem[] = [
  { label: "Home", href: "/feed", icon: Home },
  { label: "Search", href: "/search", icon: Search },
  { label: "Favorites", href: "/favorites", icon: Heart },
  { label: "Orders", href: "/orders", icon: Package },
  { label: "Profile", href: "/profile", icon: User },
];

export const feedTabs: string[] = ["For You", "Following", "Workshops", "New Arrivals"];
export const searchCategories: string[] = ["All", "Pottery", "Handloom", "Painting", "Bamboo", "Leather", "Block Print"];
export const loginTabs: string[] = ["Login", "Sign Up"];
export const roleOptions: string[] = ["Consumer", "Artisan"];
export const orderFilters: string[] = ["All", "Active", "Completed"];

export const checkoutAddress: CheckoutAddress = {
  id: "addr1",
  label: "Home",
  name: "Ananya Rao",
  address: "42 Lotus Apartments, Indiranagar, Bengaluru, Karnataka 560038",
  phone: "+91 98765 43210",
};

export const deliveryMethods: DeliveryMethod[] = [
  {
    id: "delivery",
    title: "Bring It to Me",
    icon: "ðŸ›µ",
    subtitle: "Hyper-Local Delivery",
    details: ["Distance: 5.2 km", "ETA: 45 mins", "Delivery partner: Swiggy Genie", "Delivery fee: â‚¹65"],
    fee: 65,
  },
  {
    id: "pickup",
    title: "I'll Pick It Up",
    icon: "ðŸš¶",
    subtitle: "Click & Collect â€” Free",
    details: ["Mitti Mahal, Civil Lines, Jaipur", "â‚¹0 delivery charges", "Pickup PIN: 7321", "PIN valid for 48 hours"],
    fee: 0,
  },
];

export const paymentOptions: PaymentOption[] = [
  { id: "upi", label: "UPI" },
  { id: "card", label: "Card" },
  { id: "netbanking", label: "Net Banking" },
  { id: "more", label: "More Options" },
];

export const orderSteps: OrderStep[] = [
  { key: "ordered", label: "Ordered" },
  { key: "being_made", label: "Being Made ðŸŽ¨" },
  { key: "packed", label: "Packed ðŸ“¦" },
  { key: "out_for_delivery", label: "Out for Delivery ðŸ›µ" },
  { key: "delivered", label: "Delivered ðŸŽ‰" },
];

export const topBarActions: LucideIcon[] = [Bell];
export const artisanNavItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Orders", href: "/artisan/orders", icon: Package },
  { label: "Products", href: "/artisan/products", icon: Boxes },
  { label: "Workshops", href: "/artisan/workshops", icon: CalendarDays },
  { label: "Profile", href: "/artisan/profile", icon: User },
];

export const consumerReviews: Review[] = [
  { id: "r1", productName: "Blue Glazed Terracotta Vase", rating: 5, comment: "Beautiful glaze and thoughtful packaging. It feels even more special knowing who made it.", createdAt: "Jun 18, 2026" },
  { id: "r2", productName: "Banarasi Cotton Silk Stole", rating: 5, comment: "Soft, light, and the zari detail is exquisite. The artisan story card was a lovely touch.", createdAt: "May 29, 2026" },
  { id: "r3", productName: "Handwoven Bamboo Basket", rating: 4, comment: "Strong weave and a great size for my reading corner. Slight color variation, which I like.", createdAt: "May 12, 2026" },
];

export const dashboardStats = [
  { id: "today", label: "Today's Orders", value: "8", change: "+12%" },
  { id: "pending", label: "Pending Orders", value: "5", change: "+4%" },
  { id: "earnings", label: "Total Earnings", value: "?48.6K", change: "+18%" },
  { id: "balance", label: "Balance", value: "?12.4K", change: "+8%" },
];

export const announcements: Announcement[] = [
  { id: "an1", type: "booking", title: "New workshop booking", detail: "Ananya booked 2 seats for Wheel Pottery Basics.", createdAt: "10 min" },
  { id: "an2", type: "payout", title: "Payout initiated", detail: "?8,450 will reach your bank account by Monday.", createdAt: "2 hr" },
  { id: "an3", type: "message", title: "New customer message", detail: "Rohan asked about custom colors for a vase.", createdAt: "4 hr" },
];

export const voiceCommandExamples = ["Check my balance", "Show today's orders", "Mark order as packed", "How much I earned this week?"];
export const artisanOrderFilters = ["All Orders", "To Ship", "In Progress", "Completed"];
export const artisanProductTabs = ["My Products", "Add New Product", "Posts / Reels"];
export const storefrontTabs = ["Posts", "Products", "Workshops", "About"];
export const profileTabs = ["Favorites", "Reviews"];

export const payouts: Payout[] = [
  { id: "PAY-8042", amount: 8450, date: "Jun 24, 2026", status: "Processing" },
  { id: "PAY-7998", amount: 12200, date: "Jun 10, 2026", status: "Success" },
  { id: "PAY-7912", amount: 9680, date: "May 26, 2026", status: "Success" },
];

export const earningsPoints: EarningsPoint[] = [
  { label: "1 May", amount: 4200, height: 38 }, { label: "8 May", amount: 6800, height: 58 },
  { label: "15 May", amount: 5100, height: 46 }, { label: "22 May", amount: 8900, height: 78 },
  { label: "29 May", amount: 7400, height: 65 }, { label: "5 Jun", amount: 11200, height: 94 },
];

export const shopSettings: ShopSetting[] = [
  { id: "shop", label: "Shop Information", icon: "shop" }, { id: "bank", label: "Bank Details", icon: "bank" },
  { id: "location", label: "Pickup Address", icon: "location" }, { id: "palette", label: "Storefront Customization", icon: "palette" },
  { id: "notification", label: "Notification Settings", icon: "notification" }, { id: "password", label: "Change Password", icon: "password" },
];

export const chatQuickReplies = ["Gift recommendations", "How do I wash handloom?", "Tell me about pottery", "What's popular?"];
export const chatResponses: Record<string, string> = {
  "gift recommendations": "For a memorable gift, try the Blue Glazed Terracotta Vase or the Banarasi Cotton Silk Stole. Both arrive with their artisan story.",
  "how do i wash handloom?": "Hand wash separately in cold water with mild detergent. Do not soak, wring, or bleach. Dry in shade and iron on low from the reverse.",
  "tell me about pottery": "Indian pottery carries regional stories in its clay, firing, and decoration. Jaipur blue pottery uses a quartz-based body and luminous glazed patterns shaped by Persian and local traditions.",
  "what's popular?": "Popular this week: Blue Glazed Terracotta Vase, Madhubani Fish Painting, and Kutch Leather Sling Bag. Each is handmade in small batches.",
};


