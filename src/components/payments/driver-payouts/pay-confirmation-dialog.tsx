// src/components/payments/driver-payouts/pay-confirmation-dialog.tsx

import { X, AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/utils/cn';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { usePayPayoutMutation } from './hooks/use-driver-payouts';

interface PayConfirmationDialogProps {
  payoutId: string | null;
  driverName: string;
  amount: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PayConfirmationDialog({ payoutId, driverName, amount, open, onOpenChange }: PayConfirmationDialogProps) {
  const { mutate, isPending, isSuccess, isError, error } = usePayPayoutMutation();

  const handlePay = () => {
     if (payoutId) {
      mutate(payoutId, {
        onSuccess: () => {
          onOpenChange(false); 
        },
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName="bg-black/50"
        className={cn(
          // 👇 Center alignment
          'fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[100]',
          'h-auto max-h-[90vh] w-[450px] max-w-none',
          'flex flex-col p-0 gap-0 bg-white border-0',
          'rounded-[20px] shadow-[0_0_30px_rgba(0,0,0,0.25)]',
          'data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95',
          'data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
        )}
      >
        <DialogTitle className="sr-only">Confirm Payment</DialogTitle>
        <DialogDescription className="sr-only">
          Confirm the payout transaction.
        </DialogDescription>

        {/* Close Button (Top Right) */}
        <DialogClose asChild>
          <button
            className="absolute right-4 top-4 z-[60] flex size-8 items-center justify-center rounded-full bg-[#F7F7F7] text-[#1C1C1C] transition-colors hover:bg-[#E5E5E5]"
          >
            <X className="size-4" />
          </button>
        </DialogClose>

        <div className="flex h-full flex-col p-6">
          <h2 className="text-[20px] font-bold text-[#1C1C1C] mb-6">Confirm Payment</h2>

          {!isSuccess && !isError && (
            <>
              <div className="flex flex-col items-center justify-center py-6">
                <div className="size-16 rounded-full bg-[#F0F9C5] flex items-center justify-center mb-4">
                  <AlertCircle className="size-8 text-[#1C1C1C]" />
                </div>
                <h3 className="text-[18px] font-semibold text-[#1C1C1C] text-center">
                  Are you sure you want to mark this payout as paid?
                </h3>
                <p className="text-[14px] text-[#6B6B6B] text-center mt-2">
                  You are about to pay <span className="font-bold text-[#1C1C1C]">{amount}</span> to <span className="font-bold text-[#1C1C1C]">{driverName}</span>.
                  This action will record the transfer in the system.
                </p>
              </div>

              {/* 👇 Footer with 2 Buttons */}
              <div className="mt-auto pt-6 flex items-center gap-3">
                <button
                  onClick={() => onOpenChange(false)}
                  className="flex-1 h-[50px] bg-white border border-[#E5E5E5] text-[#1C1C1C] rounded-[10px] text-[16px] font-semibold hover:bg-[#F7F7F7] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePay}
                  disabled={isPending}
                  className="flex-1 h-[50px] bg-[#1C1C1C] text-white rounded-[10px] text-[16px] font-semibold hover:bg-[#333] transition-colors disabled:opacity-50 flex items-center justify-center"
                >
                  {isPending ? 'Processing...' : 'Confirm & Pay'}
                </button>
              </div>
            </>
          )}

          {isSuccess && (
            <div className="flex flex-col items-center justify-center py-10">
              <div className="size-16 rounded-full bg-[#E2FFEB] flex items-center justify-center mb-4">
                <CheckCircle2 className="size-8 text-[#00A431]" />
              </div>
              <h3 className="text-[18px] font-semibold text-[#1C1C1C]">Payment Successful!</h3>
              <p className="text-[14px] text-[#6B6B6B] text-center mt-2">
                The payout for {driverName} has been successfully recorded.
              </p>
              <button
                onClick={() => onOpenChange(false)}
                className="mt-6 w-full h-[50px] bg-[#1C1C1C] text-white rounded-[10px] text-[16px] font-semibold hover:bg-[#333] transition-colors"
              >
                Close
              </button>
            </div>
          )}

          {isError && (
            <div className="flex flex-col items-center justify-center py-10">
              <div className="size-16 rounded-full bg-[#FFECEB] flex items-center justify-center mb-4">
                <AlertCircle className="size-8 text-[#DD4132]" />
              </div>
              <h3 className="text-[18px] font-semibold text-[#1C1C1C]">Payment Failed</h3>
              <p className="text-[14px] text-[#6B6B6B] text-center mt-2">
                {/*  eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {(error as any)?.response?.data?.message || 'Something went wrong. Please try again.'}
              </p>
              <button
                onClick={() => onOpenChange(false)}
                className="mt-6 w-full h-[50px] bg-[#1C1C1C] text-white rounded-[10px] text-[16px] font-semibold hover:bg-[#333] transition-colors"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}