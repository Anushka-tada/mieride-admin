import type { RawEmailResponse } from '@/types/email.types';

const generateRawEmails = (folder: 'inbox' | 'spam'): RawEmailResponse => {
  const data = Array.from({ length: 8 }).map((_, i) => {
    const fullName = i % 2 === 0 ? 'Brie Larson' : 'John Doe';
    const emailBody = `
      <div class="font-sans text-[14px] text-[#1C1C1C] leading-relaxed">
        <p class="mb-4">Hi MIE RIDE INC.</p>
        <p class="mb-4">Fund Deposited</p>
        <p class="mb-4 font-bold text-[20px]">$10.00</p>
        <p class="mb-6">Your funds have been automatically deposited into your account at TD Canada Trust.</p>
        
        <div class="mb-6">
          <p class="font-semibold mb-2">Bank Details</p>
          <ul class="list-disc pl-5">
            <li>Bank: TD Canada Trust</li>
            <li>Account ending in: 7863</li>
          </ul>
        </div>
        
        <div class="mb-6">
          <p class="font-semibold mb-2">Transfer Details</p>
          <ul class="list-disc pl-5">
            <li>Date : 24 oct 2026</li>
            <li>Reference Number: C1AXkA673yqK</li>
            <li>Sent From: ${fullName.toUpperCase()}</li>
            <li>Amount: $8.00 CAD</li>
          </ul>
        </div>
        
        <p class="mb-4">FAQ: <a href="#" class="text-blue-500 underline">https://www.interac.ca/en/interac-etransfer/etransfer-faq</a></p>
        
        <p class="mb-4">This is a secure transaction.</p>
        <p class="mb-4">For your security, please do not forward this email as it contains confidential information meant only for you. Interac will never request access to this email notification from you.</p>
      </div>
    `;

    return {
      uid: folder === 'inbox' ? i + 1 : i + 100,
      fullName: fullName,
      email: 'notify@payments.interac.ca',
      subject: `Interac E-Transfer You Received $10.00 from ${fullName} and it has been automatically Deposit`,
      preview: 'Lorem Ipsum Dolor Sit Amet, Consecte Adipiscing Elit. Aenean Ligula Eget Dolor. Aenean Massa. Cum Sociis Ligula Aenean Massa Eget Dolor.',
      date: new Date(2026, 9, 24, 15, 40).toISOString(),
      
      // 👇 FIX: Type ke hisaab se fields map kiye
      text: emailBody.replace(/<[^>]*>?/gm, ''), // Plain text extract (simple regex)
      html: emailBody,                          // HTML body
      is_read: true,
      has_attachments: false,
      attachments: [],
      is_spam: folder === 'spam',
      avatar: null,
    };
  });

  return {
    message: 'Success',
    status: 'success',
    statusCode: '200',
    current_page: 1,
    per_page: 100,
    total: data.length,
    last_page: 1,
    has_more_pages: false,
    data,
  };
};

export const EMAIL_INBOX_FIXTURE = generateRawEmails('inbox');
export const EMAIL_SPAM_FIXTURE = generateRawEmails('spam');