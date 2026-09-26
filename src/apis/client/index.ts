// The API layer's public surface. Features import from '@/apis/client'.
// Files inside src/lib import the module they need directly, which keeps import cycles out.
export { http } from './http';
export { ApiError, getErrorMessage, isApiError, type ApiErrorKind, type FieldErrors } from './api-error';
export type { ApiEnvelope, Paginated } from './envelope';
export { toFormData } from './form-data';
