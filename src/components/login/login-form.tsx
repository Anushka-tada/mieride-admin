import { zodResolver } from '@hookform/resolvers/zod';
import { CircleAlert } from 'lucide-react';
import { useId } from 'react';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/common/ui/button';
import { Input } from '@/components/common/ui/input';
import { Label } from '@/components/common/ui/label';
import { setServerErrors } from '@/utils/set-server-errors';

import { loginSchema, type LoginFormValues } from './config/login.schema';

interface LoginFormProps {
  /** Signs in. If it throws (an ApiError such as "Incorrect password"), the message shows on the form. */
  onSubmit: (credentials: LoginFormValues) => Promise<void>;
}

/** The sign-in form: react-hook-form + zod for the fields, the API's refusals shown on the form. */
export function LoginForm({ onSubmit }: LoginFormProps) {
  const id = useId();
  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  const submit = handleSubmit(async (credentials) => {
    try {
      await onSubmit(credentials);
    } catch (error) {
      setServerErrors(form, error);
    }
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {errors.root?.server && (
        <p
          role="alert"
          className="flex items-center gap-2 rounded-lg border border-danger/25 bg-danger/5 px-3 py-2.5 text-sm text-danger"
        >
          <CircleAlert aria-hidden className="size-4 shrink-0" />
          {errors.root.server.message}
        </p>
      )}

      <div className="space-y-1.5">
        <Label htmlFor={`${id}-email`}>Email</Label>
        <Input
          id={`${id}-email`}
          type="email"
          autoComplete="username"
          autoFocus
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? `${id}-email-error` : undefined}
          {...register('email')}
        />
        {errors.email && (
          <p id={`${id}-email-error`} className="text-xs font-semibold text-danger">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={`${id}-password`}>Password</Label>
        <Input
          id={`${id}-password`}
          type="password"
          autoComplete="current-password"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? `${id}-password-error` : undefined}
          {...register('password')}
        />
        {errors.password && (
          <p id={`${id}-password-error`} className="text-xs font-semibold text-danger">
            {errors.password.message}
          </p>
        )}
      </div>

      <Button type="submit" className="w-full" isLoading={isSubmitting}>
        Sign in
      </Button>
    </form>
  );
}
