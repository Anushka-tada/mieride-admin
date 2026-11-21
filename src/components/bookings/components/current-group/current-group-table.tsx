/* eslint-disable @typescript-eslint/no-explicit-any */


// // src/components/bookings/components/current-group/current-group-table.tsx
// import { MoveRight, X } from 'lucide-react';

// import { Button } from '@/components/common/ui/button';
// import { Skeleton } from '@/components/common/ui/skeleton';
// import { cn } from '@/utils/cn';
// import { formatWallClock } from '@/utils/date-time';
// import type { BookingGroup, GroupBooking } from '@/types/current-group.types';
// import location from '@/assets/icons/green_location.svg';
// import redLocation from '@/assets/icons/red_location.svg';
// import propertyView from '@/assets/icons/property-view.svg';
// import neonLocation from '@/assets/icons/neon_location.svg';
// import confirmgroup from '@/assets/icons/confirm-group.svg';
// import cancelCircle from '@/assets/icons/cancel-circle.svg'
// import { useState } from 'react';
// import { CurrentRideDetailsDialog } from './current-ride-details-dialog';

// import { RouteSetupDialog } from './route-setup-dialog';
// import { useMutation, useQueryClient } from '@tanstack/react-query'; 
// import { toast } from 'sonner';

// import {
//   Dialog,
//    DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogTitle,
// } from '@/components/common/ui/dialog';

// import {
//   Tooltip,
//   TooltipContent,
//   TooltipProvider,
//   TooltipTrigger,
// } from '@radix-ui/react-tooltip';

// import { cancelRideBooking, confirmRideGroup } from './api/booking-groups.api';
// import { CopyTooltip } from '@/components/common/ui/copy-tooltip';
// export interface NumberedGroup {
//   srNo: number;
//   bookings: BookingGroup;
// }

// interface CurrentGroupTableProps {
//   groups: NumberedGroup[];
//   isStale?: boolean;
// }

// const HEAD = 'bg-muted px-2 font-semibold whitespace-nowrap text-center text-[12px]';
// const CELL = 'px-2 py-2 align-middle text-[12px] font-medium';

// export function CurrentGroupTable({ groups, isStale = false }: CurrentGroupTableProps) {
//   const [selectedBooking, setSelectedBooking] = useState<GroupBooking | null>(null);
//   const [dialogOpen, setDialogOpen] = useState(false);

//   const handleViewDetails = (booking: GroupBooking) => {
//     setSelectedBooking(booking);
//     setDialogOpen(true);
//   };

 
//   const [routeOpen, setRouteOpen] = useState(false);

//   const handleViewRoute = (booking: GroupBooking) => {
//     setSelectedBooking(booking);
//     setRouteOpen(true);
//   };


   

//   const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
//   const [bookingToCancel, setBookingToCancel] = useState<GroupBooking | null>(null);

//     const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
//   const [bookingToConfirm, setBookingToConfirm] = useState<GroupBooking | null>(null);

//   const queryClient = useQueryClient();

//   const cancelMutation = useMutation({
//     mutationFn: (id: number) =>
//       cancelRideBooking(id, {
//         // refund_outcome: 'null',
//         // refund_destination: 'wallet',
//         // cancellation_fee: '0.00',
//         reason: 'Admin cancelled booking',
//         cancelled_by: 'admin',
//       }),
//     onSuccess: () => {
//       toast.success('Booking cancelled successfully');
//       queryClient.invalidateQueries({ queryKey: ['booking-groups'] }); 
//       setCancelDialogOpen(false);
//       setBookingToCancel(null);
//     },
//     // eslint-disable-next-line @typescript-eslint/no-explicit-any
//     onError: (error: any) => {
//       toast.error(error?.response?.data?.error?.message || 'Failed to cancel booking');
//     },
//   });

//   const confirmMutation = useMutation({
//     mutationFn: (bookingId: number) => confirmRideGroup(bookingId),
//     onSuccess: () => {
//       toast.success('Group confirmed successfully');
//       queryClient.invalidateQueries({ queryKey: ['booking-groups'] }); 
//       setConfirmDialogOpen(false);
//       setBookingToConfirm(null);
//     },
//     // eslint-disable-next-line @typescript-eslint/no-explicit-any
//     onError: (error: any) => {
//       toast.error(error?.response?.data?.error?.message || 'Failed to confirm group');
//     },
//   });

//   const handleCancelClick = (booking: GroupBooking) => {
//     setBookingToCancel(booking);
//     console.log(bookingToCancel)
//     setCancelDialogOpen(true);
//   };

 
//   const handleConfirmClick = (booking: GroupBooking) => {
//     setBookingToConfirm(booking);
//     setConfirmDialogOpen(true);
//   };

//   return (
//      <TooltipProvider delayDuration={200}>
//     <div className="relative overflow-x-auto">
//       <table
//         className={cn(
//           'w-full min-w-[1100px] table-fixed border-separate border-spacing-0 text-left text-xs transition-opacity',
//           isStale && 'opacity-60',
//         )}
//       >
//         <colgroup>
//           <col className="w-14" />
//           <col className="w-30" />
//           <col className="w-39" />
//           <col className="w-39" />
//           <col className="w-24" />
//           <col className="w-32" />
//           <col className="w-35" />
//           <col className="w-24" />
//           <col className="w-28" />
//           <col className="w-49" />
//         </colgroup>
//         <thead className="h-10 text-sm">
//           <tr>
//             <th scope="col" className={cn(HEAD, 'rounded-l-[10px]')}>
//               Sr no.
//             </th>
//             <th scope="col" className={HEAD}>
//             Ride Reference
//             </th>
          
//             <th scope="col" colSpan={2} className={HEAD}>
//               <span className="inline-flex items-center justify-center gap-2">
//                 Source <MoveRight aria-label="to" className="size-4" /> Destination
//               </span>
//             </th>
//             <th scope="col" className={HEAD}>
//               Category
//             </th>
//             <th scope="col" className={HEAD}>
//               Ride Type
//             </th>
//             <th scope="col" className={HEAD}>
//               Ride Schedule
//             </th>
//             <th scope="col" className={HEAD}>
//               Passengers
//             </th>
//             <th scope="col" className={HEAD}>
//               AI Confidence
//             </th>
//             <th scope="col" className={cn(HEAD, '')}>
//               Action
//             </th>
            
