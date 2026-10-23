export interface RiderCancellationRule {
  id: string;
  stage: string;
  riderCharge: string;
  riderRefund: string;
  driverCompensation: string;
  status: boolean;
}

export interface PolicyExceptionRule {
  id: string;
  condition: string;
  riderCharge: string;
  riderRefund: string;
  treatment: string;
}

// Naye Types Driver Cancellations ke liye
export interface DriverCancellationRule {
  id: string;
  stage: string;
  systemAction: string;
  riderOutcome: string;
  driverFee: string;
  driverRecord: string;
  status: boolean;
}

export interface RideAccessHold {
  trackingWindowDays: number;
  seriousBeforeHold: number;
  firstHoldHours: number;
  repeatWithinDays: number;
  secondHoldDays: number;
  futureRepeat: string;
  applyAutomatically: boolean;
  notifyDriver: boolean;
  cancellationReasonRequired: boolean;
  driverNoteRequired: boolean;
}

export interface CancellationSettings {
  riderRules: RiderCancellationRule[];
  policyExceptions: PolicyExceptionRule[];
  driverRules: DriverCancellationRule[];
  accessHold: RideAccessHold;
}