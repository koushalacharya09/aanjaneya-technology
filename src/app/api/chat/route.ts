import { NextResponse } from "next/server";
import { z } from "zod";

import { groundedAnswer, retrieveChunks } from "@/lib/knowledge";
import { buildWhatsAppBrief, whatsappHref } from "@/lib/whatsapp";
import { site } from "@/content/site";

const bodySchema = z.object({
  message: z.string().trim().min(1).max(2000),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Invalid message" }, { status: 400 });
    }

    const { message } = parsed.data;
    const chunks = retrieveChunks(message);
    const answer = groundedAnswer(message);
    const handoff = whatsappHref(
      buildWhatsAppBrief({
        intent: "AI assistant handoff",
        note: message.slice(0, 280),
      }),
    );

    return NextResponse.json({
      ok: true,
      answer,
      sources: chunks.map((c) => c.id),
      handoff,
      privacyNote: `Answers use published ${site.shortName} materials only. Chat transcripts may be retained up to 60 days for quality. Never treat assistant text as a binding price or timeline.`,
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Chat unavailable" }, { status: 500 });
  }
}
