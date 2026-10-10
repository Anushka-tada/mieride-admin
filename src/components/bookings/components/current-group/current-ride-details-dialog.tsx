// src/components/bookings/current-group/components/current-ride-details-dialog.tsx
import { X,  Copy, ArrowRight, Clock } from 'lucide-react';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import { cn } from '@/utils/cn';
import { formatWallClock } from '@/utils/date-time';
import { storageUrl } from '@/utils/storage-url';
import type { GroupBooking } from '@/types/current-group.types';
import userBg from "@/assets/icons/user-bg.png"
import balance from "@/assets/icons/balance.svg"
import genderMale from "@/assets/icons/gender-male.svg"
import call from "@/assets/icons/call.svg"
import mail from "@/assets/icons/mail.svg"
import { useState , useEffect } from 'react';
import { CallDialog, type CallStatus } from '@/components/common/ui/call-dialog';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  booking?: GroupBooking | null;
}

const SCROLL_HIDDEN =
  '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';
const BODY_BORDER = 'border-r border-[#6B6B6B] border-t border-t-[#6B6B6B]';

export function CurrentRideDetailsDialog({ open, onOpenChange, booking }: Props) {

   const [callStatus, setCallStatus] = useState<CallStatus>('idle');

    useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!open) setCallStatus('idle');
  }, [open]);

  const rider = booking?.user_details;
  const riderName =
    booking?.username ||
    [rider?.first_name, rider?.last_name].filter(Boolean).join(' ') ||
    '--';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName={cn(
          'fixed left-[240px] right-0 top-[62px] z-40 h-[74px]',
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
        <DialogTitle className="sr-only">Ride Details</DialogTitle>
        <DialogDescription className="sr-only">
          Details, profile and history of the selected ride.
        </DialogDescription>

        <DialogClose asChild>
          <button
            type="button"
            aria-label="Close"
            className={cn(
              'absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]',
              'flex items-center justify-center gap-1.5 rounded-t-[10px]',
              'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white',
            )}
          >
            <X className="size-5" />
            Close
          </button>
        </DialogClose>

        <div className="grid h-full grid-cols-3 overflow-hidden bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.15)]">
          <CurrentRideDetailsColumn booking={booking} />
        <ProfileColumn
            booking={booking}
            callStatus={callStatus}
            onCall={() => setCallStatus('calling')}
          />
          <RideHistoryColumn />
        </div>
          <CallDialog
          open={callStatus !== 'idle'}
          status={callStatus}
          riderName={riderName}
          riderImage={rider?.image ? storageUrl(rider.image) : null}
          onEnd={() => setCallStatus('idle')}
        />
      </DialogContent>
    </Dialog>
  );
}

