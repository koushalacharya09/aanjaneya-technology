"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Globe } from "lucide-react";

import { Button } from "@/components/ui/button";

export function HeroAuditBar() {
  const router = useRouter();
  const [url, setUrl] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) {
      router.push("/audit");
      return;
    }
    router.push(`/audit?url=${encodeURIComponent(trimmed)}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-xl flex-col gap-2 rounded-lg border border-white/15 bg-white/[0.06] p-1.5 backdrop-blur-md sm:flex-row sm:items-center"
    >
      <label htmlFor="hero-audit-url" className="sr-only">
        Website URL for free speed and SEO audit
      </label>
      <div className="flex flex-1 items-center gap-2.5 px-3">
        <Globe className="size-4 shrink-0 text-white/45" aria-hidden />
        <input
          id="hero-audit-url"
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="yourcompany.com"
          className="h-10 w-full bg-transparent text-sm text-white placeholder:text-white/45 focus:outline-none"
        />
      </div>
      <Button
        type="submit"
        variant="primary"
        size="default"
        className="w-full shrink-0 whitespace-nowrap sm:w-auto"
      >
        Free AI Audit
        <ArrowRight className="size-4" />
      </Button>
    </form>
  );
}
