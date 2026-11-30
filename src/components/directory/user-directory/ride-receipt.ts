// src/components/directory/user-directory/ride-receipt.ts

export interface ReceiptLine {
  label: string;
  value: string;
  emphasis?: boolean;
}

export interface ReceiptSection {
  heading: string;
  lines: ReceiptLine[];
}

export interface ReceiptData {
  title: string;
  reference?: string;
  issued_for?: string;
  sections?: ReceiptSection[];
  notes?: string[];
}

const TZ = 'America/Toronto';

const esc = (v: unknown) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// "2026-11-17T09:58:12.726Z" -> "17 Nov 2026, 04:58 AM" (sirf ISO timestamp ko readable banata hai)
const ISO_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/;
const prettyValue = (v: string) => {
  if (!ISO_RE.test(v)) return v;
  const d = new Date(v);
  const day = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: TZ });
  const time = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: TZ });
  return `${day}, ${time}`;
};

export function buildReceiptHtml(r: ReceiptData): string {
  const sections = (r.sections ?? [])
    .map(
      (s) => `
      <section>
        <h2>${esc(s.heading)}</h2>
        <div class="rows">
          ${(s.lines ?? [])
            .map(
              (l) => `
            <div class="row${l.emphasis ? ' emphasis' : ''}">
              <span class="label">${esc(l.label)}</span>
              <span class="value">${esc(prettyValue(l.value))}</span>
            </div>`
            )
            .join('')}
        </div>
      </section>`
    )
    .join('');

  const notes = (r.notes ?? []).length
    ? `<div class="notes">${r.notes!.map((n) => `<p>${esc(n)}</p>`).join('')}</div>`
    : '';

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(r.title)} ${esc(r.reference)}</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: -apple-system, 'Segoe UI', Roboto, Arial, sans-serif; background: #F7F7F7; color: #1C1C1C; padding: 32px 16px; }
  .card { max-width: 560px; margin: 0 auto; background: #fff; border: 1px solid #E5E5E5; border-radius: 20px; overflow: hidden; box-shadow: 0 6px 20px rgba(0,0,0,0.05); }
  .head { background: #1C1C1C; color: #fff; padding: 24px; }
  .head .meta { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 14px; }
  .pill { background: #D0FF13; color: #1C1C1C; font-size: 12px; font-weight: 600; padding: 5px 12px; border-radius: 7px; text-transform: capitalize; }
  .ref { font-size: 12px; font-weight: 500; color: #D0FF13; }
  .head h1 { font-size: 24px; font-weight: 700; }
  .body { padding: 24px; display: flex; flex-direction: column; gap: 24px; }
  h2 { font-size: 16px; font-weight: 600; margin-bottom: 10px; }
  .rows { border: 1px solid #E5E5E5; border-radius: 10px; overflow: hidden; }
  .row { display: flex; justify-content: space-between; gap: 16px; padding: 11px 14px; border-bottom: 1px solid #EDEDED; font-size: 13px; }
  .row:last-child { border-bottom: 0; }
  .label { color: #6B6B6B; }
  .value { font-weight: 600; text-align: right; word-break: break-word; }
  .row.emphasis { background: #D0FF13; }
  .row.emphasis .label, .row.emphasis .value { color: #1C1C1C; font-weight: 700; }
  .notes { background: #E5E5E5; border-radius: 7px; padding: 12px 14px; font-size: 12px; font-weight: 500; line-height: 1.5; }
  .notes p + p { margin-top: 6px; }
  @media print { body { background: #fff; padding: 0; } .card { box-shadow: none; border: 0; } .head, .row.emphasis { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
</style>
</head>
<body>
  <div class="card">
    <div class="head">
      <div class="meta">
        <span class="ref">${r.reference ? `Booking ID • ${esc(r.reference)}` : ''}</span>
        ${r.issued_for ? `<span class="pill">${esc(r.issued_for)}</span>` : ''}
      </div>
      <h1>${esc(r.title)}</h1>
    </div>
    <div class="body">
      ${sections}
      ${notes}
    </div>
  </div>
</body>
</html>`;
}

export function downloadReceiptHtml(r: ReceiptData, fileName: string) {
  const blob = new Blob([buildReceiptHtml(r)], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}