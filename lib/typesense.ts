import Typesense from "typesense";

function required(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env var: ${name}`);
  return v;
}

export function getTypesenseClient() {
  const host = required("TYPESENSE_HOST");
  const port = parseInt(process.env.TYPESENSE_PORT ?? "443", 10);
  const protocol = process.env.TYPESENSE_PROTOCOL ?? "https";

  return new Typesense.Client({
    nodes: [{ host, port, protocol }],
    apiKey: required("TYPESENSE_ADMIN_API_KEY"),
    connectionTimeoutSeconds: 10,
  });
}

export const PROSPECTS_COLLECTION = "cozmo_prospects";

export const prospectsSchema = {
  name: PROSPECTS_COLLECTION,
  fields: [
    { name: "id", type: "string" as const },
    { name: "name", type: "string" as const },
    { name: "type", type: "string" as const, facet: true },
    { name: "oneLiner", type: "string" as const },
    { name: "summary", type: "string" as const },
    { name: "locations", type: "string[]" as const, facet: true },
    { name: "size", type: "string" as const },
    { name: "publicSignals", type: "string[]" as const },
    { name: "cozmoFitHooks", type: "string[]" as const },
  ],
};
