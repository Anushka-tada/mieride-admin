/**
 * The transcript — page 11. The only genuinely new widget on this desk.
 *
 * ============================================================================================
 * THE SENDER DECIDES THE CHROME; THE BODY IS IDENTICAL EVERY TIME
 * ============================================================================================
 *
 * Five kinds — rider/driver, elaya, agent, note, system — and one block layout. What changes
 * between them is the avatar, the chip and the tint, never the shape of the message.
 *
 * AN INTERNAL NOTE LOOKS DIFFERENT IN TWO WAYS: the tint behind it and the chip beside the name.
 * One visual difference is one bug away from an agent posting their working-out to a customer.
 *
 * ============================================================================================
 * THERE ARE NO MESSAGE BUBBLES
 * ============================================================================================
 *
 * Every message is a full-width block with the sender above it. Alternating left/right bubbles
 * halve the usable width of a 760px panel and make a long transcript unreadable — which is the
 * only kind worth designing for.
 *
 * The thread is the BOOKING's, not the route's. A shared route carries four riders who must
 * never see each other's messages, and the API recomputes that from the case on every call.
 */
import { Fragment } from 'react';

import { Avatar, AvatarFallback } from '@/components/common/ui/avatar';
import { storageUrl } from '@/utils/storage-url';
import { cn } from '@/utils/cn';

import type { ThreadPart, ThreadPartKind } from '@/types/support.types';
import { ToolTrace } from './tool-trace';
import { initials, isSameDay, threadDay, threadTime } from './utils/conversation-format';

export function ConversationThread({ parts, onScrollToBottom }: { parts: readonly ThreadPart[], onScrollToBottom?: () => void }) {

  const now = new Date();

  return (
    <ol className="space-y-4">
      {parts.map((part, index) => {
        const previous = index === 0 ? null : parts[index - 1]!;
        // A divider only when the DATE changes between two messages, never above the first one:
        // the case header already says when the conversation opened.
        const newDay = previous !== null && !isSameDay(previous.occurred_at, new Date(part.occurred_at));

        return (
          <Fragment key={part.key}>
            {newDay && <DayDivider at={part.occurred_at} />}
            <li>
              {part.kind === 'system' ? (
                <SystemLine part={part} now={now} />
              ) : (
               <MessageBlock part={part} now={now} onScrollToBottom={onScrollToBottom} />
              )}
            </li>
          </Fragment>
        );
      })}
    </ol>
  );
}

function DayDivider({ at }: { at: string }) {
  return (
    <li aria-hidden className="relative py-2 text-center">
      <span className="absolute inset-x-0 top-1/2 h-px bg-border" />
      <span className="relative bg-surface px-3 text-xs text-muted-foreground">{threadDay(at)}</span>
    </li>
  );
}

/** A state change: no avatar, muted italics. The rider sees these — refunds, resolutions. */
function SystemLine({ part, now }: { part: ThreadPart; now: Date }) {
  return (
    <p className="flex items-baseline gap-3 pl-[38px] text-xs text-muted-foreground italic">
      <span className="flex-1">{part.body}</span>
      <time dateTime={part.occurred_at} className="shrink-0 not-italic tabular-nums">
        {threadTime(part.occurred_at, now)}
      </time>
    </p>
  );
}

function MessageBlock({ part, now, onScrollToBottom }: { part: ThreadPart; now: Date; onScrollToBottom?: () => void }) {
  const note = part.kind === 'note';
 

  return (
    <div
      className={cn(
        'rounded-lg px-2.5 py-2',
        // Signal one: the tint. Signal two is the chip, below.
        note && 'bg-warning/10',
      )}
    >
      <div className="flex items-start gap-2.5">
        <SenderAvatar part={part} />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <span className="truncate text-sm font-semibold">{part.sender_name ?? 'Unknown'}</span>
            {note && (
              <span className="shrink-0 rounded-full bg-warning px-2 py-0.5 text-[10px] font-semibold text-warning-foreground">
                Internal note
              </span>
            )}
            <time
              dateTime={part.occurred_at}
              className="ml-auto shrink-0 text-xs text-muted-foreground tabular-nums"
            >
              {threadTime(part.occurred_at, now)}
            </time>
          </div>

          {/* Whitespace preserved; no markdown — what the rider typed is what is shown. */}
          {part.body !== null && part.body !== '' && (
            <p className="mt-0.5 text-sm leading-[21px] whitespace-pre-wrap">{part.body}</p>
          )}

         <Attachment part={part} onScrollToBottom={onScrollToBottom} />
        </div>
      </div>

      {/* A trace belongs to the message above it, and is indented 38px to say so. */}
      {part.trace !== null && <ToolTrace trace={part.trace} />}
    </div>
  );
}

/**
 * Attachments render inline. The ported schema already carries a `media_type` of image and voice.
 *
 * NOTHING IS TRANSCRIBED. A voice note shows a player and its length, because a wrong
 * transcription of a safety complaint is worse than no transcription of one.
 */
function Attachment({ part, onScrollToBottom }: { part: ThreadPart, onScrollToBottom?: () => void }) {
  if (part.media_url === null) return null;
  const href = storageUrl(part.media_url) ?? part.media_url;

  if (part.media_type === 'image') {
    return (
      <a href={href} target="_blank" rel="noreferrer" className="mt-2 inline-block">
        <img src={href} alt="Attachment" className="w-60 rounded-lg border border-border"
          onLoad={onScrollToBottom} />
      </a>
    );
  }

  if (part.media_type === 'voice') {
    return (
      <div className="mt-2 flex items-center gap-3">
        <audio controls src={href} className="h-12 w-60" />
        {part.media_duration_seconds !== null && (
          <span className="text-xs text-muted-foreground tabular-nums">
            {Math.floor(part.media_duration_seconds / 60)}:
            {String(part.media_duration_seconds % 60).padStart(2, '0')}
          </span>
        )}
      </div>
    );
  }

  return null;
}

function SenderAvatar({ part }: { part: ThreadPart }) {
  // Drawn, not an image: it must render before anything loads.
  if (part.kind === 'elaya') {
    return (
      <span
        aria-label="ELAYA"
        className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent"
      >
        <svg viewBox="0 0 24 24" aria-hidden className="size-[14px] fill-accent-foreground">
          <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />
        </svg>
      </span>
    );
  }

  return (
    <Avatar className={cn('size-7 shrink-0', TINT[part.kind])}>
      <AvatarFallback className={cn('text-[10px]', TEXT[part.kind])}>
        {initials(part.sender_name)}
      </AvatarFallback>
    </Avatar>
  );
}

const TINT: Partial<Record<ThreadPartKind, string>> = {
  rider: 'bg-muted',
  driver: 'bg-muted',
  agent: 'bg-staff',
  note: 'bg-warning/25',
};

const TEXT: Partial<Record<ThreadPartKind, string>> = {
  agent: 'text-staff-foreground',
  note: 'text-warning',
};
