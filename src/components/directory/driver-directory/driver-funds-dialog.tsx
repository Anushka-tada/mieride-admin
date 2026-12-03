// src/components/directory/driver-directory/driver-funds-dialog.tsx

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CircleMinus, CirclePlus, X, ChevronDown } from 'lucide-react';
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
import { cn } from '@/utils/cn';
import type { Driver } from '@/types/driver-directory.types';
import carFill from '@/assets/icons/carFill.svg';

import userFunds from '@/assets/icons/userFunds.svg';
import wallet from '@/assets/icons/wallet.svg'


import { DRIVER_DIRECTORY_QUERY_KEYS } from './config/driver-directory.config';
import mail from '@/assets/icons/mail.svg';
import call from '@/assets/icons/call.svg';
import { Copy } from 'lucide-react';
import { adjustDriverFunds } from './apis/driver-directory.api';

type AdjustType = 'add' | 'deduct';

const ADD_REASONS = [
  'Promotional Bonus',
  'Goodwill Credit',
  'Refund Adjustment',
  'Referral Reward',
  'Compensation',
  'Manual Wallet Credit',
  'Other',
];

const DEDUCT_REASONS = [
  'Policy Violation',
  'Refund Reversal',
  'Duplicate Credit',
  'Incorrect Transaction',
  'Fraudulent Activity',
  'Manual Wallet Deduction',
  'Other',
];

const AMOUNT_RE = /^\d+(\.\d{1,2})?$/;
const cents = (v: string): number => Math.round(Number(v || '0') * 100);
const money = (c: number): string => `$${(c / 100).toFixed(2)}`;

interface Props {
  driver: Driver;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UpdateDriverFunds({ driver, open, onOpenChange }: Props) {
  const queryClient = useQueryClient();

  const [type, setType] = useState<AdjustType | null>(null);
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const [isReasonOpen, setIsReasonOpen] = useState(false);

  const reset = () => {
    setType(null);
    setAmount('');
    setReason('');
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      reset();
      adjust.reset();
    }
    onOpenChange(next);
  };

  const validAmount = type !== null && AMOUNT_RE.test(amount.trim()) && cents(amount) > 0;
  
  // Driver's current wallet balance (string to cents)
  const baseWallet = cents(driver.wallet?.replace('$', '') ?? '0');

 const adjust = useMutation({
  mutationFn: () => {
    const formatted = Number(amount.trim()).toFixed(2);
    const signed = type === 'deduct' ? `-${formatted}` : formatted;

    // 👇 Naya API function use karein
    return adjustDriverFunds(driver.id, {
      amount: signed,
      reason: reason.trim(),
    });
  },
  onSuccess: async () => {
    // 👇 List aur funds dono ko invalidate karein
    await queryClient.invalidateQueries({ queryKey: DRIVER_DIRECTORY_QUERY_KEYS.lists() });
    await queryClient.invalidateQueries({ queryKey: DRIVER_DIRECTORY_QUERY_KEYS.funds(driver.id) });
    handleOpenChange(false);
  },
});

