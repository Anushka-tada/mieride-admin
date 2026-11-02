/* eslint-disable react-hooks/set-state-in-effect */
// /* eslint-disable react-hooks/set-state-in-effect */
// import { useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router';
// import { useQuery } from '@tanstack/react-query';
// import { ArrowLeft, ArrowRight, Pencil } from 'lucide-react'; 
// import { cn } from '@/utils/cn';
// import { paths } from '@/config/paths';

// import { Step1 } from './form/step-1';
// import { Step2 } from './form/step-2';
// import { Step3 } from './form/step-3';
// import { PreviewCard } from './form/preview-card';
// import { RiderFacingPreview } from './form/rider-facing-preview'; 
// import { geoDealDetailQuery } from './hooks/use-geo-deals';

// export interface GeoDealFormData {
//   title: string;
//   discount: string;
//   image: string | null;
//   fileName: string;
//   startDate: string;
//   endDate: string;
//   selectedDays: string[];
//   repeatWeekly: boolean;
//   address: string;
//   appliesWhen: 'pickup' | 'dropoff' | 'either';
//   riderTitle: string;
//   riderSubtitle: string;
//   whenToUse: string;
//   whereItApplies: string;
//   offerTerms: string;
// }

// interface Props {
//   mode?: 'create' | 'view';
// }

// const STEPS = [
//   { label: 'Step-1', bg: '#F3FFC4' },
//   { label: 'Step-2', bg: '#E7FF88' },
//   { label: 'Final Step', bg: '#D0FF13' },
// ];

// export function CreateGeoDealPanel({ mode = 'create' }: Props) {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const [step, setStep] = useState(1);
//   const [isEditing, setIsEditing] = useState(mode === 'create');

//   const [formData, setFormData] = useState<GeoDealFormData>({
//     title: '', 
//     discount: '', 
//     image: null, 
//     fileName: '', 
//     startDate: '', 
//     endDate: '', 
//     selectedDays: [], 
//     repeatWeekly: false, 
//     address: '', 
//     appliesWhen: 'either', 
//     riderTitle: '', 
//     riderSubtitle: '', 
//     whenToUse: '', 
//     whereItApplies: '', 
//     offerTerms: '',
//   });

//   const { data: apiData } = useQuery(geoDealDetailQuery(id));

//   useEffect(() => {
//     if (apiData) {
//       setFormData({
//         title: apiData.name || '',
//         discount: apiData.discount?.replace('%', '') || '',
//         image: apiData.image || null,
//         fileName: apiData.fileName || '',
//         startDate: apiData.startDate || '',
//         endDate: apiData.endDate || '',
//         selectedDays: apiData.selectedDays || [],
//         repeatWeekly: apiData.repeatWeekly || false,
//         address: apiData.lockedAddress || '',
//         appliesWhen: apiData.appliesWhen || 'either',
//         riderTitle: apiData.riderTitle || '',
//         riderSubtitle: apiData.riderSubtitle || '',
//         whenToUse: apiData.whenToUse || '',
//         whereItApplies: apiData.whereItApplies || '',
//         offerTerms: apiData.offerTerms || '',
//       });
//     }
//   }, [apiData]);

//   const updateForm = <K extends keyof GeoDealFormData>(key: K, value: GeoDealFormData[K]) => {
//     setFormData((prev) => ({ ...prev, [key]: value }));
//   };

//   const handleDayToggle = (day: string) => {
//     if (!isEditing) return;
//     setFormData((prev) => ({
//       ...prev,
//       selectedDays: prev.selectedDays.includes(day)
//         ? prev.selectedDays.filter((d) => d !== day)
//         : [...prev.selectedDays, day],
//     }));
//   };

//   const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (!isEditing) return;
//     const file = e.target.files?.[0];
//     if (file) {
//       updateForm('fileName', file.name);
//       updateForm('image', URL.createObjectURL(file));
//     }
//   };

//   const isStep1Valid = Boolean(formData.title && formData.discount && formData.startDate && formData.endDate);
//   const isStep2Valid = Boolean(formData.address);

//   return (
//     <div className="flex flex-col min-h-screen pb-24 relative w-full">
//       <div className="flex items-start justify-between mb-5">
//         <div>
//           <h1 className="text-[20px] font-bold text-[#1C1C1C]">
//             {mode === 'create' ? 'Create Geo Deal' : 'Geo Deal Details'}
//           </h1>
//           <p className="text-[14px] font-medium text-[#000000] ">
//             Add the location, discount and customer-facing offer details.
//           </p>
//         </div>
        
