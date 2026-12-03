// src/types/driver-directory.types.ts

export type DriverStatus = 
  | 'New Request' 
  | 'Incomplete' 
  | 'Re-issued' 
  | 'Resubmitted' 
  | 'Approved' 
  | 'Updated';

export type ReviewStatus = 'Pending' | 'Approved' | 'Request Edit';
export type ElayaResult = 'Match' | 'Mismatch';

export interface DriverDocument {
  id: string;
  name: string;
  status: ReviewStatus;
  elaya?: ElayaResult;
  expiryDate?: string;
  imageUrl?: string;
}

export type DriverDocumentKey =
  | 'drivingLicense'
  | 'proofOfWork'
  | 'vehicleImage'
  | 'vehicleRegistration'
  | 'vehicleInspection'
  | 'vehicleInsurance'
  | 'u10Declaration'
  | 'driverContract';

export type DriverDocuments = Partial<Record<DriverDocumentKey, DriverDocument>>;

export interface VehicleDetails {
  brand: string;
  model: string;
  color: string;
  size: string;
  plateNumber: string;
  manufacturingYear: string;
  status: ReviewStatus;
  elaya?: ElayaResult;
  imageUrl?: string;
}

export interface UploadHistoryItem {
  id: string;
  dateTime: string;
  documentType: string;
  status: ReviewStatus;
  remarks: string;
}

export interface Driver {
  id: string;
  name: string;
  email: string;
  phone: string;
  device: 'Android' | 'Apple';
  wallet: string;
  lastAppOpen: string;
  status: DriverStatus;
  avatar?: string;
  avatarUrl?: string;
  
  // Details specific
  gender?: string;
  joinedDate?: string;
  referralCode?: string;
  dob?: string;
  
  // Ab yahan alag se define kiya hua VehicleDetails type use ho raha hai
  vehicleDetails?: VehicleDetails;
  
  documents?: DriverDocuments;

  // Upload History (fixtures ke liye zaroori hai)
  uploadHistory?: UploadHistoryItem[];
}

export interface DriverFilters {
  search?: string;
  status?: string;
  page: number;
}