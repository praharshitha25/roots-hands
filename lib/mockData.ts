import type { Timestamp } from "firebase/firestore";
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
  workshopAddress?: string;
  coordinates?: string;
}

export interface Product {
  id: string;
  artisanId: string;
  title: string;
  price: number;
  compareAtPrice?: number;
  description?: string;
  images: string[];
  category: string;
  materials: string[];
  heritage_info: string;
  dimensions?: string;
  weight?: string;
  shippingDays?: number;
  stock: number;
  rating: number;
  reviewCount: number;
  reelUrl?: string;
  reelName?: string;
  reelPoster?: string;
  isPublished?: boolean;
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
  status: "ordered" | "being_made" | "packed" | "ready_for_pickup" | "out_for_delivery" | "delivered" | "completed";
  deliveryType: "Hyperlocal Delivery" | "Hyper-local delivery" | "Click & Collect";
  totalAmount: number;
  // Firestore orders carry a Timestamp; older docs and seeded mocks used labels like "Today".
  createdAt: Timestamp | string;
  updatedAt?: Timestamp;
  productName: string;
  artisanName: string;
  buyerName?: string;
  buyerUid?: string;
  buyerPhone?: string;
  quantity?: number;
  deliveryDistanceKm?: number;
  deliveryFee?: number;
  pickupPin?: string;
  pickupAddress?: string;
  pickupCoordinates?: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface CheckoutAddress {
  id: string;
  label: string;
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
    avatar: "/landing-products/artisan-avatar-pottery.svg",
    bio: "Third-generation potter making hand-thrown pieces with natural mineral glazes.",
    followers: 12800,
    following: 142,
    posts: 86,
    isVerified: true,
    craftType: "Pottery",
    workshopAddress: "Mitti Mahal, Civil Lines, Jaipur, Rajasthan 302006",
    coordinates: "26.9124, 75.7873",
  },
  {
    id: "a2",
    name: "Rafiq Ansari",
    shopName: "Banaras Looms",
    city: "Varanasi",
    state: "Uttar Pradesh",
    avatar: "/landing-products/artisan-avatar-handloom.svg",
    bio: "Silk and cotton weaver preserving Banarasi handloom patterns.",
    followers: 9400,
    following: 98,
    posts: 64,
    isVerified: true,
    craftType: "Handloom Weaving",
    workshopAddress: "Banaras Looms, Godowlia, Varanasi, Uttar Pradesh 221001",
    coordinates: "25.3176, 82.9739",
  },
  {
    id: "a3",
    name: "Kavita Chhipa",
    shopName: "Bagru Blocks",
    city: "Bagru",
    state: "Rajasthan",
    avatar: "/landing-products/artisan-avatar-textile.svg",
    bio: "Natural dye block printer working with teak blocks and river-washed cotton.",
    followers: 7600,
    following: 121,
    posts: 73,
    isVerified: true,
    craftType: "Block Printing",
    workshopAddress: "Bagru Blocks Courtyard, Bagru, Rajasthan 303007",
    coordinates: "26.8099, 75.5456",
  },
  {
    id: "a4",
    name: "Sita Jha",
    shopName: "Mithila Lines",
    city: "Madhubani",
    state: "Bihar",
    avatar: "/landing-products/artisan-avatar-artist.svg",
    bio: "Madhubani painter documenting ritual motifs, fish, lotus, and village stories.",
    followers: 15100,
    following: 173,
    posts: 112,
    isVerified: true,
    craftType: "Madhubani Painting",
    workshopAddress: "Mithila Lines Studio, Madhubani, Bihar 847211",
    coordinates: "26.3469, 86.0715",
  },
  {
    id: "a5",
    name: "Tashi Lepcha",
    shopName: "Green Cane Studio",
    city: "Gangtok",
    state: "Sikkim",
    avatar: "/landing-products/artisan-avatar-basket.svg",
    bio: "Bamboo craftsperson shaping baskets and homeware from sustainably harvested cane.",
    followers: 5200,
    following: 88,
    posts: 41,
    isVerified: false,
    craftType: "Bamboo Craft",
    workshopAddress: "Green Cane Studio, MG Marg, Gangtok, Sikkim 737101",
    coordinates: "27.3314, 88.6138",
  },
  {
    id: "a6",
    name: "Imran Qureshi",
    shopName: "Kutch Hideworks",
    city: "Bhuj",
    state: "Gujarat",
    avatar: "/landing-products/artisan-avatar-handicraft.svg",
    bio: "Leather artisan making hand-stitched bags with mirrorwork and vegetable tanning.",
    followers: 6800,
    following: 134,
    posts: 58,
    isVerified: false,
    craftType: "Leather Work",
    workshopAddress: "Kutch Hideworks, Bhuj, Gujarat 370001",
    coordinates: "23.2420, 69.6669",
  },
];

