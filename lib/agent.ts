// The agentic loop, COZMO GTM-SIDE:
//   GTM operator brief → criteria → Typesense BM25 over prospects
//   → Claude rerank with reasoning → 3 angled outbound variants
//      (Pain-first / Outcome-first / Curiosity-first).

import { getAnthropic, MODEL } from "./anthropic";
import { PROSPECTS_COLLECTION, getTypesenseClient } from "./typesense";
import type {
  ProspectDoc,
  ProspectType,
  RankedProspect,
  SearchCriteria,
} from "./types";

// Cozmo's positioning, embedded in every prompt so the agent's reasoning
// stays grounded in the company's real value props.
const COZMO_POSITIONING = `Cozmo is a YC-backed AI for the US P&C insurance industry.
Cozmo's voice + agent stack lives on the contractor's phone. When a homeowner calls after a property loss (water, fire, storm, etc.), Cozmo handles intake, logs the job, and dispatches the team. When the crew photographs damage on site, the AI generates a line-item repair estimate from the photos and files the claim directly with the carrier — all within hours.

The structural insight: the US P&C industry pays $650B in claims/year and loses $120B to fraud. Most fraud happens at the property in the first 72 hours after a loss, while the contractor is on site and before the carrier knows a claim exists. Cozmo's "verified loss record" — timestamped, AI-verified — exists before any adjuster is scheduled. That record has never existed in this industry.

Strategic positioning: the $46B TPA market is attacked top-down (carrier → adjuster → contractor). Cozmo attacks bottom-up — contractor first, then carrier. By the time Cozmo enters a carrier conversation, it already holds verified loss records for every claim in its network.

Proof points to weave into outreach when relevant:
- 1M+ calls already in production
- Allianz live as an insurance partner
- Two of the top 5 US restoration franchises onboarding now
- Sub-1.5 second voice latency
- 97+ languages supported (Arabic + English first-class with Gulf dialects)
- APE Memory Engine — every action auditable
- SF + EMEA Dubai HQ`;

// ---------------------------------------------------------------------------
// Criteria extraction
// ---------------------------------------------------------------------------

const EXTRACTION_SYSTEM = `You are the planning step of Cozmo's GTM agent.
A Cozmo operator (founder / SDR) has given you a short natural-language brief on who they want to surface this week. Extract a structured search plan for a Typesense-indexed prospect pool of US restoration franchises and US P&C insurance carriers.

${COZMO_POSITIONING}

Return ONLY valid JSON matching this TypeScript type:
{
  "prospectTypes": ("RESTORATION_FRANCHISE"|"INSURANCE_CARRIER")[],
  "segments": string[],            // sub-segments — "PE-owned", "cat-response", "AI-friendly", "mutual", "captive-agent", "insurtech"
  "geographies": string[],         // e.g. "California", "Hurricane Belt", "Midwest", "National"
  "painPoints": string[],          // Cozmo pains — "first-72-hour fraud", "claim severity", "combined ratio", "intake quality", "vendor portal"
  "sizeSignals": string[],         // "top-5", "mid-market", "regional", "national"
  "freeText": string               // 1-2 sentence semantic summary of who to surface
}

Be aggressive but realistic. If the brief mentions a specific scenario (e.g. "we're prepping for hurricane season"), capture that in freeText AND geographies. Output JSON only — no prose, no fences.`;

// ---------------------------------------------------------------------------
// Reranking
// ---------------------------------------------------------------------------

const RERANK_SYSTEM = `You are the ranking step of Cozmo's GTM agent.
Given a search plan and a shortlist of prospects from a keyword index, rerank by who is the highest-leverage call THIS WEEK for Cozmo, and justify each ranking honestly.

${COZMO_POSITIONING}

For each prospect, output an object with:
  - "id": string  (the prospect's id)
  - "score": integer 0-100  (overall fit for Cozmo's pitch this week)
  - "reasons": string[]  (1-3 short, SPECIFIC reasons grounded in the prospect's public signals + Cozmo's value props)
  - "concerns": string[] (0-2 short concerns or qualifying questions the SDR should bring into the call)

Return ONLY a JSON array, ordered best-first, NO prose, NO code fences.

Be honest: a prospect that's a poor fit should score below 40 and surface concerns. Reward signals like: prospect is in Cozmo's stated TAM ("top 5 restoration franchises"), has an active claims-modernization budget, is publicly investing in AI, has stated severity / loss-ratio pressure, has cat-exposed geography (FL/CA/Gulf), has a parent that already buys insurtech.`;

