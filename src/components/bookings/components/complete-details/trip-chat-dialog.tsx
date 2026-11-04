// // src/components/bookings/components/complete-details/trip-chat-dialog.tsx
// import { Info, X } from 'lucide-react';
// import { useEffect, useRef } from 'react';

// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogTitle,
// } from '@/components/common/ui/dialog';
// import { cn } from '@/utils/cn';
// import { storageUrl } from '@/utils/storage-url';

// export interface ChatMessage {
//   id: number;
//   sender: 'rider' | 'driver';
//   text: string;
//   at: string; // ISO
//   status: 'Read' | 'Delivered' | 'Sent';
// }

// export interface ChatParticipant {
//   name: string;
//   image: string | null;
// }

// interface Props {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   rider: ChatParticipant;
//   driver: ChatParticipant;
//   messages: ChatMessage[];
// }

// /* ─────────────── Helpers ─────────────── */

// function initials(name: string): string {
//   return name
//     .split(/\s+/)
//     .slice(0, 2)
//     .map((w) => w[0]?.toUpperCase())
//     .join('');
// }

// function chatTime(iso: string): string {
//   const d = new Date(iso);
//   if (Number.isNaN(d.getTime())) return '--';
//   return d.toLocaleString('en-US', {
//     hour: '2-digit',
//     minute: '2-digit',
//     hour12: true,
//   });
// }

// /* ─────────────── Dialog ─────────────── */

// export function TripChatDialog({ open, onOpenChange, rider, driver, messages }: Props) {
//   const scrollRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     if (open && scrollRef.current) {
//       scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
//     }
//   }, [open, messages]);

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent
//         overlayClassName={cn(
//           'fixed left-[240px] right-0 top-[60px] z-40 h-[76px]',
//           'bg-black/20 backdrop-blur-sm',
//           '!bottom-auto',
//         )}
//         className={cn(
//           'fixed bottom-0 left-[240px] right-0 top-[136px] z-50',
//           'w-auto max-w-none translate-x-0 translate-y-0',
//           'flex flex-col p-0',
//           'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
//           'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
//         )}
//       >
//         <DialogTitle className="sr-only">Trip Chat</DialogTitle>
//         <DialogDescription className="sr-only">
//           Read-only conversation between the rider and the driver.
//         </DialogDescription>

//         {/* Close tab — above the panel, right-aligned */}
//         <DialogClose asChild>
//           <button
//             type="button"
//             aria-label="Close"
//             className={cn(
//               'absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]',
//               'flex items-center justify-center gap-1.5 rounded-t-[10px]',
//               'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white',
//               'transition-colors hover:bg-[#333]',
//             )}
//           >
//             <X className="size-5" />
//             Close
//           </button>
//         </DialogClose>

//         <div className="flex h-full flex-col overflow-hidden bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.15)]">
//           {/* ── Header ── */}
//           <div className="shrink-0 p-[20px]">
//             <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-4 px-10" >
//               {/* Rider — left */}
//               <div className="flex items-center gap-3.5">
//                 <Avatar participant={rider} />
//                 <div className="min-w-0">
//                   <p className="text-[16px] font-semibold text-[#1C1C1C]">{rider.name}</p>
//                   <span className="mt-0.5 inline-flex h-[20px] items-center rounded-[5px] bg-[#E5E5E5] px-3.5 text-[12px] font-medium text-[#1C1C1C]">
//                     Rider
//                   </span>
//                 </div>
//               </div>

//               {/* Title — center */}
//               <div className="text-center">
//                 <h2 className="text-[16px] font-bold text-[#1C1C1C]">Trip Chat</h2>
//                 <p className="mt-0.5 text-[14px] font-medium text-[#1C1C1C]">
//                   View messages exchanged between the rider and driver during this ride.
//                 </p>
//               </div>

//               {/* Driver — right */}
//               <div className="flex items-center justify-end gap-3.5">
//                 <div className="min-w-0 text-right">
//                 <p className="text-[16px] font-semibold text-[#1C1C1C]">{driver.name}</p>
//                  <span className="mt-0.5 inline-flex h-[20px] items-center rounded-[5px] bg-[#E5E5E5] px-3.5 text-[12px] font-medium text-[#1C1C1C]">
//                     Driver
//                   </span>
//                 </div>
//                 <Avatar participant={driver} />
//               </div>
//             </div>

//             {/* Info banner */}
//             <div className="mt-4 flex items-center gap-2.5 rounded-[10px] bg-[#E8F1FF] px-4 py-2.5">
//             <Info
//   className="size-[21px] shrink-0 text-[#3B82F6]"
//   strokeWidth={2.2}
//   fill="#3B82F6"
//   stroke="#FFFFFF"
// />
//               <p className="text-[16px] font-semibold text-[#3B82F6]">
//                 Read-only conversation - message cannot be sent the admin portal.
//               </p>
//             </div>
//           </div>

