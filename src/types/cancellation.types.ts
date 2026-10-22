export interface CancellationSettings {
  id?: string;
  allowRiderCancel: boolean;
  allowDriverCancel: boolean;
  cancellationFee: number;
  freeCancellationTimeMinutes: number;
  noShowFee: number;
  // Add more fields as per Figma design later
}