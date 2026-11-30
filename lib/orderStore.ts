import { collection, doc, onSnapshot, serverTimestamp, setDoc, Timestamp, updateDoc, type QuerySnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Order } from "@/lib/mockData";

const ORDER_COLLECTION = "orders";

export type NewOrder = Omit<Order, "status" | "createdAt" | "updatedAt">;

export function createSmartOrderId() {
  return doc(collection(db, ORDER_COLLECTION)).id;
}

function orderTime(order: Order) {
  return order.createdAt instanceof Timestamp ? order.createdAt.toMillis() : 0;
}

export function toSortedOrders(snapshot: QuerySnapshot) {
  // "estimate" fills pending serverTimestamps so a just-placed order sorts first instead of being null.
  return snapshot.docs
    .map((item) => ({ ...item.data({ serverTimestamps: "estimate" }), id: item.id }) as Order)
    .sort((a, b) => orderTime(b) - orderTime(a));
}

export function subscribeAllOrders(onOrders: (orders: Order[]) => void, onError: (error: Error) => void) {
  return onSnapshot(collection(db, ORDER_COLLECTION), (snapshot) => onOrders(toSortedOrders(snapshot)), onError);
}

export async function createOrder(order: NewOrder) {
  await setDoc(doc(db, ORDER_COLLECTION, order.id), {
    // Firestore rejects undefined fields (e.g. pickupPin on delivery orders).
    ...Object.fromEntries(Object.entries(order).filter(([, value]) => value !== undefined)),
    status: "ordered",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateOrderStatus(orderId: string, status: Order["status"]) {
  await updateDoc(doc(db, ORDER_COLLECTION, orderId), { status, updatedAt: serverTimestamp() });
}
