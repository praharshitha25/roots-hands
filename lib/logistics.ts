import { artisans, type Artisan, type DeliveryMethod, type Order } from "@/lib/mockData";

const partnerNames = ["Ravi Local", "Asha Rides", "Kiran Courier", "Mani Express", "Leela Drop", "Venu Runner"];
export const pickupFallbackAddress = "Poorna Market, Visakhapatnam, Andhra Pradesh 530001";
export const pickupFallbackCoordinates = "17.7041, 83.2977";

function hashSeed(seed: string) {
  return seed.split("").reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) % 100000, 17);
}

export function getSeededDistanceKm(orderId: string) {
  const hash = hashSeed(orderId);
  return Number((1.2 + (hash % 74) / 10).toFixed(1));
}

export function getDeliveryFee(distanceKm: number) {
  return Math.round(distanceKm * 15);
}

export function getPickupPin(orderId: string) {
  return String(1000 + (hashSeed(`${orderId}-pickup-pin`) % 9000));
}

export function getDeliveryPartner(orderId: string) {
  return partnerNames[hashSeed(`${orderId}-partner`) % partnerNames.length];
}

export function getArtisanLocation(artisan?: Artisan | null) {
  if (!artisan) {
    return { address: pickupFallbackAddress, coordinates: pickupFallbackCoordinates };
  }

  const address = artisan.workshopAddress?.trim() || `${artisan.shopName}, ${artisan.city}, ${artisan.state}` || pickupFallbackAddress;
  const coordinates = artisan.coordinates?.trim() || pickupFallbackCoordinates;
  return { address, coordinates };
}

export function isPickupOrder(order: Pick<Order, "deliveryType">) {
  return order.deliveryType === "Click & Collect";
}

export function isDeliveryOrder(order: Pick<Order, "deliveryType">) {
  return order.deliveryType === "Hyperlocal Delivery" || order.deliveryType === "Hyper-local delivery";
}

export function getDeliveryMethodFee(method: DeliveryMethod, orderId: string) {
  if (method.id === "pickup") return 0;
  return getDeliveryFee(getSeededDistanceKm(orderId));
}

export function getNextOrderStatus(order: Order): Order["status"] | null {
  if (order.status === "ordered") return "being_made";
  if (order.status === "being_made") return "packed";
  if (order.status === "packed") return isPickupOrder(order) ? "ready_for_pickup" : "out_for_delivery";
  if (order.status === "out_for_delivery") return "delivered";
  return null;
}

export function getAdvanceLabel(order: Order) {
  const next = getNextOrderStatus(order);
  if (!next) return "";
  const labels: Record<Order["status"], string> = {
    ordered: "Mark as Ordered",
    being_made: "Mark as Being Made",
    packed: "Mark as Packed",
    ready_for_pickup: "Mark Ready for Pickup",
    out_for_delivery: "Handed Over to Delivery",
    delivered: "Mark Delivered",
    completed: "Complete Order",
  };
  return labels[next];
}

export function findOrderArtisan(order: Order) {
  return artisans.find((artisan) => artisan.id === order.artisanId) ?? null;
}
