import { Copy, Check } from 'lucide-react';
import { useState, useRef, useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

interface CopyTooltipProps {
  value: string;
  children: ReactNode;
  className?: string; // Wrapper ki class (e.g., inline-block)
}

export function CopyTooltip({ value, children, className = 'relative inline-block' }: CopyTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ top: 0, left: 0 });

  // Click handler trigger karne ke liye
  const handleTriggerClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Row expand hone se roke
    if (isOpen) {
      setIsOpen(false);
      return;
    }
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setCoords({
        top: rect.bottom + 8,
        left: rect.left + rect.width / 2,
      });
    }
    setIsOpen(true);
  };

  // Copy logic
  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(value);
    setCopied(true);
 
    setTimeout(() => {
      setCopied(false);
      setIsOpen(false);
    }, 1500);
  };

  // Bahar click ya scroll hone par band karne ke liye
  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (e: MouseEvent) => {
      // Agar click trigger ke bahar hua hai toh close karein
      if (triggerRef.current && !triggerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    
    const handleScroll = () => setIsOpen(false);

    document.addEventListener('click', handleOutsideClick);
    window.addEventListener('scroll', handleScroll, true);

    return () => {
      document.removeEventListener('click', handleOutsideClick);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [isOpen]);

  return (
    <div ref={triggerRef} className={className} onClick={handleTriggerClick}>
      {children}

      {isOpen && createPortal(
        <div 
          className="fixed z-[999] -translate-x-1/2 transform"
          style={{ top: coords.top, left: coords.left }}
          onClick={(e) => e.stopPropagation()} 
        >
          {/* Arrow */}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 border-b-4 border-l-4 border-r-4 border-b-[#1C1C1C] border-l-transparent border-r-transparent" />
          
          {/* Box */}
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-md bg-[#1C1C1C] px-2.5 py-1 text-[10px] font-medium text-white shadow-xl transition-colors hover:bg-[#333]"
          >
            {copied ? (
              <Check className="size-2.5 text-[#D0FF13]" />
            ) : (
              <Copy className="size-2.5" />
            )}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>,
        document.body
      )}
    </div>
  );
}