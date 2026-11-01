/**
 * D4 — the quick reply editor. Page 18.
 *
 * ============================================================================================
 * NO PLACEHOLDERS, AND THAT IS A DELIBERATE LIMIT
 * ============================================================================================
 *
 * "Hi {{first_name}}" renders "Hi ," on a rider with no stored first name, in the one
 * conversation that was already going badly. A quick reply is inserted into an editable box — the
 * agent types the name.
 *
 * THE CATEGORY CANNOT BE CHANGED ON AN EDIT. `update-support-quick-reply` takes an id and a
 * message and nothing else, so the select is shown and disabled. Duplicate is a create, and may
 * pick any category.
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/common/ui/select';
import { Textarea } from '@/components/common/ui/textarea';
import { setServerErrors } from '@/utils/set-server-errors';

import { QUICK_REPLY_MAX, quickReplySchema, type QuickReplyValues } from './config/schemas';
import type { QuickReply, QuickReplyCategory } from '@/types/support.types';
import { Field } from './resolve-dialog';

interface QuickReplyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The reply being edited, the reply being duplicated, or null for a new one. */
  editing: QuickReply | null;
  duplicating: QuickReply | null;
  categories: readonly QuickReplyCategory[];
  submitting: boolean;
  onSubmit: (values: { categoryId: number; userType: string; message: string }) => Promise<unknown>;
}

export function QuickReplyDialog({
  open,
  onOpenChange,
  editing,
  duplicating,
  categories,
  submitting,
  onSubmit,
}: QuickReplyDialogProps) {
  const source = editing ?? duplicating;
  const form = useForm<QuickReplyValues>({
    resolver: zodResolver(quickReplySchema),
    defaultValues: { category_id: '', message: '' },
  });

  // The dialog is mounted once and reused, so the form is filled when it opens rather than by a
  // `key` that would throw away a half-typed reply on every re-render of the list behind it.
  useEffect(() => {
    if (!open) return;
    form.reset({
      category_id: source?.category_id === null || source === null ? '' : String(source.category_id),
      message: source?.message ?? '',
    });
  }, [open, source, form]);

  const message = form.watch('message');
  const rootError = form.formState.errors.root?.server?.message;

  const submit = form.handleSubmit(async (values) => {
    const category = categories.find((c) => String(c.id) === values.category_id);
    try {
      await onSubmit({
        categoryId: Number(values.category_id),
        // The reply's own audience comes from its category: the editor has no audience field.
        userType: category?.audience ?? 'user',
        message: values.message,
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
          <DialogTitle>
            {editing !== null
              ? 'Edit quick reply'
              : duplicating !== null
                ? 'Duplicate quick reply'
                : 'New quick reply'}
          </DialogTitle>
        </DialogHeader>

        <form className="mt-4 space-y-4" onSubmit={(event) => void submit(event)}>
          <Field
            label="Category"
            error={form.formState.errors.category_id?.message}
            hint={editing !== null ? 'A reply cannot change category. Duplicate it instead.' : undefined}
          >
            <Select
              value={form.watch('category_id')}
              onValueChange={(value) => form.setValue('category_id', value, { shouldValidate: true })}
              disabled={editing !== null}
            >
              <SelectTrigger aria-label="Category">
                <SelectValue placeholder="Choose a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={String(category.id)}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="Text" error={form.formState.errors.message?.message}>
            <Textarea
              rows={5}
              maxLength={QUICK_REPLY_MAX}
              placeholder="Thanks — I can see the route ran long…"
              aria-invalid={form.formState.errors.message !== undefined || undefined}
              {...form.register('message')}
            />
            <p className="text-right text-xs text-muted-foreground tabular-nums">
              {message.length} / {QUICK_REPLY_MAX}
            </p>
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
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
