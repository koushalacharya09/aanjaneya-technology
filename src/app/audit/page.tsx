"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

import { WhatsAppCta } from "@/components/conversion/whatsapp-cta";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { buildWhatsAppBrief, whatsappHref } from "@/lib/whatsapp";

type AuditCheck = {
  category: string;
  label: string;
  status: "pass" | "warn" | "fail";
  detail: string;
};

type AuditResult = {
  url: string;
  performance: number | null;
  seo: number | null;
  accessibility: number | null;
  bestPractices: number | null;
  summary: string;
  strategy: string;
  responseTimeMs?: number;
  checks?: AuditCheck[];
};

export default function AuditPage() {
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [optIn, setOptIn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [audit, setAudit] = useState<AuditResult | null>(null);
  const autoRan = useRef(false);

  const runForUrl = useCallback(
    async (targetUrl: string, targetEmail: string, targetOptIn: boolean) => {
      if (!targetUrl.trim()) return;
      setBusy(true);
      setError(null);
      try {
        const res = await fetch("/api/audit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            url: targetUrl.trim(),
            email: targetEmail,
            whatsappOptIn: targetOptIn,
          }),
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
        setError("Network error. Please retry.");
      } finally {
        setBusy(false);
      }
    },
    [],
  );

  useEffect(() => {
    if (autoRan.current) return;
    const param = new URLSearchParams(window.location.search).get("url");
    if (param && param.trim()) {
      autoRan.current = true;
      setUrl(param.trim());
      void runForUrl(param.trim(), "", false);
    }
  }, [runForUrl]);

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
          <p className="eyebrow text-saffron">Free Website Audit</p>
          <h1 className="mt-4 max-w-3xl text-h1 text-white">
            Check your website speed, SEO, and accessibility in seconds.
          </h1>
          <p className="mt-5 max-w-2xl text-body-lg text-white/70">
            Pulls live Google PageSpeed mobile signals for your URL. Want a human
            teardown with priority fixes? Send the result straight to our Jaipur
            WhatsApp desk.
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
              placeholder="https://yourcompany.com"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email (optional, for a written follow-up)</Label>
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
          <Button
            type="button"
            size="lg"
            onClick={() => void runForUrl(url, email, optIn)}
            disabled={busy || !url.trim()}
          >
            {busy ? "Checking live PageSpeed signals…" : "Run free audit"}
          </Button>
          {error ? <p className="text-sm text-danger">{error}</p> : null}
          {audit ? (
            <div className="space-y-4 rounded-lg border border-border bg-surface-elevated/40 p-6">
              <p className="text-sm font-medium text-ink">{audit.url}</p>
              <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["Performance", audit.performance],
                  ["SEO", audit.seo],
                  ["Accessibility", audit.accessibility],
                  ["Best practices", audit.bestPractices],
                ].map(([label, value]) => (
                  <div key={label as string} className="rounded-md border border-border bg-paper p-3">
                    <dt className="text-xs text-muted">{label}</dt>
                    <dd className="mt-1 text-h3 text-ink">{value ?? "—"}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm text-muted">{audit.summary}</p>
              {audit.checks && audit.checks.length > 0 ? (
                <ul className="space-y-2 border-t border-border pt-4">
                  {audit.checks.map((c, idx) => (
                    <li
                      key={`${c.label}-${idx}`}
                      className="flex items-start justify-between gap-3 rounded-md border border-border bg-paper px-3 py-2 text-xs"
                    >
                      <div>
                        <span className="font-semibold text-ink">{c.label}</span>
                        <p className="mt-0.5 text-muted">{c.detail}</p>
                      </div>
                      <span
                        className={
                          c.status === "pass"
                            ? "shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 font-semibold text-emerald-700 dark:text-emerald-300"
                            : c.status === "warn"
                              ? "shrink-0 rounded-full bg-amber-500/15 px-2 py-0.5 font-semibold text-amber-700 dark:text-amber-300"
                              : "shrink-0 rounded-full bg-red-500/15 px-2 py-0.5 font-semibold text-red-700 dark:text-red-300"
                        }
                      >
                        {c.status.toUpperCase()}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex text-sm font-semibold text-saffron hover:underline"
                >
                  Send scores to WhatsApp for a human review →
                </a>
              ) : null}
            </div>
          ) : null}
          <div className="flex flex-wrap gap-3 pt-4">
            <WhatsAppCta intent="Audit page" />
            <Button asChild variant="secondary">
              <Link href="/estimate">Project cost estimator</Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
