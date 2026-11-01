/**
 * D3 — Ask for more. Page 15.
 *
 * PAUSING THE CLOCK IS THE POINT. A rider who takes two days to reply has not been failed by the
 * desk; without the pause, asking a question is punished and agents stop asking. The button says
 * so — "Send and pause" — because that is two things happening and one of them is invisible.
 *
 * The rider is told "We need more information from you", which is Laravel's own copy, unchanged.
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
import { Textarea } from '@/components/common/ui/textarea';
import { setServerErrors } from '@/utils/set-server-errors';

import { askForMoreSchema, type AskForMoreValues } from './config/schemas';
import { Field } from './resolve-dialog';

interface AskForMoreDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The requester's first name: "Ask Sidhu for more detail". */
  requesterFirstName: string | null;
  submitting: boolean;
  onSubmit: (body: string) => Promise<unknown>;
}

export function AskForMoreDialog({
  open,
  onOpenChange,
  requesterFirstName,
  submitting,
  onSubmit,
}: AskForMoreDialogProps) {
  const form = useForm<AskForMoreValues>({
    resolver: zodResolver(askForMoreSchema),
    defaultValues: { body: '' },
  });
  const rootError = form.formState.errors.root?.server?.message;

  const submit = form.handleSubmit(async (values) => {
    try {
      await onSubmit(values.body);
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
          <DialogTitle>Ask {requesterFirstName ?? 'them'} for more detail</DialogTitle>
        </DialogHeader>

        <form className="mt-4 space-y-4" onSubmit={(event) => void submit(event)}>
          <Field label="Message" error={form.formState.errors.body?.message}>
            <Textarea
              rows={4}
              placeholder="Could you tell us roughly where the driver turned off the usual route?"
              aria-invalid={form.formState.errors.body !== undefined || undefined}
              {...form.register('body')}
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
              Send and pause
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
