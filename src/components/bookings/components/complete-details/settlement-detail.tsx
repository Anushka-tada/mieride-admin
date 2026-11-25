
// src/components/bookings/components/complete-details/settlement-detail.tsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Check, Download } from 'lucide-react';
import { useState } from 'react';
import { generatePath, useNavigate, useParams } from 'react-router';

import { getErrorMessage } from '@/apis/client';
import { ErrorState } from '@/components/common/feedback/error-state';
import { NotFound } from '@/components/common/feedback/not-found';
import { Button } from '@/components/common/ui/button';
import { Input } from '@/components/common/ui/input';
import { Skeleton } from '@/components/common/ui/skeleton';
import { paths } from '@/config/paths';
import { queryKeys } from '@/config/query-keys';
import type { Route, Settlement } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';
import {  formatInstantTime } from '@/utils/date-time';
import { storageUrl } from '@/utils/storage-url';
import { UpdateDriverPayoutDialog } from './update-driver-payout-dialog';
import { TripChatDialog } from './trip-chat-dialog'; 


import sourceIcon from '@/assets/icons/green_location.svg';
import destinationIcon from '@/assets/icons/red_location.svg';
import tripTime from '@/assets/icons/tripTime.svg';
import adjustment from '@/assets/icons/adjusment.svg';
// import schedulePickup from '@/assets/icons/schedulePickup.svg';
import actualCompletion from '@/assets/icons/actualCompletion.svg';
import rideTotal from '@/assets/icons/rideTotal.svg';
import driverPay from '@/assets/icons/driverPay.svg';
import netCollection from '@/assets/icons/netCollection.svg';
import carFillWhite from '@/assets/icons/carFillWhite.svg';
import redLocation from '@/assets/icons/red_location.svg';
import redFlag from '@/assets/icons/redFlag.svg';
import messages from '@/assets/icons/messages.svg';
import dropoff from '@/assets/icons/dropoff.svg';
import pickedUp from '@/assets/icons/pickedUp.svg';
import driverArrived from '@/assets/icons/driverArrived.svg';
import { DriverLevelBadge } from '@/components/common/ui/driver-level-badge';

import {
  completeRoute,
  settlementQuery,
  type SettleBody,
} from '../../apis/ride-routes.api';
import { ReceiptDialog } from '../../receipt-dialog';
import { bookingLabel, twoDigits } from '../../utils/route-labels';


function parseRawDateTime(isoStr: string | null | undefined) {
  if (!isoStr) return { date: '--', time: '--' };
  const [datePart, timePart] = isoStr.split('T');
  if (!datePart || !timePart) return { date: isoStr, time: '--' };
  
  const [ month, day] = datePart.split('-');
  const [hourStr, minuteStr] = timePart.split(':');
  
  let hours = Number(hourStr);
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthName = months[Number(month) - 1];
  
  return {
    date: `${Number(day)} ${monthName}`, // "5 Oct" (Year removed, leading zero removed)
    time: `${hours.toString().padStart(2, '0')}:${minuteStr} ${ampm}` // "03:00 PM" (Padding added)
  };
}

function getRideTypeColor(rideType: string | null | undefined) {
  const type = rideType?.toLowerCase() || '';
  if (type.includes('personal saver')) return '#00A431';
  if (type.includes('personal express')) return '#3B82F6';
  if (type.includes('premium')) return '#8B57ED';
  return '#1C1C1C'; 
}

/** "25.50" → 2550, so column totals cannot drift. */
const cents = (amount: string): number => Math.round(Number(amount) * 100);
const money = (value: number): string => `$${(value / 100).toFixed(2)}`;

/**
 * Complete Ride Details: the rider charges, the driver's payout and the settlement.
 * Serves TWO states — enroute (editable, settles) and completed (read-only, reports).
 */
export function SettlementDetail() {
  const { routeId } = useParams();
  const id = Number(routeId);

  const settlement = useQuery({ ...settlementQuery(id), enabled: Number.isInteger(id) && id > 0 });

  if (!Number.isInteger(id) || id <= 0)   return <NotFound />;
  if (settlement.isPending) return <Skeleton className="my-6 h-[40rem] w-full" />;
  if (settlement.isError) {
    return (
      <div className="py-10">
        <ErrorState
          title="Couldn't load this settlement"
          error={settlement.error}
          onRetry={() => void settlement.refetch()}
        />
      </div>
    );
  }

  return (
    <SettlementView
      key={`${settlement.data.route.id}-${settlement.data.route.state}`}
      id={id}
      data={settlement.data}
    />
  );
}