//           </tr>
//         </thead>
//         {groups.map(({ srNo, bookings }) => (
//           <tbody key={bookings[0]?.group_id ?? srNo}>
//             {bookings.map((booking, index) => (
//               <BookingRow
//                 key={booking.id}
//                 booking={booking}
//                 group={index === 0 ? { srNo, size: bookings.length } : undefined}
//                 onViewDetails={handleViewDetails}
//                   onViewRoute={handleViewRoute} 
//                    onCancelClick={handleCancelClick}
//                     onConfirmClick={handleConfirmClick}
//               />
//             ))}
//           </tbody>
//         ))}
//       </table>

//       <CurrentRideDetailsDialog open={dialogOpen} onOpenChange={setDialogOpen} booking={selectedBooking} />

//         <RouteSetupDialog
//         open={routeOpen}
//         onOpenChange={setRouteOpen}
//         booking={selectedBooking}
//       />

       
//           {/* ─── Cancel Ride Dialog ─── */}
//            <Dialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
//         <DialogContent
//           overlayClassName="bg-black/50"
//           className={cn(
         
//             '!fixed !right-0 !left-auto !top-1/2 !-translate-y-1/2 !translate-x-0',
//             'w-[450px] max-w-none min-h-[350px] z-50',
//             'flex flex-col p-0 gap-0 bg-white border-0',
//             'rounded-l-[30px] rounded-r-none',
//             'shadow-[0_0_30px_rgba(0,0,0,0.25)]',
//             'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
//             'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]'
//           )}
//         >
//           {/* Left side Close Tab */}
//           <DialogClose asChild>
//             <button
//               type="button"
//               aria-label="Close"
//               className="absolute -left-[35px] top-[115px] z-[60] h-[120px] w-[35px] flex flex-col items-center justify-center gap-2 rounded-l-[10px] bg-[#1C1C1C] text-white transition-colors hover:bg-[#333]"
//             >
//               <span className="rotate-180 text-[12px] font-medium [writing-mode:vertical-rl]">
//                 Close
//               </span>
//               <X className="size-4" />
//             </button>
//           </DialogClose>

//           <div className="flex flex-col px-5 pt-6 pb-5 h-full">
//             <DialogTitle className="text-[20px] font-bold text-[#1C1C1C]">
//               Cancel This Ride?
//             </DialogTitle>
            
//             <div className="mt-[52px] flex justify-center mb-8">
//               <div className="flex size-[60px] items-center justify-center rounded-[14px] bg-[#DD4132] shadow-[0_4px_14px_rgba(0,0,0,0.1)]">
//                 <img src={cancelCircle} className="size-10 object-contain" alt="Cancel" />
//               </div>
//             </div>

//             <DialogDescription className="text-[14px] font-medium text-[#1C1C1C] leading-[1.5] mb-[90px]">
//               This will cancel the ride and may trigger rider refunds or driver compensation.
//             </DialogDescription>

//             <div className="flex w-full gap-2.5 mt-auto">
//                            <Button
//                 type="button"
//                 variant="outline"
//                 onClick={() => {
//                   if (bookingToCancel) {
//                     cancelMutation.mutate(bookingToCancel.id); 
//                   }
//                 }}
//                 className="h-[50px] flex-1 rounded-[10px] border border-[#1C1C1C] text-[15px] font-semibold text-[#1C1C1C] hover:bg-gray-50"
//                 disabled={cancelMutation.isPending}
//               >
//                 {cancelMutation.isPending ? 'Cancelling...' : 'Cancel Ride'} 
//               </Button>
//               <Button
//                 type="button"
//                 onClick={() => setCancelDialogOpen(false)}
//                 className="h-[50px] flex-1 rounded-[10px] bg-[#1C1C1C] text-[15px] font-semibold text-white hover:bg-[#333]"
//                 disabled={cancelMutation.isPending}
//               >
//                 Keep Ride
//               </Button>
//             </div>
//           </div>
//         </DialogContent>
//       </Dialog>

//       {/* ─── Move to Manual / Confirm Group Dialog ─── */}
//            <Dialog open={confirmDialogOpen} onOpenChange={setConfirmDialogOpen}>
//         <DialogContent
//           overlayClassName="bg-black/50"
//           className={cn(
           
//             '!fixed !right-0 !left-auto !top-1/2 !-translate-y-1/2 !translate-x-0',
//             'w-[450px] max-w-none min-h-[350px] z-50',
//             'flex flex-col p-0 gap-0 bg-white border-0',
//             'rounded-l-[30px] rounded-r-none',
//             'shadow-[0_0_30px_rgba(0,0,0,0.25)]',
//             'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
//             'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]'
//           )}
//         >
//           {/* Left side Close Tab */}
//           <DialogClose asChild>
//             <button
//               type="button"
//               aria-label="Close"
//               className="absolute -left-[35px] top-[115px] z-[60] h-[120px] w-[35px] flex flex-col items-center justify-center gap-2 rounded-l-[10px] bg-[#1C1C1C] text-white transition-colors hover:bg-[#333]"
//             >
//               <span className="rotate-180 text-[12px] font-medium [writing-mode:vertical-rl]">
//                 Close
//               </span>
//               <X className="size-4" />
//             </button>
//           </DialogClose>

//           <div className="flex flex-col px-5 pt-6 pb-5 h-full">
//             <DialogTitle className="text-[20px] font-bold text-[#1C1C1C]">
//               Move Ride to Manual?
//             </DialogTitle>
            
//             <div className="mt-[46px] flex justify-center mb-8">
//               <div className="flex size-[60px] items-center justify-center rounded-[14px] bg-[#00A431] shadow-[0_4px_14px_rgba(0,0,0,0.1)]">
//                 <img src={confirmgroup} className="size-10 object-contain" alt="Move to Manual" />
//               </div>
//             </div>