//           {/* ── Messages ── */}
//           <div ref={scrollRef} className="chat-scroll min-h-0 flex-1 overflow-y-auto px-8 py-5">
//             {messages.length === 0 ? (
//               <p className="py-10 text-center text-[12px] text-[#6B6B6B]">
//                 No messages on this trip.
//               </p>
//             ) : (
//               <ul className="space-y-2">
//                 {messages.map((m) => (
//                   <MessageRow
//                     key={m.id}
//                     message={m}
//                     participant={m.sender === 'rider' ? rider : driver}
//                   />
//                 ))}
//               </ul>
//             )}
//           </div>
//         </div>

//         <style>{`
//           .chat-scroll::-webkit-scrollbar { width: 6px; }
//           .chat-scroll::-webkit-scrollbar-track { background: transparent; }
//           .chat-scroll::-webkit-scrollbar-thumb {
//             background: #C9C9C9; border-radius: 4px;
//           }
//           .chat-scroll::-webkit-scrollbar-thumb:hover { background: #AFAFAF; }
//         `}</style>
//       </DialogContent>
//     </Dialog>
//   );
// }

// /* ─────────────── Avatar ─────────────── */

// function Avatar({ participant }: { participant: ChatParticipant }) {
//   const src = participant.image ? storageUrl(participant.image) : undefined;
//   return (
//     <div className="size-[50px] shrink-0 overflow-hidden rounded-full bg-[#E5E5E5]">
//       {src ? (
//         <img src={src} alt={participant.name} className="h-full w-full object-cover" />
//       ) : (
//         <div className="grid h-full place-items-center text-[14px] font-bold text-[#6B6B6B]">
//           {initials(participant.name)}
//         </div>
//       )}
//     </div>
//   );
// }

// /* ─────────────── Message row ─────────────── */

// function MessageRow({
//   message,
//   participant,
// }: {
//   message: ChatMessage;
//   participant: ChatParticipant;
// }) {
//   const isRider = message.sender === 'rider';
//   const src = participant.image ? storageUrl(participant.image) : undefined;

//   const avatar = (
//     <div className="size-[40px] shrink-0 overflow-hidden rounded-full bg-[#E5E5E5]">
//       {src ? (
//         <img src={src} alt="" className="h-full w-full object-cover" />
//       ) : (
//         <div className="grid h-full place-items-center text-[14px] font-bold text-[#6B6B6B]">
//           {initials(participant.name)}
//         </div>
//       )}
//     </div>
//   );

//   return (
//     <li className={cn('flex items-start gap-[15px]', isRider ? 'justify-start' : 'justify-end')}>
//       {isRider && avatar}

//       <div className={cn('flex max-w-[440px] flex-col', isRider ? 'items-start' : 'items-end')}>
//         <div className="rounded-[10px] bg-[#F7F7F7] px-[15px] py-[4px]">
//           <p className="text-[14px] leading-snug font-medium text-[#1C1C1C]">{message.text}</p>
//           <p className="mt-0.5 text-right text-[10px]  text-[#6B6B6B]">
//             {chatTime(message.at)}
//           </p>
//         </div>
//         <p className="mt-1 text-[12px] text-[#6B6B6B]">
//           {participant.name} • {isRider ? 'Rider' : 'Driver'} • {message.status}
//         </p>
//       </div>

//       {!isRider && avatar}
//     </li>
//   );
// }

// /* ─────────────── Sample messages (remove when backend endpoint arrives) ─────────────── */

// /**
//  * Demo messages for wiring the UI before a chat endpoint exists. Real messages come in via
//  * the `messages` prop; this constant exists only so the shell renders something visible.
//  * Delete once the API is live.
//  */
// // eslint-disable-next-line react-refresh/only-export-components
// export const SAMPLE_TRIP_MESSAGES: ChatMessage[] = [
//   {
//     id: 1,
//     sender: 'driver',
//     text: "Hi Brie, I'm outside the main entrance",
//     at: '2026-09-29T15:08:00.000Z',
//     status: 'Read',
//   },
//   {
//     id: 2,
//     sender: 'rider',
//     text: "I see the vehicle. I'm coming now.",
//     at: '2026-09-29T15:09:00.000Z',
//     status: 'Read',
//   },
//   {
//     id: 3,
//     sender: 'rider',
//     text: 'Please use the King Street entrance for drop-off.',
//     at: '2026-09-29T15:16:00.000Z',
//     status: 'Read',
//   },
//   {
//     id: 4,
//     sender: 'driver',
//     text: "Go it, I'll use the King Street entrance.",
//     at: '2026-09-29T15:17:00.000Z',
//     status: 'Read',
//   },
//   {
//     id: 5,
//     sender: 'driver',
//     text: "we're near your drop-off now.",
//     at: '2026-09-29T15:28:00.000Z',
//     status: 'Read',
//   },
//   { id: 6, sender: 'rider', text: 'Ok', at: '2026-09-29T15:29:00.000Z', status: 'Delivered' },
//   {
//     id: 7,
//     sender: 'rider',
//     text: 'Thank you.',
//     at: '2026-09-29T15:29:30.000Z',
//     status: 'Sent',
//   },
// ];

