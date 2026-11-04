/* eslint-disable react-hooks/set-state-in-effect */

// import { useState, useEffect } from 'react';
// import { Plus, ChevronDown, Info } from 'lucide-react';
// import { cn } from '@/utils/cn';
// import type { GeoDealFormData } from '../create-panel';
// import searchIcon from '@/assets/icons/search-normal.svg';
// import lock from '@/assets/icons/lockIcon.svg';
// import unlock from '@/assets/icons/unlockIcon.svg';
// import deleteIcon from '@/assets/icons/deleteIcon.svg';
// import greenLock from '@/assets/icons/greenLock.svg';
// import greyLock from '@/assets/icons/greyLock.svg'; // 👈 Yahan greyLock.svg hona chahiye

// interface Step2Props {
//   formData: GeoDealFormData;
//   updateForm: <K extends keyof GeoDealFormData>(key: K, value: GeoDealFormData[K]) => void;
//   isEditing: boolean;
// }

// export function Step2({ formData, updateForm, isEditing }: Step2Props) {
//   const [isAddressLocked, setIsAddressLocked] = useState(false); 
//   const [activeDayTab, setActiveDayTab] = useState<string>('');

//   const displayDays = formData.selectedDays.length > 0 ? formData.selectedDays : ['Saturday', 'Sunday'];

//   useEffect(() => {
//     if (!isEditing && displayDays.length > 0 && !activeDayTab) {
//       setActiveDayTab(displayDays[0] as string);
//     }
//   }, [isEditing, displayDays, activeDayTab]);

//   const currentDay = activeDayTab || (!isEditing ? (displayDays[0] || '') : '');
//   const activeIndex = displayDays.indexOf(currentDay);
//   const isFirstTab = activeIndex === 0;

//   return (
//     <div className="bg-white px-5 py-4 rounded-[15px] border border-[#E5E5E5] flex flex-col gap-4">
      
//       <h2 className="text-[16px] font-bold text-[#1C1C1C]">Location</h2>

//       <div className="flex flex-col gap-2">
//         <label className="text-[12px] font-semibold text-[#1C1C1C]">Deal address</label>
//         <div className="flex items-center gap-2.5">
//           <div className="relative flex-1">
//             {isEditing && (
//               <img src={searchIcon} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#1C1C1C]" />
//             )}
            
//             <input
//               type="text"
//               disabled={!isEditing}
//               placeholder="Search address..."
//               value={formData.address}
//               onChange={(e) => updateForm('address', e.target.value)}
//               className={cn(
//                 "w-full h-[44px] rounded-[10px] border border-[#6B6B6B] text-[14px] font-medium focus:outline-none transition-colors disabled:cursor-not-allowed",
//                 isEditing 
//                   ? "pl-10 border-[#E5E5E5] bg-white text-[#1C1C1C]" 
//                   : "pl-3 border-transparent bg-[#E5E5E5] text-[#1C1C1C]"
//               )}
//             />
//           </div>
          
//           {isEditing && (
//             <button 
//               type="button"
//               onClick={() => setIsAddressLocked(!isAddressLocked)} 
//               className="flex items-center gap-2 h-[40px] px-7 rounded-[10px] bg-[#1C1C1C] text-white text-[14px] font-semibold hover:bg-black transition-colors shadow-sm"
//             >
//               {isAddressLocked ? <img src={unlock} /> : <img src={lock} />}
//               {isAddressLocked ? 'Unlock address' : 'Lock address'}
//             </button>
//           )}
//         </div>

//         {/* 👇 Address Locked Banner with Green/Grey Icons */}
//         {isAddressLocked && (
//           <div className="flex items-center gap-2 mt-1">
//             <span className={cn(
//               "flex items-center gap-1.5 px-4 py-1 rounded-[6px] text-[12px] font-medium",
//               isEditing ? "bg-[#E2FFEB] text-[#00A431]" : "bg-[#E5E5E5] text-[#6B6B6B]"
//             )}>
//               <img 
//                 src={isEditing ? greenLock : greyLock} 
//                 className="w-3 h-3" 
//                 alt="locked" 
//               />
//               Address locked
//             </span>
//             <span className="text-[12px] text-[#6B6B6B]">Only bookings matching this exact address will qualify</span>
//           </div>
//         )}
//       </div>