//             <DialogDescription className="text-[16px] font-medium text-[#1C1C1C] leading-[1.5] mb-[90px]">
//               Automatic assignment will stop, and an admin will need to select a driver.
//             </DialogDescription>

//             <div className="flex w-full gap-2.5 mt-auto">
//               <Button
//                 type="button"
//                 variant="outline"
//                 onClick={() => {
//                   if (bookingToConfirm) confirmMutation.mutate(bookingToConfirm.id);
//                 }}
//                 className="h-[50px] flex-1 rounded-[10px] border border-[#1C1C1C] text-[15px] font-semibold text-[#1C1C1C] hover:bg-gray-50"
//                 disabled={confirmMutation.isPending}
//               >
//                 {confirmMutation.isPending ? 'Moving...' : 'Move to Manual'}
//               </Button>
//               <Button
//                 type="button"
//                 onClick={() => setConfirmDialogOpen(false)}
//                 className="h-[50px] flex-1 rounded-[10px] bg-[#1C1C1C] text-[15px] font-semibold text-white hover:bg-[#333]"
//                 disabled={confirmMutation.isPending}
//               >
//                 Keep Automatic
//               </Button>
//             </div>
//           </div>
//         </DialogContent>
//       </Dialog>
//     </div>
//     </TooltipProvider>
//   );
// }

// /**
//  * Text color per ride type. The backend sends only the CHIP BACKGROUND (`accent`);
//  * the design pairs each with its own text tone — dark on lime, orange on cream,
//  * etc. Falling back to dark keeps any unmapped type readable.
//  */
// const RIDE_TYPE_TEXT_COLOR: Record<string, string> = {
//   'Sharing Assured': '#1C1C1C',   // dark on lime
//   'Sharing Saver': '#FFB500',     // orange on cream
//   'Mie Sharing Assured': '#1C1C1C',
//   'Mie Sharing Saver': '#FFB500',
//   Premium: '#8B57ED',             // purple
//   'Personal Express': '#3B82F6',  // blue
//   'Personal Saver': '#00A431', 
//   'Mie Personal Express': '#3B82F6',  // blue
//   'Mie Personal Saver': '#00A431',   // green
// };

// /** Falls back to dark ink for a ride type we have not mapped. */
// function rideTypeTextColor(rideType: string | null | undefined): string {
//   return RIDE_TYPE_TEXT_COLOR[rideType ?? ''] ?? '#1C1C1C';
// }

// function BookingRow({
//   booking,
//   group,
//   onViewDetails,
//   onViewRoute,
//   onCancelClick, 
//   onConfirmClick,
// }: {
//   booking: GroupBooking;
//   group?: { srNo: number; size: number };
//   onViewDetails: (booking: GroupBooking) => void;
//   onViewRoute: (booking: GroupBooking) => void;
//   onCancelClick: (booking: GroupBooking) => void;
//   onConfirmClick: (booking: GroupBooking) => void; 
// }) {
//   const cell = cn(CELL, 'bg-surface', group && 'border-t-[5px] border-background');
//   const schedule = formatWallClock(booking.booking_date, booking.booking_time);

//    const rideTypeName = (booking.ride_type || '').toLowerCase();
//   const isPrivate = rideTypeName.includes('personal') || rideTypeName.includes('premium');

//   const displayId = isPrivate 
//     ? (booking.custom_booking_id ?? `${booking.id}`) 
//     : (booking.group_id ? String(booking.group_id) : '--');
    
//   const labelText = isPrivate ? 'Booking ID' : 'Group ID';

//   return (
//     <tr>
//       {group && (
//         <td rowSpan={group.size} className={cn(cell, 'text-center font-medium')}>
//           {group.srNo}.
//         </td>
//       )}
      
//       {/* Ride Reference Column */}
//       {group && (
//         <td rowSpan={group.size} className={cn(cell, 'text-center pl-6 align-middle')}>
//           <div className="flex flex-col items-center justify-center ">
//             <span className="text-[12px] font-medium text-[#1C1C1C]">
//               {labelText}
//             </span>
//             <CopyTooltip value={displayId}>
//               <span className="mt-0.5 text-[12px] font-medium text-[#1C1C1C] cursor-pointer transition-colors">
//                 {displayId}
//               </span>
//             </CopyTooltip>
//           </div>
//         </td>
//       )}

//       <td className={cell}>
//         <div className="flex items-center gap-[5px]">
//           {' '}
//           <img src={location} className="size-4.5" alt="" /> {booking.source}
//         </div>{' '}
//       </td>
//       <td className={cell}>
//         <div className="flex items-center gap-[5px]">
//           {' '}
//           <img src={redLocation} className="size-4.5" alt="" /> {booking.destination}
//         </div>
//       </td>
//       <td className={cn(cell, 'text-center')}>{booking.category_details?.name ?? '--'}</td>
      
//       <td className={cn(cell, 'text-center')}>
//         <span
//           className="inline-flex flex-col items-center justify-center w-[100px] rounded-[5px] px-[5px] py-1 text-center text-[12px] font-medium leading-tight"
//           style={{
//             backgroundColor: booking.accent ?? '#F7F7F7',
//             color: rideTypeTextColor(booking.ride_type),
//           }}
//         >
//           {(() => {
//             if (!booking.ride_type) return '--';
//             const words = booking.ride_type.trim().split(/\s+/);
//             if (words.length >= 3) {
//               return (
//                 <>
//                   <span className="block">{words[0]}</span>
//                   <span className="block">{words.slice(1).join(' ')}</span>
//                 </>
//               );
//             }
//             return booking.ride_type;
//           })()}
//         </span>
//         {booking.seats != null && (
//           <p className="mt-0.5 text-[10px] font-medium text-[#1C1C1E]">
//             {booking.seats}-Seater
//           </p>
//         )}
//       </td>

