"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { homeAiTools } from "@/content/home";

const OPEN_EVENT = "aanjaneya:open-assistant";

export function AiToolCards() {
  return (
    <div className="mt-12 grid gap-4 md:grid-cols-3">
      {homeAiTools.items.map((tool, index) => (
        <Link
          key={tool.href}
          href={tool.href}
          className="group flex flex-col justify-between rounded-lg border border-border bg-paper p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-saffron/60"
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
          <div>
            <p className="font-mono text-xs text-saffron">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-3 text-h3 text-ink">{tool.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {tool.description}
            </p>
          </div>
          <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-saffron transition-colors group-hover:text-ink">
            {tool.cta}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </Link>
      ))}
    </div>
  );
}