//       <div className="flex flex-col gap-3 mt-2">
//         <label className="text-[12px] font-semibold text-[#1C1C1C]">Applies when</label>
//         <div className="flex items-center gap-9">
//           {(['pickup', 'dropoff', 'either'] as const).map((option) => (
//             <label key={option} className={cn("flex items-center gap-2.5", isEditing ? "cursor-pointer" : "cursor-not-allowed ")}>
//               <input
//                 type="radio"
//                 name="appliesWhen"
//                 value={option}
//                 disabled={!isEditing}
//                 checked={formData.appliesWhen === option}
//                 onChange={(e) => updateForm('appliesWhen', e.target.value as GeoDealFormData['appliesWhen'])}
//                 className="w-4.5 h-4.5 text-[#1C1C1C] ring-[#1C1C1C] disabled:cursor-not-allowed disabled:text-[#1C1C1C] disabled:accent-[#1C1C1C] accent-[#1C1C1C] disabled:opacity-100"
//               />
//               <span className="text-[14px] font-medium text-[#1C1C1C] capitalize">
//                 {option === 'dropoff' ? 'Drop-off address' : option === 'pickup' ? 'Pickup address' : 'Either'}
//               </span>
//             </label>
//           ))}
//         </div>
//       </div>

//       <div className="h-[1px] w-full bg-[#6B6B6B] my-2" />

//       <h2 className="text-[16px] font-bold text-[#1C1C1C]">Add timings</h2>

//       <div className="flex flex-col">
//         <div className="flex items-end gap-2.5 relative z-10">
//           {displayDays.map((day) => {
//             const isActive = currentDay === day;
//             const showDark = isActive && isEditing;

//             return (
//               <button
//                 key={day}
//                 type="button"
//                 onClick={() => setActiveDayTab(day)}
//                 className={cn(
//                   "relative h-[40px] min-w-[158px] px-6 text-[16px] font-medium border",
//                   "transition-all ",
//                   showDark
//                     ? "bg-[#1C1C1C] h-[45px] text-white border-transparent rounded-tl-[12px] rounded-tr-[12px] rounded-bl-none rounded-br-none -mb-px z-10 "
//                     : isActive
//                       ? "bg-[#F7F7F7] h-[45px] text-[#1C1C1C] border-transparent rounded-tl-[12px] rounded-tr-[12px] rounded-bl-none rounded-br-none -mb-px z-10"
//                       : isEditing
//                         ? "bg-[#F7F7F7] text-[#1C1C1C] border-[#E5E5E5] border-[0.5px] rounded-[10px] mb-1 hover:bg-[#EDEDED]"
//                         : "bg-[#F7F7F7] text-[#1C1C1C] border-[#6B6B6B] rounded-[10px] mb-1 hover:bg-[#F7F7F7]"
//                 )}
//               >
//                 {day}

//                 <span
//                   aria-hidden
//                   className={cn(
//                     "absolute -bottom-px -left-[13px] w-[12px] h-[12px] pointer-events-none transition-opacity duration-300",
//                     isEditing ? "bg-[#1C1C1C]" : "bg-[#F7F7F7]",
//                     isActive && !isFirstTab ? "opacity-100" : "opacity-0"
//                   )}
//                   style={{
//                     WebkitMask: "radial-gradient(circle at 0 0, transparent 11.5px, #000 12px)",
//                     mask: "radial-gradient(circle at 0 0, transparent 11.5px, #000 12px)",
//                   }}
//                 />

