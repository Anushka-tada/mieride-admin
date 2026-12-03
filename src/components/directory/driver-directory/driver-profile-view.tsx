// src/components/directory/driver-directory/driver-profile-view.tsx

import { Armchair, ArrowLeft, ArrowRight, Copy, FileText, Sparkles } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { Driver } from '@/types/driver-directory.types';
import type {
  DriverDocument,
  DriverDocumentKey,
  ElayaResult,
  ReviewStatus,
  UploadHistoryItem,
  VehicleDetails,
} from '@/types/driver-directory.types';
import AppleLogo from '@/assets/icons/Apple.svg';
import AndroidLogo from '@/assets/icons/Android.svg';

interface DriverProfileViewProps {
  driver: Driver;
  onBack: () => void;
  onApprove?: (driver: Driver) => void;
}

const MAIN_DOCS: { key: DriverDocumentKey; label: string }[] = [
  { key: 'drivingLicense', label: 'Driving License' },
  { key: 'proofOfWork', label: 'Proof of work' },
  { key: 'vehicleImage', label: 'Vehicle Image' },
  { key: 'vehicleRegistration', label: 'Vehicle Registration' },
  { key: 'vehicleInspection', label: 'Vehicle Inspection' },
  { key: 'vehicleInsurance', label: 'Vehicle Insurance' },
];

const EXTRA_DOCS: { key: DriverDocumentKey; label: string }[] = [
  { key: 'u10Declaration', label: 'U-10 Declaration' },
  { key: 'driverContract', label: 'Driver Contract' },
];

const STATUS_STYLES: Record<ReviewStatus, string> = {
  Pending: 'bg-[#FFF6E6] text-[#FFB500]',
  Approved: 'bg-[#E6F9EC] text-[#00A431]',
  'Request Edit': 'bg-[#FFECEB] text-[#DD4132]',
};

const CARD = 'bg-white rounded-[15px]  shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)] border border-[#E5E5E5]';
const BADGE = 'inline-flex items-center justify-center gap-1 px-[11.5px] py-[3.5px] rounded-[5px] text-[10px] font-semibold whitespace-nowrap';
const DARK_BTN = 'bg-[#353535] text-white rounded-[7px] font-semibold text-[12px] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.20)] transition-colors hover:bg-black disabled:opacity-40 disabled:cursor-not-allowed';
const LIGHT_BTN = 'bg-white border border-[#CFCFCF] text-[#1C1C1C] rounded-[7px] font-medium transition-colors hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed';

function StatusBadge({ status, className }: { status: ReviewStatus; className?: string }) {
  return <span className={cn(BADGE, 'min-w-[60px]', STATUS_STYLES[status], className)}>{status}</span>;
}

function ElayaBadge({ result }: { result: ElayaResult }) {
  return (
    <span className={cn(BADGE, result === 'Match' ? 'bg-[#E8F1FF] text-[#3B82F6]' : 'bg-[#FFECEB] text-[#DD4132]')}>
      <Sparkles className="size-3" /> ELAYA {result}
    </span>
  );
}

function Thumbnail({ src, alt, className }: { src?: string; alt: string; className: string }) {
  return (
    <div className={cn('rounded-[8px] bg-[#E5E5E5] overflow-hidden flex items-center justify-center shrink-0', className)}>
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <FileText className="size-6 text-gray-400" />
      )}
    </div>
  );
}

function DocumentCard({ label, doc }: { label: string; doc?: DriverDocument }) {
  return (
    <div className={cn(CARD, 'p-2.5 flex flex-col justify-between gap-3')}>
      <div className="flex items-start gap-2.5">
        <Thumbnail src={doc?.imageUrl} alt={label} className="size-[60px]" />
        <div className="min-w-0">
          <p className="text-[14px] font-semibold text-[#1C1C1C]">{label}</p>
          {doc?.expiryDate && <p className="text-[12px] text-[#6B6B6B]">Exp:- {doc.expiryDate}</p>}
          <div className="flex flex-wrap gap-1.5 mt-1">
            {doc ? (
              <>
                {doc.elaya && <ElayaBadge result={doc.elaya} />}
                <StatusBadge status={doc.status} />
              </>
            ) : (
              <span className={cn(BADGE, 'bg-[#F0F0F0] text-[#6B6B6B]')}>Not Uploaded</span>
            )}
          </div>
        </div>
      </div>
      <button type="button" disabled={!doc} className={cn(DARK_BTN, 'w-full py-1.5 text-[12px]')}>
        View
      </button>
    </div>
  );
}

