// import { useState, useMemo } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { Copy } from 'lucide-react';
// import { cn } from '@/utils/cn';
// import { emailsQuery } from './hooks/use-email';
// import { EmailViewDialog } from './email-view-dialog';
// import type { EmailMessage, EmailFolder } from '@/types/email.types';

// export function EmailPanel() {
//   const [folder, setFolder] = useState<EmailFolder>('inbox');
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedEmail, setSelectedEmail] = useState<EmailMessage | null>(null);

//   const { data, isLoading } = useQuery(emailsQuery(folder));
//   const emails = data || [];

//   // PDF Rule: Client-side search on fullName, subject, and email
//   const filteredEmails = useMemo(() => {
//     if (!searchQuery) return emails;
//     const lowerQ = searchQuery.toLowerCase();
//     return emails.filter(
//       (e) =>
//         e.senderName.toLowerCase().includes(lowerQ) ||
//         e.subject.toLowerCase().includes(lowerQ) ||
//         e.senderEmail.toLowerCase().includes(lowerQ)
//     );
//   }, [emails, searchQuery]);

//   if (isLoading) return <div className="p-10 text-center">Loading...</div>;

//   return (
//     <div className="flex flex-col gap-5">
//       {/* Header & Tabs */}
//       <div className="flex items-end justify-between">
//         <div>
//           <h2 className="text-[20px] font-bold text-[#1C1C1C]">Email Settings</h2>
//           <p className="text-[14px] font-medium text-[#000000] ">
//             Manage your email address and communication preferences for account updates and notifications.
//           </p>
//         </div>

//         <div className="flex items-center  border-b border-[#E5E5E5]">
//           <button
//             onClick={() => { setFolder('inbox'); setSearchQuery(''); }}
//             className={cn(
//               'p-2 text-[14px] w-[120px] font-semibold text-[12px] transition-colors border-b-2',
//               folder === 'inbox' ? 'border-[#1C1C1C] text-[#1C1C1C]' : 'border-transparent text-[#1C1C1C] hover:text-[#1C1C1C]'
//             )}
//           >
//             Inbox
//           </button>
//           <button
//             onClick={() => { setFolder('spam'); setSearchQuery(''); }}
//             className={cn(
//               'p-2 text-[14px] w-[120px] font-semibold text-[12px] font-medium transition-colors border-b-2',
//               folder === 'spam' ? 'border-[#1C1C1C] text-[#1C1C1C]' : 'border-transparent text-[#1C1C1C] hover:text-[#1C1C1C]'
//             )}
//           >
//             Spam
//           </button>
//         </div>
//       </div>

    

//       {/* Email List */}
//       <div className="flex flex-col">
//         {filteredEmails.map((email) => (
//           <div
//             key={email.id}
//             onClick={() => setSelectedEmail(email)}
//             className="flex cursor-pointer items-center gap-4 border-b border-b-[#E5E5E5] border-t border-t-[7px] border-t-[#F9FAF4] bg-white p-[10px]"
//           >
//             {/* Sender Info */}
//             <div className="flex w-[260px] shrink-0 items-center  gap-[15px]">
//               <div className="flex size-[40px] shadow-[3.33px_3.33px_13.33px_0px_rgba(0,0,0,0.2)] shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-[#E5E5E5]">
//                 {email.avatarUrl ? (
//                   <img src={email.avatarUrl} alt="" className="h-full w-full object-cover" />
//                 ) : (
//                   <span className="text-[16px] font-bold text-[#6B6B6B]">
//                     {email.senderName.slice(0, 2).toUpperCase()}
//                   </span>
//                 )}
//               </div>
//               <div className="min-w-0 pt-0.5">
//                 <p className=" text-[16px] font-bold text-[#1C1C1C] leading-5">{email.senderName}</p>
//                 <div className="flex items-center gap-1.5 ">
//                   <p className="truncate text-[12px] text-[#6B6B6B]">{email.senderEmail}</p>
//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       navigator.clipboard.writeText(email.senderEmail);
//                     }}
//                     className="text-[#1C1C1C] p-1 bg-[#E5E5E5] rounded-[3.75px] "
//                   >
//                     <Copy className="size-3" />
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Email Content Snippet */}
//             <div className="min-w-0 flex-1 pr-4 pt-0.5">
//               <p className=" text-[14px] font-bold text-[#1C1C1C]">{email.subject}</p>
//               <p className="line-clamp-2 text-[12px] text-[#6B6B6B] mt-1 leading-relaxed">
//                 {email.preview}
//               </p>
//             </div>
//           </div>
//         ))}

//         {filteredEmails.length === 0 && (
//           <div className="py-20 text-center text-[#6B6B6B]">
//             {searchQuery ? 'No emails match your search.' : `No emails in ${folder}.`}
//           </div>
//         )}
//       </div>

