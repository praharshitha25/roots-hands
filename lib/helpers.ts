import type { Artisan, Order, Product } from "@/lib/mockData";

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
    out_for_delivery: "Out for Delivery",
    delivered: "Delivered",
  };

  return labels[status];
}