/* ─────────────── View ─────────────── */

function SettlementView({ id, data }: { id: number; data: Settlement }) {

  const [chatBookingId, setChatBookingId] = useState<number | null>(null);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { route } = data;

   const isPersonal = route.ride_type?.toLowerCase().includes('personal') ?? false;
  const firstBookingId = route.stops?.[0]?.booking_id;
  const displayBookingId = firstBookingId ? `BID-${String(firstBookingId).padStart(5, '0')}` : route.group_id;

  const [pay, setPay] = useState(route.driver_pay ?? '');
  const [waiting, setWaiting] = useState(route.waiting_charge);
  const [bonus, setBonus] = useState(route.driver_bonus);
  const [hst, setHst] = useState(route.driver_hst);
  const [adjusting, setAdjusting] = useState(false);
  const [receipt, setReceipt] = useState(false);

  const settle = useMutation({
    mutationFn: (body: SettleBody) => completeRoute(id, body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all }),
  });

  const done = route.state === 'completed';
  const finalToDriver =
    cents(pay || '0') + cents(waiting || '0') + cents(bonus || '0') + cents(hst || '0');

    const formatRideType = (rideType: string) =>
  rideType.replace(/\bMie\s*/gi, '').trim();

  return (
    <div className="space-y-5">
      {/* Header + Complete button */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[20px] font-bold text-[#1C1C1C]">Complete Ride Details</h1>
          <p className="text-[14px] font-medium text-[#1C1C1C]">
            Review the trip, rider charges, driver payout and final settlement.
          </p>
        </div>
        {!done && (
          <Button
            variant="outline"
            disabled={settle.isPending || pay.trim() === ''}
            onClick={() =>
              settle.mutate({
                driver_pay: pay.trim(),
                waiting_charge: waiting.trim() || '0.00',
                driver_bonus: bonus.trim() || '0.00',
                driver_hst: hst.trim() || '0.00',
              })
            }
            className="h-[30px] w-[130px] rounded-[7px] border border-[#00A431] bg-[#E2FFEB] px-6 text-center text-[12px] font-semibold text-[#00A431] hover:bg-[#E6F9EC]"
          >
            {settle.isPending ? 'Settling…' : 'Complete'}
          </Button>
        )}
      </div>

      {/* Lime summary banner */}
     <RouteSummaryBanner 
  route={route} 
  isPersonal={isPersonal} 
  displayId={displayBookingId} 
/>

      {/* Rider Booking Breakdown */}
      <section>
        <h2 className="mb-3 text-[16px] font-semibold text-[#1C1C1C]">Rider Booking Breakdown</h2>
        <div className="overflow-x-auto">
                  <table className="w-full min-w-[1050px] table-fixed border-separate border-spacing-0 text-left text-[11px]">
            <colgroup>
              {!isPersonal && <col className="w-[50px]" />}
              <col className="w-[100px]" />
              {!isPersonal && <col className="w-[90px]" />}
              <col className="w-[140px]" />
              <col className="w-[140px]" />
              <col className="w-[70px]" />
              {!isPersonal && <col className="w-[70px]" />}
              {!isPersonal && <col className="w-[90px]" />}
              {!isPersonal && <col className="w-[120px]" />}
              <col className="w-[70px]" />
              <col className="w-[70px]" />
              <col className="w-[90px]" />
              <col className="w-[90px]" />
            </colgroup>
            <thead>
              <tr>
                {!isPersonal && <th className={TABLE_HEAD}>Sr.No</th>}
                <th className={TABLE_HEAD}>Rider Details</th>
                {!isPersonal && <th className={TABLE_HEAD}>Booking ID</th>}
                <th className={TABLE_HEAD}>Source</th>
                <th className={TABLE_HEAD}>Destination</th>
                <th className={TABLE_HEAD}>Base Fare</th>
                {!isPersonal && <th className={TABLE_HEAD}>Passengers</th>}
                {!isPersonal && <th className={TABLE_HEAD}>Ride Category</th>}
                {!isPersonal && <th className={TABLE_HEAD}>Ride Type</th>}
                <th className={TABLE_HEAD}>HST</th>
                <th className={TABLE_HEAD}>Total</th>
                <th className={TABLE_HEAD}>Drop-off time</th>
                <th className={TABLE_HEAD}>Paid Via</th>
              </tr>
            </thead>
            <tbody>
              {data.bookings.map((booking, i) => (
                <tr key={booking.booking_id} className="bg-white">
                  {!isPersonal && <td className={cn(TABLE_CELL, 'text-center font-medium text-[12px]')}>{i + 1}.</td>}
                  <td className={cn(TABLE_CELL, 'text-center')}>{booking.rider}</td>
                 {!isPersonal && (
                    <td className={cn(TABLE_CELL, 'text-center')}>
                      {bookingLabel(booking.booking_id)}
                    </td>
                  )}
                  <td className={TABLE_CELL}>
                    <div className="flex text-center justify-center">
                      <span
                        className="max-w-[120px] text-[10px] leading-snug text-[#1C1C1C]"
                        title={booking.source}
                      >
                        {booking.source}
                      </span>
                    </div>
                  </td>
                  <td className={TABLE_CELL}>
                    <div className="flex text-center justify-center">
                      <span
                        className="max-w-[120px] text-[10px] leading-snug text-[#1C1C1C]"
                        title={booking.destination}
                      >
                        {booking.destination}
                      </span>
                    </div>
                  </td>
                  <td className={cn(TABLE_CELL, 'text-center')}>${booking.base_fare}</td>
                  {!isPersonal && <td className={cn(TABLE_CELL, 'text-center')}>{twoDigits(booking.passengers)}</td>}
                  {!isPersonal && <td className={cn(TABLE_CELL, 'text-center')}>{booking.category}</td>}
                  {!isPersonal && (
                    <td className={cn(TABLE_CELL, 'text-center')}>
                      <span
                        className="inline-block whitespace-nowrap rounded-[5px] px-2.5 py-1 text-[10px] font-medium leading-[14px]"
                        style={{
                          backgroundColor: booking.accent ?? '#F7F7F7',
                          color: booking.ride_type.includes('Saver') ? '#FFB500' : 
                                 booking.ride_type.includes('Premium') ? '#8B57ED' : 
                                 booking.ride_type.includes('Personal Express') ? '#3B82F6' : 
                                 booking.ride_type.includes('Personal Saver') ? '#00A431' : '#1C1C1C'
                        }}
                      >
                       {formatRideType(booking.ride_type)}
                      </span>
                    </td>
                  )}
                  <td className={cn(TABLE_CELL, 'text-center font-semibold')}>${booking.hst}</td>
                  <td className={cn(TABLE_CELL, 'text-center font-semibold')}>${booking.total}</td>
                  <td className={cn(TABLE_CELL, 'text-center')}>
                    {booking.dropoff_time ? parseRawDateTime(booking.dropoff_time).time : '--'}
                  </td>
                  <td className={cn(TABLE_CELL, 'text-center')}>{booking.paid_via ?? '--'}</td>
                </tr>
              ))}
              {!isPersonal && (
              <tr className="bg-[#1C1C1C] text-white">
                <td className={cn(TOTAL_CELL, 'text-left font-bold')} colSpan={isPersonal ? 3 : 5}>
                  Total
                </td>
                <td className={cn(TOTAL_CELL, 'text-center')}>${data.rider_base}</td>
                {!isPersonal && (
                  <td className={cn(TOTAL_CELL, 'text-center')}>
                    {twoDigits(data.bookings.reduce((sum, b) => sum + b.passengers, 0))}
                  </td>
                )}
                {!isPersonal && <td className={TOTAL_CELL} colSpan={2} />}
                <td className={cn(TOTAL_CELL, 'text-center')}>${data.rider_hst}</td>
                <td className={cn(TOTAL_CELL, 'text-center')}>${data.rider_total}</td>
                <td className={TOTAL_CELL} colSpan={2} />
              </tr>
               )}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3-column: Stats · Driver · Settlement */}
      <div className="grid gap-5 xl:grid-cols-[1.7fr_1fr_1.3fr]">
        {/* Stat cards — 2 × 3 */}
        <div className="grid grid-cols-2 gap-[15px]">
          <StatCard
            value={`$${data.rider_total}`}
            label="Rider Total"
            icon={<img src={rideTotal} alt="" />}
            tone="purple"
          />
          <StatCard
            value={route.driver_pay === null ? '--' : `$${route.driver_pay}`}
            label="Driver Pay"
            icon={<img src={driverPay} alt="" />}
            tone="green"
          />
          <StatCard
            value={`$${data.net_collection}`}
            label="Net Collection (Admin)"
            icon={<img src={netCollection} alt="" />}
            tone="blue"
          />
          <StatCard
            value={`$${route.adjustment}`}
            label="Adjustment"
            icon={<img src={adjustment} alt="" />}
            tone="amber"
          />
        <StatCard
  value={(() => {
    const latest = data.bookings.reduce<string | null>(
      (latest, b) => b.dropoff_time && (latest === null || b.dropoff_time > latest) ? b.dropoff_time : latest,
      null,
    );
    if (!latest) return '--';
    const parsed = parseRawDateTime(latest);
    return `${parsed.date} | ${parsed.time}`;
  })()}
  label="Actual Completion"
  icon={<img src={actualCompletion} alt="" />}
  tone="red"
/>
        <StatCard
  value={(() => {
    const latest = data.bookings.reduce<string | null>(
      (latest, b) => b.dropoff_time && (latest === null || b.dropoff_time > latest) ? b.dropoff_time : latest,
      null,
    );
    if (!latest) return '--';
    const parsed = parseRawDateTime(latest);
    return `${parsed.date}, ${parsed.time}`;
  })()}
  label="Actual Completion"
            icon={<img src={actualCompletion} alt="" />}
            tone="red"
          />
        </div>

        {/* Driver card */}
        <DriverInfoCard route={route} />

        {/* Settlement Summary */}
        <section>
          <h2 className="mb-2 mb-[10px] text-[16px] font-semibold text-[#1C1C1C]">
            Settlement Summary
          </h2>
          <table className="w-full border-separate border-spacing-0 text-left text-[12px]">
            <thead>
              <tr>
                <th className="bg-[#E5E5E5] px-3 py-[6px] text-center text-[12px] font-semibold text-[#1C1C1C]">
                  Description
                </th>
                <th className="bg-[#E5E5E5] px-3 py-[6px] text-center text-[12px] font-semibold text-[#1C1C1C]">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              <SummaryRow label="Total Amount Collected" value={`$${data.rider_total}`} />
              <SummaryRow
                label="Driver Share"
                value={done ? `$${route.driver_pay ?? '0.00'}` : undefined}
                editable={!done}
                input={pay}
                onInput={setPay}
              />
              <SummaryRow
                label="Waiting Charge"
                value={done ? `$${route.waiting_charge}` : undefined}
                editable={!done}
                input={waiting}
                onInput={setWaiting}
              />
              <SummaryRow
                label="Bonus / Compensation"
                value={done ? `$${route.driver_bonus}` : undefined}
                editable={!done}
                input={bonus}
                onInput={setBonus}
              />
              <SummaryRow
                label="Driver HST"
                value={done ? `$${route.driver_hst}` : undefined}
                editable={!done}
                input={hst}
                onInput={setHst}
              />

              {/* Lime — Final Paid To Driver */}
              <tr>
                <td className="border-b border-b-[5px] border-b-[#FFFFFF] bg-[#D0FF13] px-3 py-[3px] text-left text-[12px] font-medium text-[#1C1C1C]">
                  Final Paid To Driver
                </td>
                <td className="border-b border-b-[5px] border-b-[#FFFFFF] bg-[#D0FF13] px-3 py-[3px] text-right text-[14px] font-semibold text-[#1C1C1C]">
                  {money(finalToDriver)}
                </td>
              </tr>

              {/* Black — Net Collection */}
              <tr>
                <td className="bg-[#1C1C1C] px-3 py-[3px] text-left text-[12px] font-medium text-white">
                  Net Collection (Admin)
                </td>
                <td className="bg-[#1C1C1C] px-3 py-[3px] text-right text-[14px] font-semibold text-white">
                  ${data.net_collection}
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>

    <StopTimeline route={route} onOpenChat={(bookingId) => setChatBookingId(bookingId)} />


      {settle.isError && (
        <p className="rounded-md bg-[#FFEAE8] px-3 py-2 text-[11px] font-medium text-[#DD4132]">
          {getErrorMessage(settle.error)}
        </p>
      )}

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E5E5] pt-4">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() =>
              void navigate(generatePath(paths.bookingsTab, { tab: done ? 'completed' : 'enroute' }))
            }
            className="h-[50px] rounded-[10px] border border-[#1C1C1C] bg-white px-7 text-[16px] font-semibold text-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#F7F7F7]"
          >
            <ArrowLeft className="size-4" />
            Back
          </Button>
          {done && (
            <Button
              onClick={() => setAdjusting(true)}
              className="h-[50px] rounded-[10px] bg-[#1C1C1C] px-5 text-[16px] font-semibold text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#333]"
            >
              Post-Ride Adjustment
            </Button>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
          disabled
            onClick={() => setReceipt(true)}
            className="h-[50px] w-[180px] rounded-[10px] bg-[#1C1C1C] px-5 text-[16px] font-semibold text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#333]"
          >
            <Download className="size-5" />
            Admin Receipt
          </Button>
          <Button
          disabled
            onClick={() => setReceipt(true)}
            className="h-[50px] w-[180px] rounded-[10px] bg-[#1C1C1C] px-5 text-[16px] font-semibold text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#333]"
          >
            <Download className="size-5" />
            Driver Receipt
          </Button>
        </div>
      </div>

    <UpdateDriverPayoutDialog
  routeId={id}
  open={adjusting}
  onOpenChange={setAdjusting}
  driverPay={route.driver_pay}
  netCollection={data.net_collection}
/>

      {/* Trip Chat — opens as a bottom sheet, wired to sample messages for now */}
       <TripChatDialog
        open={chatBookingId !== null}
        onOpenChange={(open) => !open && setChatBookingId(null)}
        bookingId={chatBookingId}
        rider={{
          name: data.bookings.find((b) => b.booking_id === chatBookingId)?.rider ?? 'Rider',
          image: null,
        }}
        driver={{
          name: route.driver?.name ?? 'Driver',
          image: route.driver?.image ?? null,
        }}
      />

      <ReceiptDialog scope="route" id={id} open={receipt} onOpenChange={setReceipt} />
    </div>
  );
}