function CurrentRideDetailsColumn({ booking }: { booking?: GroupBooking | null }) {
  const schedule = formatWallClock(booking?.booking_date, booking?.booking_time);
  const scheduleLabel = booking?.time_choice === 'dropoffat' ? 'Drop-off at' : 'Pickup at';

  const rows: { label: string; value: string }[] = [
    { label: 'Pickup Address', value: booking?.source ?? '--' },
    { label: 'Drop-off Address', value: booking?.destination ?? '--' },
    {
      label: 'Ride Scheduled For',
      value: schedule ? `${scheduleLabel} ${schedule}` : '--',
    },
    { label: 'Group Status', value: '3/3 Riders Joined' },
    { label: 'Ride Category', value: booking?.category_details?.name ?? '--' },
    {
      label: 'Ride Type',
      value: booking?.trip_guarantee ? 'MIE Sharing Assured' : 'MIE Sharing Saver',
    },
    { label: 'Passenger', value: String(booking?.number_of_people ?? '0').padStart(2, '0') },
    { label: 'Ride Booked At', value: '01 Jun 2026(05:40 PM)' },
    { label: 'Amount', value: '$38.00' },
    { label: 'Payment Status', value: 'Paid' },
    { label: 'Payment Method', value: 'Apple Pay' },
  ];

  return (
    <section className="flex h-full min-h-0 flex-col">
      <h2 className="shrink-0 px-5 py-3 text-center text-[20px] font-semibold text-[#1C1C1C]  ">
        Current Ride Details
      </h2>

      <div
        className={cn(
          'min-h-0 flex-1 overflow-y-auto p-[25px]',
          SCROLL_HIDDEN,
          BODY_BORDER,
        )}
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3  bg-[#F7F7F7] h-[50px]">
            <div>
              <p className="text-[12px] font-medium text-[#1C1C1C]">Group ID</p>
              <p className="text-[14px] font-semibold text-[#1C1C1C]">
                GR-{String(booking?.group_id ?? '').padStart(5, '0')}
              </p>
            </div>
            <div className="bg-[#1C1C1C] w-[90px] h-[40px] text-center flex flex-col items-center justify-center gap-1">
              <p className="text-[10px] text-white/80 leading-3">Booking ID</p>
              <p className="text-[12px] font-semibold text-white leading-3">
                {booking?.custom_booking_id ?? '--'}
              </p>
            </div>
          </div>

          <div>
            {rows.map((row) => (
              <div
                key={row.label}
              className="flex items-start justify-between gap-4 border-b border-dashed border-[#E5E5E5] py-[7px] last:border-b-0"
              >
                <span className="text-[12px] text-[#000000] font-light">{row.label}</span>
                <span className="max-w-[60%] text-right text-[14px] font-semibold text-[#000000]">
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2.5 rounded-[6px] bg-[#F5F5F5] px-4 h-[40px]">
            <span className="text-[14px] font-light text-[#1C1C1C]">AI Confidence</span>
            <AIConfidencePill confidence={booking?.ai_confidence ?? null} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProfileColumn({ booking ,callStatus, onCall }: { booking?: GroupBooking | null;  callStatus: CallStatus;
  onCall: () => void; }) {
  const rider = booking?.user_details;
  const name =
    booking?.username ||
    [rider?.first_name, rider?.last_name].filter(Boolean).join(' ') ||
    '--';
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('');

  const handleCopy = (text: string) => {
    void navigator.clipboard.writeText(text).catch(() => undefined);
  };

  return (
    <section className="flex h-full min-h-0 flex-col">
      <h2 className="shrink-0 px-5 py-3 text-center text-[20px] font-semibold text-[#1C1C1C]">
        Profile
      </h2>

      <div
        className={cn(
          'min-h-0 flex-1 overflow-y-auto p-[25px]',
          SCROLL_HIDDEN,
          BODY_BORDER,
        )}
      >
        <div className="space-y-4">
          <div className="flex flex-col items-center ">
            <Avatar className="size-[120px] shadow-[2.14px_2.14px_8.57px_0px_rgba(0,0,0,0.2)] mb-[10px]">
              <AvatarImage src={storageUrl(rider?.image)} alt={name} />
              <AvatarFallback>{initials || '--'}</AvatarFallback>
            </Avatar>
            <p className="text-[25px] font-bold text-[#1C1C1C]">{name}</p>
            <span className="rounded-full bg-[#F7F7F7] px-3 py-1 text-[12px] font-medium text-[#1C1C1C]">
              ID : {booking?.unique_id ?? rider?.unique_id ?? '--'}
            </span>
          </div>

          <div className=" pt-4">
            <div className="flex items-center gap-2.5 py-3 border-b border-b-[#E5E5E5] border-b-[0.5px]">
              {/* <User className="size-4 text-[#1C1C1C]"/> */}
              <img src={genderMale}/>
              <span className="text-[14px] font-semibold text-[#1C1C1C]">Male</span>
            </div>

            <div className="flex items-center justify-between gap-2.5 py-3 border-b border-b-[#E5E5E5] border-b-[0.5px]">
             <div className="flex items-center gap-2.5 ">
               {/* <Phone className="size-4 shrink-0 text-[#1C1C1C]" /> */}
               <img src={call}/>
              <span className=" text-[14px] font-semibold text-[#1C1C1C]">+1 (416) 555-0199</span>
              <button
                type="button"
                aria-label="Copy phone"
                onClick={() => handleCopy('+14165550199')}
                className="text-[#6B6B6B] hover:text-[#1C1C1C] "
              >
              <Copy className="size-4.5" strokeWidth={1.5} />
              </button>
             </div>
            {callStatus === 'idle' ? (
  <button
    type="button"
    onClick={onCall}
    className="flex justify-self-end items-center rounded-[15px] bg-[#D0FF13] px-7 h-[30px] text-[12px] font-semibold text-[#1C1C1C] hover:bg-[#E5E5E5]"
  >
    Call
  </button>
) : (
  <span className="flex justify-self-end items-center rounded-[15px] bg-[#E5E5E5] px-5 h-[30px] text-[12px] font-medium text-[#1C1C1C]">
    In Progress
  </span>
)}
            </div>

            <div className="flex items-center gap-2.5 py-3 border-b border-b-[#E5E5E5] border-b-[0.5px]">
            <img src={mail}></img>
              <span className=" truncate text-[14px] font-semibold text-[#1C1C1C]">
                johndoe123@gmail.com
              </span>
              <button
                type="button"
                aria-label="Copy email"
                onClick={() => handleCopy('johndoe123@gmail.com')}
                className="text-[#6B6B6B] hover:text-[#1C1C1C]"
              >
               <Copy className="size-4.5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex items-center gap-2.5 py-3 border-b border-b-[#E5E5E5] border-b-[0.5px]">
            <img src={balance}/>
              <span className="text-[14px]  text-[#1C1C1C]">
                Balance : <span className="font-semibold">$125.00</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2  p-3">
            <StatBox label="Total Rides" value="115" />
            <StatBox label="Completed" value="100" />
            <StatBox label="Cancelled" value="15" />
          </div>

          <p className="text-center text-[14px] text-[#6B6B6B]">
            Completed Last Ride : <span className='text-[#1C1C1E] font-semibold'>27 Sep 2026(06:00 AM)</span>
          </p>

          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D0FF13] py-3 text-[16px] font-semibold text-[#1C1C1C] hover:bg-[#D0FF13]"
          >
            View Profile <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)] px-2 py-2">
      <p className="text-[14px] text-[#1C1C1C] border-b pb-2  border-b-[#E5E5E5] border-b-[0.3px]">{label}</p>
      <p className="text-[25px] font-bold text-[#1C1C1C]">{value}</p>
    </div>
  );
}

interface HistoryItem {
  id: string;
  source: string;
  sourceAddr: string;
  dest: string;
  destAddr: string;
  pickupAt: string;
  passengers: string;
  amountLabel: string;
  amount: string;
  status: 'Completed' | 'Cancelled' | 'Refunded';
}

function RideHistoryColumn() {
  const history: HistoryItem[] = [
    {
      id: 'BID0001',
      source: 'Brampton',
      sourceAddr: '9 Iguana Trail...',
      dest: 'Bolton',
      destAddr: '12258 Coleraine Dr...',
      pickupAt: '10 Sep 2026(04:30 PM)',
      passengers: '03',
      amountLabel: 'Fare Amount',
      amount: '$22.00',
      status: 'Completed',
    },
    {
      id: 'BID0001',
      source: 'Brampton',
      sourceAddr: '9 Iguana Trail...',
      dest: 'Bolton',
      destAddr: '12258 Coleraine Dr...',
      pickupAt: '10 Sep 2026(04:30 PM)',
      passengers: '03',
      amountLabel: 'Fare Amount',
      amount: '$22.00',
      status: 'Cancelled',
    },
    {
      id: 'BID0001',
      source: 'Brampton',
      sourceAddr: '9 Iguana Trail...',
      dest: 'Bolton',
      destAddr: '12258 Coleraine Dr...',
      pickupAt: '10 Sep 2026(04:30 PM)',
      passengers: '03',
      amountLabel: 'Refund Amount',
      amount: '$19.00',
      status: 'Refunded',
    },
    {
      id: 'BID0001',
      source: 'Brampton',
      sourceAddr: '9 Iguana Trail...',
      dest: 'Bolton',
      destAddr: '12258 Coleraine Dr...',
      pickupAt: '10 Sep 2026(04:30 PM)',
      passengers: '03',
      amountLabel: 'Fare Amount',
      amount: '$22.00',
      status: 'Completed',
    },
  ];

  return (
    <section className="flex h-full min-h-0 flex-col">
      <h2 className="shrink-0 px-5 py-3 text-center text-[20px] font-semibold text-[#1C1C1C]">
        Ride History
      </h2>
      <div
        className={cn(
          'min-h-0 flex-1 space-y-[12px] overflow-y-auto p-[25px] border-t border-t-[#6B6B6B]',
          SCROLL_HIDDEN,
        )}
      >
        {history.length === 0 ? (
          <RideHistoryEmpty />
        ) : (
          <div className="space-y-[12px]">
            {history.map((item, i) => (
              <RideHistoryCard key={i} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function RideHistoryCard({ item }: { item: HistoryItem }) {
  const statusStyles: Record<HistoryItem['status'], string> = {
    Completed: 'bg-[#E2FFEB] text-[#00A431]',
    Cancelled: 'bg-[#FFEAE8] text-[#DD4132]',
    Refunded: 'bg-[#F7F7F7] text-[#1C1C1C]',
  };

  return (
    <div className="rounded-[15px] border border-[#E5E5E5] border-[0.5px] bg-white px-[14px] py-[12px]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-semibold leading-[18px] text-[#1C1C1C]">
            {item.source}
          </p>
          <p className="truncate text-[12px] font-light leading-[16px] text-[#1C1C1C]">
            {item.sourceAddr}
          </p>
        </div>
        <ArrowRight
          className="mt-[3px] size-[18px] shrink-0 text-[#1C1C1C]"
          strokeWidth={1.5}
        />
        <div className="min-w-0 flex-1 text-right">
          <p className="text-[14px] font-semibold leading-[18px] text-[#1C1C1C]">
            {item.dest}
          </p>
          <p className="truncate text-[12px] font-light leading-[16px] text-[#1C1C1C]">
            {item.destAddr}
          </p>
        </div>
      </div>

      <div className="mt-[8px] flex items-center justify-between gap-2 border-b border-[#F0F0F0] pb-[8px]">
        <span className="text-[12px]  text-[#6B6B6B]">
          Pickup At: {item.pickupAt}
        </span>
        <span className="flex items-center gap-[3px] rounded-[4px] bg-[#E5E5E5] px-[6px]  text-[12px] font-semibold text-[#1C1C1C]">
         <img src={userBg}></img> {item.passengers}
        </span>
      </div>

      <div className="mt-[10px] grid grid-cols-3 gap-2.5 items-end">
        <div className="min-w-0 text-center">
          <p className="text-[10px] font-light leading-[14px] text-[#1C1C1C] mb-0.5">
            Booking ID
          </p>
          <p className="text-[12px] font-bold leading-[16px] text-[#1C1C1C]">
            {item.id}
          </p>
        </div>
        <div className="min-w-0 text-center">
          <p className="text-[10px] font-light leading-[14px] text-[#1C1C1C] mb-0.5">
            {item.amountLabel}
          </p>
          <p className="text-[12px] font-bold leading-[16px] text-[#1C1C1C]">
            {item.amount}
          </p>
        </div>
        <div className="flex justify-center items-center">
          <span
            className={cn(
              'rounded-[6px]  h-[30px] text-[12px] font-medium leading-none w-full flex justify-center items-center',
              statusStyles[item.status],
            )}
          >
            {item.status}
          </span>
        </div>
      </div>
    </div>
  );
}

function RideHistoryEmpty() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <Clock className="size-[37px] text-[#1C1C1C]" strokeWidth={1.5} />
      <p className="text-[20px] font-medium text-[#1C1C1C]">No previous rides yet.</p>
    </div>
  );
}

function AIConfidencePill({ confidence }: { confidence: string | null }) {
  if (!confidence) return <span className="text-[10px] text-[#6B6B6B] w-[60px]">--</span>;

  const styles: Record<string, string> = {
    high: 'bg-[#00A431] text-white',
    moderate: 'bg-[#FFB500] text-white',
    low: 'bg-[#DD4132] text-white',
  };
  const cls = styles[confidence] ?? 'bg-gray-100 text-gray-700';

  return (
    <span
      className={cn(
        'inline-block rounded-[5px] px-4.5 py-[3px] text-[10px] font-semibold capitalize',
        cls,
      )}
    >
      {confidence}
    </span>
  );
}