/**
 * The form rules behind the eight dialogs. Field names are the API's, so `setServerErrors` puts
 * an API message on the right field without a mapping table.
 */
import { z } from 'zod';

/** D4 — page 18: required, 1–600 characters, with a live counter. */
export const QUICK_REPLY_MAX = 600;

export const quickReplySchema = z.object({
  category_id: z.string().min(1, 'Choose a category'),
  message: z
    .string()
    .trim()
    .min(1, 'Write the reply')
    .max(QUICK_REPLY_MAX, `Keep it under ${QUICK_REPLY_MAX} characters`),
});
export type QuickReplyValues = z.infer<typeof quickReplySchema>;

/**
 * D5 — a quick-reply category. `user_type` is the column; "Visible to" is the label.
 *
 * THE DESIGN'S "BOTH DESKS" IS NOT OFFERED. `support_quick_reply_categories.user_type` holds one
 * of `user | driver | website | ticket | admin` and has no value for both, so the control offers
 * what the column can store. BACKEND-NOTES.md asks for the rest.
 */
export const quickReplyCategorySchema = z.object({
  name: z.string().trim().min(1, 'Name the category').max(255, 'Keep it under 255 characters'),
  user_type: z.enum(['user', 'driver']),
});
export type QuickReplyCategoryValues = z.infer<typeof quickReplyCategorySchema>;

/** D6 — the category editor. Empty string means "leave it unset", which the API takes as null. */
export const categorySchema = z.object({
  team_id: z.string(),
  sla_target_minutes: z.string(),
  elaya_gate: z.enum(['yes', 'not_yet', 'never']),
  quick_reply_category_id: z.string(),
  gate_reason: z.string().trim().max(500, 'Keep it under 500 characters'),
});
export type CategoryValues = z.infer<typeof categorySchema>;

/** "New category" on the routing table. The ported create takes a name and an audience. */
export const newCategorySchema = z.object({
  name: z.string().trim().min(1, 'Name the category').max(255, 'Keep it under 255 characters'),
  user_type: z.enum(['user', 'driver']),
});
export type NewCategoryValues = z.infer<typeof newCategorySchema>;

/** D7 — a team is a name. Members are added on the sheet. */
export const teamSchema = z.object({
  name: z.string().trim().min(1, 'Name the team').max(60, 'Keep it under 60 characters'),
});
export type TeamValues = z.infer<typeof teamSchema>;

/**
 * D1 — Resolve. Amount and reference exist only for Refunded, and the resolver below enforces
 * that rather than the component: a rule a form checks in a `useEffect` is a rule that is true
 * one render late.
 */
export const resolveSchema = z
  .object({
    resolution: z.enum(['refunded', 'adjusted', 'declined', 'none']),
    amount: z.string().trim(),
    ref: z.string().trim(),
  })
  .refine((v) => v.resolution !== 'refunded' || /^\d+(\.\d{1,2})?$/.test(v.amount), {
    path: ['amount'],
    message: 'Enter the amount refunded',
  })
  .refine((v) => v.resolution !== 'refunded' || v.ref !== '', {
    path: ['ref'],
    message: 'Pick the refund this resolves',
  });
export type ResolveValues = z.infer<typeof resolveSchema>;

/** D2 — Reassign. The reason is required and is never shown to the rider. */
export const reassignSchema = z.object({
  assignee_id: z.string().min(1, 'Choose who takes it'),
  reason: z.string().trim().min(1, 'Say why this needs another agent').max(500),
});
export type ReassignValues = z.infer<typeof reassignSchema>;

/** D3 — Ask for more. One message, and the clock stops. */
export const askForMoreSchema = z.object({
  body: z.string().trim().min(1, 'Write what you need from them').max(2000),
});
export type AskForMoreValues = z.infer<typeof askForMoreSchema>;