//                 <span
//                   aria-hidden
//                   className={cn(
//                     "absolute -bottom-px -right-[13px] w-[12px] h-[12px] pointer-events-none transition-opacity duration-300",
//                     isEditing ? "bg-[#1C1C1C]" : "bg-[#F7F7F7]",
//                     isActive ? "opacity-100" : "opacity-0"
//                   )}
//                   style={{
//                     WebkitMask: "radial-gradient(circle at 100% 0, transparent 11.5px, #000 12px)",
//                     mask: "radial-gradient(circle at 100% 0, transparent 11.5px, #000 12px)",
//                   }}
//                 />
//               </button>
//             );
//           })}
//         </div>

//         {currentDay && (
//           <div
//             className={cn(
//               "p-5 transition-colors",
//               isEditing
//                 ? cn(
//                     "bg-[#1C1C1C] rounded-b-[20px] rounded-tr-[20px]",
//                     isFirstTab ? "rounded-tl-none" : "rounded-tl-[20px]"
//                   )
//                 : cn(
//                     "bg-[#F7F7F7] rounded-b-[20px] rounded-tr-[20px]",
//                     isFirstTab ? "rounded-tl-none" : "rounded-tl-[20px]"
//                   )
//             )}
//           >
//             <div className="grid grid-cols-2 gap-14">
//               {[
//                 { title: "Pickup time", base: 3, suffix: "PM" },
//                 { title: "Drop-off time", base: 6, suffix: "AM" },
//               ].map((col) => (
//                 <div key={col.title} className="flex flex-col gap-[6px]">
//                   <h3
//                     className={cn(
//                       "text-[12px] font-semibold mb-1",
//                       isEditing ? "text-white" : "text-[#1C1C1C]"
//                     )}
//                   >
//                     {col.title}
//                   </h3>

//                   {[1, 2, 3].map((i) => (
//                     <div
//                       key={i}
//                       className={cn(
//                         "flex items-center h-[25px] rounded-[5px] font-medium text-[12px]",
//                         isEditing ? "bg-[#353535] text-white" : "bg-[#E5E5E5] text-[#1C1C1C]"
//                       )}
//                     >
//                       <div className={cn("px-3", isEditing ? "flex-1 min-w-[260px]" : "flex-1")}>
//                         0{i + col.base}:00 {col.suffix}
//                       </div>

//                       <div
//                         className={cn(
//                           "h-[16px] flex items-center",
//                           isEditing ? "w-[200px] border-l border-[#6B6B6B] px-4" : "flex-1 px-3"
//                         )}
//                       >
//                         {i === 2 ? "10" : "5"}- Seats
//                       </div>

//                       {isEditing && (
//                         <div className="w-[130px] h-[16px] border-l border-[#6B6B6B] flex items-center justify-end px-3">
//                           <button type="button" className="text-[#FF0000] hover:opacity-80">
//                             <img src={deleteIcon} className="w-[16px] h-[16px]" />
//                           </button>
//                         </div>
//                       )}
//                     </div>
//                   ))}

//                   {isEditing && (
//                     <div className="flex items-center gap-2.5">
//                       <div className="relative flex-1">
//                         <select className="w-full h-[30px] bg-transparent text-[#BDBDBD] text-[12px] px-3 pr-9 rounded-[7px] appearance-none outline-none border border-[#6B6B6B] focus:border-white">
//                           <option>Select Time</option>
//                         </select>
//                         <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-white pointer-events-none" />
//                       </div>

//                       <input
//                         type="text"
//                         placeholder="Enter seat"
//                         className="w-[160px] h-[30px] bg-transparent text-white placeholder-[#BDBDBD] text-[12px] px-3 rounded-[7px] outline-none border border-[#555] focus:border-white"
//                       />

//                       <button
//                         type="button"
//                         className="flex items-center justify-center gap-2.5 h-[30px] w-[110px] bg-white text-[#1C1C1C] rounded-[7px] text-[12px] font-medium hover:bg-gray-200"
//                       >
//                         <Plus className="size-4" /> Add
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>