function safeJsonExtract<T>(text: string): T {
  let s = text.trim();
  if (s.startsWith("```")) {
    s = s.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
  }
  return JSON.parse(s) as T;
}

export async function extractCriteria(query: string): Promise<SearchCriteria> {
  const anthropic = getAnthropic();
  const res = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 1024,
    system: EXTRACTION_SYSTEM,
    messages: [{ role: "user", content: query }],
  });

  const text = res.content
    .map((b) => (b.type === "text" ? b.text : ""))
    .join("");

  const parsed = safeJsonExtract<Partial<SearchCriteria>>(text);
  return {
    prospectTypes: (parsed.prospectTypes ?? []) as ProspectType[],
    segments: parsed.segments ?? [],
    geographies: parsed.geographies ?? [],
    painPoints: parsed.painPoints ?? [],
    sizeSignals: parsed.sizeSignals ?? [],
    freeText: parsed.freeText ?? query,
  };
}

// ---------------------------------------------------------------------------
// Search over the prospect index
// ---------------------------------------------------------------------------

function buildTypesenseQuery(criteria: SearchCriteria) {
  const filters: string[] = [];
  if (criteria.prospectTypes.length > 0) {
    const typeList = criteria.prospectTypes.map((t) => `"${t}"`).join(",");
    filters.push(`type:=[${typeList}]`);
  }

  const queryParts = [
    ...(criteria.segments ?? []),
    ...(criteria.geographies ?? []),
    ...(criteria.painPoints ?? []),
    ...(criteria.sizeSignals ?? []),
    criteria.freeText ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return {
    q: queryParts || "*",
    query_by:
      "summary,publicSignals,cozmoFitHooks,oneLiner,locations,size,name",
    query_by_weights: "4,4,4,3,3,2,2",
    filter_by: filters.join(" && "),
    per_page: 12,
    drop_tokens_threshold: 10,
    typo_tokens_threshold: 5,
    num_typos: 2,
    prioritize_token_position: true,
  };
}

export async function searchProspects(
  criteria: SearchCriteria
): Promise<{ docs: ProspectDoc[]; totalScanned: number }> {
  const ts = getTypesenseClient();
  const result = await ts
    .collections(PROSPECTS_COLLECTION)
    .documents()
    .search(buildTypesenseQuery(criteria));

  const hits = result.hits ?? [];
  const docs: ProspectDoc[] = hits.map((h) => h.document as ProspectDoc);
  return { docs, totalScanned: result.found ?? docs.length };
}

export async function rerankWithLLM(
  criteria: SearchCriteria,
  docs: ProspectDoc[]
): Promise<RankedProspect[]> {
  if (docs.length === 0) return [];

  const anthropic = getAnthropic();
  const payload = {
    cozmoBrief: criteria,
    prospects: docs.map((d) => ({
      id: d.id,
      name: d.name,
      type: d.type,
      oneLiner: d.oneLiner,
      summary: d.summary,
      locations: d.locations,
      size: d.size,
      publicSignals: d.publicSignals,
      cozmoFitHooks: d.cozmoFitHooks,
    })),
  };

  const res = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 4096,
    system: RERANK_SYSTEM,
    messages: [
      {
        role: "user",
        content: `Cozmo brief + prospect shortlist:\n${JSON.stringify(payload)}`,
      },
    ],
  });

  const text = res.content
    .map((b) => (b.type === "text" ? b.text : ""))
    .join("");

  type RankRow = {
    id: string;
    score: number;
    reasons: string[];
    concerns?: string[];
  };
  const ranked = safeJsonExtract<RankRow[]>(text);

  const byId = new Map(docs.map((d) => [d.id, d]));
  const out: RankedProspect[] = [];
  for (const r of ranked) {
    const p = byId.get(r.id);
    if (!p) continue;
    out.push({
      prospect: p,
      score: Math.max(0, Math.min(100, Math.round(r.score))),
      reasons: r.reasons ?? [],
      concerns: r.concerns ?? [],
    });
  }
  return out;
}

// ---------------------------------------------------------------------------
// 3-variant outbound generator
// ---------------------------------------------------------------------------

export type OutboundAngle = "pain" | "outcome" | "curiosity";

export interface OutboundVariant {
  angle: OutboundAngle;
  angleLabel: string;
  subject: string;
  body: string;
  critique: {
    score: number; // 0-100
    strength: string;
    weakness: string;
  };
}

const ANGLE_LABELS: Record<OutboundAngle, string> = {
  pain: "Pain-first",
  outcome: "Outcome-first",
  curiosity: "Curiosity-first",
};

