import { contactLinks, site } from "@/content/site";

export function buildWhatsAppBrief({
  intent,
  pagePath,
  service,
  city,
  name,
  businessName,
  note,
}: {
  intent?: string;
  pagePath?: string;
  service?: string;
  city?: string;
  name?: string;
  businessName?: string;
  note?: string;
}) {
  const lines = [
    `Hi ${site.shortName} — request from the website.`,
    intent ? `Intent: ${intent}` : null,
    service ? `Service: ${service}` : null,
    city ? `City / market: ${city}` : null,
    pagePath ? `Page: ${pagePath}` : null,
    name ? `Name: ${name}` : null,
    businessName ? `Business: ${businessName}` : null,
    note ? `Note: ${note}` : null,
    "Please reply with next steps.",
  ].filter(Boolean);

  return lines.join("\n");
}

export function whatsappHref(brief: string) {
  return contactLinks.whatsappWithMessage(brief);
}

export const RESPONSE_SLA =
  "We aim to reply on WhatsApp within 15 minutes during Mon–Sat 10:00–19:00 IST.";
