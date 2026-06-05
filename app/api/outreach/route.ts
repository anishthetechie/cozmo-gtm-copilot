// Generates 3 angled outbound emails from Cozmo to a decision-maker at
// the chosen prospect (restoration franchise OR P&C insurance carrier).
import { NextResponse } from "next/server";
import { generateOutbound } from "@/lib/agent";
import { prisma } from "@/lib/prisma";
import type { ProspectDoc } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: Request) {
  try {
    const { prospectId, query } = (await req.json()) as {
      prospectId?: string;
      query?: string;
    };
    if (!prospectId || !query) {
      return NextResponse.json(
        { error: "prospectId and query required" },
        { status: 400 }
      );
    }

    const prospect = await prisma.prospect.findUnique({
      where: { id: prospectId },
    });
    if (!prospect) {
      return NextResponse.json({ error: "Prospect not found" }, { status: 404 });
    }

    const doc: ProspectDoc = {
      id: prospect.id,
      name: prospect.name,
      type: prospect.type,
      oneLiner: prospect.oneLiner,
      summary: prospect.summary,
      locations: prospect.locations,
      size: prospect.size,
      publicSignals: prospect.publicSignals,
      cozmoFitHooks: prospect.cozmoFitHooks,
      website: prospect.website ?? undefined,
    };

    const { variants } = await generateOutbound({ prospect: doc, query });

    const top = [...variants].sort(
      (a, b) => b.critique.score - a.critique.score
    )[0];
    if (top) {
      await prisma.outreachDraft.create({
        data: {
          prospectId,
          query,
          subject: top.subject,
          body: `[${top.angleLabel}]\n\n${top.body}`,
        },
      });
    }

    return NextResponse.json({ variants });
  } catch (err) {
    console.error("/api/outreach failed", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
