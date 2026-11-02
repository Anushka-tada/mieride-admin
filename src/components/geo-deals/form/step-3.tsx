// // src/components/growth/geo-deals/form/step-3.tsx
// import { useState, useRef, useEffect } from 'react';
// import { ChevronDown, Check } from 'lucide-react';
// import { cn } from '@/utils/cn';
// import type { GeoDealFormData } from '../create-panel';
// import uploadCloud from '@/assets/icons/cloudUpload.svg';
// import deleteIcon from '@/assets/icons/deleteIcon.svg';

// const CORRIDORS = [
//   "Caledon → Bolton → Woodbridge → Vaughan",
//   "Brampton → Bolton",
//   "Brampton → Woodbridge → Vaughan",
//   "Caledon → Brampton",
//   "Brampton → Mississauga → Etobicoke",
//   "Vaughan → Woodbridge → Etobicoke → Mississauga",
//   "Brampton → Halton Hills → Hornby → Milton",
//   "Mississauga → Hornby → Milton → Cambridge → Kitchener → Waterloo",
//   "Brampton → Hornby → Milton → Cambridge → Kitchener → Waterloo",
//   "Etobicoke → Mississauga → Oakville → Burlington → Hamilton",
//   "Milton → Oakville → Burlington → Hamilton",
//   "Hamilton → Cambridge → Kitchener → Waterloo",
// ];

// interface Step3Props {
//   formData: GeoDealFormData;
//   updateForm: <K extends keyof GeoDealFormData>(key: K, value: GeoDealFormData[K]) => void;
//   handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
//   isEditing: boolean;
// }

// export function Step3({ formData, updateForm, handleImageUpload, isEditing }: Step3Props) {
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const dropdownRef = useRef<HTMLDivElement>(null);

//   // Close dropdown on outside click
//   useEffect(() => {
//     const handleOutsideClick = (e: MouseEvent) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
//         setIsDropdownOpen(false);
//       }
//     };
//     document.addEventListener('mousedown', handleOutsideClick);
//     return () => document.removeEventListener('mousedown', handleOutsideClick);
//   }, []);

//   const inputClass = (baseClass: string) => cn(
//     baseClass,
//     isEditing 
//       ? "bg-white border-[#a2a2a2] text-[#1C1C1C] focus:border-[#1C1C1C]" 
//       : "bg-[#E5E5E5] border-transparent text-[#1C1C1C] font-medium text-[14px] cursor-not-allowed focus:border-transparent"
//   );

//   return (
//     <div className="bg-white px-5 py-4 rounded-[15px] border border-[#E5E5E5] flex flex-col gap-4">
      
//       {/* Header */}
//       <div>
//         <h2 className="text-[16px] font-bold text-[#1C1C1C]">Rider-Facing Details</h2>
//         <p className="text-[12px] text-[#000000] ">Explain when the offer can be used and any important conditions.</p>
//       </div>

//       <div className="flex flex-col gap-2.5">
//         {/* Title */}
//         <div className="flex flex-col gap-1">
//           <label className="text-[12px] font-semibold text-[#1C1C1C]">Title</label>
//           <input
//             type="text"
//             disabled={!isEditing}
//             placeholder="Enter title"
//             value={formData.riderTitle}
//             onChange={(e) => updateForm('riderTitle', e.target.value)}
//             className={inputClass("h-[40px] px-3 rounded-[10px] border border-[#6B6B6B] text-[14px] focus:outline-none transition-colors")}
//           />
//         </div>

//         {/* Subtitle */}
//         <div className="flex flex-col gap-1">
//           <label className="text-[12px] font-semibold text-[#1C1C1C]">Subtitle</label>
//           <input
//             type="text"
//             disabled={!isEditing}
//             placeholder="Enter subtitle"
//             value={formData.riderSubtitle}
//             onChange={(e) => updateForm('riderSubtitle', e.target.value)}
//             className={inputClass("h-[40px] px-3 rounded-[10px] border border-[#6B6B6B] text-[14px] focus:outline-none transition-colors")}
//           />
//         </div>

//         {/* When to use */}
//         <div className="flex flex-col gap-1">
//           <label className="text-[12px] font-semibold text-[#1C1C1C]">When to use</label>
//           <input
//             type="text"
//             disabled={!isEditing}
//             placeholder="Enter text"
//             value={formData.whenToUse}
//             onChange={(e) => updateForm('whenToUse', e.target.value)}
//             className={inputClass("h-[40px] px-3 rounded-[10px] border border-[#6B6B6B] text-[14px] focus:outline-none transition-colors")}
//           />
//         </div>

//         {/* Where it applies (Custom Dropdown) */}
//         <div className="flex flex-col gap-1 relative" ref={dropdownRef}>
//           <label className="text-[12px] font-semibold text-[#1C1C1C]">Where it applies</label>
          
