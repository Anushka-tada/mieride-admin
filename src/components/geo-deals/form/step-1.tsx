// // src/components/growth/geo-deals/form/step-1.tsx
// import {  Info, ChevronDown } from 'lucide-react';
// import { Switch } from 'radix-ui';
// import { cn } from '@/utils/cn';
// import type { GeoDealFormData } from '../create-panel';
// import uploadCloud from '@/assets/icons/cloudUpload.svg'
// import deleteIcon from '@/assets/icons/deleteIcon.svg';

// const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// interface Step1Props {
//   formData: GeoDealFormData;
//   updateForm: <K extends keyof GeoDealFormData>(key: K, value: GeoDealFormData[K]) => void;
//   handleDayToggle: (day: string) => void;
//   handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
//   isEditing: boolean; 
// }

// export function Step1({ formData, updateForm, handleDayToggle, handleImageUpload, isEditing }: Step1Props) {
  
//   const inputClass = (baseClass: string) => cn(
//     baseClass,
//     isEditing 
//       ? "bg-white border-[#a2a2a2] text-[#1C1C1C] focus:border-[#1C1C1C]" 
//       : "bg-[#E5E5E5] border-transparent text-[#6B6B6B] cursor-not-allowed focus:border-transparent"
//   );

//   return (
//     <div className="bg-white px-5 py-4 rounded-[15px] border border-[#E5E5E5]  flex flex-col gap-4">
      
//       {/* --- DEAL INFORMATION --- */}
//       <h2 className="text-[16px] font-bold text-[#1C1C1C]">Deal Information</h2>

//       <div className="grid grid-cols-[60%_37%] gap-5">
//         {/* Title */}
//         <div className="flex flex-col gap-1">
//           <label className="text-[12px] font-semibold text-[#1C1C1C]">Deal title</label>
//           <input
//             type="text"
//             disabled={!isEditing}
//             placeholder="Enter deal title"
//             value={formData.title}
//             onChange={(e) => updateForm('title', e.target.value)}
//             className={inputClass("h-[40px] px-3 rounded-[10px] border text-[14px] placeholder:text-[#6B6B6B] focus:outline-none transition-colors")}
//           />
//         </div>

//         {/* Discount */}
//         <div className="flex flex-col gap-1">
//           <label className="text-[12px] font-semibold text-[#1C1C1C]">Discount</label>
//           <div className="relative">
//             <input
//               type="number"
//               disabled={!isEditing}
//               placeholder="Enter discount"
//               value={formData.discount}
//               onChange={(e) => updateForm('discount', e.target.value)}
//               className={inputClass("w-full h-[40px] pl-3 pr-14 rounded-[10px] border text-[14px] placeholder:text-[#6B6B6B] focus:outline-none transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none")}
//             />
//             {/* Black % Block */}
//             <div className={cn(
//               "absolute right-0 top-0 bottom-0 w-[40px] flex items-center justify-center rounded-r-[8px] font-bold text-[16px]",
//               isEditing ? "bg-[#353535] text-[#D0FF13]" : "bg-[#6B6B6B] text-[#FFFFFF]"
//             )}>
//               %
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Image Upload */}
//       <div className="flex flex-col gap-1">
//         <label className="text-[14px] font-semibold text-[#1C1C1C]">Deal image</label>
//         <div className={cn(
//           "relative border rounded-[15px] p-4 flex items-center gap-2.5 transition-colors border-[#E5E5E5] bg-[#F7F7F7] hover:bg-[#F3F4F6]",
      
//         )}>
          
//           <div className="size-[50px] bg-[#E5E5E5] rounded-[10px] flex items-center justify-center  shrink-0">
//             <img src={uploadCloud} />
//           </div>
          
//           <div className="flex flex-col">
//             <p className="text-[16px] font-semibold text-[#1C1C1C]">Upload PNG or JPG</p>
//             <p className="text-[12px] text-[#6B6B6B] mt-0.5">
//               {formData.fileName || 'Recommended 1200 x 600px'}
//             </p>
//           </div>

//           {formData.fileName && isEditing && (
//             <button 
//               type="button"
//               onClick={() => { updateForm('fileName', ''); updateForm('image', null); }} 
//               className="ml-auto p-2 text-[#EF4444] hover:bg-red-50 rounded-full transition-colors"
//             >
//              <img src={deleteIcon}/>
//             </button>
//           )}
          
//           <input 
//             type="file" 
//             disabled={!isEditing}
//             className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed" 
//             accept="image/png, image/jpeg" 
//             onChange={handleImageUpload} 
//           />
//         </div>
//       </div>

//       <div className="h-[1px] w-full bg-[#a2a2a2] my-1" />

//       {/* --- DATE RANGE --- */}
//       <h2 className="text-[16px] font-bold text-[#1C1C1C]">Date Range</h2>
//       <div className="grid grid-cols-2 gap-5">
        