//       <td className={cn(cell, 'text-left whitespace-nowrap')}>
//         {schedule ? (
//           <>
//             <p>{booking.time_choice === 'dropoff_by' ? 'Drop-off by' : 'Pickup at'}</p>
//             <p>{schedule}</p>
//           </>
//         ) : (
//           '--'
//         )}
//       </td>

//       <td className={cn(cell, 'text-center tabular-nums')}>{booking.number_of_people} Passengers</td>
//       <td className={cn(cell, 'text-center')}>
//         <AIConfidenceBadge confidence={booking.ai_confidence} />
//       </td>
      
//       <td className={cn(cell, 'text-center')}>
//         <div className="flex flex-wrap items-center justify-center gap-2.5"> 
          
//           {/* 1. View Details */}
//           <Tooltip>
//             <TooltipTrigger asChild>
//               <Button
//                 type="button"
//                 size="icon"
//                 className="h-7.5 w-7.5 shrink-0 rounded-[7px] bg-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
//                 onClick={() => onViewDetails(booking)}
//               >
//                 <img src={propertyView} className="h-4 w-4" alt="View Details" />
//               </Button>
//             </TooltipTrigger>
//             <TooltipContent 
//               side="top" 
//               sideOffset={8}
//               align="center"
//               collisionPadding={20}
//               // 👇 translate-x-12 se left me shift kiya hai
//               className="flex h-[40px] w-[149px] -translate-x-12 items-center justify-center rounded-[10px] bg-[#E8F1FF] text-[14px] font-medium text-[#3B82F6] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.25)]"
//             >
//               View Details
//             </TooltipContent>
//           </Tooltip>

//           {/* 2. Add to Route (Route Setup) */}
//           <Tooltip>
//             <TooltipTrigger asChild>
//               <Button
//                 type="button"
//                 size="icon"
//                 className="h-7.5 w-7.5 shrink-0 rounded-[7px] bg-[#1C1C1C] text-white hover:bg-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
//                 onClick={() => onViewRoute(booking)}
//               >
//                 <img src={neonLocation} className="h-4 w-4" alt="Add to Route" />
//               </Button>
//             </TooltipTrigger>
//             <TooltipContent 
//               side="top" 
//               sideOffset={8}
//               align="center"
//               collisionPadding={20}
//               className="flex h-[40px] w-[149px] -translate-x-12 items-center justify-center rounded-[10px] bg-[#F5FFD6] text-[14px] font-medium text-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.25)]"
//             >
//               Add to Route
//             </TooltipContent>
//           </Tooltip>

//           {/* 3. Assign Manually (Confirm Group) */}
//           <Tooltip>
//             <TooltipTrigger asChild>
//               <Button
//                 type="button"
//                 size="icon"
//                 className="h-7.5 w-7.5 shrink-0 rounded-[7px] bg-[#00A431] text-white hover:bg-[#00A431] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
//                 onClick={() => onConfirmClick(booking)}    
//               >
//                 <img src={confirmgroup} className="h-4 w-4" alt="Assign Manually" />
//               </Button>
//             </TooltipTrigger>
//             <TooltipContent 
//               side="top" 
//               sideOffset={8}
//               align="center"
//               collisionPadding={20}
//               className="flex h-[40px] w-[149px] -translate-x-12 items-center justify-center rounded-[10px] bg-[#E2FFEB] text-[14px] font-medium text-[#00A431] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.25)]"
//             >
//               Assign Manually
//             </TooltipContent>
//           </Tooltip>

//           {/* 4. Cancel Ride (Cancel) */}
//           <Tooltip>
//             <TooltipTrigger asChild>
//               <Button
//                 type="button"
//                 size="icon"
//                 className="h-7.5 w-7.5 shrink-0 rounded-[7px] bg-[#DD4132] text-white hover:bg-[#DD4132] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
//                 onClick={() => onCancelClick(booking)}   
//               >
//                 <img src={cancelCircle} className="h-4 w-4" alt="Cancel Ride" />
//               </Button>
//             </TooltipTrigger>
//             <TooltipContent 
//               side="top" 
//               sideOffset={8}
//               align="center"
//               collisionPadding={20}
//               className="flex h-[40px] w-[149px] -translate-x-12 items-center justify-center rounded-[10px] bg-[#FFEAE8] text-[14px] font-medium text-[#DD4132] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.25)]"
//             >
//               Cancel Ride
//             </TooltipContent>
//           </Tooltip>
          
//         </div>
//       </td>
//     </tr>
//   );
// }

// function AIConfidenceBadge({ confidence }: { confidence: string | null }) {
//   if (!confidence) return <span className="text-muted-foreground">--</span>;

//   const styles =
//     {
//       high: 'bg-[#00A431] text-white',
//       moderate: 'bg-[#FFD900] text-white',
//       low: 'bg-[#DD4132] text-white',
//     }[confidence] || 'bg-gray-100 text-gray-700';

//   return (
//     <span
//       className={cn(
//         'inline-block w-[80px] rounded-[5px] px-2 py-0.5 text-[10px] font-semibold capitalize',
//         styles,
//       )}
//     >
//       {confidence}
//     </span>
//   );
// }

// export function CurrentGroupTableSkeleton({ rows = 6 }: { rows?: number }) {
//   return (
//     <div role="status" aria-label="Loading groups" className="space-y-2">
//       <Skeleton className="h-12 rounded-xl" />
//       {Array.from({ length: rows }, (_, row) => (
//         <div key={row} className="flex items-center gap-6 bg-surface px-4 py-3">
//           <Skeleton className="h-4 w-6" />
//           <Skeleton className="h-6 w-14" />
//           <Skeleton className="size-9 rounded-full" />
//           <div className="flex-1 space-y-2">
//             <Skeleton className="h-3 w-24" />
//             <Skeleton className="h-4 w-40" />
//           </div>
//           <Skeleton className="hidden h-8 w-40 md:block" />
//           <Skeleton className="h-6 w-28" />
//           <Skeleton className="h-8 w-20" />
//         </div>
//       ))}
//     </div>
//   );
// }

