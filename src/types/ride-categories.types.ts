// src/types/ride-categories.types.ts

export type RideStatus = 'active' | 'maintenance';
export type DisplayStatus = 'active' | 'maintenance' | 'scheduled';

export interface MaintenanceWindow {
  start: string | null; // null ka matlab hai "Start Now"
  end: string;
  reason?: string;
}

export interface RideItem {
  id: number;
  name: string;
  description: string | null;
  
 
  icon?: string;
  accent?: string;
  is_primary?: boolean;
  

  seats?: number;
  is_shared?: boolean;

  sort_order: number;
  status: RideStatus;
  display_status: DisplayStatus; 
  maintenance?: MaintenanceWindow;
}


export interface StatusUpdatePayload {
  status: RideStatus;
  maintenance?: MaintenanceWindow;
}