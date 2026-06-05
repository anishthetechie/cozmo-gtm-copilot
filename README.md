# Cozmo GTM Copilot

**Live demo:** https://cozmo-gtm-copilot.vercel.app/

> Built for the **Cozmo GTM Engineer (Intern → Fulltime)** role.
> Cozmo's JD says: *"Right now our pipeline runs on founder sweat. We want it to run on agents."* This is that agent — pointed at Cozmo's actual two customer types (US restoration franchises + P&C insurance carriers) and seeded with 30 real companies.

## What it does

A Cozmo operator (founder / SDR / GTM engineer) types a brief in plain English. The agent:

1. **Plans** — decomposes the brief into structured criteria: prospect type (franchise / carrier), segments (PE-owned, mutual, insurtech, AI-friendly), geographies, pain points (first-72-hour fraud, claim severity, combined ratio, intake quality), size signals, free-text intent.
2. **Searches** — queries a Typesense-indexed pool of 30 real prospects with weighted BM25 across summaries, public signals, and Cozmo-fit hooks.
3. **Reranks** — Claude rerank pass returning per-prospect fit score (0–100), 1–3 concrete reasons grounded in the prospect's public signals, and 0–2 honest qualifying questions for the SDR to bring into the call.
4. **Drafts outbound** — for any selected prospect, generates 3 angled variants:
   - **Pain-first** — leads with the prospect's specific loss / severity / operational pain
   - **Outcome-first** — leads with Cozmo proof (Allianz live, 1M+ calls, sub-1.5s latency)
   - **Curiosity-first** — leads with insider/network info the reader doesn't have
   - Each variant **self-graded** with a 0–100 score plus one strength and one weakness
5. **Tracks pipeline** — `NEW → CONTACTED → REPLIED → DEMO_SCHEDULED → CLOSED_WON / CLOSED_LOST` per prospect, persisted in Supabase.

## Seeded prospects

**15 US restoration franchises** — the contractor-side customer:
Servpro, BELFOR Property Restoration, ServiceMaster Restore, PuroClean, Paul Davis, Rainbow Restoration, 1-800 WATER DAMAGE, AdvantaClean, Restoration 1, DKI Services, ATI Restoration, Cotton Holdings, United Water Restoration Group, Bio-One, Lightning Restoration.

**15 US P&C insurance carriers** — the downstream customer (receives verified loss records):
State Farm, Allstate, Travelers, Liberty Mutual, Progressive, USAA, Farmers Insurance, Chubb, Nationwide, American Family Insurance, The Hartford, Hippo Insurance, Lemonade, Erie Insurance, Mercury Insurance.

Each prospect carries `publicSignals` (recent news, parent ownership, strategic moves) and `cozmoFitHooks` (specific reasons Cozmo's pitch lands for them — Allianz reference, 1M+ calls, two of the top 5 restoration franchises onboarding, $120B annual P&C fraud, sub-1.5s voice latency).

## Stack — every word from the JD

**Python, APIs, LLM orchestration, all the glue in between** → the JD's words. Implemented here as:

**React (Next.js App Router) · TypeScript · Supabase (Postgres) · Prisma · Typesense · Tailwind · Anthropic Claude**

I built this in TypeScript because that's where I had the agent-loop scaffolding from a prior demo. The architecture (criteria-extraction → BM25 retrieval → LLM rerank → multi-variant outbound with self-critique) maps 1:1 to a Python implementation — happy to port on day one if that's the constraint.

## Architecture

```
app/page.tsx                          – single-page UI: brief → criteria → ranked prospects → 3 outbound variants
app/api/search/route.ts               – agent loop: extract criteria → Typesense BM25 → Claude rerank
app/api/outreach/route.ts             – 3 angled outbound variants + self-critique
app/api/prospects/[id]/status/route.ts – PATCH pipeline state
lib/agent.ts                          – extractCriteria · searchProspects · rerankWithLLM · generateOutbound
                                        (Cozmo positioning embedded in every prompt)
lib/typesense.ts                     – Typesense client + cozmo_prospects collection schema
lib/prisma.ts                        – Prisma singleton
prisma/schema.prisma                 – Prospect (RESTORATION_FRANCHISE | INSURANCE_CARRIER) + OutreachDraft + PipelineStatus
prisma/seed.ts                       – seeds Postgres + Typesense in one command
prisma/seed-data.ts                  – 30 real US prospects with public signals + Cozmo-fit hooks
```

## Quick start

```bash
cp .env.example .env              # fill in keys
npm install
npm run db:push                   # apply Prisma schema to Supabase
npm run db:seed                   # seed Postgres + Typesense (30 prospects)
npm run dev                       # http://localhost:3000
```

## What I'd build next, integrated into Cozmo's stack

- **Inbound routing layer** — wire this agent's logic into HubSpot + email such that any inbound from a known carrier or restoration franchise auto-gets the right context summary delivered to the on-call founder.
- **Reply classifier** — when a prospect replies, classify intent (interested / asking for ROI math / wrong contact / not now) and either auto-draft the response or escalate to the founder with the right context.
- **Live-deal POC generator** — given a prospect name + a single recent loss event (hurricane, wildfire), generate a custom Cozmo simulation showing the verified loss records Cozmo would have produced for that event. This is the "stand up a custom POC agent for a live deal in days" function from the JD, generalized.
- **Reply-rate learning loop** — track which angle (Pain / Outcome / Curiosity) wins reply rate per prospect type; shift variant generation weights over time.
- **CRM hygiene agent** — runs nightly across the HubSpot account, surfaces deals with stale dates, missing next-steps, or inconsistent stage assignment.

Built by [Anish Lotake](https://github.com/anishthetechie) as a working artifact for the Cozmo GTM Engineer application.
