/**
 * Which model serves each role.
 *
 * ============================================================================================
 * A ROLE IS A PROMISE THE RUNTIME MAKES, SO THE LIST IS CODE
 * ============================================================================================
 *
 * The roles, and what each one requires of a model, are not editable here or anywhere. An agent
 * declares the role it runs on; this screen only says which model holds it. A role with nothing
 * assigned fails every run that needs it and the rider gets the fallback — which is why an
 * unassigned role is drawn as the thing to fix rather than as an empty cell.
 *
 * ONLY MODELS THAT COULD HOLD IT ARE OFFERED: enabled here, still offered by the provider, and
 * carrying every capability the role requires. The server checks the same three things and
 * refuses otherwise — the filter is a courtesy, not the rule.
 */
import { useQuery } from '@tanstack/react-query';

import { ErrorState } from '@/components/common/feedback/error-state';
import { Badge } from '@/components/common/ui/badge';
import { Skeleton } from '@/components/common/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/common/ui/select';

import { modelsQuery, rolesQuery } from './apis/ai.api';
import { useAiActions } from './hooks/use-ai-actions';

import type { AiModel, AiRole } from '@/types/ai.types';

export function RolesPanel() {
  const roles = useQuery(rolesQuery());
  const models = useQuery(modelsQuery());
  const { assign } = useAiActions();

  if (roles.isPending || models.isPending) return <Skeleton className="h-48 rounded-xl" />;
  if (roles.isError) {
    return (
      <div className="rounded-xl bg-surface">
        <ErrorState title="Couldn't load the roles" error={roles.error} onRetry={roles.refetch} />
      </div>
    );
  }

  const catalogue = models.isSuccess ? models.data : [];

  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-base font-bold">Roles</h2>
        <p className="text-xs text-muted-foreground">
          An agent names the role it runs on. A role with no model assigned answers with the fallback.
        </p>
      </div>

      <ul className="divide-y divide-border overflow-hidden rounded-xl bg-surface">
        {roles.data.map((role) => (
          <RoleRow
            key={role.role}
            role={role}
            models={catalogue}
            pending={assign.isPending && assign.variables?.role === role.role}
            onAssign={(modelId) => assign.mutate({ role: role.role, modelId })}
          />
        ))}
      </ul>
    </section>
  );
}

function RoleRow({
  role,
  models,
  pending,
  onAssign,
}: {
  role: AiRole;
  models: AiModel[];
  pending: boolean;
  onAssign: (modelId: number) => void;
}) {
  const eligible = models.filter(
    (model) =>
      model.enabled &&
      model.available &&
      role.requires.every((capability) => model.capabilities.includes(capability)),
  );

  return (
    <li className="flex flex-wrap items-center justify-between gap-4 p-4">
      <div className="space-y-1">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-bold">{role.label}</h3>
          {role.model === null ? (
            <Badge tone="warning">Nothing assigned</Badge>
          ) : role.broken ? (
            <Badge tone="danger">Assignment no longer holds</Badge>
          ) : (
            <Badge tone="success">Assigned</Badge>
          )}
        </div>
        <p className="text-xs text-muted-foreground">
          Requires {role.requires.length === 0 ? 'nothing in particular' : role.requires.join(', ')}
        </p>
        {role.model !== null && (
          <p className="font-mono text-[11px] text-muted-foreground">{role.model.slug}</p>
        )}
      </div>

      <div className="w-full sm:w-80">
        <label className="sr-only" htmlFor={`role-${role.role}`}>
          Model for {role.label}
        </label>
        <Select
          // AN EMPTY STRING, NOT `undefined`. The roles arrive after the first render, so an
          // undefined value here makes the control switch from uncontrolled to controlled the
          // moment one is assigned -- which React warns about and which loses the open state.
          // Radix shows the placeholder for '' exactly as it does for undefined.
          value={role.model === null ? '' : String(role.model.id)}
          disabled={pending || eligible.length === 0}
          onValueChange={(value) => onAssign(Number(value))}
        >
          <SelectTrigger id={`role-${role.role}`}>
            <SelectValue
              placeholder={eligible.length === 0 ? 'No enabled model can do this' : 'Choose a model'}
            />
          </SelectTrigger>
          <SelectContent>
            {eligible.map((model) => (
              <SelectItem key={model.id} value={String(model.id)}>
                {model.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </li>
  );
}