//         <div className="flex items-center rounded-full border border-[#E5E5E5] bg-white">
//           {STEPS.map((item, i) => {
//             const s = i + 1;
//             const reached = step >= s;
//             return (
//               <div
//                 key={s}
//                 style={{
//                   zIndex: STEPS.length - i,
//                   backgroundColor: reached ? item.bg : 'transparent',
//                 }}
//                 className={cn(
//                   'relative flex items-center justify-center rounded-full py-[9px] text-[14px] font-semibold text-[#1C1C1C] transition-all duration-300',
//                   i === 0 ? 'px-10' : '-ml-8 pl-[72px] pr-10',
//                   reached && 'shadow-[2px_0px_10px_0px_rgba(0,0,0,0.25)]'
//                 )}
//               >
//                 {item.label}
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       <div className="flex-1 flex gap-5">
//         <div className="flex-1 flex flex-col gap-6">
//           {step === 1 && (
//             <Step1 
//               formData={formData} 
//               updateForm={updateForm} 
//               handleDayToggle={handleDayToggle} 
//               handleImageUpload={handleImageUpload} 
//               isEditing={isEditing} 
//             />
//           )}
//           {step === 2 && (
//             <Step2 
//               formData={formData} 
//               updateForm={updateForm} 
//               isEditing={isEditing} 
//             />
//           )}
//           {step === 3 && (
//             <Step3 
//               formData={formData} 
//               updateForm={updateForm} 
//               handleImageUpload={handleImageUpload} 
//               isEditing={isEditing} 
//             />
//           )}
//         </div>

//         {(step === 1 || step === 3) && (
//           <div className="w-[400px] shrink-0">
//             {step === 1 && <PreviewCard formData={formData} />}
//             {step === 3 && <RiderFacingPreview formData={formData} />}
//           </div>
//         )}
//       </div>

//       <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between z-10">
//         <button
//           onClick={() => step === 1 ? navigate(paths.growthGeoDeals) : setStep(step - 1)}
//           className="flex items-center justify-center gap-2 h-[50px] w-[150px] px-6 rounded-[10px] border border-[#1C1C1C] bg-white text-[16px] font-semibold text-[#1C1C1C] hover:bg-gray-50 transition-colors shadow-[2px_0px_10px_0px_rgba(0,0,0,0.25)]"
//         >
//           <ArrowLeft className="size-4" /> Back
//         </button>

//         <div className="flex items-center gap-3">
//           {mode === 'view' && !isEditing && (
//             <button
//               onClick={() => setIsEditing(true)}
//               className="flex items-center justify-center gap-2 h-[50px] w-[150px] rounded-[10px] border border-[#1C1C1C] bg-white text-[16px] font-semibold text-[#1C1C1C] hover:bg-gray-50 transition-colors shadow-[2px_0px_10px_0px_rgba(0,0,0,0.25)]"
//             >
//               <Pencil className="size-4" /> Edit
//             </button>
//           )}

//           {step < 3 ? (
//             <button
//               onClick={() => setStep(step + 1)}
//               disabled={isEditing ? (step === 1 ? !isStep1Valid : !isStep2Valid) : false}
//               className="flex items-center justify-center gap-2 h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white hover:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
//             >
//               {mode === 'view' && isEditing ? 'Save & Continue' : 'Next'} <ArrowRight className="size-4" />
//             </button>
//           ) : (
//             <button
//               className="flex items-center justify-center gap-2 h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white hover:bg-black transition-colors shadow-sm"
//             >
//               {isEditing ? 'Save & Publish' : 'Save'}
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


// api integrated

import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, Pencil } from 'lucide-react'; 
import { cn } from '@/utils/cn';
import { paths } from '@/config/paths';

import { Step1 } from './form/step-1';
import { Step2 } from './form/step-2';
import { Step3 } from './form/step-3';
import { PreviewCard } from './form/preview-card';
import { RiderFacingPreview } from './form/rider-facing-preview'; 
import { geoDealDetailQuery, usePublishGeoDeal, useUpdateGeoDeal } from './hooks/use-geo-deals';
import type { GeoDealSlot } from '@/types/geo-deals.types';

// src/components/growth/geo-deals/create-panel.tsx

export interface GeoDealFormData {
  title: string;
  discount: string;
  image: string | null;
  imageFile: File | null;
  fileName: string;
  startDate: string;
  endDate: string;
  selectedDays: string[];
  repeatWeekly: boolean;
  address: string;
  lat: string;
  long: string;
  province: string;
  isAddressLocked: boolean;
  appliesWhen: 'pickup' | 'dropoff' | 'either';
  riderTitle: string;
  riderSubtitle: string;
  whenToUse: string;
  whereItApplies: string;
  corridorId: number | null;
  offerTerms: string;
  slots: GeoDealSlot[];
}

