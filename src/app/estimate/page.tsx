"use client";

import { useState } from "react";
import Link from "next/link";

import { WhatsAppCta } from "@/components/conversion/whatsapp-cta";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { rateTable } from "@/content/pricing";
import { buildWhatsAppBrief, whatsappHref } from "@/lib/whatsapp";

type EstimatePayload = {
  inrRange: string;
  usdRange: string;
  explanation: string;
  label: string;
  lines: { label: string; inrMin: number; inrMax: number }[];
};

export default function EstimatePage() {
  const [brief, setBrief] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [estimate, setEstimate] = useState<EstimatePayload | null>(null);

  async function run() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brief }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        estimate?: EstimatePayload;
        error?: string;
      };
      if (!data.ok || !data.estimate) setError(data.error ?? "Failed");
      else setEstimate(data.estimate);
    } catch {
      setError("Network error");
    } finally {
      setBusy(false);
    }
  }

  const wa =
    estimate &&
    whatsappHref(
      buildWhatsAppBrief({
        intent: "Cost estimator",
        note: `${estimate.inrRange} · ${estimate.usdRange}. Brief: ${brief.slice(0, 200)}`,
      }),
    );

  return (
    <>
      <section className="section-ink section-y">
        <Container>
          <p className="eyebrow text-saffron">Cost estimator</p>
          <h1 className="mt-4 max-w-3xl text-display text-white">
            Indicative INR / USD ranges from a rate table — not a quote.
          </h1>
          <p className="mt-5 max-w-2xl text-body-lg text-white/70">
            {rateTable.currencyNote}
          </p>
        </Container>
      </section>
      <section className="section-paper section-y">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <Label htmlFor="brief">What do you need?</Label>
            <Textarea
              id="brief"
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder="Example: marketing site with CMS, WhatsApp RFQ, and basic SEO for a Jaipur exporter"
              className="min-h-40"
            />
            <Button type="button" size="lg" onClick={run} disabled={busy || brief.trim().length < 12}>
              {busy ? "Calculating…" : "Get indicative range"}
            </Button>
            {error ? <p className="text-sm text-danger">{error}</p> : null}
            {estimate ? (
              <div className="space-y-3 border border-border p-6">
                <p className="text-h3 text-ink">{estimate.inrRange}</p>
                <p className="text-sm text-muted">{estimate.usdRange}</p>
                <p className="text-sm text-muted">{estimate.explanation}</p>
                <ul className="space-y-1 text-sm text-ink">
                  {estimate.lines.map((line) => (
                    <li key={line.label}>• {line.label}</li>
                  ))}
                </ul>
                {wa ? (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex text-sm font-semibold text-saffron"
                  >
                    Turn this into a scoped proposal on WhatsApp
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
          <div className="lg:col-span-6">
            <h2 className="text-h3 text-ink">Engagement models</h2>
            <ul className="mt-6 space-y-4">
              {rateTable.models.map((model) => (
                <li key={model.id} className="border border-border p-5">
                  <p className="font-semibold text-ink">{model.name}</p>
                  <p className="mt-1 text-saffron">
                    {model.inr} · {model.usd}
                  </p>
                  <p className="mt-2 text-sm text-muted">{model.note}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <WhatsAppCta intent="Estimator page" />
              <Button asChild variant="secondary">
                <Link href="/audit">Free AI audit</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
