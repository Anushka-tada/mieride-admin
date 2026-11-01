/**
 * D6 — the category editor. Page 20.
 *
 * ============================================================================================
 * TEAM AND TARGET ARE SELECTS, NOT FREE TEXT
 * ============================================================================================
 *
 * "4 hrs" typed by hand is a string nothing can compute a due date from.
 *
 * THE ALERT IS THE ONE LINE IN THIS DIALOG THAT HAS TO BE THERE. Without it, tightening a target
 * from four hours to two silently breaches every open case in the category, and the queue turns
 * red for a reason nobody can find.
 *
 * ============================================================================================
 * THREE GATE VALUES, NOT A TOGGLE
 * ============================================================================================
 *
 * Classify only is a category under evaluation; Off is a policy, and must not be flipped by the
 * control that promotes Classify only to On. MOVING A CATEGORY OFF Off ASKS FOR A WRITTEN REASON
 * — the one change here that lets a machine start speaking to customers on a category somebody
 * had closed. The reason goes in the audit row and on no screen.
 */
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/common/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { Label } from '@/components/common/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/common/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/common/ui/select';
import { Textarea } from '@/components/common/ui/textarea';
import { setServerErrors } from '@/utils/set-server-errors';

import type { UpdateCategoryInput } from './apis/categories.api';
import { categorySchema, type CategoryValues } from './config/schemas';
import { ELAYA_GATES, SLA_TARGETS } from './config/sla-rules';
import type { QuickReplyCategory, SupportCategory, SupportTeam } from '@/types/support.types';
import { Field } from './resolve-dialog';

const NONE = 'none';

interface CategoryDialogProps {
  category: SupportCategory | null;
  onOpenChange: (open: boolean) => void;
  teams: readonly SupportTeam[];
  quickReplyCategories: readonly QuickReplyCategory[];
  submitting: boolean;
  onSubmit: (input: UpdateCategoryInput) => Promise<unknown>;
}

export function CategoryDialog({
  category,
  onOpenChange,
  teams,
  quickReplyCategories,
  submitting,
  onSubmit,
}: CategoryDialogProps) {
  const form = useForm<CategoryValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      team_id: NONE,
      sla_target_minutes: NONE,
      elaya_gate: 'never',
      quick_reply_category_id: NONE,
      gate_reason: '',
    },
  });

  useEffect(() => {
    if (category === null) return;
    form.reset({
      team_id: category.team_id === null ? NONE : String(category.team_id),
      sla_target_minutes: category.sla_target_minutes === null ? NONE : String(category.sla_target_minutes),
      elaya_gate: category.elaya_gate,
      quick_reply_category_id:
        category.quick_reply_category_id === null ? NONE : String(category.quick_reply_category_id),
      gate_reason: '',
    });
  }, [category, form]);

  const gate = form.watch('elaya_gate');
  // The reason is asked for only when the gate is actually LEAVING `never`.
  const needsReason = category !== null && category.elaya_gate === 'never' && gate !== 'never';
  const rootError = form.formState.errors.root?.server?.message;

  const submit = form.handleSubmit(async (values) => {
    if (needsReason && values.gate_reason.trim() === '') {
      form.setError('gate_reason', { message: 'Say why ELAYA may answer this category now' });
      return;
    }
    try {
      await onSubmit({
        team_id: values.team_id === NONE ? null : Number(values.team_id),
        sla_target_minutes: values.sla_target_minutes === NONE ? null : Number(values.sla_target_minutes),
        elaya_gate: values.elaya_gate,
        quick_reply_category_id:
          values.quick_reply_category_id === NONE ? null : Number(values.quick_reply_category_id),
        ...(needsReason ? { gate_reason: values.gate_reason } : {}),
      });
      onOpenChange(false);
    } catch (error) {
      setServerErrors(form, error);
    }
  });

  return (
    <Dialog open={category !== null} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-xl p-6" aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>{category?.name ?? 'Category'}</DialogTitle>
          {/* Not a sentence restating the title: two facts the editor needs and cannot see. */}
          <p className="text-xs text-muted-foreground">
            {[
              category?.audience_label === null || category?.audience_label === undefined
                ? null
                : `${category.audience_label === 'rider' ? 'Rider' : 'Driver'}-facing`,
              category === null ? null : `${category.quick_replies} quick replies`,
            ]
              .filter(Boolean)
              .join('  ·  ')}
          </p>
        </DialogHeader>

        <form className="mt-4 space-y-4" onSubmit={(event) => void submit(event)}>
          <Field label="Team" error={form.formState.errors.team_id?.message}>
            <Select value={form.watch('team_id')} onValueChange={(value) => form.setValue('team_id', value)}>
              <SelectTrigger aria-label="Team">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NONE}>No team</SelectItem>
                {teams.map((team) => (
                  <SelectItem key={team.id} value={String(team.id)}>
                    {team.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="First response target" error={form.formState.errors.sla_target_minutes?.message}>
            <Select
              value={form.watch('sla_target_minutes')}
              onValueChange={(value) => form.setValue('sla_target_minutes', value)}
            >
              <SelectTrigger aria-label="First response target">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NONE}>No target</SelectItem>
                {SLA_TARGETS.map((target) => (
                  <SelectItem key={target.minutes} value={String(target.minutes)}>
                    {target.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="Quick replies" error={form.formState.errors.quick_reply_category_id?.message}>
            <Select
              value={form.watch('quick_reply_category_id')}
              onValueChange={(value) => form.setValue('quick_reply_category_id', value)}
            >
              <SelectTrigger aria-label="Quick replies">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NONE}>No group</SelectItem>
                {quickReplyCategories.map((group) => (
                  <SelectItem key={group.id} value={String(group.id)}>
                    {group.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <fieldset>
            <legend className="text-xs font-semibold text-muted-foreground">ELAYA</legend>
            <RadioGroup
              className="mt-2"
              value={gate}
              onValueChange={(value) => form.setValue('elaya_gate', value as CategoryValues['elaya_gate'])}
            >
              {ELAYA_GATES.map((option) => (
                <Label key={option.value} className="flex items-center gap-2 text-sm font-medium">
                  <RadioGroupItem value={option.value} />
                  {option.label} — <span className="font-normal">{option.hint}</span>
                </Label>
              ))}
            </RadioGroup>
          </fieldset>

          {needsReason && (
            <Field
              label="Why"
              error={form.formState.errors.gate_reason?.message}
              hint="Recorded on the audit row. The rider never sees it."
            >
              <Textarea
                rows={3}
                placeholder="Evaluated for six weeks on Classify only; handoff rate under 2%."
                {...form.register('gate_reason')}
              />
            </Field>
          )}

          {/* States the rule. Why it was decided belongs in the design document. */}
          <p className="rounded-lg bg-warning/10 px-3 py-2 text-xs text-warning">
            Open cases keep their current team and target.
          </p>

          {rootError && (
            <p role="alert" className="text-sm text-danger">
              {rootError}
            </p>
          )}

          <DialogFooter className="mt-6 gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={submitting}>
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
