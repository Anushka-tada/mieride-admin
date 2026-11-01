/**
 * A confirm, at the one width every dialog on this desk uses.
 *
 * Only three things ask for one: deleting a quick reply, deleting its category, and D8 — which is
 * not a confirm at all but a refusal. Resolve, Reassign and Ask for more do NOT: none of them is
 * destructive enough, and Resolve is reversible from the Resolved tab.
 *
 * It starts in this page's folder rather than in `common/ui`, which is where it moves the first
 * time a second page needs one.
 */
import { Button } from '@/components/common/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/common/ui/dialog';

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  /** One line that states what will happen, never why it was decided. */
  body: string;
  confirmLabel: string;
  /** A refusal has nothing to confirm: it gets one way out and no primary action. */
  destructive?: boolean;
  submitting?: boolean;
  onConfirm?: () => void;
  /** Replaces Cancel/confirm with one labelled action, e.g. D8's "Open Categories". */
  instead?: React.ReactNode;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  body,
  confirmLabel,
  destructive = false,
  submitting = false,
  onConfirm,
  instead,
}: ConfirmDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-xl p-6">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">{body}</DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-6 gap-2">
          {instead ?? (
            <>
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button
                variant={destructive ? 'primary' : 'primary'}
                className={destructive ? 'bg-danger text-danger-foreground hover:bg-danger/85' : undefined}
                isLoading={submitting}
                onClick={onConfirm}
              >
                {confirmLabel}
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
