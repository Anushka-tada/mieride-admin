/**
 * "New category" on page 19.
 *
 * It calls the PORTED create, because the rider app's own picker reads what that route writes. A
 * new category therefore arrives with no team, no target and the gate at Off — which is the right
 * default: a category created today does not let a machine speak to a customer until somebody
 * says it may. Routing is then set in D6.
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

import { newCategorySchema, type NewCategoryValues } from './config/schemas';
import { Field } from './resolve-dialog';

interface NewCategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  submitting: boolean;
  onSubmit: (values: { name: string; user_type: 'user' | 'driver' }) => Promise<unknown>;
}

export function NewCategoryDialog({ open, onOpenChange, submitting, onSubmit }: NewCategoryDialogProps) {
  const form = useForm<NewCategoryValues>({
    resolver: zodResolver(newCategorySchema),
    defaultValues: { name: '', user_type: 'user' },
  });
  const rootError = form.formState.errors.root?.server?.message;

  const submit = form.handleSubmit(async (values) => {
    try {
      await onSubmit(values);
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
          <DialogTitle>New category</DialogTitle>
        </DialogHeader>

        <form className="mt-4 space-y-4" onSubmit={(event) => void submit(event)}>
          <Field label="Name" error={form.formState.errors.name?.message}>
            <Input
              placeholder="e.g. Refunds & charges"
              aria-invalid={form.formState.errors.name !== undefined || undefined}
              {...form.register('name')}
            />
          </Field>

          <fieldset>
            <legend className="text-xs font-semibold text-muted-foreground">Audience</legend>
            <RadioGroup
              className="mt-2"
              value={form.watch('user_type')}
              onValueChange={(value) => form.setValue('user_type', value as NewCategoryValues['user_type'])}
            >
              <Label className="flex items-center gap-2 text-sm font-medium">
                <RadioGroupItem value="user" />
                Rider cases
              </Label>
              <Label className="flex items-center gap-2 text-sm font-medium">
                <RadioGroupItem value="driver" />
                Driver cases
              </Label>
            </RadioGroup>
          </fieldset>

          <p className="rounded-lg bg-warning/10 px-3 py-2 text-xs text-warning">
            It starts with no team, no target and ELAYA off. Set those with Edit.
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
              Create
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
