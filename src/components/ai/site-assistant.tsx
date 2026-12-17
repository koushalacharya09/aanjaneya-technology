"use client";

import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "assistant"; text: string };

const OPEN_EVENT = "aanjaneya:open-assistant";

export function SiteAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [handoff, setHandoff] = useState<string | null>(null);
  const [privacy, setPrivacy] = useState<string | null>(null);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      text: "Ask basic questions about services, process, or published price bands. I only answer from site materials — no invented quotes. Sales and scoping go to WhatsApp with a person.",
    },
  ]);

  useEffect(() => {
    const openPanel = () => setOpen(true);
    const onHash = () => {
      if (window.location.hash === "#assistant-open") openPanel();
    };
    window.addEventListener(OPEN_EVENT, openPanel);
    window.addEventListener("hashchange", onHash);
    onHash();
    return () => {
      window.removeEventListener(OPEN_EVENT, openPanel);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  async function send() {
    const message = input.trim();
    if (!message || busy) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", text: message }]);
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        answer?: string;
        handoff?: string;
        privacyNote?: string;
        error?: string;
      };
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          text: data.ok ? (data.answer ?? "") : (data.error ?? "Unavailable"),
        },
      ]);
      if (data.handoff) setHandoff(data.handoff);
      if (data.privacyNote) setPrivacy(data.privacyNote);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", text: "Network error. Use WhatsApp instead." },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed bottom-24 right-6 z-40 hidden lg:block">
      {open ? (
        <div className="flex h-[28rem] w-[22rem] flex-col border border-border bg-paper shadow-lift">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <p className="text-sm font-semibold text-ink">Aanjaneya assistant</p>
            <button type="button" aria-label="Close" onClick={() => setOpen(false)}>
              <X className="size-4 text-muted" />
            </button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((msg, i) => (
              <p
                key={`${msg.role}-${i}`}
                className={cn(
                  "whitespace-pre-wrap rounded-md px-3 py-2",
                  msg.role === "user"
                    ? "ml-8 bg-void text-white"
                    : "mr-4 bg-surface-elevated text-ink",
                )}
              >
                {msg.text}
              </p>
            ))}
          </div>
          {privacy ? <p className="border-t border-border px-3 py-2 text-[11px] text-muted">{privacy}</p> : null}
          <div className="flex gap-2 border-t border-border p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask a question"
              className="h-10 flex-1 border border-border bg-white px-3 text-sm text-[#0A0F1C]"
            />
            <Button type="button" size="sm" onClick={send} disabled={busy}>
              Send
            </Button>
          </div>
          {handoff ? (
            <a
              href={handoff}
              target="_blank"
              rel="noopener noreferrer"
              className="border-t border-border px-3 py-2 text-center text-xs font-semibold text-saffron"
            >
              Continue on WhatsApp
            </a>
          ) : null}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-md border border-border bg-void px-3 py-2 text-xs font-semibold text-white"
        >
          <MessageCircle className="size-4" />
          Ask Aanjaneya AI
        </button>
      )}
    </div>
  );
}
