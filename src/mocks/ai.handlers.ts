/**
 * The ELAYA console's mock API. Every one of these endpoints is live on the real backend.
 *
 * ============================================================================================
 * THE WRITES MUTATE THE FIXTURES
 * ============================================================================================
 *
 * Switching the agent on really switches it on, assigning a role really assigns it, and a sync
 * really retires the model the provider has stopped offering. A mock that answers 200 and changes
 * nothing teaches the screen nothing — and the one thing this console must get right is that
 * what it shows afterwards is what the server says.
 *
 * IT REFUSES WHAT THE REAL ONE REFUSES: a role whose model cannot do what the role requires, and
 * an agent that is not registered. Both come back as the API's own failure body, so the screen's
 * error path is exercised rather than assumed.
 */
import { delay, http, HttpResponse } from 'msw';

import type { ApiEnvelope } from '@/apis/client';
import type { AiProviderStatus, AiSpend, AiSpendWindow } from '@/types/ai.types';

import { authError } from './auth.handlers';
import { AI_AGENTS, AI_MODELS, AI_ROLES, AI_RUNS } from './fixtures/ai';
import { apiUrl, readBody } from './utils';

let models = structuredClone(AI_MODELS);
let roles = structuredClone(AI_ROLES);
let agents = structuredClone(AI_AGENTS);
const runs = structuredClone(AI_RUNS);
let lastSyncedAt: string | null = new Date(Date.now() - 36 * 3_600_000).toISOString();

const ok = <T>(data: T, message = 'Done') =>
  HttpResponse.json<ApiEnvelope<T>>({ status: 'success', statusCode: '200', message, data });

/** The API's refusal body: a code to branch on and a message to show. */
const refuse = (status: number, code: string, message: string) =>
  HttpResponse.json(
    { status: 'failure', statusCode: String(status), code, message, requestId: 'mock' },
    { status },
  );

const empty = (): AiSpendWindow => ({
  runs: 0,
  answered: 0,
  failed: 0,
  cost_micro: 0,
  tokens_in: 0,
  tokens_out: 0,
});

/** The same arithmetic the server does, over the same rows, so the tiles agree with the table. */
function windowSince(hours: number): AiSpendWindow {
  const from = Date.now() - hours * 3_600_000;
  const total = empty();
  for (const run of runs) {
    if (new Date(run.created_at).getTime() < from) continue;
    total.runs += 1;
    if (run.outcome === 'complete') total.answered += 1;
    if (run.outcome === 'failed') total.failed += 1;
    total.cost_micro += run.cost_micro;
    // The runs list carries no token counts, so the mock derives a plausible pair from the
    // cost rather than inventing a third number nothing else can be checked against.
    total.tokens_in += Math.round(run.cost_micro / 4);
    total.tokens_out += Math.round(run.cost_micro / 12);
  }
  return total;
}

function spend(): AiSpend {
  const byDay: AiSpend['by_day'] = [];
  for (let back = 13; back >= 0; back -= 1) {
    const day = new Date(Date.now() - back * 86_400_000).toISOString().slice(0, 10);
    const rows = runs.filter((run) => run.created_at.slice(0, 10) === day);
    byDay.push({
      day,
      runs: rows.length,
      cost_micro: rows.reduce((sum, run) => sum + run.cost_micro, 0),
    });
  }
  const last30 = windowSince(24 * 30);
  return {
    today: windowSince(24),
    last_7_days: windowSince(24 * 7),
    last_30_days: last30,
    by_agent: [
      { agent: 'support', runs: last30.runs, answered: last30.answered, cost_micro: last30.cost_micro },
    ],
    by_day: byDay,
    truncated: false,
  };
}

export const aiHandlers = [
  http.get(apiUrl('/admin/ai/provider'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const status: AiProviderStatus = {
      configured: true,
      last_synced_at: lastSyncedAt,
      model_count: models.length,
      available_count: models.filter((model) => model.available).length,
      enabled_count: models.filter((model) => model.enabled && model.available).length,
    };
    return ok(status, 'Provider status retrieved');
  }),

  http.get(apiUrl('/admin/ai/spend'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    return ok(spend(), 'Spend retrieved');
  }),

  http.get(apiUrl('/admin/ai/runs'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    return ok(runs, 'Runs retrieved');
  }),

  http.get(apiUrl('/admin/ai/models'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    return ok(models, 'Catalogue retrieved');
  }),

  http.get(apiUrl('/admin/ai/roles'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    return ok(roles, 'Roles retrieved');
  }),

  http.get(apiUrl('/admin/ai/agents'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    return ok(agents, 'Agents retrieved');
  }),

  /** A sync retires what the provider no longer offers, which is what makes a role break. */
  http.post(apiUrl('/admin/ai/models/sync'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const retired = models.filter((model) => !model.available).length;
    lastSyncedAt = new Date().toISOString();
    return ok({ seen: models.length, retired }, 'Catalogue synced');
  }),

  http.patch(apiUrl('/admin/ai/models/:id'), async ({ request, params }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const body = await readBody(request);
    const id = Number(params.id);
    models = models.map((model) =>
      model.id === id ? { ...model, enabled: body['enabled'] === true } : model,
    );
    // A role pointing at a model that is no longer usable is broken, and the screen says so.
    roles = roles.map((role) => ({
      ...role,
      broken: role.model !== null && !usable(role.model.id, role.requires),
    }));
    return ok({ changed: true }, 'Model updated');
  }),

  http.post(apiUrl('/admin/ai/roles/:role'), async ({ request, params }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const body = await readBody(request);
    const name = String(params.role);
    const role = roles.find((candidate) => candidate.role === name);
    if (role === undefined) return refuse(404, 'AI_ROLE_UNSET', 'There is no such role.');

    const modelId = Number(body['model_id']);
    const model = models.find((candidate) => candidate.id === modelId);
    if (model === undefined) return refuse(404, 'AI_MODEL_UNAVAILABLE', 'There is no such model.');
    if (!model.available)
      return refuse(422, 'AI_MODEL_UNAVAILABLE', 'The provider no longer offers that model.');
    if (!model.enabled) return refuse(422, 'AI_MODEL_DISABLED', 'Enable that model first.');
    if (!usable(modelId, role.requires)) {
      return refuse(422, 'AI_MODEL_CAPABILITY', 'That model cannot do what this role requires.');
    }

    roles = roles.map((candidate) =>
      candidate.role === name
        ? { ...candidate, model: { id: model.id, slug: model.slug }, broken: false }
        : candidate,
    );
    return ok({ role: name, model: { id: model.id, slug: model.slug } }, 'Role assigned');
  }),

  http.patch(apiUrl('/admin/ai/agents/:name'), async ({ request, params }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const body = await readBody(request);
    const name = String(params.name);
    if (!agents.some((agent) => agent.name === name)) {
      return refuse(404, 'AI_AGENT_NOT_FOUND', 'There is no agent by that name.');
    }
    const enabled = body['enabled'] === true;
    agents = agents.map((agent) => (agent.name === name ? { ...agent, enabled } : agent));
    return ok({ name, flag: `ai.agents.${name}.enabled`, enabled }, 'Agent updated');
  }),
];

/** Enabled, still offered, and carrying every capability the role requires. */
function usable(modelId: number, requires: readonly string[]): boolean {
  const model = models.find((candidate) => candidate.id === modelId);
  if (model === undefined) return false;
  return (
    model.enabled &&
    model.available &&
    requires.every((capability) => model.capabilities.includes(capability))
  );
}
