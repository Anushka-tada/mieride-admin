// import { Copy, X } from 'lucide-react';
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogTitle,
// } from '@/components/common/ui/dialog';
// import { cn } from '@/utils/cn';
// import { formatInstant } from '@/utils/date-time';
// import type { EmailMessage } from '@/types/email.types';

// interface Props {
//   email: EmailMessage | null;
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
// }

// export function EmailViewDialog({ email, open, onOpenChange }: Props) {
//   if (!email) return null;

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent
//         // 👇 Background overlay
//         overlayClassName={cn(
//           'fixed left-[240px] right-0 top-[62px] z-40 h-[74px]',
//           'bg-black/20 backdrop-blur-sm',
//           '!bottom-auto',
//         )}
//         // 👇 Bottom Slide-up Panel (Same as CorridorFormDialog)
//         className={cn(
//           'fixed bottom-0 left-[240px] right-0 top-[136px] z-50',
//           'w-auto max-w-none translate-x-0 translate-y-0',
//           'flex flex-col p-0 bg-transparent',
//           'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
//           'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
//         )}
//       >
//         <DialogTitle className="sr-only">Email Details</DialogTitle>
//         <DialogDescription className="sr-only">
//           Read the full email message.
//         </DialogDescription>

//         {/* 👇 Top-Right Close Button */}
//         <DialogClose asChild>
//           <button
//             type="button"
//             aria-label="Close"
//             className={cn(
//               'absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]',
//               'flex items-center justify-center gap-1.5 rounded-t-[10px]',
//               'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-medium text-white',
//               'transition-colors hover:bg-[#333333]',
//             )}
//           >
//             <X className="size-4" />
//             Close
//           </button>
//         </DialogClose>

//         {/* 👇 Main White Sheet */}
//         <div className="flex h-full w-full flex-col overflow-y-auto p-5 bg-white shadow-[0px_-10px_20px_0px_rgba(0,0,0,0.15)]">
          
//           {/* Header Section */}
//           <div className="flex items-start justify-between border-b border-[#E5E5E5] pb-5">
            
//             {/* Left: Sender Info */}
//             <div className="flex items-center gap-4">
//               <div className="flex size-[50px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] shadow-[4.17px_4.17px_16.67px_0px_rgba(0,0,0,0.2)] bg-[#E5E5E5]">
//                 {email.avatarUrl ? (
//                   <img src={email.avatarUrl} alt="" className="h-full w-full object-cover" />
//                 ) : (
//                   <span className="text-[16px] font-bold text-[#6B6B6B]">
//                     {email.senderName.slice(0, 2).toUpperCase()}
//                   </span>
//                 )}
//               </div>
              
//               <div>
//                 <p className="text-[18px] font-bold text-[#1C1C1C]">{email.senderName}</p>
//                 <div className="flex items-center gap-1.5 mt-0.5">
//                   <p className="text-[14px] font-medium text-[#6B6B6B]">{email.senderEmail}</p>
                  
//                   {/* Copy Button */}
//                   <button
//                     onClick={() => navigator.clipboard.writeText(email.senderEmail)}
//                     className="flex size-[20px] items-center justify-center rounded-[4px] bg-[#E5E5E5] text-[#1C1C1C] transition-colors hover:bg-[#D4D4D4]"
//                   >
//                     <Copy className="size-3" />
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Right: Date */}
//             <div className="text-[14px] font-medium text-[#1C1C1C] mt-1">
//               {formatInstant(email.date)}
//             </div>
//           </div>

//           {/* Body Section */}
//           <div className="flex-1  py-5">
//             <h3 className="text-[22px] font-bold text-[#1C1C1C] mb-4">
//               {email.subject}
//             </h3>
            
//             {/* HTML Content Box */}
//             <div 
//               className="rounded-[20px]  bg-[#F7F7F7] p-5 prose prose-sm max-w-none text-[13px] text-[#1C1C1C] leading-relaxed"
//               dangerouslySetInnerHTML={{ __html: email.body }}
//             />
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }

// api integrated

import { Copy, X } from 'lucide-react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { cn } from '@/utils/cn';
import { formatInstant } from '@/utils/date-time';
import type { EmailMessage } from '@/types/email.types';

interface Props {
  email: EmailMessage | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EmailViewDialog({ email, open, onOpenChange }: Props) {
  if (!email) return null;

  return (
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
          'flex flex-col p-0 bg-transparent',
          'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only">Email Details</DialogTitle>
        <DialogDescription className="sr-only">
          Read the full email message.
        </DialogDescription>

        <DialogClose asChild>
          <button
            type="button"
            aria-label="Close"
            className={cn(
              'absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]',
              'flex items-center justify-center gap-1.5 rounded-t-[10px]',
              'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-medium text-white',
              'transition-colors hover:bg-[#333333]',
            )}
          >
            <X className="size-4" />
            Close
          </button>
        </DialogClose>

        <div className="flex h-full w-full flex-col overflow-y-auto p-5 bg-white shadow-[0px_-10px_20px_0px_rgba(0,0,0,0.15)]">
          
          {/* Header Section */}
          <div className="flex items-start justify-between border-b border-[#E5E5E5] pb-5">
            <div className="flex items-center gap-4">
              <div className="flex size-[50px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] shadow-[4.17px_4.17px_16.67px_0px_rgba(0,0,0,0.2)] bg-[#E5E5E5]">
                {email.avatarUrl ? (
                  <img src={email.avatarUrl} alt="" className="h-full w-full object-cover" />
                ) : (
                  <span className="text-[16px] font-bold text-[#6B6B6B]">
                    {email.senderName.slice(0, 2).toUpperCase()}
                  </span>
                )}
              </div>
              
              <div>
                <p className="text-[18px] font-bold text-[#1C1C1C]">{email.senderName}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <p className="text-[14px] font-medium text-[#6B6B6B]">{email.senderEmail}</p>
                  <button
                    onClick={() => navigator.clipboard.writeText(email.senderEmail)}
                    className="flex size-[20px] items-center justify-center rounded-[4px] bg-[#E5E5E5] text-[#1C1C1C] transition-colors hover:bg-[#D4D4D4]"
                  >
                    <Copy className="size-3" />
                  </button>
                </div>
              </div>
            </div>

            <div className="text-[14px] font-medium text-[#1C1C1C] mt-1">
              {formatInstant(email.date)}
            </div>
          </div>

          {/* Body Section */}
          <div className="flex-1 py-5">
            <h3 className="text-[22px] font-bold text-[#1C1C1C] mb-4">
              {email.subject}
            </h3>
            
           <div 
              className="rounded-[20px] bg-[#F7F7F7] p-6 text-[13px] text-[#1C1C1C] leading-relaxed whitespace-pre-wrap font-sans"
            >
              {email.bodyText}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}