// src/components/bookings/components/current-group/current-group-table.tsx
import { MoveRight, X } from 'lucide-react';

import { Button } from '@/components/common/ui/button';
import { Skeleton } from '@/components/common/ui/skeleton';
import { cn } from '@/utils/cn';
import { formatWallClock } from '@/utils/date-time';
import type { BookingGroup, GroupBooking } from '@/types/current-group.types';
import location from '@/assets/icons/green_location.svg';
import redLocation from '@/assets/icons/red_location.svg';
import propertyView from '@/assets/icons/property-view.svg';
import neonLocation from '@/assets/icons/neon_location.svg';
import confirmgroup from '@/assets/icons/confirm-group.svg';
import cancelCircle from '@/assets/icons/cancel-circle.svg'
import { useState } from 'react';
import { CurrentRideDetailsDialog } from './current-ride-details-dialog';

import { RouteSetupDialog } from './route-setup-dialog';
import { useMutation, useQueryClient } from '@tanstack/react-query'; 
import { toast } from 'sonner';

import {
  Dialog,
   DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@radix-ui/react-tooltip';

import { cancelRideBooking, confirmRideGroup } from './api/booking-groups.api';
import { CopyTooltip } from '@/components/common/ui/copy-tooltip';
export interface NumberedGroup {
  srNo: number;
  bookings: BookingGroup;
}

interface CurrentGroupTableProps {
  groups: NumberedGroup[];
  isStale?: boolean;
}

const HEAD = 'bg-muted px-2 font-semibold whitespace-nowrap text-center text-[12px]';
const CELL = 'px-2 py-2 align-middle text-[12px] font-medium';

export function CurrentGroupTable({ groups, isStale = false }: CurrentGroupTableProps) {
  const [selectedBooking, setSelectedBooking] = useState<GroupBooking | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleViewDetails = (booking: GroupBooking) => {
    setSelectedBooking(booking);
    setDialogOpen(true);
  };

 
  const [routeOpen, setRouteOpen] = useState(false);

  const handleViewRoute = (booking: GroupBooking) => {
    setSelectedBooking(booking);
    setRouteOpen(true);
  };


  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [bookingToCancel, setBookingToCancel] = useState<GroupBooking | null>(null);

  // 👇 Naya State: Refund type select karne ke liye (Dev Branch Logic)
  const [selectedRefundType, setSelectedRefundType] = useState<'full' | 'double'>('full');

  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [bookingToConfirm, setBookingToConfirm] = useState<GroupBooking | null>(null);

  const queryClient = useQueryClient();

  // 👇 Mutation Update kiya gaya hai (refundType pass karne ke liye)
  const cancelMutation = useMutation({
    mutationFn: ({ id, refundType }: { id: number; refundType?: 'full' | 'double' }) =>
       cancelRideBooking(id, {
      ...(refundType
        ? { refund_outcome: refundType, refund_destination: 'wallet' as const } // 👈 Add
        : {}),
        reason: 'Admin cancelled booking',
        cancelled_by: 'admin',
      }),
    onSuccess: () => {
      toast.success('Booking cancelled successfully');
      queryClient.invalidateQueries({ queryKey: ['booking-groups'] }); 
      setCancelDialogOpen(false);
      setBookingToCancel(null);
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      toast.error(error?.response?.data?.error?.message || 'Failed to cancel booking');
    },
  });

  const confirmMutation = useMutation({
    mutationFn: (bookingId: number) => confirmRideGroup(bookingId),
    onSuccess: () => {
      toast.success('Group confirmed successfully');
      queryClient.invalidateQueries({ queryKey: ['booking-groups'] }); 
      setConfirmDialogOpen(false);
      setBookingToConfirm(null);
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      toast.error(error?.response?.data?.error?.message || 'Failed to confirm group');
    },
  });

  // 👇 Reset refund type on open
  const handleCancelClick = (booking: GroupBooking) => {
    setBookingToCancel(booking);
    setSelectedRefundType('full'); // Default reset
    setCancelDialogOpen(true);
  };

 
  const handleConfirmClick = (booking: GroupBooking) => {
    setBookingToConfirm(booking);
    setConfirmDialogOpen(true);
  };

  return (
     <TooltipProvider delayDuration={200}>
    <div className="relative overflow-x-auto">
      <table
        className={cn(
          'w-full min-w-[1100px] table-fixed border-separate border-spacing-0 text-left text-xs transition-opacity',
          isStale && 'opacity-60',
        )}
      >
        <colgroup>
          <col className="w-14" />
          <col className="w-30" />
          <col className="w-39" />
          <col className="w-39" />
          <col className="w-24" />
          <col className="w-32" />
          <col className="w-35" />
          <col className="w-24" />
          <col className="w-28" />
          <col className="w-49" />
        </colgroup>
        <thead className="h-10 text-sm">
          <tr>
            <th scope="col" className={cn(HEAD, 'rounded-l-[10px]')}>
              Sr no.
            </th>
            <th scope="col" className={HEAD}>
            Ride Reference
            </th>
          
            <th scope="col" colSpan={2} className={HEAD}>
              <span className="inline-flex items-center justify-center gap-2">
                Source <MoveRight aria-label="to" className="size-4" /> Destination
              </span>
            </th>
            <th scope="col" className={HEAD}>
              Category
            </th>
            <th scope="col" className={HEAD}>
              Ride Type
            </th>
            <th scope="col" className={HEAD}>
              Ride Schedule
            </th>
            <th scope="col" className={HEAD}>
              Passengers
            </th>
            <th scope="col" className={HEAD}>
              AI Confidence
            </th>
            <th scope="col" className={cn(HEAD, '')}>
              Action
            </th>
            
          </tr>
        </thead>
        {groups.map(({ srNo, bookings }) => (
          <tbody key={bookings[0]?.group_id ?? srNo}>
            {bookings.map((booking, index) => (
              <BookingRow
                key={booking.id}
                booking={booking}
                group={index === 0 ? { srNo, size: bookings.length } : undefined}
                onViewDetails={handleViewDetails}
                  onViewRoute={handleViewRoute} 
                   onCancelClick={handleCancelClick}
                    onConfirmClick={handleConfirmClick}
              />
            ))}
          </tbody>
        ))}
      </table>

      <CurrentRideDetailsDialog open={dialogOpen} onOpenChange={setDialogOpen} booking={selectedBooking} />

        <RouteSetupDialog
        open={routeOpen}
        onOpenChange={setRouteOpen}
        booking={selectedBooking}
      />

       
          {/* ─── Cancel Ride Dialog (Integrated with Guaranteed Logic) ─── */}
           <Dialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
        <DialogContent
          overlayClassName="bg-black/50"
          className={cn(
           
            '!fixed !right-0 !left-auto !top-1/2 !-translate-y-1/2 !translate-x-0',
            'w-[450px] max-w-none min-h-[350px] z-50',
            'flex flex-col p-0 gap-0 bg-white border-0',
            'rounded-l-[30px] rounded-r-none',
            'shadow-[0_0_30px_rgba(0,0,0,0.25)]',
            'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
            'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]'
          )}
        >
          {/* Left side Close Tab */}
          <DialogClose asChild>
            <button
              type="button"
              aria-label="Close"
              className="absolute -left-[35px] top-[115px] z-[60] h-[120px] w-[35px] flex flex-col items-center justify-center gap-2 rounded-l-[10px] bg-[#1C1C1C] text-white transition-colors hover:bg-[#333]"
            >
              <span className="rotate-180 text-[12px] font-medium [writing-mode:vertical-rl]">
                Close
              </span>
              <X className="size-4" />
            </button>
          </DialogClose>

          <div className="flex flex-col px-5 pt-6 pb-5 h-full">
            <DialogTitle className="text-[20px] font-bold text-[#1C1C1C]">
              Cancel This Ride?
            </DialogTitle>
            
            <div className="mt-[52px] flex justify-center mb-8">
              <div className="flex size-[60px] items-center justify-center rounded-[14px] bg-[#DD4132] shadow-[0_4px_14px_rgba(0,0,0,0.1)]">
                <img src={cancelCircle} className="size-10 object-contain" alt="Cancel" />
              </div>
            </div>

            <DialogDescription className="text-[14px] font-medium text-[#1C1C1C] leading-[1.5] mb-[90px]">
               {/* 👇 Check for is_guaranteed or trip_guarantee */}
              {(bookingToCancel as any)?.is_guaranteed === 1 || (bookingToCancel as any)?.trip_guarantee === 1
                ? 'This is a Guaranteed ride. Please select the refund type to proceed.'
                : 'This will cancel the ride and may trigger rider refunds or driver compensation.'}
            </DialogDescription>

            {/* 👇 Guaranteed Ride Logic (Radio Buttons) - Dev Branch Logic */}
            {(bookingToCancel as any)?.is_guaranteed === 1 || (bookingToCancel as any)?.trip_guarantee === 1 ? (
              <div className="flex w-full flex-col gap-5 mt-2 mb-[50px]">
                <div className="flex flex-col gap-3">
                  {/* Full Refund */}
                  <label className="flex items-center gap-3 p-3.5 border border-[#E5E5E5] rounded-[8px] cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      name="refundType"
                      value="full"
                      checked={selectedRefundType === 'full'}
                      onChange={() => setSelectedRefundType('full')}
                      className="w-4 h-4 text-[#1C1C1C] focus:ring-[#1C1C1C] accent-[#1C1C1C]"
                    />
                    <span className="text-[14px] font-semibold text-[#1C1C1C]">Full Refund</span>
                  </label>

                  {/* Double Refund */}
                  <label className="flex items-center gap-3 p-3.5 border border-[#E5E5E5] rounded-[8px] cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      name="refundType"
                      value="double"
                      checked={selectedRefundType === 'double'}
                      onChange={() => setSelectedRefundType('double')}
                      className="w-4 h-4 text-[#1C1C1C] focus:ring-[#1C1C1C] accent-[#1C1C1C]"
                    />
                    <span className="text-[14px] font-semibold text-[#1C1C1C]">Double Refund</span>
                  </label>
                </div>

                {/* Buttons (Flex-1 fixed layout) */}
                <div className="flex w-full items-center justify-center gap-2.5 mt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setCancelDialogOpen(false)}
                    className="h-[50px] flex-1 rounded-[10px] border border-[#1C1C1C] text-[15px] font-semibold text-[#1C1C1C] hover:bg-gray-50"
                    disabled={cancelMutation.isPending}
                  >
                    Keep Ride
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      if (bookingToCancel) {
                        cancelMutation.mutate({ id: bookingToCancel.id, refundType: selectedRefundType });
                      }
                    }}
                    className="h-[50px] flex-1 rounded-[10px] bg-[#D0FF13] text-[15px] font-bold text-[#1C1C1C] hover:bg-[#c2ec11]"
                    disabled={cancelMutation.isPending}
                  >
                    {cancelMutation.isPending ? 'Processing...' : 'Confirm Cancel'}
                  </Button>
                </div>
              </div>
            ) : (
              /* 👇 Non-Guaranteed Ride Logic (Simple Cancel) */
              <div className="flex w-full gap-2.5 mt-auto">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    if (bookingToCancel) {
                      cancelMutation.mutate({ id: bookingToCancel.id }); // no refundType
                    }
                  }}
                  className="h-[50px] flex-1 rounded-[10px] border border-[#1C1C1C] text-[15px] font-semibold text-[#1C1C1C] hover:bg-gray-50"
                  disabled={cancelMutation.isPending}
                >
                  {cancelMutation.isPending ? 'Cancelling...' : 'Cancel Ride'} 
                </Button>
                <Button
                  type="button"
                  onClick={() => setCancelDialogOpen(false)}
                  className="h-[50px] flex-1 rounded-[10px] bg-[#1C1C1C] text-[15px] font-semibold text-white hover:bg-[#333]"
                  disabled={cancelMutation.isPending}
                >
                  Keep Ride
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* ─── Move to Manual / Confirm Group Dialog ─── */}
           <Dialog open={confirmDialogOpen} onOpenChange={setConfirmDialogOpen}>
        <DialogContent
          overlayClassName="bg-black/50"
          className={cn(
           
            '!fixed !right-0 !left-auto !top-1/2 !-translate-y-1/2 !translate-x-0',
            'w-[450px] max-w-none min-h-[350px] z-50',
            'flex flex-col p-0 gap-0 bg-white border-0',
            'rounded-l-[30px] rounded-r-none',
            'shadow-[0_0_30px_rgba(0,0,0,0.25)]',
            'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
            'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]'
          )}
        >
          {/* Left side Close Tab */}
          <DialogClose asChild>
            <button
              type="button"
              aria-label="Close"
              className="absolute -left-[35px] top-[115px] z-[60] h-[120px] w-[35px] flex flex-col items-center justify-center gap-2 rounded-l-[10px] bg-[#1C1C1C] text-white transition-colors hover:bg-[#333]"
            >
              <span className="rotate-180 text-[12px] font-medium [writing-mode:vertical-rl]">
                Close
              </span>
              <X className="size-4" />
            </button>
          </DialogClose>

          <div className="flex flex-col px-5 pt-6 pb-5 h-full">
            <DialogTitle className="text-[20px] font-bold text-[#1C1C1C]">
              Move Ride to Manual?
            </DialogTitle>
            
            <div className="mt-[46px] flex justify-center mb-8">
              <div className="flex size-[60px] items-center justify-center rounded-[14px] bg-[#00A431] shadow-[0_4px_14px_rgba(0,0,0,0.1)]">
                <img src={confirmgroup} className="size-10 object-contain" alt="Move to Manual" />
              </div>
            </div>

            <DialogDescription className="text-[16px] font-medium text-[#1C1C1C] leading-[1.5] mb-[90px]">
              Automatic assignment will stop, and an admin will need to select a driver.
            </DialogDescription>

            <div className="flex w-full gap-2.5 mt-auto">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  if (bookingToConfirm) confirmMutation.mutate(bookingToConfirm.id);
                }}
                className="h-[50px] flex-1 rounded-[10px] border border-[#1C1C1C] text-[15px] font-semibold text-[#1C1C1C] hover:bg-gray-50"
                disabled={confirmMutation.isPending}
              >
                {confirmMutation.isPending ? 'Moving...' : 'Move to Manual'}
              </Button>
              <Button
                type="button"
                onClick={() => setConfirmDialogOpen(false)}
                className="h-[50px] flex-1 rounded-[10px] bg-[#1C1C1C] text-[15px] font-semibold text-white hover:bg-[#333]"
                disabled={confirmMutation.isPending}
              >
                Keep Automatic
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
    </TooltipProvider>
  );
}

