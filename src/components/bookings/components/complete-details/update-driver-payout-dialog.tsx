import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CircleMinus, CirclePlus, DollarSign, X } from 'lucide-react';
import { useState } from 'react';

import { getErrorMessage } from '@/apis/client';
import { Button } from '@/components/common/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { queryKeys } from '@/config/query-keys';
import { cn } from '@/utils/cn';

import { adjustRoute } from '../../apis/ride-routes.api';

type AdjustType = 'add' | 'deduct';

// const REASONS = [
//   'Waiting charge',
//   'Extra distance / detour',
//   'Toll or parking',
//   'Customer compensation',
//   'Incorrect payout',
//   'Other',
// ];

const AMOUNT_RE = /^\d+(\.\d{1,2})?$/;
const cents = (v: string): number => Math.round(Number(v || '0') * 100);
const money = (c: number): string => `$${(c / 100).toFixed(2)}`;

interface Props {
  routeId: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Current amount paid to driver, e.g. "25.50" */
  driverPay: string | null;
  /** Current admin net collection, e.g. "10.00" */
  netCollection: string;
}

export function UpdateDriverPayoutDialog({
  routeId,
  open,
  onOpenChange,
  driverPay,
  netCollection,
}: Props) {
  const queryClient = useQueryClient();

  const [type, setType] = useState<AdjustType | null>(null);
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const [notify, setNotify] = useState(true);

  const reset = () => {
    setType(null);
    setAmount('');
    setReason('');
    setNotify(true);
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      reset();
      adjust.reset();
    }
    onOpenChange(next);
  };

  const validAmount = type !== null && AMOUNT_RE.test(amount.trim()) && cents(amount) > 0;
  const delta = validAmount ? cents(amount) * (type === 'add' ? 1 : -1) : 0;

  const baseDriver = cents(driverPay ?? '0');
  const baseNet = cents(netCollection);

  const finalDriver = baseDriver + delta;
  // Driver ko jitna zyada, admin ke paas utna kam
  const finalNet = baseNet - delta;
  const netTone =
    delta === 0 ? 'text-[#1C1C1C]' : finalNet < baseNet ? 'text-[#DD4132]' : 'text-[#00A431]';

  const adjust = useMutation({
    mutationFn: () => {
      const signed = `${type === 'deduct' ? '-' : ''}${amount.trim()}`;
      return adjustRoute(routeId, { amount: signed, ...(reason ? { reason } : {}) });
      // TODO: backend me notify flag aaye to yahan bhejna: { notify_driver: notify }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      handleOpenChange(false);
    },
  });

  //const canApply = validAmount && !adjust.isPending;

  const canApply = validAmount && reason.trim() !== '' && !adjust.isPending;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        overlayClassName="bg-black/50"
        className={cn(
          'fixed right-0 left-auto top-1/2 -translate-y-1/2 z-50',
          'h-full max-h-[100vh] w-[500px] max-w-none translate-x-0',
          'flex flex-col p-0 gap-0 bg-white border-0',
          'rounded-l-[30px] rounded-r-none',
          'shadow-[0_0_30px_rgba(0,0,0,0.25)]',
          'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only">Update Driver Payout</DialogTitle>
        <DialogDescription className="sr-only">
          Add or deduct funds from the driver payout after the ride is completed.
        </DialogDescription>

        {/* Close tab */}
        <DialogClose asChild>
          <button
            type="button"
            aria-label="Close"
            className={cn(
              'absolute -left-[35px] top-1/2 z-[60] h-[120px] w-[35px] -translate-y-1/2',
              'flex flex-col items-center justify-center gap-2',
              'rounded-l-[10px] bg-[#1C1C1C] text-white transition-colors hover:bg-[#333]',
            )}
          >
            <span className="rotate-180 text-[12px] font-medium [writing-mode:vertical-rl]">
              Close
            </span>
            <X className="size-4" />
          </button>
        </DialogClose>

        <div className="flex h-full min-h-0 flex-col p-5">
          <h2 className="text-[20px] font-bold leading-tight text-[#1C1C1C]">
            Update Driver Payout
          </h2>

          <div className="mt-5 min-h-0 flex-1 overflow-y-auto">
            {/* Bordered card */}
            <div className="rounded-[15px] border border-[#E5E5E5] bg-white p-[15px]">
              {/* Amount paid */}
              <div className="relative h-[80px] overflow-hidden rounded-[10px] bg-[#F7F7F7] px-[13px] py-[10px]">
                <p className="text-[14px]  text-[#1C1C1C]">Amount Paid to Driver</p>
                <p className="text-[25px] font-bold leading-tight text-[#1C1C1C]">
                  ${driverPay ?? '0.00'}
                </p>
                <span className="absolute -bottom-[10px] right-[5px] grid size-[83px] place-items-center rounded-full bg-[#E5E5E5] text-white/80 -rotate-32">
  <DollarSign className="size-[50px]" strokeWidth={3} />
</span>
              </div>

              {/* Adjustment type */}
              <p className="mb-[6px] mt-4 text-[12px] font-semibold text-[#1C1C1C]">
                Adjustment Type
              </p>
              <div className="grid grid-cols-2 rounded-[25px] bg-[#F7F7F7]">
                <TypeButton
                  active={type === 'add'}
                  onClick={() => setType('add')}
                  icon={<CirclePlus className="size-5" />}
                  label="Add Funds"
                />
                <TypeButton
                  active={type === 'deduct'}
                  onClick={() => setType('deduct')}
                  icon={<CircleMinus className="size-5" />}
                  label="Deduct Funds"
                />
              </div>

              {/* Type select hone ke baad hi dikhega */}
              {type !== null && (
                <>
                  {/* Amount */}
                  <p className="mb-[5px] mt-4 text-[12px] font-semibold text-[#1C1C1C]">
                    Adjustment Amount
                  </p>
                  <div className="flex h-[50px] overflow-hidden rounded-[10px] border border-[#6B6B6B]">
                    <span className="grid w-[50px] shrink-0 place-items-center bg-[#6B6B6B] text-[18px] font-bold text-[#D0FF13]">
                      $
                    </span>
                 <input
  inputMode="decimal"
  placeholder="Enter amount"
  value={amount}
  onChange={(e) => {
    const v = e.target.value;
    if (v === '' || /^\d*\.?\d{0,2}$/.test(v)) setAmount(v);
  }}
  onBlur={() => {
    if (amount !== '' && AMOUNT_RE.test(amount.trim())) {
      setAmount(Number(amount).toFixed(2));
    }
  }}
  className="h-full min-w-0 flex-1 bg-white px-3 text-[20px] font-semibold text-[#1C1C1C] outline-none placeholder:text-light placeholder:text-[14px] placeholder:text-[#6B6B6B]"
/>
                  </div>

                  {/* Reason */}
                  <p className="mb-[5px] mt-4 text-[12px] font-semibold text-[#1C1C1C]">Reason</p>
                  {/* <div className="relative">
                    <select
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      className={cn(
                        'h-[50px] w-full appearance-none rounded-[10px] border border-[#6B6B6B] bg-white px-3 pr-10 text-[14px] outline-none',
                        reason ? 'text-[#1C1C1C]' : 'text-[#6B6B6B]',
                      )}
                    >
                      <option value="">Select reason</option>
                      {REASONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-[#1C1C1C]" />
                  </div> */}
                  <input
  type="text"
  placeholder="Enter reason"
  value={reason}
  onChange={(e) => setReason(e.target.value)}
  className="h-[50px] w-full rounded-[10px] border border-[#6B6B6B] bg-white px-3 text-[14px] text-[#1C1C1C] outline-none placeholder:text-[#6B6B6B] focus:border-[#1C1C1C]"
/>

                  <hr className="my-4 border-[#6B6B6B]" />

                  {/* Totals */}
                  <div className="space-y-2.5">
                    <div className="flex h-[40px] items-center justify-between rounded-[10px] bg-[#D0FF13] px-3">
                      <span className="text-[14px] font-medium text-[#1C1C1C]">
                        Final Paid to Driver
                      </span>
                      <span className="text-[16px] font-bold text-[#1C1C1C]">
                        {money(finalDriver)}
                      </span>
                    </div>
                    <div className="flex h-[40px] items-center justify-between rounded-[10px] bg-[#E5E5E5] px-3">
                      <span className="text-[14px] font-medium text-[#1C1C1C]">
                        Net Collection (Admin)
                      </span>
                      <span className={cn('text-[16px] font-bold', netTone)}>
                        {money(finalNet)}
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Notify — type select hone ke baad hi */}
            {type !== null && (
              <label className="mt-4 flex cursor-pointer items-center gap-3 px-2">
                <input
                  type="checkbox"
                  checked={notify}
                  onChange={(e) => setNotify(e.target.checked)}
                  className="size-4 accent-[#1C1C1C]"
                />
                <span className="text-[14px]  text-[#1C1C1C]">
                  Notify driver about this adjustment
                </span>
              </label>
            )}

            {adjust.isError && (
              <p className="mt-3 rounded-md bg-[#FFEAE8] px-3 py-2 text-[11px] font-medium text-[#DD4132]">
                {getErrorMessage(adjust.error)}
              </p>
            )}
          </div>

          <div className="pt-4">
            <Button
              type="button"
              disabled={!canApply}
              onClick={() => adjust.mutate()}
              className={cn(
                'h-[50px] w-full rounded-[10px] text-[16px] font-semibold transition-colors disabled:opacity-100',
                canApply
                  ? 'bg-[#1C1C1C] text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#333]'
                  : 'bg-[#E5E5E5] text-[#1C1C1C]',
              )}
            >
              {adjust.isPending ? 'Applying…' : 'Apply'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function TypeButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex h-[40px] items-center justify-center gap-2 rounded-full text-[14px]  transition-colors',
        active ? 'bg-[#353535] text-white' : 'text-[#1C1C1C]',
      )}
    >
      {icon}
      {label}
    </button>
  );
}