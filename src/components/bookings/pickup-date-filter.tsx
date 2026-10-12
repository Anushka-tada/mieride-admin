// // src/components/bookings/pickup-date-filter.tsx
// import { useQuery } from '@tanstack/react-query';
// import { ListFilter } from 'lucide-react';
// import { useId } from 'react';

// import { Button } from '@/components/common/ui/button';
// import { Label } from '@/components/common/ui/label';
// import { Popover, PopoverContent, PopoverTrigger } from '@/components/common/ui/popover';
// import { RadioGroup, RadioGroupItem } from '@/components/common/ui/radio-group';

// import { currentGroupDatesQuery } from './components/current-group/api/booking-groups.api';
// import { ALL_DATES } from './components/current-group/config/current-group.config';

// interface PickupDateFilterProps {
//   /** "YYYY-MM-DD", or '' for every date. */
//   value: string;
//   onChange: (date: string) => void;
// }

// /** The filter button: a Radix Popover to pick one pickup date (sent to the API as `booking_date`). */
// export function PickupDateFilter({ value, onChange }: PickupDateFilterProps) {
//   const headingId = useId();
//   const { data: dates = [], isPending, isError } = useQuery(currentGroupDatesQuery());

//   return (
//     <Popover>
//       <PopoverTrigger asChild>
//         <Button
//           size="icon"
//           className="relative bg-chrome hover:bg-chrome/85"
//           aria-label={value ? 'Filters (1 active)' : 'Filters'}
//         >
//           <ListFilter aria-hidden />
//           {value && (
//             <span aria-hidden className="absolute top-0.5 right-0.5 size-2.5 rounded-full bg-accent" />
//           )}
//         </Button>
//       </PopoverTrigger>
//       <PopoverContent>
//         <p id={headingId} className="text-sm font-bold">
//           Pickup date
//         </p>
//         <RadioGroup
//           aria-labelledby={headingId}
//           value={value || ALL_DATES}
//           onValueChange={(next) => onChange(next === ALL_DATES ? '' : next)}
//           className="mt-3"
//         >
//           <DateOption value={ALL_DATES} label="All dates" />
//           {dates.map((date) => (
//             <DateOption key={date.payloadDate} value={date.payloadDate} label={date.viewDate} />
//           ))}
//         </RadioGroup>
//         {isPending && <p className="mt-3 text-xs text-muted-foreground">Loading dates…</p>}
//         {isError && <p className="mt-3 text-xs text-danger">Couldn't load the dates.</p>}
//       </PopoverContent>
//     </Popover>
//   );
// }

// function DateOption({ value, label }: { value: string; label: string }) {
//   const id = useId();
//   return (
//     <div className="flex items-center gap-2.5">
//       <RadioGroupItem id={id} value={value} />
//       <Label htmlFor={id} className="font-medium">
//         {label}
//       </Label>
//     </div>
//   );
// }

// src/components/bookings/pickup-date-filter.tsx
import { useQuery } from '@tanstack/react-query';
import { ListFilter } from 'lucide-react';
import { useId } from 'react';

import { Button } from '@/components/common/ui/button';
import { Label } from '@/components/common/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/common/ui/popover';
import { RadioGroup, RadioGroupItem } from '@/components/common/ui/radio-group';

import { currentGroupDatesQuery } from './components/current-group/api/booking-groups.api';
import { ALL_DATES } from './components/current-group/config/current-group.config';

interface PickupDateFilterProps {
  value: string;
  onChange: (date: string) => void;
}

export function PickupDateFilter({ value, onChange }: PickupDateFilterProps) {
  const headingId = useId();
  const { data: dates = [], isPending, isError } = useQuery(currentGroupDatesQuery());

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          size="icon"
          className="relative size-[35px] bg-chrome hover:bg-chrome/85"
          aria-label={value ? 'Filters (1 active)' : 'Filters'}
        >
          <ListFilter aria-hidden />
          {value && (
            <span aria-hidden className="absolute top-0.5 right-0.5 size-2.5 rounded-full bg-accent" />
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <p id={headingId} className="text-sm font-bold">
          Pickup date
        </p>
        <RadioGroup
          aria-labelledby={headingId}
          value={value || ALL_DATES}
          onValueChange={(next) => onChange(next === ALL_DATES ? '' : next)}
          className="mt-3"
        >
          <DateOption value={ALL_DATES} label="All dates" />
          {dates.map((date) => (
            <DateOption key={date.payloadDate} value={date.payloadDate} label={date.viewDate} />
          ))}
        </RadioGroup>
        {isPending && <p className="mt-3 text-xs text-muted-foreground">Loading dates…</p>}
        {isError && <p className="mt-3 text-xs text-danger">Couldn't load the dates.</p>}
      </PopoverContent>
    </Popover>
  );
}

function DateOption({ value, label }: { value: string; label: string }) {
  const id = useId();
  return (
    <div className="flex items-center gap-2.5">
      <RadioGroupItem id={id} value={value} />
      <Label htmlFor={id} className="font-medium">
        {label}
      </Label>
    </div>
  );
}