//           <div 
//             onClick={() => isEditing && setIsDropdownOpen(!isDropdownOpen)}
//             className={inputClass("h-[40px] px-3 rounded-[10px] border border-[#6B6B6B] text-[14px] flex items-center justify-between cursor-pointer transition-colors")}
//           >
//             <span className={cn("truncate", !formData.whereItApplies && "text-[#6B6B6B]")}>
//               {formData.whereItApplies || "Select corridor"}
//             </span>
//             <ChevronDown className="size-4 text-[#1C1C1C]" />
//           </div>

//           {/* Dropdown Menu */}
//           {isDropdownOpen && isEditing && (
//             <div className="absolute top-[65px] left-0 w-full bg-white border border-[#E5E5E5] rounded-[10px] shadow-[0px_8px_30px_rgba(0,0,0,0.12)] z-50 max-h-[250px] overflow-y-auto">
//               {CORRIDORS.map((corridor) => (
//                 <div
//                   key={corridor}
//                   onClick={() => {
//                     updateForm('whereItApplies', corridor);
//                     setIsDropdownOpen(false);
//                   }}
//                   className={cn(
//                     "px-4 py-3 text-[13px] cursor-pointer hover:bg-[#F3F4F6] flex items-center justify-between",
//                     formData.whereItApplies === corridor ? "bg-[#F3F4F6] font-semibold" : "text-[#1C1C1C]"
//                   )}
//                 >
//                   {corridor}
//                   {formData.whereItApplies === corridor && <Check className="size-4 text-[#1C1C1C]" />}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Offer terms */}
//         <div className="flex flex-col gap-1">
//           <label className="text-[12px] font-semibold text-[#1C1C1C]">Offer terms</label>
//           <input
//             disabled={!isEditing}
//             placeholder="Enter text"
//             value={formData.offerTerms}
//             onChange={(e) => updateForm('offerTerms', e.target.value)}
//             className={inputClass("min-h-[40px] py-2 px-3 rounded-[10px] border border-[#6B6B6B] text-[14px] focus:outline-none transition-colors resize-none")}
//           />
//         </div>

//         {/* Deal image */}
//         <div className="flex flex-col gap-1">
//           <label className="text-[12px] font-semibold text-[#1C1C1C]">Deal image</label>
          
//           {/* 👇 Yahan styling constant kar di hai (isEditing wali condition hata di) */}
//           <div className="relative border border-[#E5E5E5] rounded-[15px] p-4 flex items-center gap-2.5 transition-colors bg-[#F7F7F7] hover:bg-[#F3F4F6]">
            
//             <div className="size-[50px] bg-[#E5E5E5] rounded-[10px] flex items-center justify-center shrink-0">
//               <img src={uploadCloud} alt="upload" />
//             </div>
            
//             <div className="flex flex-col">
//               <p className="text-[16px] font-semibold text-[#1C1C1C]">Upload PNG or JPG</p>
//               <p className="text-[12px] text-[#6B6B6B] mt-0.5">
//                 {formData.fileName || 'Recommended 1200 x 600px'}
//               </p>
//             </div>

//             {/* 👇 Delete icon sirf tab dikhega jab file ho AUR editing true ho */}
//             {formData.fileName && isEditing && (
//               <button 
//                 type="button"
//                 onClick={() => { updateForm('fileName', ''); updateForm('image', null); }} 
//                 className="ml-auto p-2 text-[#EF4444] hover:bg-red-50 rounded-full transition-colors"
//               >
//                <img src={deleteIcon} alt="delete" />
//               </button>
//             )}
            
