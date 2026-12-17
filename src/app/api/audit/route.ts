import { NextResponse } from "next/server";
import { z } from "zod";

import { runWebsiteAudit } from "@/lib/audit";
import { scoreLead } from "@/lib/score";

const bodySchema = z.object({
  url: z.string().trim().min(3).max(500),
  email: z.string().email().optional().or(z.literal("")),
  whatsappOptIn: z.boolean().optional(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Enter a valid URL" }, { status: 400 });
    }

    const audit = await runWebsiteAudit(parsed.data.url);
    const score = scoreLead({
      email: parsed.data.email,
      whatsappOptIn: parsed.data.whatsappOptIn,
      auditRun: true,
    });

    return NextResponse.json({
      ok: true,
      audit,
      score,
      unlockHint:
        "Full annotated report unlocks after WhatsApp opt-in or a valid email on the thank-you / WhatsApp path.",
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Audit failed" }, { status: 500 });
  }
}