interface Props {
  mode?: 'create' | 'view';
}

const STEPS = [
  { label: 'Step-1', bg: '#F3FFC4' },
  { label: 'Step-2', bg: '#E7FF88' },
  { label: 'Final Step', bg: '#D0FF13' },
];

export function CreateGeoDealPanel({ mode = 'create' }: Props) {
  const navigate = useNavigate();
  const { id } = useParams();
  const [step, setStep] = useState(1);
  const [isEditing, setIsEditing] = useState(mode === 'create');
  
  const publishMutation = usePublishGeoDeal();
  const updateMutation = useUpdateGeoDeal();


  const [formData, setFormData] = useState<GeoDealFormData>({
    title: '', discount: '', image: null, imageFile: null, fileName: '', 
    startDate: '', endDate: '', selectedDays: [], repeatWeekly: false, 
    address: '', appliesWhen: 'either', riderTitle: '', riderSubtitle: '', 
    whenToUse: '', whereItApplies: '', corridorId: null, offerTerms: '', slots: [],
       lat: '',       
    long: '',         
    province: '',   
    isAddressLocked: false, 
  });

  const { data: apiData } = useQuery(geoDealDetailQuery(id));

  useEffect(() => {
    if (apiData) {
      setFormData({
        title: apiData.title || '',
        discount: apiData.discount_percent ? String(Number(apiData.discount_percent)) : '',
        image: apiData.image || null,
        imageFile: null,
        fileName: apiData.image ? 'Uploaded Image' : '',
        startDate: apiData.start_date || '',
        endDate: apiData.end_date || '',
        selectedDays: apiData.days_of_week || [],
        repeatWeekly: apiData.repeat_weekly || false,
        address: apiData.location || '',
        appliesWhen: apiData.applies_when || 'either',
        riderTitle: apiData.rider_title || '',
        riderSubtitle: apiData.rider_subtitle || '',
        whenToUse: apiData.when_to_use || '',
        whereItApplies: Array.isArray(apiData.where_it_applies) ? apiData.where_it_applies.join(' → ') : '',
        corridorId: apiData.corridor_id || null,
        offerTerms: apiData.offer_terms || '',
        slots: apiData.slots || [],
          lat: apiData.lat || '',      
        long: apiData.long || '',       
        province: apiData.province || '',  
        isAddressLocked: true,      
       
      });
    }
  }, [apiData]);

  const updateForm = <K extends keyof GeoDealFormData>(key: K, value: GeoDealFormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleDayToggle = (day: string) => {
    if (!isEditing) return;
    const lowerDay = day.toLowerCase();
    setFormData((prev) => ({
      ...prev,
      selectedDays: prev.selectedDays.includes(lowerDay)
        ? prev.selectedDays.filter((d) => d !== lowerDay)
        : [...prev.selectedDays, lowerDay],
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isEditing) return;
    const file = e.target.files?.[0];
    if (file) {
      updateForm('imageFile', file);
      updateForm('fileName', file.name);
      updateForm('image', URL.createObjectURL(file));
    }
  };

 // src/components/growth/geo-deals/create-panel.tsx

  const buildPayload = () => {
    const fd = new FormData();
    fd.append('title', formData.title);
    fd.append('discount_percent', formData.discount);
    fd.append('start_date', formData.startDate);
    fd.append('end_date', formData.endDate);
    
    formData.selectedDays.forEach(d => fd.append('days_of_week[]', d));
    
    fd.append('repeat_weekly', String(formData.repeatWeekly));
    fd.append('location', formData.address);
    fd.append('lat', formData.lat);
    fd.append('long', formData.long);
    fd.append('applies_when', formData.appliesWhen);
    fd.append('rider_title', formData.riderTitle);
    
    if (formData.riderSubtitle) fd.append('rider_subtitle', formData.riderSubtitle);
    if (formData.whenToUse) fd.append('when_to_use', formData.whenToUse);
    if (formData.corridorId) fd.append('corridor_id', String(formData.corridorId));
    if (formData.offerTerms) fd.append('offer_terms', formData.offerTerms);
    
    const validSlots = formData.slots.filter(
      (slot) => slot.weekday && slot.time && formData.selectedDays.includes(slot.weekday)
    );
    
    validSlots.forEach((slot, index) => {
      fd.append(`slots[${index}][weekday]`, slot.weekday);
      fd.append(`slots[${index}][time_type]`, slot.time_type);
      
      // 👇 FIX: Yahan se ':00' add karne wali condition hata di hai
      fd.append(`slots[${index}][time]`, slot.time); 
      
      fd.append(`slots[${index}][seats]`, String(slot.seats));
    });
    
    if (formData.imageFile) fd.append('image', formData.imageFile);
    return fd;
  };


  const handlePublish = () => {
    const payload = buildPayload();
    publishMutation.mutate(payload, {
      onSuccess: () => navigate(paths.growthGeoDeals),
    });
  };

  const handleSaveStep = () => {
    if (!id) return;
    const payload = buildPayload();
    updateMutation.mutate({ id, formData: payload }, {
      onSuccess: () => setIsEditing(false), // Edit mode close kar de
    });
  };

  const isStep1Valid = Boolean(formData.title && formData.discount && formData.startDate && formData.endDate && formData.selectedDays.length > 0);
  const isStep2Valid = Boolean(formData.address  && formData.isAddressLocked);

  return (
    <div className="flex flex-col min-h-screen pb-24 relative w-full">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h1 className="text-[20px] font-bold text-[#1C1C1C]">
            {mode === 'create' ? 'Create Geo Deal' : 'Geo Deal Details'}
          </h1>
          <p className="text-[14px] font-medium text-[#000000] ">
            Add the location, discount and customer-facing offer details.
          </p>
        </div>
        
        <div className="flex items-center rounded-full border border-[#E5E5E5] bg-white">
          {STEPS.map((item, i) => {
            const s = i + 1;
            const reached = step >= s;
            return (
              <div
                key={s}
                style={{ zIndex: STEPS.length - i, backgroundColor: reached ? item.bg : 'transparent' }}
                className={cn(
                  'relative flex items-center justify-center rounded-full py-[9px] text-[14px] font-semibold text-[#1C1C1C] transition-all duration-300',
                  i === 0 ? 'px-10' : '-ml-8 pl-[72px] pr-10',
                  reached && 'shadow-[2px_0px_10px_0px_rgba(0,0,0,0.25)]'
                )}
              >
                {item.label}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex-1 flex gap-5">
        <div className="flex-1 flex flex-col gap-6">
          {step === 1 && (
            <Step1 formData={formData} updateForm={updateForm} handleDayToggle={handleDayToggle} handleImageUpload={handleImageUpload} isEditing={isEditing} />
          )}
          {step === 2 && (
            <Step2 formData={formData} updateForm={updateForm} isEditing={isEditing} />
          )}
          {step === 3 && (
            <Step3 formData={formData} updateForm={updateForm} handleImageUpload={handleImageUpload} isEditing={isEditing} />
          )}
        </div>

        {(step === 1 || step === 3) && (
          <div className="w-[400px] shrink-0">
            {step === 1 && <PreviewCard formData={formData} />}
            {step === 3 && <RiderFacingPreview formData={formData} />}
          </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between z-10">
        <button
          onClick={() => step === 1 ? navigate(paths.growthGeoDeals) : setStep(step - 1)}
          className="flex items-center justify-center gap-2 h-[50px] w-[150px] px-6 rounded-[10px] border border-[#1C1C1C] bg-white text-[16px] font-semibold text-[#1C1C1C] hover:bg-gray-50 transition-colors shadow-[2px_0px_10px_0px_rgba(0,0,0,0.25)]"
        >
          <ArrowLeft className="size-4" /> Back
        </button>

        <div className="flex items-center gap-3">
          {mode === 'view' && !isEditing && (
            <button onClick={() => setIsEditing(true)} className="flex items-center justify-center gap-2 h-[50px] w-[150px] rounded-[10px] border border-[#1C1C1C] bg-white text-[16px] font-semibold text-[#1C1C1C] hover:bg-gray-50 transition-colors shadow-[2px_0px_10px_0px_rgba(0,0,0,0.25)]">
              <Pencil className="size-4" /> Edit
            </button>
          )}

    
          {step < 3 ? (
            <button
              onClick={() => {
                if (mode === 'view' && isEditing) handleSaveStep();
                setStep(step + 1);
              }}
              disabled={isEditing ? (step === 1 ? !isStep1Valid : !isStep2Valid) : false}
              className="flex items-center justify-center gap-2 h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white hover:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
            >
              {mode === 'view' && isEditing ? 'Save & Continue' : 'Next'} <ArrowRight className="size-4" />
            </button>
          ) : (
           
            isEditing && (
              <button
                onClick={mode === 'create' ? handlePublish : handleSaveStep}
                disabled={publishMutation.isPending || updateMutation.isPending}
                className="flex items-center justify-center gap-2 h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white hover:bg-black transition-colors shadow-sm disabled:opacity-50"
              >
                {publishMutation.isPending || updateMutation.isPending ? 'Saving...' : 'Save & Publish'}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}