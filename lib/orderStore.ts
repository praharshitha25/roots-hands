import { collection, doc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { orders, type Order } from "@/lib/mockData";

const ORDER_COLLECTION = "orders";

export type SmartOrderInput = Omit<Order, "status"> & { status?: Order["status"] };

export function createSmartOrderId() {
  return doc(collection(db, ORDER_COLLECTION)).id;
}

export function mergeOrders(remoteOrders: Order[]): Order[] {
  const byId = new Map<string, Order>();
  orders.forEach((order) => byId.set(order.id, order));
  remoteOrders.forEach((order) => byId.set(order.id, order));
  return Array.from(byId.values()).sort((a, b) => b.id.localeCompare(a.id));
}

export function subscribeSmartOrders(onOrders: (nextOrders: Order[]) => void, onError?: (error: Error) => void) {
  return onSnapshot(
    doc(db, "appState", "smartLogisticsOrders"),
    (snapshot) => {
      const data = snapshot.data() as { orders?: Order[] } | undefined;
      onOrders(mergeOrders(Array.isArray(data?.orders) ? data.orders : []));
    },
    (error) => {
      onError?.(error);
      onOrders(orders);
    },
  );
}

export async function upsertSmartOrder(order: SmartOrderInput) {
  const nextOrder: Order = { ...order, status: order.status ?? "ordered" };
  const snapshotOrders = mergeOrders([nextOrder]);
  await setDoc(doc(db, "appState", "smartLogisticsOrders"), { orders: snapshotOrders }, { merge: true });
  await setDoc(doc(db, ORDER_COLLECTION, nextOrder.id), nextOrder, { merge: true });
  return nextOrder;
}

export async function updateSmartOrderStatus(order: Order, status: Order["status"]) {
  const nextOrder: Order = { ...order, status };
  const snapshotOrders = mergeOrders([nextOrder]);
  await setDoc(doc(db, "appState", "smartLogisticsOrders"), { orders: snapshotOrders }, { merge: true });
  await setDoc(doc(db, ORDER_COLLECTION, order.id), nextOrder, { merge: true });
  return nextOrder;
}
