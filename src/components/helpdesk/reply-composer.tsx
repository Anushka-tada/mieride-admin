/**
 * The composer — page 14. Four states, and the one unrecoverable mistake on this screen.
 *
 * ============================================================================================
 * CLAIMING IS WHAT OPENS THE COMPOSER
 * ============================================================================================
 *
 * While nobody owns the case, or ELAYA is mid-run, there is no box to type in — a notice and one
 * button. Two people cannot reply at once, and the race is resolved before anything is typed
 * rather than at Send, when there is a paragraph to lose.
 *
 * ============================================================================================
 * AN INTERNAL NOTE CARRIES FOUR SIMULTANEOUS SIGNALS
 * ============================================================================================
 *
 * The amber fill, the 2px amber border, the changed placeholder and a Send that reads "Save
 * note". Posting working-out to a customer is the one mistake on this screen that cannot be
 * taken back, so no single one of those four is load-bearing.
 *
 * NEVER CLEAR THE BOX ON FAILURE. An agent who loses a long reply to a dropped connection writes
 * shorter ones afterwards.
 *
 * Cmd/Ctrl + Enter sends; Enter does not. A support reply is several sentences and a newline is
 * part of writing one.
 */
import { useRef, useState } from 'react';

import { Button } from '@/components/common/ui/button';
import { Textarea } from '@/components/common/ui/textarea';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/common/ui/tooltip';
import { cn } from '@/utils/cn';

import type { QuickReply, SendMessageInput } from '@/types/support.types';

interface ReplyComposerProps {
  /** The first name the placeholder uses: "Reply to Sidhu…". */
  requesterFirstName: string | null;
  state: 'mine' | 'unclaimed' | 'elaya' | 'someone-else' | 'resolved';
  quickReplies: readonly QuickReply[];
  canReply: boolean;
  canAssign: boolean;
  sending: boolean;
  /** True after a send that did not succeed: the text stays and Send becomes Retry. */
  failed: boolean;
  onSend: (input: SendMessageInput) => void;
  onClaim: () => void;
  onTakeOver: () => void;
}

export function ReplyComposer({
  requesterFirstName,
  state,
  quickReplies,
  canReply,
  canAssign,
  sending,
  failed,
  onSend,
  onClaim,
  onTakeOver,
}: ReplyComposerProps) {
  const [body, setBody] = useState('');
  const [internal, setInternal] = useState(false);
  const [fromQuickReply, setFromQuickReply] = useState<number | undefined>(undefined);
  const box = useRef<HTMLTextAreaElement>(null);

  if (state === 'resolved') {
    return <Notice>This case is closed.</Notice>;
  }

  if (state === 'elaya') {
    return (
      <Notice
        action={
          <Button size="sm" onClick={onTakeOver} disabled={!canAssign}>
            Take over
          </Button>
        }
      >
        ELAYA is answering
        {/* The one helper line here: taking over cancels a reply that is already half-written. */}
        <span className="block text-xs text-muted-foreground">Taking over stops the reply in progress.</span>
      </Notice>
    );
  }

  if (state === 'unclaimed') {
    return (
      <Notice
        action={
          <Button size="sm" onClick={onClaim} disabled={!canAssign}>
            Claim
          </Button>
        }
      >
        Nobody has this case yet.
      </Notice>
    );
  }

  if (state === 'someone-else') {
    return <Notice>Another agent has this case.</Notice>;
  }

  const empty = body.trim() === '';

  const send = () => {
    if (empty || sending) return;
    onSend({ body, internal, ...(fromQuickReply === undefined ? {} : { quick_reply_id: fromQuickReply }) });
  };

  /**
   * A quick reply INSERTS at the cursor. It never sends on its own — an agent almost always has
   * a name or a number to add, and a chip that sent would make the first click irreversible.
   */
  const insert = (reply: QuickReply) => {
    const element = box.current;
    const at = element?.selectionStart ?? body.length;
    setBody(`${body.slice(0, at)}${reply.message}${body.slice(at)}`);
    setFromQuickReply(reply.id);
    requestAnimationFrame(() => {
      element?.focus();
      const caret = at + reply.message.length;
      element?.setSelectionRange(caret, caret);
    });
  };

  return (
    <div
      className={cn(
        'space-y-2 border-t p-3 transition-colors',
        internal ? 'border-2 border-warning bg-warning/10' : 'border-border bg-surface',
      )}
    >
      {failed && (
        <p role="alert" className="text-xs text-danger">
          Not sent. Your reply is still here.
        </p>
      )}

      <Textarea
        ref={box}
        rows={2}
        value={body}
        onChange={(event) => setBody(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
            event.preventDefault();
            send();
          }
        }}
        aria-label={internal ? 'Internal note' : 'Reply'}
        placeholder={
          internal
            ? 'Internal note — the rider will not see this'
            : `Reply to ${requesterFirstName ?? 'them'}…`
        }
        className={cn('h-14', internal && 'border-warning bg-surface')}
      />

      <div className="flex items-center gap-2">
        {/* Filtered to the case's category, newest first, five at most. */}
        <div className="flex min-w-0 flex-1 flex-wrap gap-2">
          {!internal &&
            quickReplies.map((reply) => (
              <Tooltip key={reply.id}>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="sm" onClick={() => insert(reply)}>
                    <span className="max-w-44 truncate">{reply.message}</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{reply.message}</TooltipContent>
              </Tooltip>
            ))}
        </div>

        <Button
          variant={internal ? 'primary' : 'outline'}
          size="sm"
          aria-pressed={internal}
          onClick={() => setInternal((on) => !on)}
        >
          Note
        </Button>

        {/* The one lime control on this screen. */}
        <Button
          variant="accent"
          size="sm"
          disabled={empty || !canReply}
          isLoading={sending}
          onClick={send}
          title={canReply ? undefined : 'You do not have permission to reply.'}
        >
          {failed ? 'Retry' : internal ? 'Save note' : 'Send'}
        </Button>
      </div>
    </div>
  );
}

/** The composer, replaced. One line and at most one button. */
function Notice({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 border-t border-border bg-surface px-4 py-4">
      <p className="flex-1 text-sm">{children}</p>
      {action}
    </div>
  );
}
