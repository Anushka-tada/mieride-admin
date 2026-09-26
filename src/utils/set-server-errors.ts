import type { FieldValues, Path, UseFormGetValues, UseFormSetError } from 'react-hook-form';

import { getErrorMessage, isApiError } from '@/apis/client';

interface FormApi<T extends FieldValues> {
  setError: UseFormSetError<T>;
  getValues: UseFormGetValues<T>;
}

/**
 * Shows a failed submit on the form. Each API validation message goes on its field — form fields use
 * the API's names ("first_name"), so they match — and everything else on `errors.root.server`.
 *
 *   const onSubmit = form.handleSubmit(async (values) => {
 *     try { await createDriver.mutateAsync(values); } catch (error) { setServerErrors(form, error); }
 *   });
 */
export function setServerErrors<T extends FieldValues>(form: FormApi<T>, error: unknown): void {
  const formFields = new Set(Object.keys(form.getValues()));
  const unplaced: string[] = [];

  if (isApiError(error)) {
    for (const [field, message] of Object.entries(error.fieldErrors)) {
      // "stops.0.lat" belongs to the "stops" field; a field the form doesn't have is shown on top.
      if (formFields.has(field.split('.')[0] ?? field)) {
        form.setError(field as Path<T>, { type: 'server', message });
      } else {
        unplaced.push(message);
      }
    }
    if (Object.keys(error.fieldErrors).length > 0 && unplaced.length === 0) return;
  }

  form.setError('root.server', { type: 'server', message: unplaced[0] ?? getErrorMessage(error) });
}
