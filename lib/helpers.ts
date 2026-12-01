import { Timestamp } from "firebase/firestore";
import type { Artisan, Order, Product } from "@/lib/mockData";
import { formatDate, localizeDateText, type Lang, type TKey } from "@/lib/i18n";

export function findArtisan(artisans: Artisan[], artisanId: string): Artisan | null {
  return artisans.find((artisan) => artisan.id === artisanId) ?? null;
}

export function findProduct(products: Product[], productId: string): Product | null {
  return products.find((product) => product.id === productId) ?? null;
}

export function getOrderStatusLabel(status: Order["status"]): TKey {
  const labels: Record<Order["status"], TKey> = {
    ordered: "Ordered",
    being_made: "Being Made",
    packed: "Packed",
    ready_for_pickup: "Ready for Pickup",
    out_for_delivery: "Out for Delivery",
    delivered: "Delivered",
    completed: "Completed",
  };

  return labels[status];
}

/** With `lang`, the month name follows the UI language (te-IN / hi-IN); without it, the original en-GB format. */
export function formatOrderDate(createdAt: Order["createdAt"], lang?: Lang): string {
  if (!(createdAt instanceof Timestamp)) return typeof createdAt === "string" ? (lang ? localizeDateText(lang, createdAt) : createdAt) : "";
  if (lang) return formatDate(lang, createdAt.toDate());
  return createdAt.toDate().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
