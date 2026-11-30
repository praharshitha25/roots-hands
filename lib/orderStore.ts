import { collection, doc, onSnapshot, query, serverTimestamp, setDoc, Timestamp, updateDoc, where, type QuerySnapshot } from "firebase/firestore";
import { getDb } from "@/lib/firebase";
import type { Order } from "@/lib/mockData";

const ORDER_COLLECTION = "orders";

export type NewOrder = Omit<Order, "status" | "createdAt" | "updatedAt">;

export function createSmartOrderId() {
  return doc(collection(getDb(), ORDER_COLLECTION)).id;
}

function orderTime(order: Order) {
  return order.createdAt instanceof Timestamp ? order.createdAt.toMillis() : 0;
}

function toSortedOrders(snapshot: QuerySnapshot) {
  // "estimate" fills pending serverTimestamps so a just-placed order sorts first instead of being null.
  return snapshot.docs
    .map((item) => ({ ...item.data({ serverTimestamps: "estimate" }), id: item.id }) as Order)
    .sort((a, b) => orderTime(b) - orderTime(a));
}

// Equality filters must match firestore.rules, or Firestore rejects the whole query.
function subscribeOrdersWhere(field: "buyerUid" | "artisanId", value: string, onOrders: (orders: Order[]) => void, onError: (error: Error) => void) {
  return onSnapshot(query(collection(getDb(), ORDER_COLLECTION), where(field, "==", value)), (snapshot) => onOrders(toSortedOrders(snapshot)), onError);
}

export function subscribeBuyerOrders(uid: string, onOrders: (orders: Order[]) => void, onError: (error: Error) => void) {
  return subscribeOrdersWhere("buyerUid", uid, onOrders, onError);
}

export function subscribeArtisanOrders(artisanId: string, onOrders: (orders: Order[]) => void, onError: (error: Error) => void) {
  return subscribeOrdersWhere("artisanId", artisanId, onOrders, onError);
}

export async function createOrder(order: NewOrder) {
  await setDoc(doc(getDb(), ORDER_COLLECTION, order.id), {
    // Firestore rejects undefined fields (e.g. pickupPin on delivery orders).
    ...Object.fromEntries(Object.entries(order).filter(([, value]) => value !== undefined)),
    status: "ordered",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateOrderStatus(orderId: string, status: Order["status"]) {
  await updateDoc(doc(getDb(), ORDER_COLLECTION, orderId), { status, updatedAt: serverTimestamp() });
}
