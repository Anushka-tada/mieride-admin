/**
 * The ELAYA console's shapes, as `/admin/ai/**` answers them.
 *
 * COST IS ALWAYS `*_micro`: an integer of millionths of a US dollar, which is how the provider
 * reports it and how it is stored. It is never a float on the wire, and it is never divided
 * anywhere but in `formatCost` — a cost that became a float on the way to a screen is the one
 * bug a cost screen cannot be allowed to have.
 */

export interface AiProviderStatus {
  /** Whether `AI_PROVIDER_API_KEY` is set. False means every agent returns its fallback. */
  configured: boolean;
  last_synced_at: string | null;
  model_count: number;
  available_count: number;
  enabled_count: number;
}

export interface AiModel {
  id: number;
  slug: string;
  label: string;
  upstream: string | null;
  /** Ours to set, on the Models table. */
  enabled: boolean;
  /** The provider's to set. A model that left the catalogue keeps its row and goes unavailable. */
  available: boolean;
  capabilities: string[];
  context_length: number | null;
  input_micro_per_million: number | null;
  output_micro_per_million: number | null;
}

export interface AiRole {
  role: string;
  label: string;
  /** What a model must be able to do to hold this role. Not editable, anywhere. */
  requires: string[];
  model: { id: number; slug: string } | null;
  /** The assignment no longer holds: the model went unavailable, or lost a capability. */
  broken: boolean;
}

export interface AiAgentBudget {
  toolCalls: number;
  /** `null` is NO token ceiling. A run is still bound by `toolCalls` and `wallMs`. */
  tokens: number | null;
  wallMs: number;
}

export interface AiAgent {
  name: string;
  version: number;
  role: string;
  allow_destructive: boolean;
  budget: AiAgentBudget;
  /** The flag behind the switch, shown so a change can be checked against the table. */
  flag: string;
  enabled: boolean;
}

export interface AiSpendWindow {
  runs: number;
  /** `outcome = 'complete'`. Everything else did not produce an answer. */
  answered: number;
  failed: number;
  cost_micro: number;
  tokens_in: number;
  tokens_out: number;
}

export interface AiSpendByAgent {
  agent: string;
  runs: number;
  answered: number;
  cost_micro: number;
}

export interface AiSpendByDay {
  /** A Toronto calendar date, `YYYY-MM-DD`. */
  day: string;
  runs: number;
  cost_micro: number;
}

export interface AiSpend {
  today: AiSpendWindow;
  last_7_days: AiSpendWindow;
  last_30_days: AiSpendWindow;
  by_agent: AiSpendByAgent[];
  by_day: AiSpendByDay[];
  /** The read hit its ceiling, so every figure is a floor. The screen says so when it is true. */
  truncated: boolean;
}

export interface AiRun {
  id: number;
  agent: string;
  model_slug: string;
  outcome: string | null;
  rounds: number;
  tool_calls: number;
  cost_micro: number;
  latency_ms: number | null;
  failure_code: string | null;
  created_at: string;
}