const ANGLE_INSTRUCTIONS: Record<OutboundAngle, string> = {
  pain: "Lead with THEIR specific PAIN — name the loss number, the severity pressure, the fraud exposure, the operational gap. Be concrete (use the prospect's public signals). The first sentence should make the reader think 'this person knows my P&L'.",
  outcome:
    "Lead with a CONCRETE OUTCOME Cozmo has already delivered — Allianz live, 1M+ calls in production, two of the top 5 US restoration franchises onboarding now, sub-1.5s latency. Make their next thought 'show me how'.",
  curiosity:
    "Lead with insider/network INFORMATION the reader doesn't have access to themselves — e.g. 'three of your top-10 restoration partners are already in our network', 'we just looked at the first-72-hour intake on a recent FL hurricane book and ...'. Make them want to reply just to find out what you saw.",
};

const VARIANT_SYSTEM = `You draft cold OUTBOUND emails from Cozmo (an AI startup serving the US P&C insurance industry) to a senior decision-maker at a US restoration franchise or P&C insurance carrier.

${COZMO_POSITIONING}

Each variant must:
- Lead with the assigned angle in the first sentence.
- Be 80-130 words in the body.
- Reference 1-2 CONCRETE facts from the prospect's profile (do not invent facts).
- Mention Cozmo's proof points (Allianz, top-5 restoration franchises onboarding, 1M+ calls, sub-1.5s latency) when they map to the angle. Don't shoehorn them.
- End with a low-friction CTA — one clear, specific ask (e.g. "open to a 20-min call next Tuesday or Wednesday?").
- NO emojis. NO "I hope this finds you well". NO buzzwords ("synergy", "best-in-class", "revolutionize", "game-changer", "leverage").
- Subjects under 60 chars, lowercase, no clickbait. Subjects should be claim-bait — make the reader want to open.
- Tone: peer-to-peer, technically literate, commercially serious. Cozmo founders write like operators, not marketers.

Additionally, for each variant output a self-critique:
- score: integer 0-100 — honest grade on specificity + tie-to-this-prospect + likelihood of reply
- strength: one short sentence — the single best line/move in this variant
- weakness: one short sentence — the weakest part or the thing a skeptical decision-maker would push back on

Return ONLY valid JSON of shape:
{ "variants": [ { "angle": "pain"|"outcome"|"curiosity", "subject": string, "body": string, "critique": { "score": number, "strength": string, "weakness": string } } ] }
No prose, no code fences.`;

export interface CozmoSender {
  name?: string;
  role?: string;
}

export async function generateOutbound(opts: {
  prospect: ProspectDoc;
  query: string;
  sender?: CozmoSender;
}): Promise<{ variants: OutboundVariant[] }> {
  const {
    prospect,
    query,
    sender = { name: "Anish Lotake", role: "GTM Engineer @ Cozmo" },
  } = opts;

  const anthropic = getAnthropic();
  const res = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 2400,
    system: VARIANT_SYSTEM,
    messages: [
      {
        role: "user",
        content: JSON.stringify({
          sender,
          gtmBrief: query,
          prospect: {
            name: prospect.name,
            type: prospect.type,
            oneLiner: prospect.oneLiner,
            summary: prospect.summary,
            locations: prospect.locations,
            size: prospect.size,
            publicSignals: prospect.publicSignals,
            cozmoFitHooks: prospect.cozmoFitHooks,
          },
          angles: (Object.keys(ANGLE_INSTRUCTIONS) as OutboundAngle[]).map(
            (a) => ({ angle: a, instruction: ANGLE_INSTRUCTIONS[a] })
          ),
        }),
      },
    ],
  });

  const text = res.content
    .map((b) => (b.type === "text" ? b.text : ""))
    .join("");
  const parsed = safeJsonExtract<{
    variants: Omit<OutboundVariant, "angleLabel">[];
  }>(text);

  const order: OutboundAngle[] = ["pain", "outcome", "curiosity"];
  const byAngle = new Map(parsed.variants.map((v) => [v.angle, v]));
  const variants: OutboundVariant[] = [];
  for (const a of order) {
    const v = byAngle.get(a);
    if (!v) continue;
    variants.push({
      angle: a,
      angleLabel: ANGLE_LABELS[a],
      subject: v.subject,
      body: v.body,
      critique: {
        score: Math.max(0, Math.min(100, Math.round(v.critique?.score ?? 0))),
        strength: v.critique?.strength ?? "",
        weakness: v.critique?.weakness ?? "",
      },
    });
  }
  return { variants };
}