//         {/* Start Date */}
//         <div className="flex flex-col gap-1">
//           <label className="text-[14px] font-semibold  text-[#1C1C1C]">Start date</label>
//           <div className="relative">
//             <input
//               type="text"
//               disabled={!isEditing}
//               placeholder="Select start date"
//               onFocus={(e) => (e.target.type = 'date')}
//               onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }}
//               value={formData.startDate}
//               onChange={(e) => updateForm('startDate', e.target.value)}
//               className={inputClass("w-full h-[40px] px-3 rounded-[10px] border text-[14px] focus:outline-none transition-colors appearance-none")}
//             />
//             <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-[#1C1C1C] pointer-events-none" />
//           </div>
//         </div>

//         {/* End Date */}
//         <div className="flex flex-col gap-1">
//           <label className="text-[14px] font-semibold  text-[#1C1C1C]">End date</label>
//           <div className="relative">
//             <input
//               type="text"
//               disabled={!isEditing}
//               placeholder="Select end date"
//               onFocus={(e) => (e.target.type = 'date')}
//               onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }}
//               value={formData.endDate}
//               onChange={(e) => updateForm('endDate', e.target.value)}
//               className={inputClass("w-full h-[40px] px-3 rounded-[10px] border text-[14px] focus:outline-none transition-colors appearance-none")}
//             />
//             <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-[#1C1C1C] pointer-events-none" />
//           </div>
//         </div>
//       </div>

//       {/* --- DAYS OF WEEK --- */}
//       <div className="flex flex-col gap-2">
//          <div className="flex items-center justify-between gap-5">
//            <div className='w-full' >
//         <label className="text-[14px] font-semibold  text-[#1C1C1C] mb-1.5">Days of week</label>
        
       
//           {/* Days Buttons */}
//           <div className="flex gap-2.5 flex-1 mt-1">
//             {DAYS.map((day) => {
//                 const isSelected = formData.selectedDays.includes(day.toLowerCase());
              
//               return (
//                 <button
//                   key={day}
//                   type="button"
//                   disabled={!isEditing}
//                   onClick={() => handleDayToggle(day)}
//                   className={cn(
//                     'flex-1 h-[40px] rounded-[10px] text-[14px] font-medium transition-colors border border-transparent disabled:cursor-not-allowed',
                   
//                     isSelected
//                       ? (isEditing ? 'bg-[#D0FF13] text-[#1C1C1C]' : 'bg-[#D4D4D4] text-[#1C1C1C]') 
//                       : 'bg-[#F3F4F6] text-[#6B6B6B]'
//                   )}
//                 >
//                   {day}
//                 </button>
//               )
//             })}
//           </div>

        
//         </div>

//           {/* Repeat Weekly Toggle */}
//           <div className="flex flex-col items-center gap-2 shrink-0">
//             <span className="text-[12px] font-semibold text-[#1C1C1C]">Repeat weekly</span>
            
//             {isEditing ? (
//               <Switch.Root
//                 checked={formData.repeatWeekly}
//                 onCheckedChange={(v) => updateForm('repeatWeekly', v)}
//                 className="relative h-[24px] w-[48px] rounded-full transition-colors data-[state=checked]:bg-[#00A431] data-[state=unchecked]:bg-[#D4D4D4]"
//               >
//                 <Switch.Thumb className="block size-[19px] rounded-full bg-white shadow-sm transition-transform translate-x-[3px] data-[state=checked]:translate-x-[25px]" />
//               </Switch.Root>
//             ) : (
//               <div className={cn(
//                 "flex items-center justify-center h-[24px] w-[48px] rounded-full text-[11px] font-bold tracking-wider transition-colors",
//                 formData.repeatWeekly 
//                   ? "bg-[#00A431] text-white" 
//                   : "bg-[#E5E5E5] text-[#6B6B6B]"
//               )}>
//                 {formData.repeatWeekly ? "ON" : "OFF"}
//               </div>
//             )}
//           </div>
//           </div>
//       </div>

//       {/* --- INFO BANNER --- */}
//       {formData.selectedDays.length > 0 && (
//         <div className="flex items-center gap-2 bg-[#E8F1FF] p-3 rounded-[7px] ">
//           <Info className="size-4 text-[#3B82F6] shrink-0" />
//           <p className="text-[12px]  font-medium leading-tight">
//             The Deal repeat every <span className="font-bold text-[#3B82F6]">{formData.selectedDays.join(' and ')}</span> from <span className="font-bold text-[#3B82F6]">{formData.startDate || '...'}</span> to <span className="font-bold text-[#3B82F6]">{formData.endDate || '...'}</span>
//           </p>
//         </div>
//       )}
//     </div>
//   );
// }

