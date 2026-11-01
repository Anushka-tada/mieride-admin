/**
 * D5 — a quick-reply category. Page 18.
 *
 * A QUICK-REPLY CATEGORY IS NOT A ROUTING CATEGORY. `support_quick_reply_categories` is a
 * separate table from the case categories on page 19; the two happen to share names, and the
 * category editor on page 20 is where one is pointed at the other.
 *
 * "Visible to" OFFERS WHAT THE COLUMN HOLDS. The design's "Both desks" has no value in
 * `user_type`, which is one of `user | driver | website | ticket | admin`. BACKEND-NOTES.md asks
 * for it.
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
import { Input } from '@/components/common/ui/input';
import { Label } from '@/components/common/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/common/ui/radio-group';
import { setServerErrors } from '@/utils/set-server-errors';

import { quickReplyCategorySchema, type QuickReplyCategoryValues } from './config/schemas';
import type { QuickReplyCategory } from '@/types/support.types';
import { Field } from './resolve-dialog';

const AUDIENCES = [
  { value: 'user', label: 'Rider cases only' },
  { value: 'driver', label: 'Driver cases only' },
] as const;

interface QuickReplyCategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editing: QuickReplyCategory | null;
  submitting: boolean;
  onSubmit: (values: { name: string; userType: string }) => Promise<unknown>;
}

export function QuickReplyCategoryDialog({
  open,
  onOpenChange,
  editing,
  submitting,
  onSubmit,
}: QuickReplyCategoryDialogProps) {
  const form = useForm<QuickReplyCategoryValues>({
    resolver: zodResolver(quickReplyCategorySchema),
    defaultValues: { name: '', user_type: 'user' },
  });

  useEffect(() => {
    if (!open) return;
    form.reset({
      name: editing?.name ?? '',
      user_type: editing?.audience === 'driver' ? 'driver' : 'user',
    });
  }, [open, editing, form]);

  const rootError = form.formState.errors.root?.server?.message;

  const submit = form.handleSubmit(async (values) => {
    try {
      await onSubmit({ name: values.name, userType: values.user_type });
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
          <DialogTitle>{editing === null ? 'New category' : 'Rename category'}</DialogTitle>
        </DialogHeader>

        <form className="mt-4 space-y-4" onSubmit={(event) => void submit(event)}>
          <Field label="Name" error={form.formState.errors.name?.message}>
            <Input
              placeholder="e.g. Refunds & charges"
              aria-invalid={form.formState.errors.name !== undefined || undefined}
              {...form.register('name')}
            />
          </Field>

          {/* The ported rename takes a name only, so the audience is set once, at creation. */}
          {editing === null && (
            <fieldset>
              <legend className="text-xs font-semibold text-muted-foreground">Visible to</legend>
              <RadioGroup
                className="mt-2"
                value={form.watch('user_type')}
                onValueChange={(value) =>
                  form.setValue('user_type', value as QuickReplyCategoryValues['user_type'])
                }
              >
                {AUDIENCES.map((option) => (
                  <Label key={option.value} className="flex items-center gap-2 text-sm font-medium">
                    <RadioGroupItem value={option.value} />
                    {option.label}
                  </Label>
                ))}
              </RadioGroup>
            </fieldset>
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
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
