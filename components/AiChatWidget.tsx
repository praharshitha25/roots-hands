"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { BRAND } from "@/lib/brand";
import { useT } from "@/context/LanguageContext";

interface ChatMessage {
  id: string;
  role: "bot" | "user";
  /** Bot messages hold the English dictionary key and are translated when rendered. */
  text: string;
}

const WELCOME = "Hi, I'm your {brand} assistant. Ask me about products, orders, voice input, delivery, or earnings.";

const fallbackAnswer = "I can help with adding products, tracking orders, using voice input, or delivery options - try asking about one of those!";

const faqAnswers = [
  {
    keywords: ["add product", "list product", "upload product"],
    // One-word keyword matched in the UI language (Telugu / Hindi via the dictionary) when the UI is not English.
    localKeyword: "product",
    answer: "To add a product, go to your Dashboard > Add Product, fill in the details, and upload a photo. It'll appear in your shop instantly.",
  },
  {
    keywords: ["voice", "speak", "record"],
    localKeyword: "voice",
    answer: "Tap the microphone icon on your dashboard to describe your product by voice instead of typing - we'll convert it to a listing automatically.",
  },
  {
    keywords: ["order", "track order"],
    localKeyword: "order",
    answer: "You can track all your orders under the Orders tab. Each order shows its current status: placed, packed, shipped, or delivered.",
  },
  {
    keywords: ["delivery", "pickup", "pin"],
    localKeyword: "delivery",
    answer: "You can choose 'Bring It to Me' for home delivery or 'I'll Pick It Up' for click-and-collect. Pickup orders are verified using a PIN code shown at checkout.",
  },
  {
    keywords: ["payment", "earnings", "money"],
    localKeyword: "earnings",
    answer: "Your earnings from sales are shown on your Dashboard under Earnings. (Note: real payments are simulated in this version.)",
  },
];

export function getAiChatBotReply(input: string, translateKeyword?: (keyword: string) => string) {
  const normalized = input.toLowerCase();
  const matches = (item: (typeof faqAnswers)[number]) =>
    item.keywords.some((keyword) => normalized.includes(keyword)) ||
    (!!translateKeyword && normalized.includes(translateKeyword(item.localKeyword).toLowerCase()));
  return faqAnswers.find(matches)?.answer ?? fallbackAnswer;
}

export default function AiChatWidget() {
  const pathname = usePathname();
  const { t, tx, lang } = useT();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "welcome", role: "bot", text: WELCOME },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  const hidden = useMemo(() => ["/", "/auth", "/login", "/signin", "/sigin"].includes(pathname), [pathname]);

  if (hidden) return null;

  const submitMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage: ChatMessage = { id: `user-${Date.now()}`, role: "user", text: trimmed };
    const botMessage: ChatMessage = { id: `bot-${Date.now()}`, role: "bot", text: getAiChatBotReply(trimmed, lang === "en" ? undefined : tx) };
    setMessages((current) => [...current, userMessage, botMessage]);
    setInput("");
    window.setTimeout(() => inputRef.current?.focus(), 0);
  };

  return (
    <div className="fixed bottom-5 right-5 z-[90] flex max-w-[calc(100vw-2.5rem)] flex-col items-end">
      {open ? (
        <section className="mb-3 w-[min(22rem,calc(100vw-2.5rem))] overflow-hidden rounded-md border border-honeyBrown/25 bg-white shadow-[0_18px_55px_rgba(26,22,20,0.18)]" data-testid="ai-chat-window">
          <header className="flex items-center justify-between bg-primary px-4 py-3 text-white">
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20">
                <Bot className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold">{t("{brand} Assistant", { brand: BRAND.name })}</h2>
                <p className="truncate text-xs text-creamBrown">{t("Scripted MVP help bot")}</p>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="rounded-full p-1 transition hover:bg-white/15" aria-label={t("Close chat")}>
              <X className="h-4 w-4" />
            </button>
          </header>

          <div className="max-h-80 space-y-3 overflow-y-auto bg-creamBrown/35 p-3">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <p className={`max-w-[82%] rounded-md px-3 py-2 text-sm leading-5 shadow-sm ${message.role === "user" ? "bg-primary text-white" : "bg-white text-textPrimary"}`}>
                  {message.role === "bot" ? tx(message.text, { brand: BRAND.name }) : message.text}
                </p>
              </div>
            ))}
          </div>

          <form onSubmit={submitMessage} className="flex gap-2 border-t border-border bg-white p-3">
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={t("Ask about orders, delivery, voice...")}
              className="min-w-0 flex-1 rounded-md border border-border px-3 py-2 text-sm outline-none transition focus:border-primary"
            />
            <button type="submit" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-brown text-white transition hover:bg-brand-brown-dark" aria-label={t("Send message")}>
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      ) : null}

      <button
        type="button"
        onClick={() => {
          setOpen((current) => !current);
          window.setTimeout(() => inputRef.current?.focus(), 0);
        }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-brown text-white shadow-[0_14px_35px_rgba(168,112,62,0.35)] transition hover:-translate-y-0.5 hover:bg-brand-brown-dark"
        aria-label={open ? t("Close AI chat") : t("Open AI chat")}
        data-testid="ai-chat-toggle"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