// src/components/growth/geo-deals/form/step-1.tsx
import { Info, ChevronDown } from 'lucide-react';
import { Switch } from 'radix-ui';
import { cn } from '@/utils/cn';
import type { GeoDealFormData } from '../create-panel';
import uploadCloud from '@/assets/icons/cloudUpload.svg';
import deleteIcon from '@/assets/icons/deleteIcon.svg';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

interface Step1Props {
  formData: GeoDealFormData;
  updateForm: <K extends keyof GeoDealFormData>(key: K, value: GeoDealFormData[K]) => void;
  handleDayToggle: (day: string) => void;
  handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isEditing: boolean; 
}

// 1. Figma format (24 Oct 2026) ke liye helper function
const formatDisplayDate = (dateString: string) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};

export function Step1({ formData, updateForm, handleDayToggle, handleImageUpload, isEditing }: Step1Props) {
  
  const inputClass = (baseClass: string) => cn(
    baseClass,
    isEditing 
      ? "bg-white border-[#a2a2a2] text-[#1C1C1C] focus:border-[#1C1C1C]" 
      : "bg-[#E5E5E5] border-transparent text-[#6B6B6B] cursor-not-allowed focus:border-transparent"
  );

  return (
    <div className="bg-white px-5 py-4 rounded-[15px] border border-[#E5E5E5] flex flex-col gap-4">
      
      {/* --- DEAL INFORMATION --- */}
      <h2 className="text-[16px] font-bold text-[#1C1C1C]">Deal Information</h2>

      <div className="grid grid-cols-[60%_37%] gap-5">
        {/* Title */}
        <div className="flex flex-col gap-1">
          <label className="text-[12px] font-semibold text-[#1C1C1C]">Deal title</label>
          <input
            type="text"
            disabled={!isEditing}
            placeholder="Enter deal title"
            value={formData.title}
            onChange={(e) => updateForm('title', e.target.value)}
            className={inputClass("h-[40px] px-3 rounded-[10px] border text-[14px] placeholder:text-[#6B6B6B] focus:outline-none transition-colors")}
          />
        </div>

        {/* Discount */}
        <div className="flex flex-col gap-1">
          <label className="text-[12px] font-semibold text-[#1C1C1C]">Discount</label>
          <div className="relative">
            <input
              type="number"
              disabled={!isEditing}
              placeholder="Enter discount"
              value={formData.discount}
              onChange={(e) => updateForm('discount', e.target.value)}
              className={inputClass("w-full h-[40px] pl-3 pr-14 rounded-[10px] border text-[14px] placeholder:text-[#6B6B6B] focus:outline-none transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none")}
            />
            <div className={cn(
              "absolute right-0 top-0 bottom-0 w-[40px] flex items-center justify-center rounded-r-[8px] font-bold text-[16px]",
              isEditing ? "bg-[#353535] text-[#D0FF13]" : "bg-[#6B6B6B] text-[#FFFFFF]"
            )}>
              %
            </div>
          </div>
        </div>
      </div>

      {/* Image Upload */}
      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-semibold text-[#1C1C1C]">Deal image</label>
        <div className={cn(
          "relative border rounded-[15px] p-4 flex items-center gap-2.5 transition-colors border-[#E5E5E5] bg-[#F7F7F7] hover:bg-[#F3F4F6]",
        )}>
          <div className="size-[50px] bg-[#E5E5E5] rounded-[10px] flex items-center justify-center shrink-0">
            <img src={uploadCloud} />
          </div>
          <div className="flex flex-col">
            <p className="text-[16px] font-semibold text-[#1C1C1C]">Upload PNG or JPG</p>
            <p className="text-[12px] text-[#6B6B6B] mt-0.5">
              {formData.fileName || 'Recommended 1200 x 600px'}
            </p>
          </div>
          {formData.fileName && isEditing && (
            <button 
              type="button"
              onClick={() => { updateForm('fileName', ''); updateForm('image', null); }} 
              className="ml-auto p-2 text-[#EF4444] hover:bg-red-50 rounded-full transition-colors"
            >
             <img src={deleteIcon}/>
            </button>
          )}
          <input 
            type="file" 
            disabled={!isEditing}
            className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed" 
            accept="image/png, image/jpeg" 
            onChange={handleImageUpload} 
          />
        </div>
      </div>

      <div className="h-[1px] w-full bg-[#a2a2a2] my-1" />

      {/* --- DATE RANGE --- */}
      <h2 className="text-[16px] font-bold text-[#1C1C1C]">Date Range</h2>
      <div className="grid grid-cols-2 gap-5">
        
        {/* Start Date */}
        <div className="flex flex-col gap-1">
          <label className="text-[14px] font-semibold text-[#1C1C1C]">Start date</label>
          <div className="relative">
            {/* Visible Text Input (Readonly & Formatted) */}
            <input
              type="text"
              readOnly
              disabled={!isEditing}
              placeholder="Select start date"
              value={formatDisplayDate(formData.startDate)} // "24 Oct 2026" format
              className={inputClass("w-full h-[40px] px-3 rounded-[10px] border text-[14px] focus:outline-none transition-colors appearance-none cursor-pointer")}
            />
            {/* Custom Dropdown Icon */}
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-[#1C1C1C] pointer-events-none" />
            
            {/* Hidden Native Date Input (Picks actual date) */}
            <input
              type="date"
              disabled={!isEditing}
              value={formData.startDate}
              onChange={(e) => updateForm('startDate', e.target.value)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
            />
          </div>
        </div>

        {/* End Date */}
        <div className="flex flex-col gap-1">
          <label className="text-[14px] font-semibold text-[#1C1C1C]">End date</label>
          <div className="relative">
            {/* Visible Text Input (Readonly & Formatted) */}
            <input
              type="text"
              readOnly
              disabled={!isEditing}
              placeholder="Select end date"
              value={formatDisplayDate(formData.endDate)} // "24 Oct 2026" format
              className={inputClass("w-full h-[40px] px-3 rounded-[10px] border text-[14px] focus:outline-none transition-colors appearance-none cursor-pointer")}
            />
            {/* Custom Dropdown Icon */}
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-[#1C1C1C] pointer-events-none" />
            
            {/* Hidden Native Date Input (Picks actual date) */}
            <input
              type="date"
              disabled={!isEditing}
              value={formData.endDate}
              min={formData.startDate || undefined} // Prevent End date before Start date
              onChange={(e) => updateForm('endDate', e.target.value)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
            />
          </div>
        </div>
      </div>

      {/* --- DAYS OF WEEK --- */}
      <div className="flex flex-col gap-2">
         <div className="flex items-center justify-between gap-5">
           <div className='w-full' >
        <label className="text-[14px] font-semibold text-[#1C1C1C] mb-1.5">Days of week</label>
        
          <div className="flex gap-2.5 flex-1 mt-1">
            {DAYS.map((day) => {
                const isSelected = formData.selectedDays.includes(day.toLowerCase());
              return (
                <button
                  key={day}
                  type="button"
                  disabled={!isEditing}
                  onClick={() => handleDayToggle(day)}
                  className={cn(
                    'flex-1 h-[40px] rounded-[10px] text-[14px] font-medium transition-colors border border-transparent disabled:cursor-not-allowed',
                    isSelected
                      ? (isEditing ? 'bg-[#D0FF13] text-[#1C1C1C]' : 'bg-[#D4D4D4] text-[#1C1C1C]') 
                      : 'bg-[#F3F4F6] text-[#6B6B6B]'
                  )}
                >
                  {day}
                </button>
              )
            })}
          </div>
        </div>

          {/* Repeat Weekly Toggle */}
          <div className="flex flex-col items-center gap-2 shrink-0">
            <span className="text-[12px] font-semibold text-[#1C1C1C]">Repeat weekly</span>
            
            {isEditing ? (
              <Switch.Root
                checked={formData.repeatWeekly}
                onCheckedChange={(v) => updateForm('repeatWeekly', v)}
                className="relative h-[24px] w-[48px] rounded-full transition-colors data-[state=checked]:bg-[#00A431] data-[state=unchecked]:bg-[#D4D4D4]"
              >
                <Switch.Thumb className="block size-[19px] rounded-full bg-white shadow-sm transition-transform translate-x-[3px] data-[state=checked]:translate-x-[25px]" />
              </Switch.Root>
            ) : (
              <div className={cn(
                "flex items-center justify-center h-[24px] w-[48px] rounded-full text-[11px] font-bold tracking-wider transition-colors",
                formData.repeatWeekly 
                  ? "bg-[#00A431] text-white" 
                  : "bg-[#E5E5E5] text-[#6B6B6B]"
              )}>
                {formData.repeatWeekly ? "ON" : "OFF"}
              </div>
            )}
          </div>
          </div>
      </div>

      {/* --- INFO BANNER --- */}
      {formData.selectedDays.length > 0 && (
        <div className="flex items-center gap-2 bg-[#E8F1FF] p-3 rounded-[7px] ">
          <Info className="size-4 text-[#3B82F6] shrink-0" />
          <p className="text-[12px] font-medium leading-tight">
            The Deal repeat every <span className="font-bold text-[#3B82F6]">{formData.selectedDays.join(' and ')}</span> from <span className="font-bold text-[#3B82F6]">{formatDisplayDate(formData.startDate) || '...'}</span> to <span className="font-bold text-[#3B82F6]">{formatDisplayDate(formData.endDate) || '...'}</span>
          </p>
        </div>
      )}
    </div>
  );
}