//       {/* Email Viewer Dialog */}
//       <EmailViewDialog
//         email={selectedEmail}
//         open={selectedEmail !== null}
//         onOpenChange={(open) => !open && setSelectedEmail(null)}
//       />
//     </div>
//   );
// }

// api integrated

import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Copy } from 'lucide-react';
import { cn } from '@/utils/cn';
import { emailsQuery } from './hooks/use-email';
import { EmailViewDialog } from './email-view-dialog';
import type { EmailMessage, EmailFolder } from '@/types/email.types';

export function EmailPanel() {
  const [folder, setFolder] = useState<EmailFolder>('inbox');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEmail, setSelectedEmail] = useState<EmailMessage | null>(null);

  const { data, isLoading } = useQuery(emailsQuery(folder));
  const emails = data || [];


  const filteredEmails = useMemo(() => {
    const sortedEmails = [...emails].sort((a, b) => b.date.localeCompare(a.date));

    if (!searchQuery) return sortedEmails;

    const lowerQ = searchQuery.toLowerCase();
    return sortedEmails.filter(
      (e) =>
        e.senderName.toLowerCase().includes(lowerQ) ||
        e.subject.toLowerCase().includes(lowerQ) ||
        e.senderEmail.toLowerCase().includes(lowerQ)
    );
  }, [emails, searchQuery]);

  if (isLoading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="flex flex-col gap-5">
      {/* Header & Tabs */}
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-[20px] font-bold text-[#1C1C1C]">Email Settings</h2>
          <p className="text-[14px] font-medium text-[#000000]">
            Manage your email address and communication preferences for account updates and notifications.
          </p>
        </div>

        <div className="flex items-center border-b border-[#E5E5E5]">
          <button
            onClick={() => { setFolder('inbox'); setSearchQuery(''); }}
            className={cn(
              'p-2 text-[14px] w-[120px] font-semibold text-[12px] transition-colors border-b-2',
              folder === 'inbox' ? 'border-[#1C1C1C] text-[#1C1C1C]' : 'border-transparent text-[#1C1C1C] hover:text-[#1C1C1C]'
            )}
          >
            Inbox
          </button>
          <button
            onClick={() => { setFolder('spam'); setSearchQuery(''); }}
            className={cn(
              'p-2 text-[14px] w-[120px] font-semibold text-[12px] font-medium transition-colors border-b-2',
              folder === 'spam' ? 'border-[#1C1C1C] text-[#1C1C1C]' : 'border-transparent text-[#1C1C1C] hover:text-[#1C1C1C]'
            )}
          >
            Spam
          </button>
        </div>
      </div>

      {/* Email List */}
      <div className="flex flex-col">
        {filteredEmails.map((email) => (
          <div
            key={email.id}
            onClick={() => setSelectedEmail(email)}
            className="flex cursor-pointer items-center gap-4 border-b border-b-[#E5E5E5] border-t border-t-[7px] border-t-[#F9FAF4] bg-white p-[10px]"
          >
            {/* Sender Info */}
            <div className="flex w-[260px] shrink-0 items-center gap-[15px]">
              <div className="flex size-[40px] shadow-[3.33px_3.33px_13.33px_0px_rgba(0,0,0,0.2)] shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-[#E5E5E5]">
                {email.avatarUrl ? (
                  <img src={email.avatarUrl} alt="" className="h-full w-full object-cover" />
                ) : (
                  <span className="text-[16px] font-bold text-[#6B6B6B]">
                    {email.senderName.slice(0, 2).toUpperCase()}
                  </span>
                )}
              </div>
              <div className="min-w-0 pt-0.5">
                <p className="text-[16px] font-bold text-[#1C1C1C] leading-5">{email.senderName}</p>
                <div className="flex items-center gap-1.5">
                  <p className="truncate text-[12px] text-[#6B6B6B]">{email.senderEmail}</p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigator.clipboard.writeText(email.senderEmail);
                    }}
                    className="text-[#1C1C1C] p-1 bg-[#E5E5E5] rounded-[3.75px]"
                  >
                    <Copy className="size-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* Email Content Snippet */}
            <div className="min-w-0 flex-1 pr-4 pt-0.5">
              <p className="text-[14px] font-bold text-[#1C1C1C]">{email.subject}</p>
              <p className="line-clamp-2 text-[12px] text-[#6B6B6B] mt-1 leading-relaxed">
                {email.preview}
              </p>
            </div>
          </div>
        ))}

        {filteredEmails.length === 0 && (
          <div className="py-20 text-center text-[#6B6B6B]">
            {searchQuery ? 'No emails match your search.' : `No emails in ${folder}.`}
          </div>
        )}
      </div>

      <EmailViewDialog
        email={selectedEmail}
        open={selectedEmail !== null}
        onOpenChange={(open) => !open && setSelectedEmail(null)}
      />
    </div>
  );
}