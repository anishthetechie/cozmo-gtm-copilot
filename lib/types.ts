// Shared types for the Cozmo GTM agent loop.
// The user is a Cozmo GTM operator (SDR / founder). The agent searches
// PROSPECTS (US restoration franchises + P&C insurance carriers) and drafts
// outbound emails from Cozmo to a decision-maker at the prospect.

export type ProspectType = "RESTORATION_FRANCHISE" | "INSURANCE_CARRIER";

export interface SearchCriteria {
  /** Which prospect type(s) to surface. */
  prospectTypes: ProspectType[];
  /** Sub-segments — e.g. "PE-owned", "cat-response", "AI-friendly", "mutual". */
  segments: string[];
  /** Geographic focus — "California", "Hurricane Belt", "Midwest", "National". */
  geographies: string[];
  /** Pain points Cozmo's pitch attacks — e.g. "first-72-hour fraud", "combined ratio", "claim severity", "intake quality". */
  painPoints: string[];
  /** Size signal — "top-5", "mid-market", "regional". */
  sizeSignals: string[];
  /** Free-text semantic summary of who to surface. */
  freeText: string;
}

export interface ProspectDoc {
  id: string;
  name: string;
  type: ProspectType;
  oneLiner: string;
  summary: string;
  locations: string[];
  size: string;
  publicSignals: string[];
  cozmoFitHooks: string[];
  website?: string;
}

export interface RankedProspect {
  prospect: ProspectDoc;
  /** 0-100 fit score for Cozmo's pitch right now. */
  score: number;
  /** Concrete reasons this prospect is the right call this week. */
  reasons: string[];
  /** Honest concerns / qualifying questions. */
  concerns: string[];
}

export interface SearchResponse {
  criteria: SearchCriteria;
  prospects: RankedProspect[];
  totalProspectsScanned: number;
  tookMs: number;
}
