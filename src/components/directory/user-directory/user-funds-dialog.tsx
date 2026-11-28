// src/components/directory/user-directory/user-funds-dialog.tsx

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
import userFunds from '@/assets/icons/userFunds.svg';
import wallet from '@/assets/icons/wallet.svg'

import { adjustUserFunds } from '../apis/directory.api';
import { DIRECTORY_QUERY_KEYS } from '../config/directory.config';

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
  userId: string | number; 
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentWalletBalance: string | null; 
}

export function UpdateUserFunds({
  userId,
  open,
  onOpenChange,
  currentWalletBalance,
}: Props) {
  const queryClient = useQueryClient();

  const [type, setType] = useState<AdjustType | null>(null);
  const [amount, setAmount] = useState('');
    const [reason, setReason] = useState('');
  const [isReasonOpen, setIsReasonOpen] = useState(false); 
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
 
  const baseWallet = cents(currentWalletBalance ?? '0');

  // 👇 Naya Mutation API call
  const adjust = useMutation({
    mutationFn: () => {
      const signed = `${type === 'deduct' ? '-' : ''}${amount.trim()}`;
      return adjustUserFunds(userId, { 
        amount: signed, 
        reason: reason.trim(), 
        notify 
      });
    },
    onSuccess: async () => {
      // Users list aur analytics ko refresh karein taaki naya balance update ho jaye
      await queryClient.invalidateQueries({ queryKey: DIRECTORY_QUERY_KEYS.users({ page: 1 }) });
      await queryClient.invalidateQueries({ queryKey: DIRECTORY_QUERY_KEYS.analytics() });
      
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
          'fixed right-0 left-auto top-1/2 -translate-y-1/2 z-50',
          'h-full max-h-[100vh] w-[500px] max-w-none translate-x-0',
          'flex flex-col p-0 gap-0 bg-white border-0',
          'rounded-l-[30px] rounded-r-none',
          'shadow-[0_0_30px_rgba(0,0,0,0.25)]',
          'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only">Funds</DialogTitle>
        <DialogDescription className="sr-only">
          Add or deduct funds from the user's wallet.
        </DialogDescription>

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
            Funds
          </h2>

          <div className="mt-5 min-h-0 flex-1 overflow-y-auto">
            <div className="rounded-[15px] border border-[#E5E5E5] bg-white p-[15px]">
              
              <div className='flex  gap-[12.5px] items-center mb-[15px]'>
                <img src={userFunds} className=' border border-[#E5E5E5] rounded-[10px]' ></img>
                  <p className="text-[20px] font-bold  text-[#1C1C1C]">User Funds</p>
              </div>
              <div className="relative h-[80px] overflow-hidden rounded-[10px] bg-[#F7F7F7] px-[13px] py-[10px]">
                <p className="text-[14px] text-[#1C1C1C]">MIE Wallet </p>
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

                    {/* Dropdown Menu */}
                    {isReasonOpen && (
                      <>
                        {/* Click outside to close */}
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
        'flex h-[40px] items-center justify-center gap-2 rounded-full text-[14px]  transition-colors',
        active ? 'bg-[#353535] text-white' : 'text-[#1C1C1C]',
      )}
    >
      {icon}
      {label}
    </button>
  );
}