//       <div className="flex items-center gap-2 bg-[#E8F1FF] p-3 rounded-[7px] mt-2">
//         <Info className="size-4 text-[#3B82F6] shrink-0" />
//         <p className="text-[12px] ">
//           Pickup and drop-off schedules are set separately for each selected day. Seat limits apply to each time slot.
//         </p>
//       </div>

//     </div>
//   );
// }

// \Project\mieride-admin-panel\src\components\geo-deals\form\step-2.tsx
// api integrated
// src/components/growth/geo-deals/form/step-2.tsx
import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Plus, Info, MapPin } from 'lucide-react';
import { cn } from '@/utils/cn';

import type { GeoDealFormData } from '../create-panel';
import type { GeoCity } from '@/types/geo-deals.types';
import { citySearchQuery } from '../hooks/use-geo-deals'; 

import searchIcon from '@/assets/icons/search-normal.svg';
import lock from '@/assets/icons/lockIcon.svg';
import unlock from '@/assets/icons/unlockIcon.svg';
import deleteIcon from '@/assets/icons/deleteIcon.svg';
import greenLock from '@/assets/icons/greenLock.svg';
import greyLock from '@/assets/icons/greyLock.svg';
import { TimePicker } from '@/components/common/ui/TimePicker';

interface Step2Props {
  formData: GeoDealFormData;
  updateForm: <K extends keyof GeoDealFormData>(key: K, value: GeoDealFormData[K]) => void;
  isEditing: boolean;
}

const TIME_COLUMNS = [
  { title: "Pickup time", type: 'pickup' },
  { title: "Drop-off time", type: 'dropoff' },
] as const;