  const canApply = validAmount && reason.trim() !== '' && !adjust.isPending;
  const currentReasons = type === 'add' ? ADD_REASONS : DEDUCT_REASONS;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        overlayClassName="bg-black/50"
        className={cn(
          'fixed right-0 left-auto top-1/2 -translate-y-1/2 z-[100]',
          'h-full max-h-[100vh] w-[500px] max-w-none translate-x-0',
          'flex flex-col p-0 gap-0 bg-white border-0',
          'rounded-l-[30px] rounded-r-none',
          'shadow-[0_0_30px_rgba(0,0,0,0.25)]',
          'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only">Vehicle details & funds</DialogTitle>
        <DialogDescription className="sr-only">
          Update driver funds.
        </DialogDescription>

        {/* Custom Close Button */}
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

        <div className="flex h-full min-h-0 flex-col p-6 overflow-y-auto">
          <h2 className="text-[20px] font-bold leading-tight text-[#1C1C1C] mb-5">
            Vehicle details & funds
          </h2>

          <div className="shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)] rounded-[15px] p-3 mb-5">
          {/* TOP HEADER: Driver Info & Vehicle */}
          <div className="flex items-start justify-between mb-3 ">
            {/* Left: Avatar & ID, Name */}
            <div className="flex gap-3">
              <div className="size-[65px] rounded-[10px] overflow-hidden bg-gray-200 shrink-0">
                <img 
                  src={`https://i.pravatar.cc/150?u=${driver.id}`} 
                  alt={driver.name} 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="flex flex-col gap-2">
                <span className="bg-[#353535] text-white text-[11px] text-center font-medium w-[130px] px-2  py-[7px] rounded-[7px] ">
                  ID: {driver.id}
                </span>
                <span className="text-[18px] font-bold text-[#1C1C1C]">{driver.name}</span>
              </div>
            </div>

            {/* Right: Vehicle Info */}
            <div className="flex flex-col items-end gap-1.5">
              <div className="bg-[#E5E5E5]  px-2 w-[190px] justify-center  py-[6px] rounded-[5px] flex items-center gap-2">
               <img src={carFill} className='w-[21px]'/>
                <span className="text-[18px] font-bold text-[#1C1C1C]">{driver.vehicleDetails?.plateNumber || 'MH01M37'}</span>
              </div>
              <span className="text-[16px] font-medium text-[#1C1C1C]">
                {driver.vehicleDetails?.brand} {driver.vehicleDetails?.model} ({driver.vehicleDetails?.color})
              </span>
            </div>
          </div>

          {/* Contact Info Row (Email & Phone with Copy) */}
          <div className="flex items-center gap-3  w-full">
            <div className="flex items-center gap-2 flex-1">
              <img src={mail} className="size-4 text-[#6B6B6B]" />
              <span className="text-[14px] font-medium text-[#1C1C1C] truncate">{driver.email}</span>
              <button onClick={() => navigator.clipboard.writeText(driver.email)} className="text-[#6B6B6B] hover:text-[#1C1C1C]">
                <Copy className="size-3.5" />
              </button>
            </div>
            <div className="w-px h-4 bg-[#E5E5E5]" />
            <div className="flex items-center gap-2 flex-1">
              <img src={call} className="size-4 text-[#6B6B6B]" />
              <span className="text-[14px] font-medium text-[#1C1C1C]">{driver.phone}</span>
              <button onClick={() => navigator.clipboard.writeText(driver.phone)} className="text-[#6B6B6B] hover:text-[#1C1C1C]">
                <Copy className="size-3.5" />
              </button>
            </div>
          </div>
          </div>


          {/* FUNDS SECTION (Same as User Funds) */}
          <div className="rounded-[15px] border border-[#E5E5E5] bg-white p-[15px]">
            
            <div className='flex  gap-[12.5px] items-center mb-[15px]'>
             
                <img src={userFunds} className=' border border-[#E5E5E5] rounded-[10px]' ></img>
              
              <p className="text-[20px] font-bold text-[#1C1C1C]">Driver Funds</p>
            </div>

            <div className="relative h-[80px] overflow-hidden rounded-[10px] bg-[#F7F7F7] px-[13px] py-[10px]">
              <p className="text-[14px] text-[#1C1C1C]">MIE Wallet</p>
              <p className="text-[25px] font-bold leading-tight text-[#1C1C1C]">
                {money(baseWallet)}
              </p>
              <span className="absolute -bottom-[4px] right-[6px] grid size-[83px] place-items-center ">
                <img src={wallet}/>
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

            {type !== null && (
              <>
                {/* Amount */}
                <p className="mb-[5px] mt-4 text-[12px] font-semibold text-[#1C1C1C]">
                  Adjustment Amount
                </p>
                <div className="flex h-[50px] overflow-hidden rounded-[10px] border border-[#6B6B6B]">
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
                    className="h-full min-w-0 flex-1 bg-white px-3 text-[20px] font-semibold text-[#1C1C1C] outline-none placeholder:text-[14px] placeholder:text-[#6B6B6B]"
                  />
                </div>

                {/* Reason */}
                <p className="mb-[5px] mt-4 text-[12px] font-semibold text-[#1C1C1C]">Reason</p>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsReasonOpen(!isReasonOpen)}
                    className={cn(
                      "flex h-[50px] w-full appearance-none items-center justify-between rounded-[10px] border border-[#6B6B6B] bg-white px-3 pr-5 text-[14px] outline-none",
                      reason ? 'text-[#1C1C1C]' : 'text-[#6B6B6B]'
                    )}
                  >
                    {reason || 'Select reason'}
                    <ChevronDown className={cn("size-5 text-[#1C1C1C] transition-transform", isReasonOpen && "rotate-180")} />
                  </button>

                  {isReasonOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setIsReasonOpen(false)} />
                      <div className="absolute z-50 mt-1 max-h-[250px] w-full overflow-y-auto rounded-[10px] border border-[#E5E5E5] bg-white py-1 shadow-lg">
                        {currentReasons.map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => {
                              setReason(r);
                              setIsReasonOpen(false);
                            }}
                            className={cn(
                              "w-full px-3 py-2 text-left text-[14px] text-[#1C1C1C] transition-colors",
                              reason === r ? "bg-[#F0F0F0] font-semibold" : "hover:bg-[#F7F7F7]"
                            )}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </>
            )}
          </div>

          {adjust.isError && (
            <p className="mt-3 rounded-md bg-[#FFEAE8] px-3 py-2 text-[11px] font-medium text-[#DD4132]">
              {getErrorMessage(adjust.error)}
            </p>
          )}

          {/* Submit Button (Sticky at bottom) */}
          <div className="mt-auto pt-6">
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
              {adjust.isPending ? 'Submitting…' : 'Submit'}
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
        'flex h-[40px] items-center justify-center gap-2 rounded-full text-[14px] transition-colors',
        active ? 'bg-[#353535] text-white' : 'text-[#1C1C1C]',
      )}
    >
      {icon}
      {label}
    </button>
  );
}