//mieride-admin-panel\src\types\email.types.ts

export interface RawEmail {
  uid: number;
  fullName: string | null;
  email: string;
  subject: string | null;
  date: string;
  is_read: boolean;
  has_attachments: boolean;
  avatar: string | null;
  text: string;
  html: string;
  preview: string;
  attachments: unknown[];
  is_spam: boolean;
}

export interface RawEmailResponse {
  message: string;
  status: string;
  statusCode: string;
  current_page: number;
  per_page: number;
  total: number;
  last_page: number;
  has_more_pages: boolean;
  data: RawEmail[];
}

export interface EmailMessage {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  preview: string;
  date: string;
  bodyText: string;
  bodyHtml: string;
  avatarUrl: string | null;
}

export type EmailFolder = 'inbox' | 'spam';