export let products: Product[] = [
  {
    id: "p1",
    artisanId: "a1",
    title: "Blue Glazed Terracotta Vase",
    price: 1890,
    compareAtPrice: 2290,
    description: "A hand-thrown terracotta vase finished with signature Jaipur blue glaze and a soft matte sheen.",
    images: ["/landing-products/product-blue-glazed-terracotta-vase.svg", "/landing-products/product-marigold-table-vase.svg", "/landing-products/product-moonlit-pottery-bowl.svg"],
    category: "Vases",
    materials: ["Terracotta", "Mineral glaze", "Natural clay"],
    heritage_info:
      "Jaipur blue pottery draws from Persian glazing traditions and local clay craft. This vase is shaped by hand, sun dried, and fired in a small batch kiln.",
    dimensions: "24 x 14 cm",
    weight: "780 g",
    shippingDays: 4,
    stock: 8,
    rating: 4.8,
    reviewCount: 124,
    reelUrl: "https://videos.pexels.com/video-files/3129957/3129957-uhd_2560_1440_25fps.mp4",
    reelPoster: "/landing-products/post-pottery-wheel.svg",
    reelName: "pottery-wheel-stock.mp4",
    isPublished: true,
  },
  {
    id: "p2",
    artisanId: "a1",
    title: "Marigold Table Vase",
    price: 1450,
    description: "A compact tabletop vase painted with marigold motifs inspired by temple offerings.",
    images: ["/landing-products/product-marigold-table-vase.svg", "/landing-products/product-blue-glazed-terracotta-vase.svg", "/landing-products/product-moonlit-pottery-bowl.svg"],
    category: "Vases",
    materials: ["Clay", "Lead-free glaze"],
    heritage_info:
      "Inspired by temple flower offerings, this piece carries soft hand-painted marigold petals over wheel-thrown clay.",
    dimensions: "18 x 12 cm",
    weight: "620 g",
    shippingDays: 4,
    stock: 12,
    rating: 4.6,
    reviewCount: 89,
    isPublished: true,
  },
  {
    id: "p3",
    artisanId: "a1",
    title: "Moonlit Pottery Bowl",
    price: 1680,
    compareAtPrice: 1980,
    description: "A shallow serving bowl shaped on the wheel with a soft ivory finish and a subtle moonlit sheen.",
    images: ["/landing-products/product-moonlit-pottery-bowl.svg", "/landing-products/product-blue-glazed-terracotta-vase.svg", "/landing-products/product-marigold-table-vase.svg"],
    category: "Serveware",
    materials: ["Terracotta", "Stoneware glaze"],
    heritage_info: "The bowl reflects the calm symmetry of Jaipur pottery forms used for ritual tea service.",
    dimensions: "20 cm diameter",
    weight: "710 g",
    shippingDays: 5,
    stock: 9,
    rating: 4.7,
    reviewCount: 42,
    isPublished: true,
  },
  {
    id: "p4",
    artisanId: "a2",
    title: "Banarasi Cotton Silk Stole",
    price: 2490,
    compareAtPrice: 2990,
    description: "A soft cotton-silk stole with a handwoven zari border inspired by old Banaras motifs.",
    images: ["/landing-products/saree-pattern.svg", "/landing-products/saree-pattern.svg", "/landing-products/saree-pattern.svg"],
    category: "Stoles",
    materials: ["Cotton silk", "Zari thread"],
    heritage_info:
      "The stole uses a small jacquard motif adapted from Banarasi borders, woven slowly on a handloom over two days.",
    dimensions: "180 x 70 cm",
    weight: "320 g",
    shippingDays: 3,
    stock: 6,
    rating: 4.9,
    reviewCount: 156,
    reelUrl: "https://videos.pexels.com/video-files/6151238/6151238-hd_1920_1080_30fps.mp4",
    reelPoster: "/landing-products/post-handloom-weaving.svg",
    reelName: "handloom-weaving-stock.mp4",
    isPublished: true,
  },
  {
    id: "p5",
    artisanId: "a2",
    title: "Indigo Handloom Stole",
    price: 1990,
    description: "A lightweight stole dyed with natural indigo and woven with a traditional extra-weft pattern.",
    images: ["/landing-products/product-indigo-handloom-stole.svg", "/landing-products/product-saffron-weave-dupatta.svg", "/landing-products/saree-pattern.svg"],
    category: "Stoles",
    materials: ["Organic cotton", "Natural indigo"],
    heritage_info:
      "Natural indigo dyeing gives each stole gentle tonal variation, while the weave follows a traditional extra-weft pattern.",
    dimensions: "180 x 70 cm",
    weight: "300 g",
    shippingDays: 3,
    stock: 9,
    rating: 4.7,
    reviewCount: 73,
    isPublished: true,
  },
  {
    id: "p6",
    artisanId: "a2",
    title: "Saffron Weave Dupatta",
    price: 2190,
    compareAtPrice: 2590,
    description: "A festive dupatta with a narrow woven border and dry-finish cotton texture.",
    images: ["/landing-products/product-saffron-weave-dupatta.svg", "/landing-products/product-indigo-handloom-stole.svg", "/landing-products/saree-pattern.svg"],
    category: "Dupattas",
    materials: ["Cotton", "Zari"],
    heritage_info: "The motifs echo zari work once prized in courtly Banaras dressing traditions.",
    dimensions: "220 x 90 cm",
    weight: "340 g",
    shippingDays: 4,
    stock: 7,
    rating: 4.6,
    reviewCount: 38,
    isPublished: true,
  },
  {
    id: "p7",
    artisanId: "a3",
    title: "Bagru Block Print Wall Art",
    price: 1280,
    description: "A hand-printed wall panel made with teak blocks and natural dyes.",
    images: ["/landing-products/product-bagru-block-print-wall-art.svg", "/landing-products/product-lotus-mandala-poster.svg", "/landing-products/product-tree-of-life-wall-painting.svg"],
    category: "Wall Art",
    materials: ["Cotton canvas", "Natural dye", "Teak block print"],
    heritage_info:
      "Bagru printing is known for mud resist, natural dye baths, and hand-carved blocks. This panel layers three classic floral blocks.",
    dimensions: "60 x 45 cm",
    weight: "410 g",
    shippingDays: 4,
    stock: 15,
    rating: 4.5,
    reviewCount: 61,
    reelUrl: "https://videos.pexels.com/video-files/5889746/5889746-hd_720_1280_25fps.mp4",
    reelPoster: "/landing-products/post-block-printing.svg",
    reelName: "block-print-stock.mp4",
    isPublished: true,
  },
  {
    id: "p8",
    artisanId: "a3",
    title: "Madder Red Block Print Tote",
    price: 980,
    description: "A sturdy everyday tote printed in Bagru with madder red and black blocks.",
    images: ["/landing-products/product-madder-red-block-print-tote.svg", "/landing-products/product-bagru-block-print-wall-art.svg", "/landing-products/product-bagru-cushion-cover-set.svg"],
    category: "Bags",
    materials: ["Cotton", "Madder dye", "Wood block print"],
    heritage_info:
      "Printed by hand in Bagru using madder and iron-rich black, each repeat carries the small variations of human pressure.",
    dimensions: "40 x 35 cm",
    weight: "320 g",
    shippingDays: 3,
    stock: 22,
    rating: 4.4,
    reviewCount: 47,
    isPublished: true,
  },
  {
    id: "p9",
    artisanId: "a3",
    title: "Bagru Cushion Cover Set",
    price: 1470,
    compareAtPrice: 1790,
    description: "A pair of block-printed cushion covers with a soft hand-feel and earthy palette.",
    images: ["/landing-products/product-bagru-cushion-cover-set.svg", "/landing-products/product-bagru-block-print-wall-art.svg", "/landing-products/product-madder-red-block-print-tote.svg"],
    category: "Home Textiles",
    materials: ["Cotton", "Natural dye"],
    heritage_info: "The pattern is adapted from the repeated floral motifs used in Bagru homespun textiles.",
    dimensions: "45 x 45 cm",
    weight: "260 g",
    shippingDays: 4,
    stock: 11,
    rating: 4.6,
    reviewCount: 33,
    isPublished: true,
  },
  {
    id: "p10",
    artisanId: "a4",
    title: "Madhubani Fish Painting",
    price: 3200,
    description: "A vibrant fish painting rendered with dense linework and natural pigments.",
    images: ["/landing-products/product-madhubani-fish-painting.svg", "/landing-products/product-tree-of-life-wall-painting.svg", "/landing-products/product-lotus-mandala-poster.svg"],
    category: "Paintings",
    materials: ["Handmade paper", "Natural pigment", "Ink"],
    heritage_info:
      "Fish symbolize fertility and prosperity in Mithila art. The dense linework is drawn freehand and filled with natural pigments.",
    dimensions: "40 x 60 cm",
    weight: "480 g",
    shippingDays: 6,
    stock: 4,
    rating: 4.9,
    reviewCount: 112,
    reelUrl: "https://videos.pexels.com/video-files/5946371/5946371-uhd_2560_1440_30fps.mp4",
    reelPoster: "/landing-products/post-madhubani-painting.svg",
    reelName: "painting-craft-stock.mp4",
    isPublished: true,
  },
  {
    id: "p11",
    artisanId: "a4",
    title: "Tree of Life Wall Painting",
    price: 4100,
    description: "A large-format Mithila painting with the symbolic tree of life at its center.",
    images: ["/landing-products/product-tree-of-life-wall-painting.svg", "/landing-products/product-lotus-mandala-poster.svg", "/landing-products/product-madhubani-fish-painting.svg"],
    category: "Paintings",
    materials: ["Lokta paper", "Vegetable pigment"],
    heritage_info:
      "The tree of life is a recurring Mithila motif representing continuity, shelter, and community memory.",
    dimensions: "60 x 90 cm",
    weight: "720 g",
    shippingDays: 6,
    stock: 3,
    rating: 5,
    reviewCount: 94,
    isPublished: true,
  },
  {
    id: "p12",
    artisanId: "a4",
    title: "Lotus Mandala Poster",
    price: 1850,
    compareAtPrice: 2200,
    description: "A bold mandala poster printed on handmade paper with botanical contour lines.",
    images: ["/landing-products/product-lotus-mandala-poster.svg", "/landing-products/product-bagru-block-print-wall-art.svg", "/landing-products/product-madder-red-block-print-tote.svg"],
    category: "Prints",
    materials: ["Handmade paper", "Natural ink"],
    heritage_info: "The lotus motif is a Mithila emblem of purity, renewal, and ceremonial celebration.",
    dimensions: "42 x 59 cm",
    weight: "260 g",
    shippingDays: 5,
    stock: 8,
    rating: 4.5,
    reviewCount: 24,
    isPublished: true,
  },
  {
    id: "p13",
    artisanId: "a5",
    title: "Handwoven Bamboo Basket",
    price: 1190,
    description: "A practical basket woven from bamboo strips and finished with a reinforced rim.",
    images: ["/landing-products/product-handwoven-bamboo-basket.svg", "/landing-products/product-cane-storage-hamper.svg", "/landing-products/product-bamboo-planter-stand.svg"],
    category: "Baskets",
    materials: ["Bamboo", "Cane binding"],
    heritage_info:
      "The basket uses a hill weave pattern from Sikkim, combining flexible bamboo strips with a reinforced rim.",
    dimensions: "32 x 24 cm",
    weight: "540 g",
    shippingDays: 4,
    stock: 18,
    rating: 4.6,
    reviewCount: 58,
    reelUrl: "https://videos.pexels.com/video-files/7234993/7234993-hd_1920_1080_30fps.mp4",
    reelPoster: "/landing-products/post-bamboo-basket.svg",
    reelName: "bamboo-craft-stock.mp4",
    isPublished: true,
  },
  {
    id: "p14",
    artisanId: "a5",
    title: "Cane Storage Hamper",
    price: 2250,
    description: "A roomy cane hamper designed for organizing linens or pantry staples.",
    images: ["/landing-products/product-cane-storage-hamper.svg", "/landing-products/product-handwoven-bamboo-basket.svg", "/landing-products/product-bamboo-planter-stand.svg"],
    category: "Baskets",
    materials: ["Cane", "Bamboo", "Cotton liner"],
    heritage_info:
      "Made with split cane and a cross-lock base, this hamper adapts regional carrying basket techniques for modern homes.",
    dimensions: "48 x 34 x 28 cm",
    weight: "980 g",
    shippingDays: 5,
    stock: 7,
    rating: 4.7,
    reviewCount: 36,
    isPublished: true,
  },
  {
    id: "p15",
    artisanId: "a5",
    title: "Bamboo Planter Stand",
    price: 1490,
    compareAtPrice: 1790,
    description: "A compact bamboo planter stand that brings warmth to indoor plant corners.",
    images: ["/landing-products/product-bamboo-planter-stand.svg", "/landing-products/product-handwoven-bamboo-basket.svg", "/landing-products/product-cane-storage-hamper.svg"],
    category: "Homeware",
    materials: ["Bamboo", "Natural rope"],
    heritage_info: "The stand uses lightweight split-bamboo weaving seen in highland homes across the region.",
    dimensions: "32 x 32 x 45 cm",
    weight: "760 g",
    shippingDays: 4,
    stock: 10,
    rating: 4.5,
    reviewCount: 19,
    isPublished: true,
  },
  {
    id: "p16",
    artisanId: "a6",
    title: "Kutch Leather Sling Bag",
    price: 2890,
    description: "A durable everyday sling bag stitched by hand and decorated with mirrorwork.",
    images: ["/landing-products/product-kutch-leather-sling-bag.svg", "/landing-products/product-embossed-leather-journal.svg", "/landing-products/product-leather-key-pouch.svg"],
    category: "Bags",
    materials: ["Vegetable-tanned leather", "Cotton thread", "Mirrorwork"],
    heritage_info:
      "Kutch leatherwork blends sturdy saddle stitching with embroidered mirror accents, historically used on travel and pastoral gear.",
    dimensions: "34 x 24 x 8 cm",
    weight: "640 g",
    shippingDays: 4,
    stock: 10,
    rating: 4.8,
    reviewCount: 81,
    reelUrl: "https://videos.pexels.com/video-files/4823674/4823674-uhd_3840_2160_30fps.mp4",
    reelPoster: "/landing-products/post-leather-stitching.svg",
    reelName: "leather-craft-stock.mp4",
    isPublished: true,
  },
  {
    id: "p17",
    artisanId: "a6",
    title: "Embossed Leather Journal",
    price: 1350,
    description: "A handcrafted journal with embossed detailing and stitched binding.",
    images: ["/landing-products/product-embossed-leather-journal.svg", "/landing-products/product-leather-key-pouch.svg", "/landing-products/product-kutch-leather-sling-bag.svg"],
    category: "Leather Work",
    materials: ["Leather", "Recycled cotton paper"],
    heritage_info:
      "The embossed border is pressed by hand using brass tools, echoing the ornate frames seen in Kutch craft objects.",
    dimensions: "20 x 14 cm",
    weight: "420 g",
    shippingDays: 3,
    stock: 14,
    rating: 4.5,
    reviewCount: 29,
    isPublished: true,
  },
  {
    id: "p18",
    artisanId: "a6",
    title: "Leather Key Pouch",
    price: 980,
    compareAtPrice: 1290,
    description: "A compact leather pouch with hand-stitched edges and a small mirrorwork accent.",
    images: ["/landing-products/product-kutch-leather-sling-bag.svg", "/landing-products/product-embossed-leather-journal.svg", "/landing-products/product-leather-key-pouch.svg"],
    category: "Accessories",
    materials: ["Vegetable-tanned leather", "Cotton thread"],
    heritage_info: "The pouch carries the simple utility and durable finish prized in Kutch travel goods.",
    dimensions: "12 x 8 cm",
    weight: "180 g",
    shippingDays: 3,
    stock: 16,
    rating: 4.4,
    reviewCount: 17,
    isPublished: true,
  },
];