//             <input 
//               type="file" 
//               disabled={!isEditing}
//               className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed" 
//               accept="image/png, image/jpeg" 
//               onChange={handleImageUpload} 
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // src/components/growth/geo-deals/form/step-3.tsx
//api integrated
// src/components/growth/geo-deals/form/step-3.tsx
import { useState, useRef, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { GeoDealFormData } from '../create-panel';
import { corridorsQuery } from '../hooks/use-geo-deals';
import uploadCloud from '@/assets/icons/cloudUpload.svg';
import deleteIcon from '@/assets/icons/deleteIcon.svg';

interface Step3Props {
  formData: GeoDealFormData;
  updateForm: <K extends keyof GeoDealFormData>(key: K, value: GeoDealFormData[K]) => void;
  handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isEditing: boolean;
}

export function Step3({ formData, updateForm, handleImageUpload, isEditing }: Step3Props) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  // 👇 FIX: Yahan se <Corridor[]> hata diya hai. TanStack Query khud type le lega.
  const { data: corridors = [] } = useQuery(corridorsQuery());

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const inputClass = (baseClass: string) => cn(
    baseClass,
    isEditing 
      ? "bg-white border-[#a2a2a2] text-[#1C1C1C] focus:border-[#1C1C1C]" 
      : "bg-[#E5E5E5] border-transparent text-[#1C1C1C] font-medium text-[14px] cursor-not-allowed focus:border-transparent"
  );

  return (
    <div className="bg-white px-5 py-4 rounded-[15px] border border-[#E5E5E5] flex flex-col gap-4">
      <div>
        <h2 className="text-[16px] font-bold text-[#1C1C1C]">Rider-Facing Details</h2>
        <p className="text-[12px] text-[#000000] ">Explain when the offer can be used and any important conditions.</p>
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="flex flex-col gap-1">
          <label className="text-[12px] font-semibold text-[#1C1C1C]">Title</label>
          <input type="text" disabled={!isEditing} placeholder="Enter title" value={formData.riderTitle} onChange={(e) => updateForm('riderTitle', e.target.value)} className={inputClass("h-[40px] px-3 rounded-[10px] border border-[#6B6B6B] text-[14px] focus:outline-none transition-colors")} />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[12px] font-semibold text-[#1C1C1C]">Subtitle</label>
          <input type="text" disabled={!isEditing} placeholder="Enter subtitle" value={formData.riderSubtitle} onChange={(e) => updateForm('riderSubtitle', e.target.value)} className={inputClass("h-[40px] px-3 rounded-[10px] border border-[#6B6B6B] text-[14px] focus:outline-none transition-colors")} />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[12px] font-semibold text-[#1C1C1C]">When to use</label>
          <input type="text" disabled={!isEditing} placeholder="Enter text" value={formData.whenToUse} onChange={(e) => updateForm('whenToUse', e.target.value)} className={inputClass("h-[40px] px-3 rounded-[10px] border border-[#6B6B6B] text-[14px] focus:outline-none transition-colors")} />
        </div>

        {/* Dynamic Corridor Dropdown */}
        <div className="flex flex-col gap-1 relative" ref={dropdownRef}>
          <label className="text-[12px] font-semibold text-[#1C1C1C]">Where it applies</label>
          <div onClick={() => isEditing && setIsDropdownOpen(!isDropdownOpen)} className={inputClass("h-[40px] px-3 rounded-[10px] border border-[#6B6B6B] text-[14px] flex items-center justify-between cursor-pointer transition-colors")}>
            <span className={cn("truncate", !formData.whereItApplies && "text-[#6B6B6B]")}>{formData.whereItApplies || "Select corridor"}</span>
            <ChevronDown className="size-4 text-[#1C1C1C]" />
          </div>

          {isDropdownOpen && isEditing && (
            <div className="absolute top-[65px] left-0 w-full bg-white border border-[#E5E5E5] rounded-[10px] shadow-[0px_8px_30px_rgba(0,0,0,0.12)] z-50 max-h-[250px] overflow-y-auto">
              {corridors.map((corridor) => {
                // 👇 Yahan bhi koi error nahi aayega kyunki corridor ka type ab properly infer ho raha hai
                const label = corridor.cities.map((city) => city.name).join(' → ');
                
                return (
                  <div
                    key={corridor.id}
                    onClick={() => {
                      updateForm('corridorId', corridor.id);
                      updateForm('whereItApplies', label);
                      setIsDropdownOpen(false);
                    }}
                    className={cn("px-4 py-3 text-[13px] cursor-pointer hover:bg-[#F3F4F6] flex items-center justify-between", formData.corridorId === corridor.id ? "bg-[#F3F4F6] font-semibold" : "text-[#1C1C1C]")}
                  >
                    <span className="truncate">{label}</span>
                    {formData.corridorId === corridor.id && <Check className="size-4 text-[#1C1C1C] shrink-0 ml-2" />}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[12px] font-semibold text-[#1C1C1C]">Offer terms</label>
          <input disabled={!isEditing} placeholder="Enter text" value={formData.offerTerms} onChange={(e) => updateForm('offerTerms', e.target.value)} className={inputClass("min-h-[40px] py-2 px-3 rounded-[10px] border border-[#6B6B6B] text-[14px] focus:outline-none transition-colors resize-none")} />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[12px] font-semibold text-[#1C1C1C]">Deal image</label>
          <div className="relative border border-[#E5E5E5] rounded-[15px] p-4 flex items-center gap-2.5 transition-colors bg-[#F7F7F7] hover:bg-[#F3F4F6]">
            <div className="size-[50px] bg-[#E5E5E5] rounded-[10px] flex items-center justify-center shrink-0"><img src={uploadCloud} alt="upload" /></div>
            <div className="flex flex-col">
              <p className="text-[16px] font-semibold text-[#1C1C1C]">Upload PNG or JPG</p>
              <p className="text-[12px] text-[#6B6B6B] mt-0.5">{formData.fileName || 'Recommended 1200 x 600px'}</p>
            </div>
            {formData.fileName && isEditing && (
              <button type="button" onClick={() => { updateForm('fileName', ''); updateForm('image', null); updateForm('imageFile', null); }} className="ml-auto p-2 text-[#EF4444] hover:bg-red-50 rounded-full transition-colors">
               <img src={deleteIcon} alt="delete" />
              </button>
            )}
            <input type="file" disabled={!isEditing} className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed" accept="image/png, image/jpeg" onChange={handleImageUpload} />
          </div>
        </div>
      </div>
    </div>
  );
}