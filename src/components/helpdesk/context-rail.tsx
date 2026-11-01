/**
 * The context rail — pages 10 and 13. 380 wide, three cards 16px apart, then the actions.
 *
 * ============================================================================================
 * THE ORDER IS THE ORDER AN AGENT READS IN
 * ============================================================================================
 *
 * Is the complaint true · who is asking · how urgent. Reversing it puts the SLA — the one thing
 * that does not change what the right answer is — at the top.
 *
 * THE BOOKING CARD IS NOT RENDERED when the conversation has no booking. A conversation opened
 * from Profile → Help has none, and an empty card of em dashes is worse than no card.
 *
 * ============================================================================================
 * ACTING IS NOT A SUPPORT FEATURE
 * ============================================================================================
 *
 * A refund is issued by the money module, with its own permission and its own audit row.
 * Helpdesk links to it and stores the reference. Two of the three actions therefore have nothing
 * to link to yet and say so instead of pretending — see BACKEND-NOTES.md.
 */
import { useQuery } from '@tanstack/react-query';
import { generatePath, Link } from 'react-router';

import { Button } from '@/components/common/ui/button';
import { paths } from '@/config/paths';

import { contextQuery } from './apis/conversations.api';
import { ContextCard } from './context-card';
import type { ConversationDetail } from '@/types/support.types';
import { stamp } from './utils/conversation-format';

interface ContextRailProps {
  conversation: ConversationDetail;
  onReassign: () => void;
  canAssign: boolean;
}

export function ContextRail({ conversation, onReassign, canAssign }: ContextRailProps) {
  const reference = conversation.reference;
  const booking = useQuery(contextQuery(reference, 'booking'));
  const person = useQuery(contextQuery(reference, 'person'));
  const support = useQuery(contextQuery(reference, 'case'));

  return (
    <div className="space-y-4">
      {/* Not rendered at all when there is no booking — not rendered empty. */}
      {(conversation.booking_id !== null || booking.isPending) && (
        <ContextCard
          title="The booking"
          loading={booking.isPending}
          error={booking.isError}
          alert={booking.data?.alert ?? null}
          rows={[
            {
              label: 'Booking',
              value:
                booking.data === null || booking.data === undefined ? null : (
                  <Link
                    to={generatePath(paths.bookingDetails, { bookingId: String(booking.data.booking_id) })}
                    className="underline underline-offset-2"
                  >
                    {booking.data.booking_label}
                  </Link>
                ),
            },
            { label: 'Route', value: booking.data?.route ?? null },
            { label: 'Ride type', value: booking.data?.ride_type ?? null },
            { label: 'Quoted', value: booking.data?.quoted_km ?? null },
            {
              label: 'Driven',
              value:
                booking.data?.driven_km == null
                  ? null
                  : [booking.data.driven_km, booking.data.overage_label].filter(Boolean).join('  ·  '),
            },
            {
              label: 'Paid',
              value:
                booking.data?.paid == null
                  ? null
                  : [booking.data.paid, booking.data.paid_method, booking.data.paid_on]
                      .filter(Boolean)
                      .join('  ·  '),
            },
            {
              label: 'Driver',
              value:
                booking.data?.driver_name == null
                  ? null
                  : [booking.data.driver_name, booking.data.driver_rating].filter(Boolean).join('  ·  '),
            },
          ]}
        />
      )}

      {/* Always renders: there is always a person. */}
      <ContextCard
        title="This person"
        loading={person.isPending}
        error={person.isError}
        rows={[
          {
            label: 'Rider since',
            value:
              person.data == null
                ? null
                : [person.data.rider_since, person.data.rides === null ? null : `${person.data.rides} rides`]
                    .filter(Boolean)
                    .join('  ·  '),
          },
          {
            label: 'Past requests',
            value:
              person.data == null
                ? null
                : [String(person.data.past_requests), person.data.past_requests_label]
                    .filter(Boolean)
                    .join('  ·  '),
          },
          { label: 'Refunds given', value: person.data?.refunds_given ?? null },
          { label: 'Rating', value: person.data?.rating ?? null },
        ]}
      >
        <Link
          to={paths.directory}
          className="mt-3 inline-block text-xs text-muted-foreground underline underline-offset-2"
        >
          Open in Directory
        </Link>
      </ContextCard>

      <ContextCard
        title="This case"
        loading={support.isPending}
        error={support.isError}
        rows={[
          { label: 'Opened', value: support.data == null ? null : stamp(support.data.opened_at) },
          {
            label: 'First response',
            value:
              support.data?.first_response_label == null
                ? null
                : [
                    support.data.first_response_label,
                    support.data.first_response_within_target === null
                      ? null
                      : support.data.first_response_within_target
                        ? 'within target'
                        : 'over target',
                  ]
                    .filter(Boolean)
                    .join('  ·  '),
          },
          { label: 'Category', value: support.data?.category_name ?? null },
          { label: 'Team', value: support.data?.team_name ?? null },
          {
            label: support.data?.paused === true ? 'Due (paused)' : 'Due',
            value: support.data == null ? null : stamp(support.data.due_at),
          },
        ]}
      />

      <section className="rounded-xl bg-surface p-4">
        <h3 className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">Actions</h3>
        <div className="mt-3 space-y-2">
          {/* The action carries its number: ELAYA could not press this, but it could do the
              arithmetic that makes pressing it a one-second decision. */}
          <RailAction
            label={
              booking.data?.alert == null || conversation.resolution_amount === null
                ? 'Issue refund'
                : `Issue refund  ·  $${conversation.resolution_amount}`
            }
            reason="Refunds are issued in Payments. That screen is not built yet."
          />
          <RailAction label="Raise with driver ops" reason="No endpoint raises a case with driver ops yet." />
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            disabled={!canAssign || conversation.status === 'resolved'}
            onClick={onReassign}
          >
            Reassign
          </Button>
        </div>
      </section>
    </div>
  );
}

/**
 * An action the desk cannot take yet.
 *
 * It is drawn and disabled rather than hidden, with the reason on hover, because the design's own
 * rule for a missing permission is the same: "an agent without it sees Issue refund greyed with
 * a reason". A hidden control is a feature an agent goes looking for.
 */
function RailAction({ label, reason }: { label: string; reason: string }) {
  return (
    <Button variant="outline" size="sm" className="w-full" disabled title={reason}>
      {label}
    </Button>
  );
}
