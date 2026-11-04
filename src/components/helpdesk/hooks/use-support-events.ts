/**
 * The desk, live.
 *
 * ============================================================================================
 * THE SOCKET NUDGES; THE LIST RE-READS
 * ============================================================================================
 *
 * The payload carries an id, a reference and a team, and the client throws it away after
 * invalidating. A row has nine columns, three of them derived against the reader's own clock, so
 * a socket that patched rows in place would be a second renderer to keep in step with the first.
 * A missed event costs one stale row until the next read, never a wrong one.
 *
 * ============================================================================================
 * EVERY EVENT THE DESK ROOM SENDS, AND THE ENVELOPE IT SENDS THEM IN
 * ============================================================================================
 *
 * `desk:support` publishes six. Subscribing to two of them meant a colleague claiming, assigning,
 * pausing, resolving or reopening a case moved nothing on anybody else's screen until the queue's
 * own 30-second re-read came round — and nothing at all on an open conversation, which does not
 * re-read on a timer.
 *
 * The payload arrives WRAPPED: `SocketEmitter` sends `{ event, at, data }` and the fields are
 * under `data`. Reading `payload.reference` off the envelope gave `undefined` every time, so the
 * branch that refreshes the conversation on screen never ran once. `socket-message.ts` in the
 * backend explains why the nesting exists — the Laravel transport it replaces spread the payload
 * at the top level, where a field called `data` or `event` collided with the frame itself.
 *
 * ============================================================================================
 * AN INCOMING MESSAGE IS NOT ONE OF THE SIX
 * ============================================================================================
 *
 * `support.message` goes to the requester's own room and never to the desk — `live-chat.sockets.ts`
 * says so and means it: the desk is told about the QUEUE, not about one message. So a rider
 * replying into a conversation an agent is reading publishes nothing the desk can hear, and the
 * only thing that brings it onto the screen is `conversationQuery`'s re-read.
 */
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

import { env } from '@/config/env';
import { queryKeys } from '@/config/query-keys';
import { getSocket } from '@/realtime';

/** The desk room every admin socket joins on connect. Payloads carry nothing rider-identifying. */
const SUPPORT_EVENTS = [
  'support.conversation.opened',
  'support.conversation.claimed',
  'support.conversation.assigned',
  'support.conversation.asked-for-more',
  'support.conversation.resolved',
  'support.conversation.reopened',
] as const;

interface SupportEventPayload {
  conversation_id: number | null;
  reference: string | null;
  team_id: number | null;
  admin_id?: number | null;
  from_admin_id?: number | null;
  resolution?: string | null;
}

/** What every socket map in this backend sends: the frame, with the payload under `data`. */
interface SocketEnvelope<T> {
  event: string;
  at: string;
  data: T;
}

export function useSupportEvents(): void {
  const queryClient = useQueryClient();

  useEffect(() => {
    // `VITE_SOCKET_ENABLED=false` turns the desk back into a polling one. Tests run that way, so
    // a test never opens a connection to a real host; the 30-second re-read still keeps the queue
    // honest.
    if (!env.VITE_SOCKET_ENABLED) return;
    const socket = getSocket();

    const handle = (message: SocketEnvelope<SupportEventPayload>) => {
      const payload = message?.data;
      if (payload === undefined || payload === null) return;
      // Every tab, filter and page of the queue shares this prefix, so one nudge refreshes
      // whichever one happens to be on screen without the socket knowing which that is.
      void queryClient.invalidateQueries({ queryKey: queryKeys.support.conversationLists() });
      void queryClient.invalidateQueries({ queryKey: queryKeys.support.metrics() });
      if (payload.reference) {
        void queryClient.invalidateQueries({
          queryKey: queryKeys.support.conversation(payload.reference),
        });
      }
    };

    SUPPORT_EVENTS.forEach((event) => socket.on(event, handle));
    return () => {
      SUPPORT_EVENTS.forEach((event) => socket.off(event, handle));
    };
  }, [queryClient]);
}

/**
 * Whether the socket is connected, for the H4-d banner.
 *
 * It warns about INCOMING messages only. Sending is a POST and keeps working, and saying
 * "offline" here would stop an agent finishing a reply they could perfectly well have sent.
 */
export function useSocketConnected(): boolean {
  // With sockets off there is nothing that can drop, so nothing to warn about: the banner is
  // about INCOMING messages going missing, and polling is not missing them.
  const [connected, setConnected] = useState(() => (env.VITE_SOCKET_ENABLED ? getSocket().connected : true));

  useEffect(() => {
    if (!env.VITE_SOCKET_ENABLED) return;
    const socket = getSocket();
    const up = () => setConnected(true);
    const down = () => setConnected(false);
    socket.on('connect', up);
    socket.on('disconnect', down);
    return () => {
      socket.off('connect', up);
      socket.off('disconnect', down);
    };
  }, []);

  return connected;
}