const productListeners = new Set<() => void>();

export function getProductsSnapshot(): Product[] {
  return products;
}

export function subscribeProducts(listener: () => void) {
  productListeners.add(listener);
  return () => productListeners.delete(listener);
}

export function setProducts(nextProducts: Product[]) {
  products = nextProducts;
  productListeners.forEach((listener) => listener());
}

export function addProduct(product: Product) {
  setProducts([product, ...products]);
  return product;
}

export function updateProduct(productId: string, updates: Partial<Product>) {
  const nextProducts = products.map((product) => (product.id === productId ? { ...product, ...updates } : product));
  setProducts(nextProducts);
  return nextProducts.find((product) => product.id === productId);
}

export function removeProduct(productId: string) {
  setProducts(products.filter((product) => product.id !== productId));
}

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
    thumbnail: "/landing-products/post-pottery-wheel.svg",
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
    thumbnail: "/landing-products/post-handloom-weaving.svg",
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
    thumbnail: "/landing-products/post-block-printing.svg",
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
    thumbnail: "/landing-products/post-madhubani-painting.svg",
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
    thumbnail: "/landing-products/post-bamboo-basket.svg",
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
    thumbnail: "/landing-products/post-leather-stitching.svg",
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
    thumbnail: "/landing-products/post-pottery-wheel.svg",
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
    thumbnail: "/landing-products/saree-pattern.svg",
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
    thumbnail: "/landing-products/post-natural-black-red-blocks.svg",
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
    thumbnail: "/landing-products/post-tree-life-painting.svg",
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
    image: "/landing-products/workshop-pottery.svg",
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
    image: "/landing-products/workshop-handloom.svg",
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
    image: "/landing-products/workshop-block-printing.svg",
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
    image: "/landing-products/workshop-madhubani.svg",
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
    image: "/landing-products/workshop-bamboo.svg",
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
    image: "/landing-products/workshop-leather.svg",
    description: "Practice saddle stitch and assemble a small leather card sleeve.",
  },
];