export function Step2({ formData, updateForm, isEditing }: Step2Props) {
  const [activeDayTab, setActiveDayTab] = useState<string>('');
const [tempInputs, setTempInputs] = useState<Record<'pickup' | 'dropoff', { time: string; seats: number | '' }>>({
  pickup: { time: '', seats: '' },
  dropoff: { time: '', seats: '' },
});

  const [cityQuery, setCityQuery] = useState('');
  const [cityOpen, setCityOpen] = useState(false);

  const citiesQuery = useQuery(citySearchQuery(cityQuery));

  const displayDays = formData.selectedDays.length > 0 ? formData.selectedDays : ['sat', 'sun'];

  useEffect(() => {
    if (displayDays.length > 0 && !activeDayTab) {
      setActiveDayTab(displayDays[0] as string);
    }
  }, [displayDays, activeDayTab]);

  useEffect(() => {
    if (formData.address && !cityQuery) {
      setCityQuery(formData.address);
    }
  }, [formData.address, cityQuery]);

  const currentDay = activeDayTab || (displayDays[0] || '');
  const activeIndex = displayDays.indexOf(currentDay);
  const isFirstTab = activeIndex === 0;

  const getSlots = (type: 'pickup' | 'dropoff') => {
    return formData.slots.filter(s => s.weekday === currentDay && s.time_type === type);
  };

 const handleAddSlot = (type: 'pickup' | 'dropoff') => {
  const { time, seats } = tempInputs[type];
  if (!currentDay || !time || !seats || Number(seats) < 1) return;

  const newSlot = { weekday: currentDay, time_type: type, time: time, seats: Number(seats) };
  updateForm('slots', [...formData.slots, newSlot]);
  
  setTempInputs((prev) => ({
    ...prev,
    [type]: { time: '', seats: '' }
  }));
};

  const handleRemoveSlot = (index: number) => {
    updateForm('slots', formData.slots.filter((_, i) => i !== index));
  };

  const handleSelectAddress = (city: GeoCity) => {
    const fullAddress = `${city.name}${city.province ? `, ${city.province}` : ''}`;
    updateForm('address', fullAddress);
    updateForm('lat', city.lat || '');
    updateForm('long', city.long || '');
    updateForm('province', city.province || '');
    setCityQuery(fullAddress);
    setCityOpen(false);
  };

  const toggleLock = () => {
    if (!isEditing) return;
    if (!formData.address) return; 
    updateForm('isAddressLocked', !formData.isAddressLocked);
  };

  return (
    <div className="bg-white px-5 py-4 rounded-[15px] border border-[#E5E5E5] flex flex-col gap-4">
      
      <h2 className="text-[16px] font-bold text-[#1C1C1C]">Location</h2>

      <div className="flex flex-col gap-2">
        <label className="text-[12px] font-semibold text-[#1C1C1C]">Deal address</label>
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1">
            {isEditing && !formData.isAddressLocked && (
              <img src={searchIcon} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#1C1C1C]" />
            )}
            
            <input
              type="text"
              disabled={!isEditing || formData.isAddressLocked}
              placeholder="Search city..."
              value={cityQuery}
              onChange={(e) => {
                setCityQuery(e.target.value);
                setCityOpen(true);
                updateForm('address', e.target.value); 
              }}
              onFocus={() => setCityOpen(true)}
              onBlur={() => {
                window.setTimeout(() => setCityOpen(false), 150);
              }}
              className={cn(
                "w-full h-[44px] rounded-[10px] border border-[#6B6B6B] text-[14px] font-medium focus:outline-none transition-colors disabled:cursor-not-allowed",
                isEditing && !formData.isAddressLocked
                  ? "pl-10 border-[#E5E5E5] bg-white text-[#1C1C1C]" 
                  : "pl-3 border-transparent bg-[#E5E5E5] text-[#1C1C1C]"
              )}
            />

          

            {/*  Suggestions Dropdown */}
            {isEditing && !formData.isAddressLocked && cityOpen && cityQuery.length >= 2 && citiesQuery.data && (
              <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-[240px] overflow-y-auto rounded-[10px] border border-[#E5E5E5] bg-white shadow-[0px_6px_20px_0px_rgba(0,0,0,0.08)]">
                {citiesQuery.data.length === 0 ? (
                  <p className="px-4 py-3 text-[12px] text-[#6B6B6B]">No cities found</p>
                ) : (
                  citiesQuery.data.map((city) => (
                    <button
                      // 👇 Yahan key fix ki hai (lat+long unique hote hain)
                      key={`${city.lat}-${city.long}`} 
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => handleSelectAddress(city)}
                      className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-[13px] text-[#1C1C1C] hover:bg-[#F0F0F0]"
                    >
                      <MapPin className="size-4 text-[#6B6B6B]" />
                      {city.name} {city.province ? `, ${city.province}` : ''}
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
          
          {isEditing && (
            <button 
              type="button"
              onClick={toggleLock}
              disabled={!formData.address}
              className="flex items-center gap-2 h-[40px] px-7 rounded-[10px] bg-[#1C1C1C] text-white text-[14px] font-semibold hover:bg-black transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {formData.isAddressLocked ? <img src={unlock} /> : <img src={lock} />}
              {formData.isAddressLocked ? 'Unlock address' : 'Lock address'}
            </button>
          )}
        </div>

        {formData.isAddressLocked && (
          <div className="flex items-center gap-2 mt-1">
            <span className={cn(
              "flex items-center gap-1.5 px-4 py-1 rounded-[6px] text-[12px] font-medium",
              isEditing ? "bg-[#E2FFEB] text-[#00A431]" : "bg-[#E5E5E5] text-[#6B6B6B]"
            )}>
              <img src={isEditing ? greenLock : greyLock} className="w-3 h-3" alt="locked" />
              Address locked
            </span>
            <span className="text-[12px] text-[#6B6B6B]">Only bookings matching this exact address will qualify</span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 mt-2">
        <label className="text-[12px] font-semibold text-[#1C1C1C]">Applies when</label>
        <div className="flex items-center gap-9">
          {(['pickup', 'dropoff', 'either'] as const).map((option) => (
            <label key={option} className={cn("flex items-center gap-2.5", isEditing ? "cursor-pointer" : "cursor-not-allowed ")}>
              <input
                type="radio"
                name="appliesWhen"
                value={option}
                disabled={!isEditing}
                checked={formData.appliesWhen === option}
                onChange={(e) => updateForm('appliesWhen', e.target.value as GeoDealFormData['appliesWhen'])}
                className="w-4.5 h-4.5 text-[#1C1C1C] ring-[#1C1C1C] disabled:cursor-not-allowed disabled:text-[#1C1C1C] disabled:accent-[#1C1C1C] accent-[#1C1C1C] disabled:opacity-100"
              />
              <span className="text-[14px] font-medium text-[#1C1C1C] capitalize">
                {option === 'dropoff' ? 'Drop-off address' : option === 'pickup' ? 'Pickup address' : 'Either'}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="h-[1px] w-full bg-[#6B6B6B] my-2" />

      <h2 className="text-[16px] font-bold text-[#1C1C1C]">Add timings</h2>

      <div className="flex flex-col">
        <div className="flex items-end gap-2.5 relative z-10">
          {displayDays.map((day) => {
            const isActive = currentDay === day;
            const showDark = isActive && isEditing;

            return (
              <button
                key={day}
                type="button"
                onClick={() => setActiveDayTab(day)}
                className={cn(
                  "relative h-[40px] min-w-[158px] px-6 text-[16px] font-medium border capitalize transition-all",
                  showDark
                    ? "bg-[#1C1C1C] h-[45px] text-white border-transparent rounded-tl-[12px] rounded-tr-[12px] rounded-bl-none rounded-br-none -mb-px z-10 "
                    : isActive
                      ? "bg-[#F7F7F7] h-[45px] text-[#1C1C1C] border-transparent rounded-tl-[12px] rounded-tr-[12px] rounded-bl-none rounded-br-none -mb-px z-10"
                      : isEditing
                        ? "bg-[#F7F7F7] text-[#1C1C1C] border-[#E5E5E5] border-[0.5px] rounded-[10px] mb-1 hover:bg-[#EDEDED]"
                        : "bg-[#F7F7F7] text-[#1C1C1C] border-[#6B6B6B] rounded-[10px] mb-1 hover:bg-[#F7F7F7]"
                )}
              >
                {day}
                
                <span aria-hidden className={cn("absolute -bottom-px -left-[13px] w-[12px] h-[12px] pointer-events-none transition-opacity duration-300", isEditing ? "bg-[#1C1C1C]" : "bg-[#F7F7F7]", isActive && !isFirstTab ? "opacity-100" : "opacity-0")} style={{ WebkitMask: "radial-gradient(circle at 0 0, transparent 11.5px, #000 12px)", mask: "radial-gradient(circle at 0 0, transparent 11.5px, #000 12px)" }} />
                <span aria-hidden className={cn("absolute -bottom-px -right-[13px] w-[12px] h-[12px] pointer-events-none transition-opacity duration-300", isEditing ? "bg-[#1C1C1C]" : "bg-[#F7F7F7]", isActive ? "opacity-100" : "opacity-0")} style={{ WebkitMask: "radial-gradient(circle at 100% 0, transparent 11.5px, #000 12px)", mask: "radial-gradient(circle at 100% 0, transparent 11.5px, #000 12px)" }} />
              </button>
            );
          })}
        </div>

        {currentDay && (
          <div className={cn("p-5 transition-colors", isEditing ? cn("bg-[#1C1C1C] rounded-b-[20px] rounded-tr-[20px]", isFirstTab ? "rounded-tl-none" : "rounded-tl-[20px]") : cn("bg-[#F7F7F7] rounded-b-[20px] rounded-tr-[20px]", isFirstTab ? "rounded-tl-none" : "rounded-tl-[20px]"))}>
            <div className="grid grid-cols-2 gap-14">
              
              {TIME_COLUMNS.map((col) => (
                <div key={col.title} className="flex flex-col gap-[6px]">
                  <h3 className={cn("text-[12px] font-semibold mb-1", isEditing ? "text-white" : "text-[#1C1C1C]")}>
                    {col.title}
                  </h3>

                  {getSlots(col.type).map((slot) => {
                    const originalIndex = formData.slots.findIndex(s => s === slot);
                    return (
                      <div key={originalIndex} className={cn("flex items-center h-[25px] rounded-[5px] font-medium text-[12px]", isEditing ? "bg-[#353535] text-white" : "bg-[#E5E5E5] text-[#1C1C1C]")}>
                        <div className={cn("px-3", isEditing ? "flex-1 min-w-[260px]" : "flex-1")}>{slot.time}</div>
                        <div className={cn("h-[16px] flex items-center", isEditing ? "w-[200px] border-l border-[#6B6B6B] px-4" : "flex-1 px-3")}>{slot.seats}- Seats</div>
                        {isEditing && (
                          <div className="w-[130px] h-[16px] border-l border-[#6B6B6B] flex items-center justify-end px-3">
                            <button type="button" onClick={() => handleRemoveSlot(originalIndex)} className="text-[#FF0000] hover:opacity-80">
                              <img src={deleteIcon} className="w-[16px] h-[16px]" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {isEditing && (
                    <div className="flex items-center gap-2.5">
                      <div className="relative flex-1">
                        {/* <select 
                          value={newTime}
                          onChange={(e) => setNewTime(e.target.value)}
                          className="w-full h-[30px] bg-transparent text-[#BDBDBD] text-[12px] px-3 pr-9 rounded-[7px] appearance-none outline-none border border-[#6B6B6B] focus:border-white"
                        >
                          <option value="" disabled className="bg-[#1C1C1C]">Select Time</option>
                          <option value="07:00" className="bg-[#1C1C1C]">07:00 AM</option>
                          <option value="08:00" className="bg-[#1C1C1C]">08:00 AM</option>
                          <option value="09:00" className="bg-[#1C1C1C]">09:00 AM</option>
                          <option value="17:00" className="bg-[#1C1C1C]">05:00 PM</option>
                          <option value="18:00" className="bg-[#1C1C1C]">06:00 PM</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-white pointer-events-none" />
                      */}
      <TimePicker 
        value={tempInputs[col.type].time} 
        onChange={(val) => setTempInputs(prev => ({ 
          ...prev, 
          [col.type]: { ...prev[col.type], time: val } 
        }))} 
      />

                      </div>
                      
                      <input 
      type="number" 
      min="1"
      value={tempInputs[col.type].seats}
      onChange={(e) => setTempInputs(prev => ({ 
        ...prev, 
        [col.type]: { ...prev[col.type], seats: e.target.value ? Number(e.target.value) : '' } 
      }))}
      placeholder="Enter seat" 
      className="w-[160px] h-[30px] bg-transparent text-white placeholder-[#BDBDBD] text-[12px] px-3 rounded-[7px] outline-none border border-[#555] focus:border-white" 
    />
                      
                      <button 
      type="button" 
      onClick={() => handleAddSlot(col.type)} 
      disabled={!tempInputs[col.type].time || !tempInputs[col.type].seats}
      className="flex items-center justify-center gap-2.5 h-[30px] w-[110px] bg-white text-[#1C1C1C] rounded-[7px] text-[12px] font-medium hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
    >
                        <Plus className="size-4" /> Add
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 bg-[#E8F1FF] p-3 rounded-[7px] mt-2">
        <Info className="size-4 text-[#3B82F6] shrink-0" />
        <p className="text-[12px] ">Pickup and drop-off schedules are set separately for each selected day. Seat limits apply to each time slot.</p>
      </div>
    </div>
  );
}