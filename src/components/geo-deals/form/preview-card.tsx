// src/components/growth/geo-deals/form/preview-card.tsx
import { ArrowRight } from 'lucide-react';
import type { GeoDealFormData } from '../create-panel';

interface PreviewCardProps {
  formData: GeoDealFormData;
}

export function PreviewCard({ formData }: PreviewCardProps) {
  const hasContent = Boolean(formData.title || formData.discount);

  return (
    <div className="bg-white px-5 py-4 h-full rounded-[15px] border border-[#E5E5E5] flex flex-col">
      <h2 className="text-[16px] font-bold text-[#1C1C1C] mb-4">Preview</h2>
      
      {/* 👇 Parent se p-5 hata diya hai */}
      <div className="relative w-full h-[180px] bg-[#F3F4F6] rounded-[14px] overflow-hidden">
        
        {/* Image Container */}
        {formData.image && (
          <img 
            src={formData.image} 
            alt="Preview" 
            className="absolute inset-0 w-full h-full object-cover" 
          />
        )}
        
        {hasContent && (
          // 👇 p-5 yahan andar add kar diya hai taaki text aur button sahi jagah rahe
          <div className="relative z-10 flex flex-col justify-between h-full w-full p-5"> 
            
            {/* Dark Gradient Overlay (Ab ye puri image ko cover karega) */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent -z-10" />
            
            <div className="space-y-1">
              {formData.discount && (
                <span className="text-[28px] font-extrabold text-white leading-none block">
                  {formData.discount}% OFF
                </span>
              )}
              <p className="text-[19px] font-bold text-white leading-tight">
                {formData.title}
              </p>
              <p className="text-[13px] font-medium text-gray-200 mt-0.5 mb-3">
                {formData.selectedDays.length > 0 ? formData.selectedDays.join(' & ') : ''}
              </p>
            </div>

            {/* View Offer Button */}
            <button 
              type="button"
              className="bg-[#D0FF13] text-[#1C1C1C] w-fit px-4 py-1.5 rounded-full text-[11px] font-bold inline-flex items-center gap-1 hover:bg-[#b8e00f] transition-colors self-start"
            >
              View offer <ArrowRight className="size-3" strokeWidth={2} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}