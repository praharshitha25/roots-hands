"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useT } from "@/context/LanguageContext";
import { answerTopic, offlineAnswer, quickReplies, type AssistantAction, type Audience, type OrderSummary } from "@/lib/assistant/knowledge";
import { demoOrders, hasDemoData } from "@/lib/demo";
import { formatOrderDate } from "@/lib/helpers";
import { isPickupOrder } from "@/lib/logistics";
import type { Order } from "@/lib/mockData";
import { subscribeArtisanOrders, subscribeBuyerOrders } from "@/lib/orderStore";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  actions?: AssistantAction[];
  /** Show the quick-reply chips under this message. */
  chips?: boolean;
  /** Request failed: offer Retry for this question. */
  failedQuestion?: string;
}

const STORAGE_KEY = "ac-assistant-chat";
const MAX_STORED = 40;
const CLIENT_TIMEOUT_MS = 20_000;

const newId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

function loadMessages(): ChatMessage[] {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as ChatMessage[]) : [];
    return Array.isArray(parsed) ? parsed.filter((m) => m && typeof m.text === "string") : [];
  } catch {
    return [];
  }
}

function saveMessages(messages: ChatMessage[]) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-MAX_STORED)));
  } catch {
    // Not kept across pages; the chat still works.
  }
}

function summarize(orders: Order[]): OrderSummary[] {
  return orders.slice(0, 8).map((order) => ({
    id: order.id,
    product: order.productName,
    status: order.status,
    date: formatOrderDate(order.createdAt),
    fulfilment: isPickupOrder(order) ? "pickup" : "delivery",
  }));
}

/** Chat state for the help assistant (shared by the floating widget and /chat). */
export function useAssistant(active: boolean) {
  const { user, role, myArtisanId } = useAuth();
  const { lang } = useT();
  const audience: Audience = role === "artisan" ? "artisan" : "buyer";
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [pending, setPending] = useState(false);
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const loaded = useRef(false);

  useEffect(() => {
    setMessages(loadMessages());
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (loaded.current) saveMessages(messages);
  }, [messages]);

  // The user's own recent orders, from the same Firestore subscriptions the pages use (only while open).
  useEffect(() => {
    if (!active || !user) return;
    const onError = () => setOrders([]);
    if (role === "artisan" && myArtisanId) {
      return subscribeArtisanOrders(myArtisanId, (list) => setOrders(summarize(hasDemoData(user) ? [...list, ...demoOrders] : list)), onError);
    }
    if (role === "consumer") return subscribeBuyerOrders(user.uid, (list) => setOrders(summarize(list)), onError);
  }, [active, user, role, myArtisanId]);

  const chips = quickReplies(audience, lang);

  /** Quick reply: answered from the knowledge base, no network needed. */
  const askTopic = useCallback(
    (topicId: string, label: string) => {
      const answer = answerTopic(topicId, lang);
      if (!answer) return;
      setMessages((current) => [
        ...current,
        { id: newId(), role: "user", text: label },
        { id: newId(), role: "assistant", text: answer.reply, actions: answer.actions },
      ]);
    },
    [lang],
  );

  const send = useCallback(
    async (raw: string, { retry = false } = {}) => {
      const message = raw.trim().slice(0, 500);
      if (!message || pending) return;
      const history = messages
        .filter((m) => !m.failedQuestion)
        .slice(-8)
        .map((m) => ({ role: m.role, text: m.text }));
      setMessages((current) => [...current.filter((m) => !(retry && m.failedQuestion === message)), ...(retry ? [] : [{ id: newId(), role: "user" as const, text: message }])]);
      setPending(true);

      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), CLIENT_TIMEOUT_MS);
      try {
        const response = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message, lang, audience, history, orders }),
          signal: controller.signal,
        });
        const data = (await response.json()) as { reply?: string; actions?: AssistantAction[]; chips?: boolean };
        if (!data.reply) throw new Error("empty reply");
        setMessages((current) => [...current, { id: newId(), role: "assistant", text: data.reply!, actions: data.actions, chips: data.chips }]);
      } catch {
        // Offline / server unreachable: answer from the bundled knowledge base when it matches, else offer Retry.
        const local = offlineAnswer(message, lang, audience, orders);
        setMessages((current) => [
          ...current,
          local.chips
            ? { id: newId(), role: "assistant", text: "", failedQuestion: message }
            : { id: newId(), role: "assistant", text: local.reply, actions: local.actions },
        ]);
      } finally {
        window.clearTimeout(timer);
        setPending(false);
      }
    },
    [pending, messages, lang, audience, orders],
  );

  const clear = useCallback(() => setMessages([]), []);

  return { messages, pending, chips, audience, lang, askTopic, send, clear };
}