export const orders: Order[] = [
  {
    id: "ORD-2401",
    productId: "p1",
    artisanId: "a1",
    status: "ordered",
    deliveryType: "Hyperlocal Delivery",
    deliveryDistanceKm: 4.3,
    deliveryFee: 65,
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
    pickupPin: "7321",
    pickupAddress: "Banaras Looms, Godowlia, Varanasi, Uttar Pradesh 221001",
    pickupCoordinates: "25.3176, 82.9739",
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
    deliveryType: "Hyperlocal Delivery",
    deliveryDistanceKm: 6.8,
    deliveryFee: 102,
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
    deliveryType: "Hyperlocal Delivery",
    deliveryDistanceKm: 2.9,
    deliveryFee: 44,
    totalAmount: 2955,
    createdAt: "Jun 16, 2026",
    productName: "Kutch Leather Sling Bag",
    artisanName: "Imran Qureshi",
  },
  {
    id: "ORD-2355",
    productId: "p7",
    artisanId: "a4",
    status: "completed",
    deliveryType: "Click & Collect",
    pickupPin: "8462",
    pickupAddress: "Mithila Lines Studio, Madhubani, Bihar 847211",
    pickupCoordinates: "26.3469, 86.0715",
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
  address: "42 Lotus Apartments, Indiranagar, Bengaluru, Karnataka 560038",
  phone: "+91 98765 43210",
};

export const deliveryMethods: DeliveryMethod[] = [
  {
    id: "delivery",
    title: "Bring It to Me",
    icon: "Delivery",
    subtitle: "Hyperlocal Delivery",
    details: ["Simulated distance and fee", "Partner assigned after packing", "No live courier API"],
    fee: 0,
  },
  {
    id: "pickup",
    title: "I'll Pick It Up",
    icon: "Pickup",
    subtitle: "Click & Collect",
    details: ["Workshop pickup", "Secure 4-digit PIN", "No delivery fee"],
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
  { key: "being_made", label: "Being Made" },
  { key: "packed", label: "Packed" },
  { key: "out_for_delivery", label: "Out for Delivery" },
  { key: "delivered", label: "Delivered" },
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
  { id: "earnings", label: "Total Earnings", value: "₹48.6K", change: "+18%" },
  { id: "balance", label: "Balance", value: "₹12.4K", change: "+8%" },
];

export const announcements: Announcement[] = [
  { id: "an1", type: "booking", title: "New workshop booking", detail: "Ananya booked 2 seats for Wheel Pottery Basics.", createdAt: "10 min" },
  { id: "an2", type: "payout", title: "Payout initiated", detail: "₹8,450 will reach your bank account by Monday.", createdAt: "2 hr" },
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
  "what's popular?": "Top 3 popular products this week: Blue Glazed Terracotta Vase, Madhubani Fish Painting, and Kutch Leather Sling Bag. Each is handmade in small batches.",
};