function AgreementCard({ label, doc }: { label: string; doc?: DriverDocument }) {
  return (
    <div className={cn(CARD, 'p-2.5 flex items-center gap-3')}>
      <Thumbnail src={doc?.imageUrl} alt={label} className="w-[64px] h-[80px]" />
      <div className="flex-1 min-w-0 flex flex-col items-start gap-1.5">
        <p className="text-[13px] font-semibold text-[#1C1C1C]">{label}</p>
        {doc ? (
          <>
            {doc.elaya && <ElayaBadge result={doc.elaya} />}
            <StatusBadge status={doc.status} className="min-w-[80px]" />
          </>
        ) : (
          <span className={cn(BADGE, 'bg-[#F0F0F0] text-[#6B6B6B]')}>Not Uploaded</span>
        )}
      </div>
      <div className="flex flex-col gap-2 w-[100px] shrink-0">
        <button type="button" disabled={!doc} className={cn(LIGHT_BTN, 'py-1.5 text-[11px]')}>
          View
        </button>
        <button type="button" disabled={!doc} className={cn(DARK_BTN, 'py-1.5 text-[11px]')}>
          Download
        </button>
      </div>
    </div>
  );
}

function VehicleCard({ vehicle }: { vehicle?: VehicleDetails }) {
  const isApproved = vehicle?.status === 'Approved';

  return (
    <div className={cn(CARD, 'p-4')}>
      {vehicle && isApproved ? (
        <>
          <div className="flex items-center gap-4">
            <Thumbnail src={vehicle.imageUrl} alt="vehicle" className="size-[72px]" />
            <div className="flex flex-col items-start gap-1">
              <h3 className="text-[18px] font-bold text-[#1C1C1C]">
                {vehicle.brand} {vehicle.model}
              </h3>
              <p className="text-[13px] text-[#6B6B6B]">{vehicle.color}</p>
              <span className="flex items-center gap-1.5 bg-[#353535] text-white px-2.5 py-1 rounded-[5px] text-[11px] font-medium">
                <Armchair className="size-3.5" /> {vehicle.size}
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 mt-4 text-center">
            <div>
              <p className="text-[11px] text-[#6B6B6B]">Plate Number</p>
              <p className="text-[14px] font-bold text-[#1C1C1C]">{vehicle.plateNumber}</p>
            </div>
            <div>
              <p className="text-[11px] text-[#6B6B6B]">Manufacturer Year</p>
              <p className="text-[14px] font-bold text-[#1C1C1C]">{vehicle.manufacturingYear}</p>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="flex items-center justify-between gap-2 mb-3">
            <h3 className="text-[15px] font-bold text-[#1C1C1C] whitespace-nowrap">Vehicle Details</h3>
            {vehicle && (
              <div className="flex flex-wrap justify-end gap-1.5">
                {vehicle.elaya && <ElayaBadge result={vehicle.elaya} />}
                <StatusBadge status={vehicle.status} />
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { label: 'Vehicle Brand', value: vehicle?.brand },
              { label: 'Vehicle Model', value: vehicle?.model },
              { label: 'Vehicle Color', value: vehicle?.color },
              { label: 'Vehicle Size', value: vehicle?.size },
              { label: 'Plate Number', value: vehicle?.plateNumber },
              { label: 'Manufacturer Year', value: vehicle?.manufacturingYear },
            ].map((item) => (
              <div key={item.label} className="bg-[#F7F7F7] py-2 px-2 rounded-[8px] text-center">
                <p className="text-[11px] text-[#6B6B6B]">{item.label}</p>
                <p className="text-[14px] font-bold text-[#1C1C1C]">{item.value || 'N/A'}</p>
              </div>
            ))}
          </div>
        </>
      )}

      <button
        type="button"
        disabled={!vehicle}
        className={cn(DARK_BTN, 'w-full mt-4 py-2.5 text-[13px] flex items-center justify-center gap-2')}
      >
        View Details <ArrowRight className="size-4" />
      </button>
    </div>
  );
}

