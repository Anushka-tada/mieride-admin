// src/components/growth/geo-deals/form/rider-facing-preview.tsx
import {  MapPin } from 'lucide-react';
import type { GeoDealFormData } from '../create-panel';
import offerTerms from '@/assets/icons/offerTerms.svg';
import date from '@/assets/icons/date.svg';

interface RiderFacingPreviewProps {
  formData: GeoDealFormData;
}

export function RiderFacingPreview({ formData }: RiderFacingPreviewProps) {
  return (
<div>
     <h2 className="text-[16px] font-bold text-[#1C1C1C] mb-[15px]">Rider-Facing Preview</h2>
    <div className="bg-white px-4 py-4 rounded-[15px] border border-[#E5E5E5] flex flex-col h-full">
     
      
      {/* Image Preview */}
      <div className="w-full h-[180px] bg-[#F3F4F6] rounded-[12px] overflow-hidden mb-4 relative">
        {formData.image ? (
          <img src={formData.image} alt="Deal" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#9CA3AF] text-[13px]">
            No image uploaded
          </div>
        )}
      </div>

      {/* Text Content */}
      <div className="flex-1 flex flex-col">
        <h3 className="text-[20px] font-bold text-[#1C1C1C] leading-tight">
          {formData.riderTitle || 'Title'}
        </h3>
        <p className="text-[16px] font-medium text-[#6B6B6B] mt-1">
          {formData.riderSubtitle || 'Subtitle'}
        </p>

        <div className="h-[0.5px] w-full bg-[#6B6B6B] my-4" />

        {/* Details List */}
        <div className="flex flex-col gap-2.5">
          
          {/* When to use */}
          <div className="flex items-start gap-2.5">
            <div className="flex items-center justify-center bg-[#F7F7F7] rounded-[10px] size-[40px]">
               <img src={date}/>
            </div>
            <div>
              <p className="text-[16px] font-semibold text-[#1C1C1C]">When to use</p>
              <p className="text-[12px] text-[#6B6B6B]">{formData.whenToUse || 'Text'}</p>
            </div>
          </div>

          {/* Where it applies */}
          <div className="flex items-start gap-2.5">
            <div className="flex items-center justify-center bg-[#F7F7F7] rounded-[10px] size-[40px]">
            
              <MapPin className="size-5 text-[#1C1C1C]" />
            </div>
            <div>
              <p className="text-[16px] font-semibold text-[#1C1C1C]">Where it applies</p>
              <p className="text-[12px] text-[#6B6B6B]">{formData.whereItApplies || 'Text'}</p>
            </div>
          </div>

          {/* Offer terms */}
          <div className="flex items-start gap-2.5">
            <div className="flex items-center justify-center bg-[#F7F7F7] rounded-[10px] size-[40px]">
             <img src={offerTerms} />
            </div>
            <div>
              <p className="text-[16px] font-semibold text-[#1C1C1C]">Offer terms</p>
              <p className="text-[12px] text-[#6B6B6B]">{formData.offerTerms || 'Text'}</p>
            </div>
          </div>

        </div>
      </div>

      {/* Action Buttons (Mock) */}
      <div className="flex items-center gap-2 mt-6">
        <button className="flex-1 h-[40px] rounded-full border border-[#6B6B6B] bg-[#F7F7F7] text-[14px] font-semibold text-[#6B6B6B] hover:bg-gray-50 transition-colors">
          Close
        </button>
        <button className="flex-1 h-[40px] rounded-full bg-[#E5E5E5] text-[14px] font-semibold text-[#1C1C1C] cursor-default">
          Book Now
        </button>
      </div>
    </div>
    </div>
  );
}