// src/components/bookings/components/complete-details/trip-chat-dialog.tsx
import { Info, X, Loader2 } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';

import { http, type ApiEnvelope } from '@/apis/client';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { cn } from '@/utils/cn';
import { storageUrl } from '@/utils/storage-url';

// ── UI Types ──
export interface ChatMessage {
  id: number;
  sender: 'rider' | 'driver';
  text: string;
  at: string; // ISO
  status: 'Read' | 'Delivered' | 'Sent';
}

export interface ChatParticipant {
  name: string;
  image: string | null;
}

// ── API Types (Swagger ke according) ──
interface BackendMessage {
  id: number;
  sender_type: 'rider' | 'driver';
  sender_id: number;
  body: string;
  sent_at: string;
  receipt: 'sent' | 'delivered' | 'read';
}

interface ChatApiResponse {
  booking_id: number;
  messages: BackendMessage[];
}

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  bookingId: number | null;
  rider: ChatParticipant;
  driver: ChatParticipant;
}

/* ─────────────── Helpers ─────────────── */

function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');
}

function chatTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '--';
  return d.toLocaleString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

// Swagger me 'receipt' field hai (sent/delivered/read), usko capitalize karke UI status banayenge
function formatStatus(receipt: string): 'Read' | 'Delivered' | 'Sent' {
  if (receipt === 'read') return 'Read';
  if (receipt === 'delivered') return 'Delivered';
  return 'Sent';
}

/* ─────────────── API Fetcher ─────────────── */

async function fetchRideMessages(bookingId: number, signal?: AbortSignal): Promise<ChatApiResponse> {
  const { data } = await http.get<ApiEnvelope<ChatApiResponse>>(
    `/admin/ride-bookings/${bookingId}/messages`,
    { signal }
  );
  return data.data; // Returns { booking_id, messages }
}

/* ─────────────── Dialog ─────────────── */

