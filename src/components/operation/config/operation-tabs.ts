export interface OperationTab {
  key: string;
  label: string;
  path: string;
  permission: string;
}

export const OPERATION_TABS: readonly OperationTab[] = [
  {
    key: 'ride-setup',
    label: 'Ride Setup',
    path: '/operation/ride-setup',
    // PDF ke according: Ride Setup ke liye services ya rides read permission
    permission: 'content.services.read', 
  },
  {
    key: 'pricing-model',
    label: 'Pricing Model',
    path: '/operation/pricing-model',
    // PDF ke according: Pricing rates read
    permission: 'pricing.rates.read', 
  },
  {
    key: 'service-areas',
    label: 'Service Areas',
    path: '/operation/service-areas',
    // PDF ke according: Service areas ke liye corridors ya provinces read
    permission: 'pricing.corridors.read', 
  },
  {
    key: 'driver-settings',
    label: 'Driver Settings',
    path: '/operation/driver-settings',
    // PDF ke according: Driver settings read
    permission: 'drivers.settings.read', 
  },
  {
    key: 'cancellation',
    label: 'Cancellations',
    path: '/operation/cancellation',
    // Cancellation ka PDF me explicit mention nahi hai, par aap standard naming rakh sakte hain
    permission: 'operation.cancellations.read', 
  },
];