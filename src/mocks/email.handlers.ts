import { http, HttpResponse } from 'msw';
import type { RawEmailResponse } from '@/types/email.types';
import { EMAIL_INBOX_FIXTURE, EMAIL_SPAM_FIXTURE } from './fixtures/email';
import { apiUrl } from './utils';

export const emailHandlers = [
  http.post(apiUrl('/admin/emails/unread/search'), () => {
    return HttpResponse.json<RawEmailResponse>(EMAIL_INBOX_FIXTURE);
  }),

  http.post(apiUrl('/admin/spam-emails/search'), () => {
    return HttpResponse.json<RawEmailResponse>(EMAIL_SPAM_FIXTURE);
  }),
];