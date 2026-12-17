"use client";

import { useState } from "react";
import Link from "next/link";

import { WhatsAppCta } from "@/components/conversion/whatsapp-cta";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { buildWhatsAppBrief, whatsappHref } from "@/lib/whatsapp";

type AuditResult = {
  url: string;
  performance: number | null;
  seo: number | null;
  accessibility: number | null;
  bestPractices: number | null;
  summary: string;
  strategy: string;
};

export default function AuditPage() {
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [optIn, setOptIn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [audit, setAudit] = useState<AuditResult | null>(null);

  async function run() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, email, whatsappOptIn: optIn }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        audit?: AuditResult;
        error?: string;
      };
      if (!data.ok || !data.audit) {
        setError(data.error ?? "Audit failed");
      } else {
        setAudit(data.audit);
      }
    } catch {
      setError("Network error");
    } finally {
      setBusy(false);
    }
  }

  const wa =
    audit &&
    whatsappHref(
      buildWhatsAppBrief({
        intent: "AI website audit",
        note: `Audit for ${audit.url}. Perf ${audit.performance ?? "n/a"}, SEO ${audit.seo ?? "n/a"}, A11y ${audit.accessibility ?? "n/a"}.`,
      }),
    );

  return (
    <>
      <section className="section-ink section-y">
        <Container>
          <p className="eyebrow text-saffron">Free AI website audit</p>
          <h1 className="mt-4 max-w-3xl text-display text-white">
            Paste a URL. Get performance, SEO and accessibility scores.
          </h1>
          <p className="mt-5 max-w-2xl text-body-lg text-white/70">
            Powered by PageSpeed where available. Full annotated brief unlocks after
            WhatsApp or email. Not a redesign proposal.
          </p>
        </Container>
      </section>
      <section className="section-paper section-y">
        <Container className="max-w-xl space-y-4">
          <div className="space-y-2">
            <Label htmlFor="url">Website URL</Label>
            <Input
              id="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email (optional, unlocks follow-up)</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <label className="flex items-start gap-2 text-sm text-muted">
            <input
              type="checkbox"
              checked={optIn}
              onChange={(e) => setOptIn(e.target.checked)}
              className="mt-1"
            />
            Send me updates about my enquiry from Aanjaneya Technology on WhatsApp
          </label>
          <Button type="button" size="lg" onClick={run} disabled={busy || !url.trim()}>
            {busy ? "Running…" : "Run free audit"}
          </Button>
          {error ? <p className="text-sm text-danger">{error}</p> : null}
          {audit ? (
            <div className="space-y-4 border border-border p-6">
              <p className="text-sm text-muted">{audit.url}</p>
              <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["Performance", audit.performance],
                  ["SEO", audit.seo],
                  ["Accessibility", audit.accessibility],
                  ["Best practices", audit.bestPractices],
                ].map(([label, value]) => (
                  <div key={label as string} className="border border-border p-3">
                    <dt className="text-xs text-muted">{label}</dt>
                    <dd className="mt-1 text-h3 text-ink">{value ?? "—"}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm text-muted">{audit.summary}</p>
              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex text-sm font-semibold text-saffron"
                >
                  Unlock full brief on WhatsApp
                </a>
              ) : null}
            </div>
          ) : null}
          <div className="flex flex-wrap gap-3 pt-4">
            <WhatsAppCta intent="Audit page" />
            <Button asChild variant="secondary">
              <Link href="/estimate">Cost estimator</Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
