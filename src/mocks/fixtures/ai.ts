/**
 * The ELAYA console's fixtures.
 *
 * ============================================================================================
 * THE SHAPE A DEPLOYMENT THAT HAS JUST BEEN TURNED ON IS IN
 * ============================================================================================
 *
 * A key set, a synced catalogue, one model enabled, `conversation` assigned and the other two
 * roles empty, the support agent switched OFF. That is where a real deployment sits for as long
 * as somebody is reading the runs before letting a model speak — so it is the state the screen
 * should be designed against, not a tidy everything-green one.
 *
 * The figures are small on purpose. A support turn costs a fraction of a cent, and a mock with
 * hundreds of dollars in it would have hidden that four decimal places are needed.
 */
import type { AiAgent, AiModel, AiRole, AiRun } from '@/types/ai.types';

export const AI_MODELS: AiModel[] = [
  {
    id: 1,
    slug: 'anthropic/claude-sonnet-5-5',
    label: 'Claude Sonnet 5.5',
    upstream: 'anthropic',
    enabled: true,
    available: true,
    capabilities: ['tools', 'json', 'vision'],
    context_length: 200_000,
    input_micro_per_million: 3_000_000,
    output_micro_per_million: 15_000_000,
  },
  {
    id: 2,
    slug: 'anthropic/claude-haiku-5-5',
    label: 'Claude Haiku 5.5',
    upstream: 'anthropic',
    enabled: false,
    available: true,
    capabilities: ['tools', 'json'],
    context_length: 200_000,
    input_micro_per_million: 800_000,
    output_micro_per_million: 4_000_000,
  },
  {
    // A model we enabled that the provider has stopped offering. It keeps its row so a role can
    // still name it and the failure can say which model vanished.
    id: 3,
    slug: 'mistralai/mistral-small-3',
    label: 'Mistral Small 3',
    upstream: 'mistral',
    enabled: true,
    available: false,
    capabilities: ['tools'],
    context_length: 32_000,
    input_micro_per_million: 200_000,
    output_micro_per_million: 600_000,
  },
];

export const AI_ROLES: AiRole[] = [
  {
    role: 'conversation',
    label: 'Conversation',
    requires: ['tools'],
    model: { id: 1, slug: 'anthropic/claude-sonnet-5-5' },
    broken: false,
  },
  { role: 'classify', label: 'Classify', requires: ['json'], model: null, broken: false },
  { role: 'summarise', label: 'Summarise', requires: [], model: null, broken: false },
];

export const AI_AGENTS: AiAgent[] = [
  {
    name: 'support',
    version: 1,
    role: 'conversation',
    allow_destructive: false,
    budget: { toolCalls: 4, tokens: 6_000, wallMs: 20_000 },
    flag: 'ai.agents.support.enabled',
    enabled: false,
  },
];

/**
 * Twelve runs across two days, with one of each ending.
 *
 * `failed` carries a code, `stopped` is the rider asking it to stop, `budget_spent` is the
 * ceiling doing its job, and one row is still running. A fixture of twelve answered runs would
 * have let the outcome column ship untested.
 */
export const AI_RUNS: AiRun[] = [
  {
    id: 112,
    agent: 'support',
    model_slug: 'anthropic/claude-sonnet-5-5',
    outcome: null,
    rounds: 1,
    tool_calls: 1,
    cost_micro: 0,
    latency_ms: null,
    failure_code: null,
    created_at: isoAgo(2),
  },
  {
    id: 111,
    agent: 'support',
    model_slug: 'anthropic/claude-sonnet-5-5',
    outcome: 'complete',
    rounds: 2,
    tool_calls: 1,
    cost_micro: 4_190,
    latency_ms: 2_140,
    failure_code: null,
    created_at: isoAgo(26),
  },
  {
    id: 110,
    agent: 'support',
    model_slug: 'anthropic/claude-sonnet-5-5',
    outcome: 'complete',
    rounds: 3,
    tool_calls: 2,
    cost_micro: 6_020,
    latency_ms: 3_380,
    failure_code: null,
    created_at: isoAgo(51),
  },
  {
    id: 109,
    agent: 'support',
    model_slug: 'anthropic/claude-sonnet-5-5',
    outcome: 'failed',
    rounds: 1,
    tool_calls: 0,
    cost_micro: 1_110,
    latency_ms: 940,
    failure_code: 'AI_PROVIDER_RATE_LIMIT',
    created_at: isoAgo(92),
  },
  {
    id: 108,
    agent: 'support',
    model_slug: 'anthropic/claude-sonnet-5-5',
    outcome: 'complete',
    rounds: 2,
    tool_calls: 1,
    cost_micro: 3_870,
    latency_ms: 1_980,
    failure_code: null,
    created_at: isoAgo(140),
  },
  {
    id: 107,
    agent: 'support',
    model_slug: 'anthropic/claude-sonnet-5-5',
    outcome: 'stopped',
    rounds: 1,
    tool_calls: 0,
    cost_micro: 820,
    latency_ms: 610,
    failure_code: null,
    created_at: isoAgo(220),
  },
  {
    id: 106,
    agent: 'support',
    model_slug: 'anthropic/claude-sonnet-5-5',
    outcome: 'budget_spent',
    rounds: 4,
    tool_calls: 4,
    cost_micro: 9_430,
    latency_ms: 8_900,
    failure_code: null,
    created_at: isoAgo(300),
  },
  {
    id: 105,
    agent: 'support',
    model_slug: 'anthropic/claude-sonnet-5-5',
    outcome: 'complete',
    rounds: 2,
    tool_calls: 2,
    cost_micro: 5_240,
    latency_ms: 2_610,
    failure_code: null,
    created_at: isoAgo(1_500),
  },
  {
    id: 104,
    agent: 'support',
    model_slug: 'anthropic/claude-sonnet-5-5',
    outcome: 'complete',
    rounds: 1,
    tool_calls: 1,
    cost_micro: 2_980,
    latency_ms: 1_450,
    failure_code: null,
    created_at: isoAgo(1_610),
  },
  {
    id: 103,
    agent: 'support',
    model_slug: 'anthropic/claude-sonnet-5-5',
    outcome: 'complete',
    rounds: 2,
    tool_calls: 1,
    cost_micro: 4_010,
    latency_ms: 2_050,
    failure_code: null,
    created_at: isoAgo(1_740),
  },
  {
    id: 102,
    agent: 'support',
    model_slug: 'anthropic/claude-sonnet-5-5',
    outcome: 'expired',
    rounds: 1,
    tool_calls: 1,
    cost_micro: 1_520,
    latency_ms: 20_000,
    failure_code: null,
    created_at: isoAgo(1_900),
  },
  {
    id: 101,
    agent: 'support',
    model_slug: 'anthropic/claude-sonnet-5-5',
    outcome: 'complete',
    rounds: 2,
    tool_calls: 1,
    cost_micro: 4_460,
    latency_ms: 2_220,
    failure_code: null,
    created_at: isoAgo(2_050),
  },
];

/** `n` minutes before the page was loaded, so the table is never full of last month's dates. */
function isoAgo(minutes: number): string {
  return new Date(Date.now() - minutes * 60_000).toISOString();
}
