/**
 * D1 — Resolve. Page 15.
 *
 * ============================================================================================
 * AMOUNT AND REFERENCE APPEAR ONLY FOR REFUNDED
 * ============================================================================================
 *
 * Three of the four outcomes move no money, and an amount field under "No action needed" is an
 * invitation to type one. The rule is in the schema rather than in a `useEffect`, so it is never
 * true one render late.
 *
 * The reference is meant to be PICKED from the refunds this case links to, not typed — support
 * must not be able to invent one. No endpoint lists them yet, so it is an input with the format
 * enforced, and BACKEND-NOTES.md asks for the read.
 *
 * NO SECOND CONFIRM. Resolve is reversible: the Resolved tab can reopen a case.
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
import { Label } from '@/components/common/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/common/ui/radio-group';
import { setServerErrors } from '@/utils/set-server-errors';

import { resolveSchema, type ResolveValues } from './config/schemas';
import type { ResolveInput } from '@/types/support.types';

const OUTCOMES = [
  { value: 'refunded', label: 'Refunded' },
  { value: 'adjusted', label: 'Adjusted — no money moved' },
  { value: 'declined', label: 'Declined' },
  { value: 'none', label: 'No action needed' },
] as const;

interface ResolveDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reference: string;
  submitting: boolean;
  onSubmit: (input: ResolveInput) => Promise<unknown>;
}

export function ResolveDialog({ open, onOpenChange, reference, submitting, onSubmit }: ResolveDialogProps) {
  const form = useForm<ResolveValues>({
    resolver: zodResolver(resolveSchema),
    defaultValues: { resolution: 'refunded', amount: '', ref: '' },
  });
  const outcome = form.watch('resolution');
  const rootError = form.formState.errors.root?.server?.message;

  const submit = form.handleSubmit(async (values) => {
    try {
      await onSubmit({
        resolution: values.resolution,
        ...(values.resolution === 'refunded' ? { amount: values.amount, ref: values.ref } : {}),
      });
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
          <DialogTitle>Resolve {reference}</DialogTitle>
        </DialogHeader>

        <form className="mt-4 space-y-4" onSubmit={(event) => void submit(event)}>
          <fieldset>
            <legend className="text-xs font-semibold text-muted-foreground">Outcome</legend>
            <RadioGroup
              className="mt-2"
              value={outcome}
              onValueChange={(value) => form.setValue('resolution', value as ResolveValues['resolution'])}
            >
              {OUTCOMES.map((option) => (
                <Label key={option.value} className="flex items-center gap-2 text-sm font-medium">
                  <RadioGroupItem value={option.value} />
                  {option.label}
                </Label>
              ))}
            </RadioGroup>
          </fieldset>

          {outcome === 'refunded' && (
            <>
              <Field label="Amount" error={form.formState.errors.amount?.message}>
                <Input
                  inputMode="decimal"
                  placeholder="11.40"
                  aria-invalid={form.formState.errors.amount !== undefined || undefined}
                  {...form.register('amount')}
                />
              </Field>
              <Field label="Refund reference" error={form.formState.errors.ref?.message}>
                <Input
                  placeholder="RFN-00241"
                  aria-invalid={form.formState.errors.ref !== undefined || undefined}
                  {...form.register('ref')}
                />
              </Field>
            </>
          )}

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
              Resolve
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/** Every control on this desk carries a 12px label above it. Helper text is not a label. */
export function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="block text-xs font-semibold text-muted-foreground">{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      {error && (
        <p role="alert" className="text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
