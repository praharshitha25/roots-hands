"use client";

import { useSyncExternalStore } from "react";
import { getProductsSnapshot, subscribeProducts } from "@/lib/mockData";

export function useProducts() {
    return useSyncExternalStore(subscribeProducts, getProductsSnapshot, getProductsSnapshot);
}
