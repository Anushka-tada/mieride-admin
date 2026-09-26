import { NotFound } from '@/components/common/feedback/not-found';

/** Every URL that matches no page (the router's `*` route). */
export function NotFoundPage() {
  return <NotFound />;
}
