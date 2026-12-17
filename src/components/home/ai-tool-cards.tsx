"use client";

import Link from "next/link";

import { homeAiTools } from "@/content/home";

const OPEN_EVENT = "aanjaneya:open-assistant";

export function AiToolCards() {
  return (
    <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-3">
      {homeAiTools.items.map((tool) => (
        <Link
          key={tool.href}
          href={tool.href}
          className="bg-paper p-8"
          onClick={(event) => {
            if (tool.href !== "#assistant-open") return;
            event.preventDefault();
            window.dispatchEvent(new Event(OPEN_EVENT));
            window.history.replaceState(null, "", "#assistant-open");
            document
              .getElementById("assistant-open")
              ?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        >
          <h3 className="text-h4 text-ink">{tool.title}</h3>
          <p className="mt-3 text-sm text-muted">{tool.description}</p>
        </Link>
      ))}
    </div>
  );
}