/* ─────────────── Lime summary banner ─────────────── */

function RouteSummaryBanner({ route, isPersonal, displayId }: { route: Route; isPersonal: boolean; displayId: string | null }) {
  return (
    <div className="flex h-[80px] items-stretch bg-[#D0FF13] p-[10px]">
      {/* Left dark square */}
      <div className="flex h-[60px] min-w-[150px] shrink-0 flex-col justify-center bg-[#1C1C1C] px-4 text-white">
        <span className="text-[12px] text-white/70">{isPersonal ? 'Booking ID' : 'Group ID'}</span>
        <span className="text-[16px] font-semibold leading-tight">{displayId}</span>
      </div>

      <div className="flex flex-1 items-stretch">
        {/* Route */}
        <div className="relative flex flex-1 items-center justify-center gap-6">
          <div className="flex items-center gap-2.5">
            <img src={sourceIcon} alt="" className="size-[16px]" />
            <div>
              <div className="text-[12px] font-medium text-[#6B6B6B]">Source</div>
              <div className="text-[16px] font-bold text-[#1C1C1C]">{route.from_city}</div>
            </div>
          </div>
          <span className="text-[22px] text-[#1C1C1C]">→</span>
          <div className="flex items-center gap-2.5">
            <img src={destinationIcon} alt="" className="size-[16px]" />
            <div>
              <div className="text-[12px] font-medium text-[#6B6B6B]">Destination</div>
              <div className="text-[16px] font-bold text-[#1C1C1C]">{route.to_city}</div>
            </div>
          </div>
          <span aria-hidden className="absolute right-0 top-[2px] bottom-[2px] w-px bg-[#6B6B6B]/50" />
        </div>

        {/* Trip Estimate */}
        <div className="relative flex items-center justify-center gap-2 px-10">
          <img src={tripTime} alt="" />
          <div>
            <div className="text-[12px] font-medium text-[#6B6B6B]">Trip Estimate</div>
            <div className="text-[16px] font-bold text-[#1C1C1C]">
              {route.route_minutes ?? '--'} min | {route.distance_km ?? '--'} km
            </div>
          </div>
          <span aria-hidden className="absolute right-0 top-[2px] bottom-[2px] w-px bg-[#6B6B6B]/50" />
        </div>

        {/* Badges (Dynamic based on Personal/Sharing) */}
        <div className="flex items-center justify-center gap-2 pl-5">
          {isPersonal ? (
            <>
              <span className="rounded-[7px] border border-[#1C1C1C] bg-white px-6 py-[5px] text-[12px] font-medium text-[#1C1C1C]">
                {route.seats ?? '--'} Seater
              </span>
              <span className="rounded-[7px] border border-[#1C1C1C] bg-white px-6 py-[5px] text-[12px] font-medium text-[#1C1C1C]">
                {route.category ?? '--'}
              </span>
              <span
                className="rounded-[7px] border bg-white px-6 py-[5px] text-[12px] font-medium"
                style={{
                  borderColor: getRideTypeColor(route.ride_type),
                  color: getRideTypeColor(route.ride_type),
                }}
              >
                {route.ride_type ?? '--'}
              </span>
            </>
          ) : (
            <>
              <span className="rounded-[7px] border border-[#6B6B6B] bg-[#EFFF9F] px-6 py-[5px] text-[12px] font-medium text-[#1C1C1C]">
                {route.category ?? '--'}
              </span>
              <span className="rounded-[7px] border border-[#6B6B6B] bg-[#EFFF9F] px-6 py-[5px] text-[12px] font-medium text-[#1C1C1C]">
                {route.ride_type ?? '--'}
              </span>
              {route.passengers !== null && (
                <span className="rounded-[7px] border border-[#6B6B6B] bg-[#EFFF9F] px-6 py-[5px] text-[12px] font-medium text-[#1C1C1C]">
                  {twoDigits(route.passengers)} Passengers
                </span>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────── Driver card ─────────────── */

function DriverInfoCard({ route }: { route: Route }) {
  const driver = route.driver;
  if (!driver) return null;

  const initials = driver.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  const vehicle = driver.vehicle_name
    ? `${driver.vehicle_name}${driver.vehicle_colour ? ` (${driver.vehicle_colour})` : ''}`
    : '--';

  const metaParts: string[] = [];
  if (driver.routes_completed === 0) metaParts.push('New', '1st Ride');
  else metaParts.push(`${driver.routes_completed} Rides`);
  if (driver.acceptance_rate !== null) metaParts.push(`${driver.acceptance_rate}% AR`);

  return (
    <div className="rounded-[15px] border border-[#E5E5E5] bg-white p-5">
      <div className="flex items-start gap-[8px]">
        <div className="size-[65px] shrink-0 overflow-hidden rounded-[10px] bg-[#E5E5E5]">
          {driver.image ? (
            // <img src={driver.image} alt={driver.name} className="h-full w-full object-cover" />
            <img  src={storageUrl(driver.image)}/>
          ) : (
            <div className="grid h-full place-items-center text-[20px] font-bold text-[#6B6B6B]">
              {initials}
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
                       <span className="inline-block rounded-[5px] bg-[#353535] px-[17px] py-[6px] text-[10px] font-medium text-white">
                         ID: {driver.unique_id}
                       </span>
                       <DriverLevelBadge level={driver.level} />
                     </div>
          <p className="mt-1 text-[16px] font-bold leading-tight text-[#1C1C1C]">{driver.name}</p>
          <p className="text-[12px] font-medium text-[#1C1C1C]">{metaParts.join(' · ')}</p>
        </div>
      </div>

      <div className="mt-5 flex h-[35px] w-[160px] items-center justify-center gap-[6px] rounded-[5px] bg-[#1C1C1C] px-3 py-2 text-white">
        <img src={carFillWhite} alt="" />
        <span className="text-[16px] font-bold">{driver.vehicle_no ?? '--'}</span>
      </div>
      <p className="mt-2 text-[14px] font-semibold text-[#1C1C1C]">{vehicle}</p>
    </div>
  );
}

/* ─────────────── Stat card ─────────────── */

const STAT_TONE: Record<string, { bg: string; fg: string }> = {
  purple: { bg: 'bg-[#FAF5FF]', fg: 'text-[#A855F7]' },
  green: { bg: 'bg-[#E2FFEB]', fg: 'text-[#00A431]' },
  blue: { bg: 'bg-[#EFF6FF]', fg: 'text-[#3B82F6]' },
  amber: { bg: 'bg-[#FBF4E1]', fg: 'text-[#FFB500]' },
  red: { bg: 'bg-[#FFECEB]', fg: 'text-[#DD4132]' },
  skyblue: { bg: 'bg-[#E5FCFF]', fg: 'text-[#65C6E9]' },
};

function StatCard({
  value,
  label,
  icon,
  tone,
}: {
  value: string;
  label: string;
  icon: React.ReactNode;
  tone: keyof typeof STAT_TONE;
}) {
  const t = STAT_TONE[tone];

  return (
    <div className="flex h-[80px] w-[250px] items-center justify-between gap-3 rounded-[10px] border-[0.5px] border-[#E5E5E5] bg-white px-[15px]">
      <div className="min-w-0">
        <div className="truncate text-[20px] font-bold leading-tight text-[#1C1C1C]">{value}</div>
        <div className="mt-0.5 text-[14px] font-medium leading-tight text-[#1C1C1C]">{label}</div>
      </div>
      <span
        className={cn(
          `grid size-[40px] shrink-0 place-items-center rounded-[10px] border ${t?.bg} ${t?.fg}`,
        )}
        style={{ borderColor: 'currentColor' }}
      >
        {icon}
      </span>
    </div>
  );
}

/* ─────────────── Timeline ─────────────── */

function StopTimeline({ route, onOpenChat }: { route: Route; onOpenChat: (bookingId: number) => void }) {
  const ordered = [
    ...route.stops
      .filter((s) => s.kind === 'pickup')
      .sort((a, b) => (a.position ?? 0) - (b.position ?? 0)), 
    ...route.stops
      .filter((s) => s.kind === 'dropoff')
      .sort((a, b) => (a.position ?? 0) - (b.position ?? 0)), 
  ];
  if (ordered.length === 0) return null;

  const dropoffs = ordered.filter((s) => s.kind === 'dropoff');

  const COL = 176;
  const CIRCLE = 34;

  return (
    <section className="overflow-x-auto rounded-[15px] border border-[#E5E5E5] bg-white px-5 py-5">
    <ol className="relative flex w-full min-w-max items-start justify-between">
        {/* Continuous lime line behind the circles */}
       <span
  aria-hidden
  className="pointer-events-none absolute top-[calc(34px/2-2px)] h-[6px] bg-[#D0FF13]"
  style={{ left: COL / 2, right: CIRCLE / 2 }}
/>

        {ordered.map((stop) => {
          const done = stop.completed_at !== null;
          const last = stop.kind === 'dropoff' && stop === dropoffs[dropoffs.length - 1];
          const isPickup = stop.kind === 'pickup';

          return (
            <li
              key={stop.id}
              className="relative flex shrink-0 flex-col items-center"
              style={{ width: `${COL}px` }}
            >
              <span
                className={cn(
                  'relative z-10 grid size-[34px] shrink-0 place-items-center rounded-full border-[3px] bg-white',
                  done
                    ? isPickup
                      ? 'border-[#D0FF13]'
                      : 'border-[#D0FF13]'
                    : 'border-[#E5E5E5]',
                )}
              >
                <div
                  className={cn(
                    'flex size-[20px] items-center justify-center rounded-full',
                    done
                      ? isPickup
                        ? 'border-[#D0FF13] bg-[#00A431] text-white'
                        : 'border-[#D0FF13] text-white'
                      : 'border-[#E5E5E5] bg-white text-[#9B9B9B]',
                  )}
                >
                  {done && isPickup ? (
                    <Check className="size-[13px]" strokeWidth={3} />
                  ) : (
                    <img src={redLocation} alt="" />
                  )}
                </div>
              </span>

              {/* Card with upward pointer triangle */}
              <div className="relative mt-[14px] w-[calc(100%-25px)] rounded-[10px] border border-[#E5E5E5] bg-white px-2 py-2">
                <span
                  aria-hidden
                  className="absolute left-1/2 top-[-8px] size-[14px] -translate-x-1/2 rotate-45 border-l border-t border-[#E5E5E5] bg-white"
                />

                <p
                  className="relative text-[12px] font-semibold leading-snug text-[#1C1C1C]"
                  title={stop.address}
                >
                  {stop.address}
                </p>
                <div className="mt-2 space-y-1">
                  {isPickup && (
                    <TimeChip
                      tone="bg-[#E8F1FF] text-[#3B82F6]"
                      label="Driver arrived"
                      at={stop.arrived_at}
                    />
                  )}
                  <TimeChip
                    tone={isPickup ? 'bg-[#E2FFEB] text-[#00A431]' : 'bg-[#F7F7F7] text-[#DD4132]'}
                    label={isPickup ? 'Picked up' : last ? 'Final Drop-off' : 'Drop-off'}
                    at={stop.completed_at}
                  />
                </div>
              </div>

              {/* Trip Chat — pickups only */}
              {isPickup && (
                <button
                  type="button"
               onClick={() => onOpenChat(stop.booking_id)}
                  className="mt-2 inline-flex h-[30px] w-[calc(100%-24px)] items-center justify-center gap-1.5 rounded-[7px] bg-[#D0FF13] text-[12px] font-semibold text-[#1C1C1C] shadow-[1.5px_1.5px_7.5px_0px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#C4E80E]"
                >
                  <img src={messages} className="brightness-0" alt="" />
                  Trip Chat
                </button>
              )}
            </li>
          );
        })}

        {/* Final flag circle */}
        <li
        className="relative flex shrink-0 flex-col items-center"
          style={{ width: `${CIRCLE}px` }}
        >
          <span
            className={cn(
              'relative z-10 grid size-[34px] place-items-center rounded-full border-[3px]',
              route.all_delivered
                ? 'border-[#D0FF13] bg-white'
                : 'border-[#E5E5E5] bg-white',
            )}
          >
            <img src={redFlag} className="size-[15px]" alt="" />
          </span>
        </li>
      </ol>
    </section>
  );
}

function TimeChip({ tone, label, at }: { tone: string; label: string; at: string | null }) {
  const icon =
    label === 'Driver arrived' ? driverArrived : label === 'Picked up' ? pickedUp : dropoff;

  return (
    <div
      className={cn(
        'flex items-center gap-1.5 rounded-[6px] px-2 py-[2px] text-[10px] font-semibold',
        tone,
      )}
    >
      <img src={icon} className="size-[14px] shrink-0" alt="" />
      <div className="min-w-0">
        <p className="truncate text-[10px] font-medium">{label}</p>
        <span className="ml-auto text-[10px] font-semibold text-[#1C1C1C]">
          {formatInstantTime(at) ?? '--'}
        </span>
      </div>
    </div>
  );
}

/* ─────────────── Summary row ─────────────── */

function SummaryRow({
  label,
  value,
  editable = false,
  input,
  onInput,
}: {
  label: string;
  value?: string;
  editable?: boolean;
  input?: string;
  onInput?: (value: string) => void;
}) {
  return (
    <tr className="border-b border-dashed border-[#E5E5E5] bg-white">
      <td className="border-b border-b-[#E5E5E5] border-dashed px-3 py-[5px] text-center text-[12px] text-[#1C1C1C]">
        {label}
      </td>
      <td className="border-b border-b-[#E5E5E5] border-dashed px-3 py-[5px] text-center text-[14px] font-semibold text-[#1C1C1C]">
        <div className="border-l border-l-[#E5E5E5]">
          {editable ? (
            <Input
              inputMode="decimal"
              className="mx-auto h-7 w-20 text-center text-[12px]"
              placeholder="0.00"
              value={input ?? ''}
              onChange={(e) => onInput?.(e.target.value)}
            />
          ) : (
            value
          )}
        </div>
      </td>
    </tr>
  );
}



/* ─────────────── Table chrome helpers ─────────────── */

const TABLE_HEAD =
  'bg-[#E5E5E5] px-3 py-[8px] text-center text-[10px] font-semibold text-[#1C1C1C] whitespace-nowrap first:rounded-l-[6px] last:rounded-r-[6px]';

const TABLE_CELL =
  'h-[35px] border-t-[5px] border-t-[#F9FAF4] border-b border-b-[#E5E5E5] bg-white px-3 align-middle text-[10px] font-medium text-[#1C1C1C]';

const TOTAL_CELL =
  'h-[30px] border-t-[5px] border-t-[#F9FAF4] px-3 align-middle text-[10px] font-semibold';