// src/components/directory/user-directory/user-export-dialog.tsx

import { useState } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/utils/cn';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';

interface UserExportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const USER_DETAILS = [
  'All Details',
  'User ID',
  'First name',
  'Last name',
  'Phone no.',
  'Email address',
  'Device type',
  'Status',
];

const USER_ACTIVITY = [
  'All Activity',
  'Active today',
  'Active yesterday',
  'Active for 3+ days',
  'Active for 7+ days',
  'Active for 14+ days',
  'Active for 90+ days',
  'Active for 180+ days',
  'Active for 1 year or more',
  'Never Booked a Ride',
  'Inactive',
];

const EXPORT_FORMATS = ['PDF Format', 'Excel (.xlsx) Format', 'CSV Format'];

export function UserExportDialog({ open, onOpenChange }: UserExportDialogProps) {
  const [selectedDetails, setSelectedDetails] = useState<string[]>([]);
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
  const [selectedFormat, setSelectedFormat] = useState<string>('PDF Format');

  const handleToggle = (item: string, list: string[], setList: (val: string[]) => void) => {
    if (item.startsWith('All')) {
      setList(list.includes(item) ? [] : [item, ...(item === 'All Details' ? USER_DETAILS.slice(1) : USER_ACTIVITY.slice(1))]);
    } else {
      const newList = list.includes(item) ? list.filter((i) => i !== item) : [...list, item];
      setList(newList);
    }
  };

  const handleClear = () => {
    setSelectedDetails([]);
    setSelectedActivities([]);
    setSelectedFormat('PDF Format');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName={cn(
          'fixed left-[240px] right-0 top-[62px] bottom-0 z-40',
          'bg-black/20 backdrop-blur-sm',
        )}
        className={cn(
          'fixed bottom-0 left-[240px] right-0 top-[136px] z-50',
          'w-auto max-w-none translate-x-0 translate-y-0',
          'flex flex-col p-0 bg-white',
          'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only">Export Details</DialogTitle>
        <DialogDescription className="sr-only">
          Choose the details type, user activity status, and export format to download user records.
        </DialogDescription>

        {/* Custom Close Button */}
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

        <div className="flex-1 overflow-y-auto p-5 bg-white flex flex-col">
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-[20px] font-bold text-[#1C1C1C]">Export Details</h2>
            <p className="text-[14px] text-[#000000] font-medium mt-1">
              Choose the details type, user activity status, and export format to download user records in your preferred file format.
            </p>
          </div>

          {/* Checkbox Groups */}
          <div className="grid grid-cols-3 gap-6 flex-1">
            
            {/* Column 1: User Details */}
            <div className="flex flex-col gap-4">
              <h3 className="text-[16px] font-bold text-[#1C1C1C]">Choose User Details</h3>
              <div className="border border-[#E5E5E5] rounded-[10px] p-4 flex flex-col gap-3">
                {USER_DETAILS.map((item) => (
                  <label key={item} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedDetails.includes(item)}
                      onChange={() => handleToggle(item, selectedDetails, setSelectedDetails)}
                      className="size-4 accent-[#1C1C1C]"
                    />
                    <span className="text-[14px] font-medium text-[#1C1C1C]">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Column 2: User Activity */}
            <div className="flex flex-col gap-4">
              <h3 className="text-[16px] font-bold text-[#1C1C1C]">Choose User Activity</h3>
              <div className="border border-[#E5E5E5] rounded-[10px] p-4 flex flex-col gap-3">
                {USER_ACTIVITY.map((item) => (
                  <label key={item} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedActivities.includes(item)}
                      onChange={() => handleToggle(item, selectedActivities, setSelectedActivities)}
                      className="size-4 accent-[#1C1C1C]"
                    />
                    <span className="text-[14px] font-medium text-[#1C1C1C]">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Column 3: Export Format */}
            <div className="flex flex-col gap-4">
              <h3 className="text-[16px] font-bold text-[#1C1C1C]">Export Format</h3>
              <div className="border border-[#E5E5E5] rounded-[10px] p-4 flex flex-col gap-3">
                {EXPORT_FORMATS.map((item) => (
                  <label key={item} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="exportFormat"
                      checked={selectedFormat === item}
                      onChange={() => setSelectedFormat(item)}
                      className="size-4 accent-[#1C1C1C]"
                    />
                    <span className="text-[14px] font-medium text-[#1C1C1C]">{item}</span>
                  </label>
                ))}
              </div>
            </div>

          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-4 mt-8 pb-2">
            <button
              onClick={handleClear}
              className="h-[50px] w-[200px] px-8 rounded-[10px] border border-[#1C1C1C] text-[#1C1C1C] text-[14px] font-semibold hover:bg-[#F5F5F5] transition-colors"
            >
              Clear
            </button>
            <button
              className="h-[50px] w-[200px] px-8 rounded-[10px] bg-[#1C1C1C] text-white text-[14px] font-semibold hover:bg-black transition-colors"
            >
              Send on Email
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}