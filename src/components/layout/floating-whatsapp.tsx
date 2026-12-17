"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

import { CONSENT_EVENT, CONSENT_KEY } from "@/components/consent/cookie-banner";
import { site } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { buildWhatsAppBrief, whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CONSENT_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CONSENT_EVENT, onStoreChange);
  };
}

function readConsentDone(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(CONSENT_KEY) !== null;
}

/** Plain wa.me link — no third-party chat script */
export function FloatingWhatsApp() {
  const pathname = usePathname();
  const consentDone = useSyncExternalStore(subscribe, readConsentDone, () => false);
  const [showTip, setShowTip] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!consentDone) {
      setVisible(false);
      return;
    }
    const t = window.setTimeout(() => setVisible(true), 1800);
    return () => window.clearTimeout(t);
  }, [consentDone]);

  const href = whatsappHref(
    buildWhatsAppBrief({
      intent: "Website chat",
      pagePath: pathname,
    }),
  );

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-40 hidden lg:block"
      onMouseEnter={() => setShowTip(true)}
      onMouseLeave={() => setShowTip(false)}
    >
      <div
        className={cn(
          "pointer-events-none absolute bottom-full right-0 mb-2 max-w-[14rem] rounded-md bg-void px-3 py-2 text-xs font-medium text-white transition-opacity duration-200",
          showTip ? "opacity-100" : "opacity-0",
        )}
        role="tooltip"
      >
        Chat with {site.whatsappAgentName} — a real person, no bots.{" "}
        {site.whatsappReplyPromise}
      </div>
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${site.whatsappAgentName} on WhatsApp`}
        onClick={() => trackEvent("whatsapp_float_click", { path: pathname })}
        className="tap-target inline-flex size-12 items-center justify-center rounded-md bg-[#25D366] text-white shadow-lift transition-transform hover:scale-105 hover:bg-[#1ebe57]"
      >
        <MessageCircle className="size-5" />
      </Link>
    </div>
  );
}
