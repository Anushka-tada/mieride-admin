import { http } from '@/apis/client';
import type { RawEmailResponse, EmailMessage, EmailFolder } from '@/types/email.types';

export async function fetchEmails(folder: EmailFolder, signal?: AbortSignal): Promise<EmailMessage[]> {
  const endpoint = folder === 'inbox' ? '/admin/emails/unread/search' : '/admin/spam-emails/search';
  
  const { data } = await http.post<RawEmailResponse>(endpoint, {
    page: 1,
    limit: 100,
    include_body: true,
  },  { 
      signal,
      skipSuccessToast: true, 
      skipErrorToast: true    
    });

  return data.data.map((raw) => ({
    id: String(raw.uid),
    senderName: raw.fullName || 'Unknown',
    senderEmail: raw.email,
    subject: raw.subject || 'No Subject',
    preview: raw.preview,
    // Handle potential date parsing issues (Safari needs 'T' instead of space)
    date: raw.date ? raw.date.replace(' ', 'T') : new Date().toISOString(),
    bodyText: raw.text || '',
    bodyHtml: raw.html || '',
    avatarUrl: raw.avatar,
  }));
}