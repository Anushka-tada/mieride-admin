import { queryOptions } from '@tanstack/react-query';
import { fetchEmails } from '../apis/email.api';
import type { EmailFolder } from '@/types/email.types';

export function emailsQuery(folder: EmailFolder) {
  return queryOptions({
    queryKey: ['emails', folder],
    queryFn: ({ signal }) => fetchEmails(folder, signal),
    staleTime: 5 * 60_000,
  });
}