function UploadHistory({ items }: { items: UploadHistoryItem[] }) {
  if (items.length === 0) {
    return (
      <div className="border border-dashed border-[#BDBDBD] rounded-[12px] h-[145px] flex items-center justify-center bg-[#F7F7F7]">
        <p className="text-[15px] text-[#6B6B6B]">You have no Upload History</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-[14px] font-bold text-[#1C1C1C] mb-2">Upload History</h3>
      <table className="w-full table-fixed text-center text-[11px] text-[#1C1C1C]">
        <thead>
          <tr className="bg-[#E5E5E5]">
            <th className="py-2 font-semibold rounded-l-[8px]">Date &amp; Time</th>
            <th className="py-2 font-semibold">Document Type</th>
            <th className="py-2 font-semibold">Status</th>
            <th className="py-2 font-semibold rounded-r-[8px]">Remarks</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="bg-white border-b border-[#F0F0F0]">
              <td className="py-2.5">{item.dateTime}</td>
              <td className="py-2.5">{item.documentType}</td>
              <td className="py-2.5">
                <StatusBadge status={item.status} className="min-w-[80px]" />
              </td>
              <td className="py-2.5 px-2">{item.remarks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function DriverProfileView({ driver, onBack, onApprove }: DriverProfileViewProps) {
  // Button tabhi enable hoga jab vehicle + saare 8 documents Approved ho
  const canApprove =
    driver.vehicleDetails?.status === 'Approved' &&
    [...MAIN_DOCS, ...EXTRA_DOCS].every(({ key }) => driver.documents?.[key]?.status === 'Approved');

  return (
    <div className="flex flex-col gap-4 w-full h-full max-h-[calc(100vh-150px)]">
      {/* Header */}
      <div className="shrink-0">
        <h2 className="text-[20px] font-bold text-[#1C1C1C]">Driver Profile</h2>
        <p className="text-[14px] font-medium text-[#1C1C1C] ">
          View and manage driver information, account details, documents, and activity records.
        </p>
      </div>

      {/* Main Content (Scrollable) */}
      <div className="flex-1 min-h-0 overflow-y-auto pr-2 ">
        <div className="grid grid-cols-[minmax(280px,330px)_minmax(0,1fr)] gap-4 items-start">
          {/* Left Column */}
          <div className="flex flex-col gap-4">
            {/* Profile Card */}
            <div className={cn(CARD, 'p-3 flex flex-col gap-4')}>
              <div className="flex items-center gap-3">
                <img
                  src={driver.avatar || `https://i.pravatar.cc/150?u=${driver.id}`}
                  alt={driver.name}
                  className="size-[68px] rounded-[10px] object-cover bg-gray-200"
                />
                <div className="flex flex-col items-start gap-1">
                  <span className="bg-[#F7F7F7] px-3 py-1 rounded-[5px] text-[11px] text-[#1C1C1C]">
                    ID: {driver.id}
                  </span>
                  <h3 className="text-[22px] font-bold text-[#1C1C1C] flex items-center gap-2">
                    {driver.name}
                    <span
                      className={cn(
                        'size-2.5 rounded-full',
                        driver.status === 'Incomplete' ? 'bg-[#FFB500]' : 'bg-[#00A431]'
                      )}
                    />
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-3 divide-x divide-[#E5E5E5] text-center">
                <div>
                  <p className="text-[11px] text-[#6B6B6B]">Gender</p>
                  <p className="text-[14px] font-bold">{driver.gender || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-[11px] text-[#6B6B6B]">Device Type</p>
                  <p className="text-[14px] font-bold flex items-center justify-center gap-1">
                    <img
                      src={driver.device === 'Android' ? AndroidLogo : AppleLogo}
                      alt=""
                      className="size-4"
                    />
                    {driver.device}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#6B6B6B]">Referral Code</p>
                  <p className="text-[14px] font-bold">{driver.referralCode || 'N/A'}</p>
                </div>
              </div>

              <div className="border-t border-[#BDBDBD] pt-3 flex flex-col gap-2">
                {[
                  { label: 'Email:-', value: driver.email, copy: true },
                  { label: 'Phone:-', value: driver.phone, copy: true },
                  { label: 'Joined:-', value: driver.joinedDate, copy: false },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-2">
                    <span className="w-[56px] shrink-0 text-[12px] text-[#6B6B6B]">{row.label}</span>
                    <span className="flex-1 min-w-0 break-all text-[13px] font-medium text-[#1C1C1C]">
                      {row.value || 'N/A'}
                    </span>
                    {row.copy && (
                      <button
                        type="button"
                        aria-label={`Copy ${row.label}`}
                        onClick={() => navigator.clipboard.writeText(row.value ?? '')}
                      >
                        <Copy className="size-4 text-[#353535]" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <VehicleCard vehicle={driver.vehicleDetails} />
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-3 gap-[15px]">
              {MAIN_DOCS.map(({ key, label }) => (
                <DocumentCard key={key} label={label} doc={driver.documents?.[key]} />
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {EXTRA_DOCS.map(({ key, label }) => (
                <AgreementCard key={key} label={label} doc={driver.documents?.[key]} />
              ))}
            </div>

            <UploadHistory items={driver.uploadHistory ?? []} />

            {/* Bottom Actions */}
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onBack}
                className="px-8 py-2.5 rounded-[8px] border border-[#1C1C1C] bg-white shadow-sm text-[13px] font-semibold text-[#1C1C1C] hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <ArrowLeft className="size-4" /> Back
              </button>
              <button
                type="button"
                disabled={!canApprove}
                onClick={() => onApprove?.(driver)}
                className="px-8 py-2.5 rounded-[8px] text-[13px] font-semibold transition-colors bg-[#1C1C1C] text-white hover:bg-black disabled:bg-[#E5E5E5] disabled:text-[#1C1C1C] disabled:cursor-not-allowed"
              >
                Approve &amp; Activate
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}