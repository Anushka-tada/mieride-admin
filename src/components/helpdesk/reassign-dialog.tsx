/**
 * D2 — Reassign. Page 15.
 *
 * THE REASON IS REQUIRED AND IS NEVER SHOWN TO THE RIDER. An unexplained handover is how a case
 * goes round a desk three times. It is one of the three helper lines on the whole desk, and it is
 * there because the alternative is an agent writing to the rider by accident.
 *
 * The rider sees nothing: one thread, and a new name on the next reply.
 *
 * THE ASSIGNEES ARE THE CASE'S OWN TEAM. A conversation lands in a team's queue, so that team is
 * who can take it — and `{team} — {name}` is what the design's select draws. A conversation with
 * no team has nobody to offer; BACKEND-NOTES.md asks for the cross-team read that would fix it.
 */
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/common/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/common/ui/select';
import { Textarea } from '@/components/common/ui/textarea';
import { setServerErrors } from '@/utils/set-server-errors';

import { membersQuery } from './apis/teams.api';
import { reassignSchema, type ReassignValues } from './config/schemas';
import type { AssignInput } from '@/types/support.types';
import { Field } from './resolve-dialog';

interface ReassignDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reference: string;
  teamId: number | null;
  teamName: string | null;
  submitting: boolean;
  onSubmit: (input: AssignInput) => Promise<unknown>;
}

export function ReassignDialog({
  open,
  onOpenChange,
  reference,
  teamId,
  teamName,
  submitting,
  onSubmit,
}: ReassignDialogProps) {
  const members = useQuery({ ...membersQuery(teamId ?? 0), enabled: open && teamId !== null });
  const form = useForm<ReassignValues>({
    resolver: zodResolver(reassignSchema),
    defaultValues: { assignee_id: '', reason: '' },
  });
  const rootError = form.formState.errors.root?.server?.message;

  const submit = form.handleSubmit(async (values) => {
    try {
      await onSubmit({ assignee_id: Number(values.assignee_id), reason: values.reason });
      form.reset();
      onOpenChange(false);
    } catch (error) {
      setServerErrors(form, error);
    }
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-xl p-6" aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>Reassign {reference}</DialogTitle>
        </DialogHeader>

        <form className="mt-4 space-y-4" onSubmit={(event) => void submit(event)}>
          <Field label="Assign to" error={form.formState.errors.assignee_id?.message}>
            <Select
              value={form.watch('assignee_id')}
              onValueChange={(value) => form.setValue('assignee_id', value, { shouldValidate: true })}
            >
              <SelectTrigger aria-label="Assign to">
                <SelectValue placeholder={teamId === null ? 'This case has no team' : 'Choose an agent'} />
              </SelectTrigger>
              <SelectContent>
                {(members.data ?? []).map((member) => (
                  <SelectItem key={member.admin_id} value={String(member.admin_id)}>
                    {teamName === null ? member.name : `${teamName} — ${member.name}`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field
            label="Reason"
            error={form.formState.errors.reason?.message}
            hint="Internal. The rider is not told."
          >
            <Textarea
              rows={3}
              placeholder="Why this needs another agent"
              aria-invalid={form.formState.errors.reason !== undefined || undefined}
              {...form.register('reason')}
            />
          </Field>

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
              Reassign
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
