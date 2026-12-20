"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Turnstile } from "@marsidev/react-turnstile";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { captureAttributionFromUrl, readAttribution } from "@/lib/utm";
import {
  auditLeadSchema,
  contactLeadSchema,
  leadBaseSchema,
} from "@/lib/validation/lead";
import { cn } from "@/lib/utils";

type FormType = "contact" | "audit" | "home" | "service" | "industry";

type LeadFormProps = {
  formType?: FormType;
  defaultService?: string;
  defaultIndustry?: string;
  defaultWebsiteUrl?: string;
  className?: string;
  compact?: boolean;
  surface?: "auto" | "dark";
};

function schemaFor(formType: FormType) {
  if (formType === "audit") return auditLeadSchema;
  if (formType === "contact" || formType === "home") return contactLeadSchema;
  return leadBaseSchema;
}

type FormValues = {
  name: string;
  phone: string;
  email: string;
  businessName: string;
  industry: string;
  service: string;
  services: string[];
  description: string;
  websiteUrl: string;
  preferredContact: string;
  consent?: boolean;
  turnstileToken: string;
  website: string;
  sourcePage: string;
};

export function LeadForm({
  formType = "contact",
  defaultService,
  defaultIndustry,
  defaultWebsiteUrl = "",
  className,
  compact = false,
  surface = "auto",
}: LeadFormProps) {
  const isDark = surface === "dark";
  const labelClass = isDark ? "text-white/90" : undefined;
  const mutedTextClass = isDark ? "text-white/75" : "text-muted";
  const errorTextClass = isDark ? "text-caption text-red-300" : "text-caption text-danger";
  const checkboxClass = isDark
    ? "mt-0.5 border-white/40 bg-white/10 data-[state=checked]:border-saffron data-[state=checked]:bg-saffron"
    : "mt-0.5";
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [intent, setIntent] = useState("New project");
  const [whatsappOptIn, setWhatsappOptIn] = useState(false);
  const schema = schemaFor(formType);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    // Zod 4 + RHF resolver typing is strict; runtime validation still applies.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema as any) as any,
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      businessName: "",
      industry: defaultIndustry ?? "",
      service: defaultService ?? "",
      services: defaultService ? [defaultService] : [],
      description: "",
      websiteUrl: defaultWebsiteUrl,
      preferredContact: "",
      consent: undefined,
      turnstileToken: siteKey ? "" : "dev-bypass",
      website: "",
      sourcePage: "",
    },
  });

  useEffect(() => {
    captureAttributionFromUrl();
    setValue("sourcePage", window.location.pathname);
    if (defaultWebsiteUrl) setValue("websiteUrl", defaultWebsiteUrl);
  }, [defaultWebsiteUrl, setValue]);

  const onSubmit = handleSubmit(async (values) => {
    setSubmitting(true);
    setServerError(null);
    const attribution = readAttribution();
    const noticeAt = new Date().toISOString();

    try {
      sessionStorage.setItem(
        "aanjaneya_wa_optin",
        whatsappOptIn ? "1" : "0",
      );
      sessionStorage.setItem(
        "aanjaneya_notice_version",
        site.privacyNoticeVersion,
      );
      sessionStorage.setItem("aanjaneya_consent_at", noticeAt);
    } catch {
      /* ignore */
    }

    const description = [
      values.description?.trim(),
      `Intent: ${intent}`,
      whatsappOptIn
        ? `WhatsApp opt-in: yes (notice ${site.privacyNoticeVersion} @ ${noticeAt})`
        : "WhatsApp opt-in: no",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          description,
          ...attribution,
          formType: formType === "home" ? "contact" : formType,
          sourcePage: values.sourcePage || window.location.pathname,
          whatsappOptIn,
          intent,
          noticeVersion: site.privacyNoticeVersion,
        }),
      });
      const payload = (await response.json()) as {
        ok: boolean;
        error?: string;
        redirectTo?: string;
      };

      if (!response.ok || !payload.ok) {
        setServerError(payload.error ?? "Submission failed");
        setSubmitting(false);
        return;
      }

      trackEvent("form_submit", { formType });
      try {
        const brief = [
          `Hi Aanjaneya — I just submitted a ${formType} form.`,
          values.name ? `Name: ${values.name}` : null,
          values.businessName ? `Business: ${values.businessName}` : null,
          values.phone ? `Phone: ${values.phone}` : null,
          values.service ? `Service: ${values.service}` : null,
          values.industry ? `Industry: ${values.industry}` : null,
          `Page: ${values.sourcePage || window.location.pathname}`,
          values.description ? `Brief: ${values.description}` : null,
        ]
          .filter(Boolean)
          .join("\n");
        sessionStorage.setItem("aanjaneya_quote_wa", brief);
      } catch {
        /* ignore */
      }
      router.push(payload.redirectTo ?? "/thank-you");
    } catch {
      setServerError("Network error. Please try again or WhatsApp us.");
      setSubmitting(false);
    }
  });

  return (
    <form onSubmit={onSubmit} className={cn("space-y-4", className)} noValidate>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
        {...register("website")}
      />

      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <div className="space-y-2">
          <Label htmlFor="name" className={labelClass}>Name</Label>
          <Input id="name" autoComplete="name" {...register("name")} />
          {errors.name ? (
            <p className={errorTextClass}>{errors.name.message}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone" className={labelClass}>Phone</Label>
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="10-digit mobile"
            {...register("phone")}
          />
          {errors.phone ? (
            <p className={errorTextClass}>{errors.phone.message}</p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email" className={labelClass}>Email</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          {...register("email")}
        />
        {errors.email ? (
          <p className={errorTextClass}>{errors.email.message}</p>
        ) : null}
      </div>

      {!compact ? (
        <div className="space-y-2">
          <Label htmlFor="businessName" className={labelClass}>Business name</Label>
          <Input id="businessName" {...register("businessName")} />
        </div>
      ) : null}

      {(formType === "audit" || defaultWebsiteUrl) && (
        <div className="space-y-2">
          <Label htmlFor="websiteUrl" className={labelClass}>Website URL</Label>
          <Input
            id="websiteUrl"
            type="url"
            placeholder="https://example.com"
            {...register("websiteUrl")}
          />
          {errors.websiteUrl ? (
            <p className={errorTextClass}>
              {errors.websiteUrl.message}
            </p>
          ) : null}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="description" className={labelClass}>
          {formType === "audit"
            ? "Anything we should focus on?"
            : "How can we help?"}
        </Label>
        <Textarea id="description" rows={4} {...register("description")} />
        {errors.description ? (
          <p className={errorTextClass}>
            {errors.description.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="intent" className={labelClass}>Intent</Label>
        <select
          id="intent"
          className="flex h-12 w-full rounded-xl border border-border bg-white px-4 text-sm text-[#0A0F1C]"
          value={intent}
          onChange={(e) => setIntent(e.target.value)}
        >
          <option>New project</option>
          <option>Partnership</option>
          <option>Careers</option>
        </select>
      </div>

      <label className={cn("flex items-start gap-3 text-sm", mutedTextClass)}>
        <Checkbox
          className={checkboxClass}
          onCheckedChange={(checked) =>
            setValue("consent", checked === true, { shouldValidate: true })
          }
        />
        <span>
          I agree to the{" "}
          <a
            href="/privacy-policy"
            className={
              isDark
                ? "font-medium text-white underline underline-offset-4 hover:text-saffron"
                : "font-medium text-ink underline-offset-4 hover:underline"
            }
          >
            Privacy Policy
          </a>{" "}
          and consent to being contacted about this enquiry.
        </span>
      </label>
      {errors.consent ? (
        <p className={errorTextClass}>{errors.consent.message}</p>
      ) : null}

      <label className={cn("flex items-start gap-3 text-sm", mutedTextClass)}>
        <Checkbox
          className={checkboxClass}
          checked={whatsappOptIn}
          onCheckedChange={(checked) => setWhatsappOptIn(checked === true)}
        />
        <span>
          Send me updates about my enquiry from Aanjaneya Technology on WhatsApp
          (unticked by default). Reply STOP anytime to withdraw.
        </span>
      </label>

      {siteKey ? (
        <Turnstile
          siteKey={siteKey}
          onSuccess={(token) =>
            setValue("turnstileToken", token, { shouldValidate: true })
          }
          options={{ theme: isDark ? "dark" : "light" }}
        />
      ) : null}
      {errors.turnstileToken ? (
        <p className={errorTextClass}>
          {errors.turnstileToken.message}
        </p>
      ) : null}

      {serverError ? (
        <p
          className={
            isDark
              ? "rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
              : "rounded-xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger"
          }
        >
          {serverError}
        </p>
      ) : null}

      <Button type="submit" variant="primary" size="lg" disabled={submitting}>
        {submitting
          ? "Sending…"
          : formType === "audit"
            ? "Request free audit"
            : "Send enquiry"}
      </Button>
      <p className={cn("text-caption", mutedTextClass)}>
        Or call / WhatsApp {site.phoneDisplay}
      </p>
    </form>
  );
}