export function TripChatDialog({ open, onOpenChange, bookingId, rider, driver }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // API Call
  const { data: rawData, isLoading } = useQuery({
    queryKey: ['ride-messages', bookingId],
    queryFn: ({ signal }) => fetchRideMessages(bookingId!, signal),
    enabled: open && !!bookingId,
  });

  // rawData ab ek object hai { booking_id, messages }
  const messages: ChatMessage[] = (rawData?.messages || []).map((m) => ({
    id: m.id,
    sender: m.sender_type,
    text: m.body,          // API me 'body' hai
    at: m.sent_at,         // API me 'sent_at' hai
    status: formatStatus(m.receipt), // API me 'receipt' hai
  }));

  useEffect(() => {
    if (open && scrollRef.current && messages.length > 0) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [open, messages.length]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName={cn(
          'fixed left-[240px] right-0 top-[60px] z-40 h-[76px]',
          'bg-black/20 backdrop-blur-sm',
          '!bottom-auto',
        )}
        className={cn(
          'fixed bottom-0 left-[240px] right-0 top-[136px] z-50',
          'w-auto max-w-none translate-x-0 translate-y-0',
          'flex flex-col p-0',
          'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only">Trip Chat</DialogTitle>
        <DialogDescription className="sr-only">
          Read-only conversation between the rider and the driver.
        </DialogDescription>

        {/* Close tab — above the panel, right-aligned */}
        <DialogClose asChild>
          <button
            type="button"
            aria-label="Close"
            className={cn(
              'absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]',
              'flex items-center justify-center gap-1.5 rounded-t-[10px]',
              'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white',
              'transition-colors hover:bg-[#333]',
            )}
          >
            <X className="size-5" />
            Close
          </button>
        </DialogClose>

        <div className="flex h-full flex-col overflow-hidden bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.15)]">
          {/* ── Header ── */}
          <div className="shrink-0 p-[20px]">
            <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-4 px-10" >
              {/* Rider — left */}
              <div className="flex items-center gap-3.5">
                <Avatar participant={rider} />
                <div className="min-w-0">
                  <p className="text-[16px] font-semibold text-[#1C1C1C]">{rider.name}</p>
                  <span className="mt-0.5 inline-flex h-[20px] items-center rounded-[5px] bg-[#E5E5E5] px-3.5 text-[12px] font-medium text-[#1C1C1C]">
                    Rider
                  </span>
                </div>
              </div>

              {/* Title — center */}
              <div className="text-center">
                <h2 className="text-[16px] font-bold text-[#1C1C1C]">Trip Chat</h2>
                <p className="mt-0.5 text-[14px] font-medium text-[#1C1C1C]">
                  View messages exchanged between the rider and driver during this ride.
                </p>
              </div>

              {/* Driver — right */}
              <div className="flex items-center justify-end gap-3.5">
                <div className="min-w-0 text-right">
                <p className="text-[16px] font-semibold text-[#1C1C1C]">{driver.name}</p>
                 <span className="mt-0.5 inline-flex h-[20px] items-center rounded-[5px] bg-[#E5E5E5] px-3.5 text-[12px] font-medium text-[#1C1C1C]">
                    Driver
                  </span>
                </div>
                <Avatar participant={driver} />
              </div>
            </div>

            {/* Info banner */}
            <div className="mt-4 flex items-center gap-2.5 rounded-[10px] bg-[#E8F1FF] px-4 py-2.5">
            <Info
  className="size-[21px] shrink-0 text-[#3B82F6]"
  strokeWidth={2.2}
  fill="#3B82F6"
  stroke="#FFFFFF"
/>
              <p className="text-[16px] font-semibold text-[#3B82F6]">
                Read-only conversation - message cannot be sent the admin portal.
              </p>
            </div>
          </div>

          {/* ── Messages ── */}
          <div ref={scrollRef} className="chat-scroll min-h-0 flex-1 overflow-y-auto px-8 py-5">
            {isLoading ? (
              <div className="flex h-full items-center justify-center">
                <Loader2 className="size-6 animate-spin text-[#6B6B6B]" />
              </div>
            ) : messages.length === 0 ? (
              <p className="py-10 text-center text-[12px] text-[#6B6B6B]">
                No messages on this trip.
              </p>
            ) : (
              <ul className="space-y-2">
                {messages.map((m) => (
                  <MessageRow
                    key={m.id}
                    message={m}
                    participant={m.sender === 'rider' ? rider : driver}
                  />
                ))}
              </ul>
            )}
          </div>
        </div>

        <style>{`
          .chat-scroll::-webkit-scrollbar { width: 6px; }
          .chat-scroll::-webkit-scrollbar-track { background: transparent; }
          .chat-scroll::-webkit-scrollbar-thumb {
            background: #C9C9C9; border-radius: 4px;
          }
          .chat-scroll::-webkit-scrollbar-thumb:hover { background: #AFAFAF; }
        `}</style>
      </DialogContent>
    </Dialog>
  );
}

/* ─────────────── Avatar ─────────────── */

function Avatar({ participant }: { participant: ChatParticipant }) {
  const src = participant.image ? storageUrl(participant.image) : undefined;
  return (
    <div className="size-[50px] shrink-0 overflow-hidden rounded-full bg-[#E5E5E5]">
      {src ? (
        <img src={src} alt={participant.name} className="h-full w-full object-cover" />
      ) : (
        <div className="grid h-full place-items-center text-[14px] font-bold text-[#6B6B6B]">
          {initials(participant.name)}
        </div>
      )}
    </div>
  );
}

/* ─────────────── Message row ─────────────── */

function MessageRow({
  message,
  participant,
}: {
  message: ChatMessage;
  participant: ChatParticipant;
}) {
  const isRider = message.sender === 'rider';
  const src = participant.image ? storageUrl(participant.image) : undefined;

  const avatar = (
    <div className="size-[40px] shrink-0 overflow-hidden rounded-full bg-[#E5E5E5]">
      {src ? (
        <img src={src} alt="" className="h-full w-full object-cover" />
      ) : (
        <div className="grid h-full place-items-center text-[14px] font-bold text-[#6B6B6B]">
          {initials(participant.name)}
        </div>
      )}
    </div>
  );

  return (
    <li className={cn('flex items-start gap-[15px]', isRider ? 'justify-start' : 'justify-end')}>
      {isRider && avatar}

      <div className={cn('flex max-w-[440px] flex-col', isRider ? 'items-start' : 'items-end')}>
        <div className="rounded-[10px] bg-[#F7F7F7] px-[15px] py-[4px]">
          <p className="text-[14px] leading-snug font-medium text-[#1C1C1C]">{message.text}</p>
          <p className="mt-0.5 text-right text-[10px]  text-[#6B6B6B]">
            {chatTime(message.at)}
          </p>
        </div>
        <p className="mt-1 text-[12px] text-[#6B6B6B]">
          {participant.name} • {isRider ? 'Rider' : 'Driver'} • {message.status}
        </p>
      </div>

      {!isRider && avatar}
    </li>
  );
}