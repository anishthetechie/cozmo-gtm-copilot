// Seeds Postgres (via Prisma) AND Typesense in one shot.
// Run: npm run db:seed
import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import {
  PROSPECTS_COLLECTION,
  prospectsSchema,
  getTypesenseClient,
} from "../lib/typesense";
import { SEED_PROSPECTS } from "./seed-data";

const prisma = new PrismaClient();

async function main() {
  console.log("→ Wiping existing prospects");
  await prisma.outreachDraft.deleteMany();
  await prisma.prospect.deleteMany();

  console.log(`→ Inserting ${SEED_PROSPECTS.length} prospects into Postgres`);
  const created: Awaited<ReturnType<typeof prisma.prospect.create>>[] = [];
  for (const p of SEED_PROSPECTS) {
    const row = await prisma.prospect.create({
      data: {
        name: p.name,
        type: p.type,
        oneLiner: p.oneLiner,
        summary: p.summary,
        locations: p.locations,
        size: p.size,
        publicSignals: p.publicSignals,
        cozmoFitHooks: p.cozmoFitHooks,
        website: p.website,
      },
    });
    created.push(row);
  }
  console.log(`✓ Postgres seeded (${created.length})`);

  const typesense = getTypesenseClient();

  console.log("→ Recreating Typesense collection");
  try {
    await typesense.collections(PROSPECTS_COLLECTION).delete();
  } catch {
    /* collection didn't exist; fine */
  }
  await typesense.collections().create(prospectsSchema);

  console.log("→ Indexing prospects into Typesense");
  const docs = created.map((p) => ({
    id: p.id,
    name: p.name,
    type: p.type,
    oneLiner: p.oneLiner,
    summary: p.summary,
    locations: p.locations,
    size: p.size,
    publicSignals: p.publicSignals,
    cozmoFitHooks: p.cozmoFitHooks,
  }));
  await typesense
    .collections(PROSPECTS_COLLECTION)
    .documents()
    .import(docs, { action: "upsert" });

  console.log(`✓ Typesense indexed (${docs.length})`);
  console.log("Done.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