/**
 * Text color per ride type. The backend sends only the CHIP BACKGROUND (`accent`);
 * the design pairs each with its own text tone — dark on lime, orange on cream,
 * etc. Falling back to dark keeps any unmapped type readable.
 */
const RIDE_TYPE_TEXT_COLOR: Record<string, string> = {
  'Sharing Assured': '#1C1C1C',   // dark on lime
  'Sharing Saver': '#FFB500',     // orange on cream
  'Mie Sharing Assured': '#1C1C1C',
  'Mie Sharing Saver': '#FFB500',
  Premium: '#8B57ED',             // purple
  'Personal Express': '#3B82F6',  // blue
  'Personal Saver': '#00A431', 
  'Mie Personal Express': '#3B82F6',  // blue
  'Mie Personal Saver': '#00A431',   // green
};

/** Falls back to dark ink for a ride type we have not mapped. */
function rideTypeTextColor(rideType: string | null | undefined): string {
  return RIDE_TYPE_TEXT_COLOR[rideType ?? ''] ?? '#1C1C1C';
}

function BookingRow({
  booking,
  group,
  onViewDetails,
  onViewRoute,
  onCancelClick, 
  onConfirmClick,
}: {
  booking: GroupBooking;
  group?: { srNo: number; size: number };
  onViewDetails: (booking: GroupBooking) => void;
  onViewRoute: (booking: GroupBooking) => void;
  onCancelClick: (booking: GroupBooking) => void;
  onConfirmClick: (booking: GroupBooking) => void; 
}) {
  const cell = cn(CELL, 'bg-surface', group && 'border-t-[5px] border-background');
  const schedule = formatWallClock(booking.booking_date, booking.booking_time);

   const rideTypeName = (booking.ride_type || '').toLowerCase();
  const isPrivate = rideTypeName.includes('personal') || rideTypeName.includes('premium');

  const displayId = isPrivate 
    ? (booking.custom_booking_id ?? `${booking.id}`) 
    : (booking.group_id ? String(booking.group_id) : '--');
    
  const labelText = isPrivate ? 'Booking ID' : 'Group ID';

  return (
    <tr>
      {group && (
        <td rowSpan={group.size} className={cn(cell, 'text-center font-medium')}>
          {group.srNo}.
        </td>
      )}
      
      {/* Ride Reference Column */}
      {group && (
        <td rowSpan={group.size} className={cn(cell, 'text-center pl-6 align-middle')}>
          <div className="flex flex-col items-center justify-center ">
            <span className="text-[12px] font-medium text-[#1C1C1C]">
              {labelText}
            </span>
            <CopyTooltip value={displayId}>
              <span className="mt-0.5 text-[12px] font-medium text-[#1C1C1C] cursor-pointer transition-colors">
                {displayId}
              </span>
            </CopyTooltip>
          </div>
        </td>
      )}

      <td className={cell}>
        <div className="flex items-center gap-[5px]">
          {' '}
          <img src={location} className="size-4.5" alt="" /> {booking.source}
        </div>{' '}
      </td>
      <td className={cell}>
        <div className="flex items-center gap-[5px]">
          {' '}
          <img src={redLocation} className="size-4.5" alt="" /> {booking.destination}
        </div>{' '}
      </td>
      <td className={cn(cell, 'text-center')}>{booking.category_details?.name ?? '--'}</td>
      
      <td className={cn(cell, 'text-center')}>
        <span
          className="inline-flex flex-col items-center justify-center w-[100px] rounded-[5px] px-[5px] py-1 text-center text-[12px] font-medium leading-tight"
          style={{
            backgroundColor: booking.accent ?? '#F7F7F7',
            color: rideTypeTextColor(booking.ride_type),
          }}
        >
          {(() => {
            if (!booking.ride_type) return '--';
            const words = booking.ride_type.trim().split(/\s+/);
            if (words.length >= 3) {
              return (
                <>
                  <span className="block">{words[0]}</span>
                  <span className="block">{words.slice(1).join(' ')}</span>
                </>
              );
            }
            return booking.ride_type;
          })()}
        </span>
        {booking.seats != null && (
          <p className="mt-0.5 text-[10px] font-medium text-[#1C1C1E]">
            {booking.seats}-Seater
          </p>
        )}
      </td>

      <td className={cn(cell, 'text-left whitespace-nowrap')}>
        {schedule ? (
          <>
            <p>{booking.time_choice === 'dropoff_by' ? 'Drop-off by' : 'Pickup at'}</p>
            <p>{schedule}</p>
          </>
        ) : (
          '--'
        )}
      </td>

      <td className={cn(cell, 'text-center tabular-nums')}>{booking.number_of_people} Passengers</td>
      <td className={cn(cell, 'text-center')}>
        <AIConfidenceBadge confidence={booking.ai_confidence} />
      </td>
      
      <td className={cn(cell, 'text-center')}>
        <div className="flex flex-wrap items-center justify-center gap-2.5"> 
          
          {/* 1. View Details */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                size="icon"
                className="h-7.5 w-7.5 shrink-0 rounded-[7px] bg-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
                onClick={() => onViewDetails(booking)}
              >
                <img src={propertyView} className="h-4 w-4" alt="View Details" />
              </Button>
            </TooltipTrigger>
            <TooltipContent 
              side="top" 
              sideOffset={8}
              align="center"
              collisionPadding={20}
              className="flex h-[40px] w-[149px] -translate-x-12 items-center justify-center rounded-[10px] bg-[#E8F1FF] text-[14px] font-medium text-[#3B82F6] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.25)]"
            >
              View Details
            </TooltipContent>
          </Tooltip>

          {/* 2. Add to Route (Route Setup) */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                size="icon"
                className="h-7.5 w-7.5 shrink-0 rounded-[7px] bg-[#1C1C1C] text-white hover:bg-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
                onClick={() => onViewRoute(booking)}
              >
                <img src={neonLocation} className="h-4 w-4" alt="Add to Route" />
              </Button>
            </TooltipTrigger>
            <TooltipContent 
              side="top" 
              sideOffset={8}
              align="center"
              collisionPadding={20}
              className="flex h-[40px] w-[149px] -translate-x-12 items-center justify-center rounded-[10px] bg-[#F5FFD6] text-[14px] font-medium text-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.25)]"
            >
              Add to Route
            </TooltipContent>
          </Tooltip>

          {/* 3. Assign Manually (Confirm Group) */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                size="icon"
                className="h-7.5 w-7.5 shrink-0 rounded-[7px] bg-[#00A431] text-white hover:bg-[#00A431] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
                onClick={() => onConfirmClick(booking)}    
              >
                <img src={confirmgroup} className="h-4 w-4" alt="Assign Manually" />
              </Button>
            </TooltipTrigger>
            <TooltipContent 
              side="top" 
              sideOffset={8}
              align="center"
              collisionPadding={20}
              className="flex h-[40px] w-[149px] -translate-x-12 items-center justify-center rounded-[10px] bg-[#E2FFEB] text-[14px] font-medium text-[#00A431] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.25)]"
            >
              Assign Manually
            </TooltipContent>
          </Tooltip>

          {/* 4. Cancel Ride (Cancel) */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                size="icon"
                className="h-7.5 w-7.5 shrink-0 rounded-[7px] bg-[#DD4132] text-white hover:bg-[#DD4132] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
                onClick={() => onCancelClick(booking)}   
              >
                <img src={cancelCircle} className="h-4 w-4" alt="Cancel Ride" />
              </Button>
            </TooltipTrigger>
            <TooltipContent 
              side="top" 
              sideOffset={8}
              align="center"
              collisionPadding={20}
              className="flex h-[40px] w-[149px] -translate-x-12 items-center justify-center rounded-[10px] bg-[#FFEAE8] text-[14px] font-medium text-[#DD4132] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.25)]"
            >
              Cancel Ride
            </TooltipContent>
          </Tooltip>
          
        </div>
      </td>
    </tr>
  );
}

function AIConfidenceBadge({ confidence }: { confidence: string | null }) {
  if (!confidence) return <span className="text-muted-foreground">--</span>;

  const styles =
    {
      high: 'bg-[#00A431] text-white',
      moderate: 'bg-[#FFD900] text-white',
      low: 'bg-[#DD4132] text-white',
    }[confidence] || 'bg-gray-100 text-gray-700';

  return (
    <span
      className={cn(
        'inline-block w-[80px] rounded-[5px] px-2 py-0.5 text-[10px] font-semibold capitalize',
        styles,
      )}
    >
      {confidence}
    </span>
  );
}

export function CurrentGroupTableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div role="status" aria-label="Loading groups" className="space-y-2">
      <Skeleton className="h-12 rounded-xl" />
      {Array.from({ length: rows }, (_, row) => (
        <div key={row} className="flex items-center gap-6 bg-surface px-4 py-3">
          <Skeleton className="h-4 w-6" />
          <Skeleton className="h-6 w-14" />
          <Skeleton className="size-9 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-4 w-40" />
          </div>
          <Skeleton className="hidden h-8 w-40 md:block" />
          <Skeleton className="h-6 w-28" />
          <Skeleton className="h-8 w-20" />
        </div>
      ))}
    </div>
  );
}
