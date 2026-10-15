// src/components/bookings/assigned/components/withdraw-confirm-dialog.tsx
import { Button } from '@/components/common/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/common/ui/dialog';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  pending: boolean;
}

/**
 * Withdraw is destructive — it moves the route out of Assigned and back into the Manual pool.
 * Confirm before the mutation fires so a stray click can't pull an offer mid-flight.
 */
export function WithdrawConfirmDialog({ open, onOpenChange, onConfirm, pending }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
     <DialogContent className="max-w-[400px] min-h-[240px] flex flex-col justify-between gap-0 rounded-[12px] bg-white p-6">
  <DialogHeader className="gap-1.5">
    <DialogTitle className="text-center text-[18px] font-semibold text-[#1C1C1C]">
      Withdraw this route?
    </DialogTitle>
    <DialogDescription className="mt-1 text-center text-[13px] font-medium leading-relaxed text-[#6B6B6B]">
      The offer will be pulled back from the driver. You can re-assign it any time from the
      Manual tab.
    </DialogDescription>
  </DialogHeader>

  <DialogFooter className="mt-7 grid grid-cols-2 gap-3">
    <Button
      type="button"
      variant="outline"
      disabled={pending}
      onClick={() => onOpenChange(false)}
      className="h-[38px] w-full rounded-[8px] border border-[#1C1C1C] bg-white text-[12px] font-medium text-[#1C1C1C] shadow-[1px_1px_4px_0px_rgba(0,0,0,0.12)] hover:bg-[#F5F5F5]"
    >
      Cancel
    </Button>
    <Button
      type="button"
      disabled={pending}
      onClick={onConfirm}
      className="h-[38px] w-full rounded-[8px] bg-[#1C1C1C] text-[12px] font-medium text-white shadow-[1px_1px_4px_0px_rgba(0,0,0,0.12)] hover:bg-[#333] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? 'Withdrawing…' : 'Withdraw'}
    </Button>
  </DialogFooter>
</DialogContent>
    </Dialog>
  );
}