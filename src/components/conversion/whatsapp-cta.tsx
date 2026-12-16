"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { RESPONSE_SLA, buildWhatsAppBrief, whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

type WhatsAppCtaProps = {
  intent?: string;
  service?: string;
  city?: string;
  note?: string;
  label?: string;
  size?: "default" | "sm" | "lg";
  className?: string;
  showSla?: boolean;
  variant?: "whatsapp" | "outlineDark" | "secondary";
};

export function WhatsAppCta({
  intent = "Consultation",
  service,
  city,
  note,
  label = "Continue on WhatsApp",
  size = "lg",
  className,
  showSla = false,
  variant = "whatsapp",
}: WhatsAppCtaProps) {
  const pathname = usePathname();
  const href = whatsappHref(
    buildWhatsAppBrief({
      intent,
      pagePath: pathname,
      service,
      city,
      note,
    }),
  );

  return (
    <div className={cn("space-y-2", className)}>
      <Button asChild variant={variant} size={size}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("whatsapp_cta_click", {
              intent,
              service: service ?? "",
              path: pathname,
            })
          }
        >
          <MessageCircle className="size-4" aria-hidden />
          {label}
        </a>
      </Button>
      {showSla ? <p className="text-xs text-muted">{RESPONSE_SLA}</p> : null}
    </div>
  );
}
