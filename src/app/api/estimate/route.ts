import { NextResponse } from "next/server";
import { z } from "zod";

import { estimateFromBrief, formatInr, formatUsd } from "@/lib/estimate";

const bodySchema = z.object({
  brief: z.string().trim().min(12).max(4000),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Describe what you need in at least a sentence." },
        { status: 400 },
      );
    }

    const estimate = estimateFromBrief(parsed.data.brief);
    return NextResponse.json({
      ok: true,
      estimate: {
        ...estimate,
        inrRange: `${formatInr(estimate.inrMin)} – ${formatInr(estimate.inrMax)}`,
        usdRange: `${formatUsd(estimate.usdMin)} – ${formatUsd(estimate.usdMax)}`,
      },
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Estimate failed" }, { status: 500 });
  }
}
