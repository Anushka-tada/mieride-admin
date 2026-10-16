// src/utils/phone.ts
export function toE164(raw: string | null | undefined): string {
  if (!raw) return '';
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  return `+${digits}`;
}