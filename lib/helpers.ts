import { Timestamp } from "firebase/firestore";
import type { Artisan, Order, Product } from "@/lib/mockData";

export interface StoredAuth {
  isLoggedIn: boolean;
  role: "consumer" | "artisan";
  name: string;
  email: string;
}

export function findArtisan(artisans: Artisan[], artisanId: string): Artisan | null {
  return artisans.find((artisan) => artisan.id === artisanId) ?? null;
}

export function findProduct(products: Product[], productId: string): Product | null {
  return products.find((product) => product.id === productId) ?? null;
}

export function getOrderStatusLabel(status: Order["status"]): string {
  const labels: Record<Order["status"], string> = {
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

export function formatOrderDate(createdAt: Order["createdAt"]): string {
  if (!(createdAt instanceof Timestamp)) return typeof createdAt === "string" ? createdAt : "";
  return createdAt.toDate().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function getStoredAuth(): StoredAuth | null {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem("artisan-connect-auth");
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as StoredAuth;
  } catch {
    return null;
  }
}

export function saveAuth(auth: StoredAuth) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem("artisan-connect-auth", JSON.stringify(auth));
}

export function clearAuth() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem("artisan-connect-auth");
}

