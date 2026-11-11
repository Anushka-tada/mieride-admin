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
 *
 * ============================================================================================
 * A PHOTO IS A REPLY, AND A NOTE CANNOT CARRY ONE
 * ============================================================================================
 *
 * The transcript has rendered a rider's photo since the apps shipped; this is the half an agent
 * never had — the marked-up receipt, the screenshot of the route. Send is live on an attachment
 * alone, because a photo says what the agent meant.
 *
 * A NOTE IS WORDS. It is written to the events table, which has a body and nowhere to put a
 * file, so Note is DISABLED while a photo is attached rather than the photo being dropped when
 * the toggle is pressed. Losing a chosen file to a toggle is the same class of mistake as
 * losing a typed paragraph.
 */
import { useEffect, useRef, useState } from 'react';
import { Paperclip, X } from 'lucide-react';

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
  /**
   * Why it did not send, where the server said.
   *
   * IT MATTERS MOST FOR AN ATTACHMENT. "That file is not a photo we can read" and "That photo is
   * too large" are the two refusals an agent cannot guess from a generic failure line, and
   * without them the paperclip looks broken rather than particular.
   */
  failureReason: string | null;
  /**
   * `onSent` fires only on a send that landed.
   *
   * IT IS WHAT EMPTIES THE COMPOSER, and it is a callback rather than an effect watching
   * `sending` because a failed send and a successful one both end it — and only one of them may
   * take the agent's words away.
   */
  onSend: (input: SendMessageInput, onSent: () => void) => void;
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
  failureReason,
  onSend,
  onClaim,
  onTakeOver,
}: ReplyComposerProps) {
  const [body, setBody] = useState('');
  const [internal, setInternal] = useState(false);
  /**
   * The chosen photo, with the blob URL the preview renders.
   *
   * THE URL IS HELD, NOT BUILT IN RENDER. `URL.createObjectURL` in the markup mints a new blob
   * handle on every keystroke and frees none of them, so the preview reloads as the agent types
   * and the tab holds every file it ever showed.
   */
  const [image, setImage] = useState<{ file: File; preview: string } | null>(null);
  const [fromQuickReply, setFromQuickReply] = useState<number | undefined>(undefined);
  const box = useRef<HTMLTextAreaElement>(null);
  const picker = useRef<HTMLInputElement>(null);

  // The cleanup runs when the photo is replaced, removed or the composer closes — so the handle
  // is released exactly once, at each of the three moments it stops being on screen.
  useEffect(() => {
    if (image === null) return;
    return () => URL.revokeObjectURL(image.preview);
  }, [image]);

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

  // A photo on its own is a message. Words are still required for a note, which cannot carry one.
  const empty = body.trim() === '' && (internal || image === null);

  const clearPicker = () => {
    setImage(null);
    // The input keeps its value, so re-choosing the SAME file after removing it fires no change
    // event and the agent would think the control was broken.
    if (picker.current !== null) picker.current.value = '';
  };

  const send = () => {
    if (empty || sending) return;
    onSend(
      {
        body,
        internal,
        ...(fromQuickReply === undefined ? {} : { quick_reply_id: fromQuickReply }),
        ...(image === null ? {} : { image: image.file }),
      },
      () => {
        setBody('');
        setFromQuickReply(undefined);
        clearPicker();
      },
    );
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
          {failureReason ?? 'Not sent. Your reply is still here.'}
        </p>
      )}

      {/* The chosen photo, before it is sent: what it is, and one control to drop it. */}
      {image !== null && (
        <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/60 p-2">
          <img src={image.preview} alt="" className="size-10 shrink-0 rounded object-cover" />
          <span className="min-w-0 flex-1 truncate text-xs">{image.file.name}</span>
          <Button variant="ghost" size="sm" aria-label="Remove photo" onClick={clearPicker}>
            <X className="size-4" />
          </Button>
        </div>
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

        {/* The types the API accepts. A file it would refuse should not reach the upload. */}
        <input
          ref={picker}
          type="file"
          accept=".jpg,.jpeg,.png,.gif,.heic,.webp"
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            setImage(file === undefined ? null : { file, preview: URL.createObjectURL(file) });
          }}
        />

        {!internal && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                aria-label="Attach a photo"
                disabled={!canReply}
                onClick={() => picker.current?.click()}
              >
                <Paperclip className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Attach a photo</TooltipContent>
          </Tooltip>
        )}

        <Button
          variant={internal ? 'primary' : 'outline'}
          size="sm"
          aria-pressed={internal}
          disabled={image !== null}
          title={image === null ? undefined : 'Remove the photo first — a note cannot carry one.'}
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
