/**
 * D7 — New team. Page 22.
 *
 * A TEAM IS A NAME. Members are added on the sheet, which is why this dialog has one field: a
 * team with people in it but no queue routed to it does nothing, and the thing that makes it
 * useful is the category pointing at it, not the list of people.
 */
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/common/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { Input } from '@/components/common/ui/input';
import { setServerErrors } from '@/utils/set-server-errors';

import { teamSchema, type TeamValues } from './config/schemas';
import { Field } from './resolve-dialog';

interface TeamDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  submitting: boolean;
  onSubmit: (name: string) => Promise<unknown>;
}

export function TeamDialog({ open, onOpenChange, submitting, onSubmit }: TeamDialogProps) {
  const form = useForm<TeamValues>({ resolver: zodResolver(teamSchema), defaultValues: { name: '' } });
  const rootError = form.formState.errors.root?.server?.message;

  const submit = form.handleSubmit(async (values) => {
    try {
      await onSubmit(values.name);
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
          <DialogTitle>New team</DialogTitle>
        </DialogHeader>

        <form className="mt-4 space-y-4" onSubmit={(event) => void submit(event)}>
          <Field label="Name" error={form.formState.errors.name?.message}>
            <Input
              placeholder="e.g. Refunds"
              aria-invalid={form.formState.errors.name !== undefined || undefined}
              {...form.register('name')}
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
              Create
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
