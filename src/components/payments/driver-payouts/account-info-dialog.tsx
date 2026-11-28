// src/components/payments/driver-payouts/account-info-dialog.tsx

import { useQuery } from '@tanstack/react-query';
import { X, Landmark, User, Copy } from 'lucide-react';
import { cn } from '@/utils/cn';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { payoutAccountInfoQuery } from './hooks/use-driver-payouts';

interface AccountInfoDialogProps {
  payoutId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AccountInfoDialog({ payoutId, open, onOpenChange }: AccountInfoDialogProps) {
  const { data: accountInfo, isLoading, isError } = useQuery(payoutAccountInfoQuery(payoutId));

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName="bg-black/50"
        className={cn(
          'fixed right-0 left-auto top-1/2 -translate-y-1/2 z-[100]',
          'h-auto max-h-[90vh] w-[450px] max-w-none translate-x-0',
          'flex flex-col p-0 gap-0 bg-white border-0',
          'rounded-l-[20px] rounded-r-none shadow-[0_0_30px_rgba(0,0,0,0.25)]',
          'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only">Account Info</DialogTitle>
        <DialogDescription className="sr-only">
          Bank account details for driver payout.
        </DialogDescription>

        {/* Close Button */}
        <DialogClose asChild>
          <button
            className="absolute -left-[35px] top-1/2 z-[60] h-[100px] w-[35px] -translate-y-1/2 flex flex-col items-center justify-center gap-2 rounded-l-[10px] bg-[#1C1C1C] text-white transition-colors hover:bg-[#333]"
          >
            <span className="rotate-180 text-[12px] font-medium [writing-mode:vertical-rl]">Close</span>
            <X className="size-4" />
          </button>
        </DialogClose>

        <div className="flex h-full flex-col p-6 overflow-y-auto">
          <h2 className="text-[20px] font-bold text-[#1C1C1C] mb-6">Account Info</h2>

          {isLoading && <div className="text-center py-10 text-[#6B6B6B]">Loading account details...</div>}
          
          {isError && <div className="text-center py-10 text-red-500">Failed to load account info.</div>}

          {accountInfo && (
            <div className="flex flex-col gap-5">
              
              {/* Driver Info Card */}
              <div className="bg-[#F7F7F7] p-4 rounded-[12px] flex items-center gap-4">
                <div className="size-12 rounded-full bg-[#D0FF13] flex items-center justify-center shrink-0">
                  <User className="size-6 text-[#1C1C1C]" />
                </div>
                <div>
                  <p className="text-[16px] font-bold text-[#1C1C1C]">{accountInfo.driver_name}</p>
                  <p className="text-[12px] font-medium text-[#6B6B6B]">Driver ID: {accountInfo.driver_unique_id}</p>
                </div>
              </div>

              {/* Bank Details Card */}
              <div className="border border-[#E5E5E5] rounded-[12px] overflow-hidden">
                <div className="bg-[#1C1C1C] px-4 py-2 flex items-center gap-2">
                  <Landmark className="size-4 text-white" />
                  <span className="text-[14px] font-semibold text-white">Bank Details</span>
                </div>
                
                <div className="p-4 flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-[13px] font-medium text-[#6B6B6B]">Bank Name</span>
                    <span className="text-[15px] font-semibold text-[#1C1C1C]">{accountInfo.bank_name}</span>
                  </div>
                  
                  <div className="flex flex-col gap-1">
                    <span className="text-[13px] font-medium text-[#6B6B6B]">Account Holder Name</span>
                    <span className="text-[15px] font-semibold text-[#1C1C1C]">{accountInfo.account_holder}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-[13px] font-medium text-[#6B6B6B]">Institution Number</span>
                      <span className="text-[15px] font-semibold text-[#1C1C1C]">{accountInfo.institution_number}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[13px] font-medium text-[#6B6B6B]">Transit Number</span>
                      <span className="text-[15px] font-semibold text-[#1C1C1C]">{accountInfo.transit_number}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-[13px] font-medium text-[#6B6B6B]">Account Number</span>
                    <div className="flex items-center justify-between bg-[#F7F7F7] px-3 py-2 rounded-[8px] mt-1">
                      <span className="text-[15px] font-semibold text-[#1C1C1C] tracking-wider">{accountInfo.account_number}</span>
                      <button
                        onClick={() => navigator.clipboard.writeText(accountInfo.account_number)}
                        className="text-[#6B6B6B] hover:text-[#1C1C1C]"
                        title="Copy Account Number"
                      >
                        <Copy className="size-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-[#6B6B6B] text-center mt-2">
                Last updated: {formatDate(accountInfo.updated_at)}
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}