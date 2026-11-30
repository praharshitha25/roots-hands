"use client";
import { FormEvent, useEffect, useRef, useState } from "react";
import { Send, Sparkles } from "lucide-react";
import AppShell from "@/components/AppShell";
import { BRAND } from "@/lib/brand";
import { useT } from "@/context/LanguageContext";
import { chatQuickReplies, chatResponses } from "@/lib/mockData";
interface Message {
  id: string;
  role: "bot" | "user";
  text: string;
}
const initialMessage: Message = {
  id: "welcome",
  role: "bot",
  text: "Hi! I'm your shopping assistant. How can I help you today?",
};
export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [input, setInput] = useState("");
  const { t } = useT();
  const [typing, setTyping] = useState(false);
  const timer = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );
  const reply = (text: string) => {
    const normalized = text.trim().toLowerCase();
    const response =
      chatResponses[normalized] ??
      (normalized.includes("gift")
        ? chatResponses["gift recommendations"]
        : normalized.includes("handloom")
          ? chatResponses["how do i wash handloom?"]
          : normalized.includes("pottery")
            ? chatResponses["tell me about pottery"]
            : normalized.includes("popular")
              ? chatResponses["what's popular?"]
              : "I can help you discover crafts, compare handmade products, learn care instructions, or find a thoughtful gift. Try asking about pottery, handloom, or what's popular.");
    setMessages((c) => [...c, { id: `u-${Date.now()}`, role: "user", text }]);
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setMessages((c) => [...c, { id: `b-${Date.now()}`, role: "bot", text: response }]);
      setTyping(false);
    }, 1000);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (text && !typing) {
      setInput("");
      reply(text);
    }
  };
  return (
    <AppShell>
      <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-border bg-background p-4">
        <div className="rounded-full bg-primaryLight p-2 text-primary">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <h1 className="font-bold">{t("{brand} AI", { brand: BRAND.name })}</h1>
          <p className="text-xs text-textSecondary">{t("Your Cultural Concierge")}</p>
        </div>
      </header>
      <section className="min-h-[calc(100vh-190px)] space-y-4 p-4">
        {messages.map((message, index) => (
          <div key={message.id}>
            <div
              className={`max-w-[82%] rounded-lg lg:max-w-2xl px-4 py-3 text-sm leading-6 ${message.role === "user" ? "ml-auto bg-primary text-white" : "bg-surface text-textPrimary"}`}
            >
              {message.text}
            </div>
            {index === 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {chatQuickReplies.map((chip) => (
                  <button
                    key={chip}
                    disabled={typing}
                    onClick={() => reply(chip)}
                    className="cursor-pointer rounded-full border border-border px-3 py-2 text-xs text-primary hover:border-primary hover:bg-primaryLight disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ))}
        {typing ? (
          <div className="flex w-16 gap-1 rounded-lg bg-surface p-4">
            <i className="h-2 w-2 animate-bounce rounded-full bg-textSecondary" />
            <i className="h-2 w-2 animate-bounce rounded-full bg-textSecondary [animation-delay:150ms]" />
            <i className="h-2 w-2 animate-bounce rounded-full bg-textSecondary [animation-delay:300ms]" />
          </div>
        ) : null}
      </section>
      <form
        onSubmit={submit}
        className="fixed bottom-16 left-1/2 z-30 flex w-[calc(100%-1rem)] max-w-[430px] -translate-x-1/2 gap-2 border-t border-border bg-background p-3 lg:bottom-6 lg:max-w-[760px] lg:rounded-full lg:border lg:border-border lg:px-3 lg:py-3 lg:shadow-soft"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("Ask {brand} AI", { brand: BRAND.name })}
          className="min-w-0 flex-1 rounded-full border border-border px-4 py-2.5 text-sm outline-none hover:border-primary focus:border-primary"
        />
        <button
          disabled={!input.trim() || typing}
          aria-label={t("Send message")}
          className="cursor-pointer rounded-full bg-brand-brown p-3 text-white hover:bg-brand-brown-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send className="h-5 w-5" />
        </button>
      </form>
    </AppShell>
  );
}
