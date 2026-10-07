// src/components/operation/service-areas/corridor-form/corridor-form-dialog.tsx
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { StatusDialog } from '@/components/common/ui/status-dialog';
import { cn } from '@/utils/cn';
import type {
  Corridor,
  CorridorFormData,
  CorridorStatus,
} from '@/types/service-areas.types';

import { CorridorDetailsForm } from './corridor-details-form';
import { CorridorPreview } from './corridor-preview';
import { MIN_CITIES } from './corridor-form.config';
import { useUpdateCorridorStatus } from '../hooks/use-service-areas';

const EMPTY_FORM: CorridorFormData = {
  name: '',
  pricing_model_id: null,
  ride_frequency_minutes: null,
  direction: null,
  cities: [
    { id: null, name: '' },
    { id: null, name: '' },
  ],
  status: '',
  maintenance_until: '',
};

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  corridor?: Corridor | null;
  onSubmit: (payload: CorridorFormData) => void;
  isSubmitting?: boolean;
}

export function CorridorFormDialog({
  open,
  onOpenChange,
  corridor,
  onSubmit,
  isSubmitting = false,
}: Props) {
  const isEdit = !!corridor;
  const [data, setData] = useState<CorridorFormData>(EMPTY_FORM);

  // Status drawer state
  const [statusDrawerOpen, setStatusDrawerOpen] = useState(false);
  const [pendingStatus, setPendingStatus] = useState<CorridorStatus | null>(null);
  const updateStatusMutation = useUpdateCorridorStatus();

  useEffect(() => {
    if (!open) return;
    if (corridor) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setData({
        name: corridor.name,
        pricing_model_id: corridor.pricing_model_id,
        ride_frequency_minutes: corridor.ride_frequency_minutes,
        direction: corridor.direction,
        cities:
          corridor.cities.length >= MIN_CITIES
            ? corridor.cities
                .slice()
                .sort((a, b) => a.position - b.position)
                .map((c) => ({ id: c.id, name: c.name }))
            : [
                { id: null, name: '' },
                { id: null, name: '' },
              ],
        status: corridor.status,
        maintenance_until: '',
      });
    } else {
      setData(EMPTY_FORM);
    }
  }, [open, corridor]);

  const handleChange = (patch: Partial<CorridorFormData>) => {
    setData((prev) => ({ ...prev, ...patch }));
  };

  const filledCities = data.cities.filter((c) => c.id !== null);
  const canSubmit =
    data.name.trim().length > 0 &&
    data.pricing_model_id !== null &&
    data.ride_frequency_minutes !== null &&
    data.direction !== null &&
    data.status !== '' &&
    filledCities.length >= MIN_CITIES;

  const handleSubmit = () => {
    if (!canSubmit) return;
    onSubmit({ ...data, name: data.name.trim() });
  };

  return (
    <>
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
          <DialogTitle className="sr-only">
            {isEdit ? 'Edit Corridor' : 'Create Corridor'}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {isEdit
              ? 'Update the corridor information and save your changes.'
              : 'Enter and configure the corridor information.'}
          </DialogDescription>

          <DialogClose asChild>
            <button
              type="button"
              aria-label="Close"
              className={cn(
                'absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]',
                'flex items-center justify-center gap-1.5 rounded-t-[10px]',
                'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white',
                'transition-colors',
              )}
            >
              <X className="size-5" />
              Close
            </button>
          </DialogClose>

          <div className="grid h-full grid-cols-[45fr_55fr] overflow-hidden bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.15)]">
            <div className="overflow-y-auto p-5">
              <CorridorDetailsForm
                data={data}
                onChange={handleChange}
                isEditMode={isEdit}
                 pendingStatus={pendingStatus} 
                onStatusChangeRequest={(newStatus) => {
                  setPendingStatus(newStatus);
                  setStatusDrawerOpen(true);
                }}
              />
            </div>

            <aside className="flex flex-col overflow-y-auto border-l border-[#E5E5E5] bg-white px-8 py-8">
              <CorridorPreview data={data} />

              <div className="mt-auto flex justify-end pt-8">
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!canSubmit || isSubmitting}
                  className={cn(
                    'h-[50px] w-[250px] rounded-[10px] text-[16px] font-semibold transition-colors',
                    canSubmit && !isSubmitting
                      ? 'bg-[#1C1C1C] text-white hover:bg-[#333333]'
                      : 'cursor-not-allowed bg-[#E5E5E5] text-[#1C1C1C]',
                  )}
                >
                  {isSubmitting
                    ? isEdit
                      ? 'Saving...'
                      : 'Creating...'
                    : isEdit
                      ? 'Save Changes'
                      : 'Create Corridor'}
                </button>
              </div>
            </aside>
          </div>
        </DialogContent>
      </Dialog>

      {/* Status drawer — edit mode me hi khulega */}
      {isEdit && corridor && (
        <StatusDialog
          category={{
            id: corridor.id,
            name: corridor.name,
            description: null,
            sort_order: 0,
            status: corridor.status,
            display_status: corridor.display_status ?? corridor.status,
            maintenance: corridor.maintenance ?? undefined,
          }}
          itemLabel="Corridor"
          open={statusDrawerOpen}
          onOpenChange={(o) => {
            setStatusDrawerOpen(o);
            if (!o) setPendingStatus(null); 
          }}
         onSubmit={(payload) => {
  updateStatusMutation.mutate(
    { id: corridor.id, payload },
    {
      onSuccess: () => {
       
        handleChange({ status: payload.status });
        setStatusDrawerOpen(false);
        setPendingStatus(null);
      },
    },
  );
}}
          isSubmitting={updateStatusMutation.isPending}
        />
      )}
    </>
  );
}