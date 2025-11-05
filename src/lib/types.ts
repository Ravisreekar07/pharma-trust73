
export type Role = 'FDA' | 'Manufacturer' | 'Distributor' | 'Pharmacy' | 'Patient';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export type ShipmentStatus = 'Pending' | 'In-Transit' | 'Delivered' | 'Delayed' | 'Alert';

export interface Shipment {
  id: string;
  drugName: string;
  batchId: string;
  manufacturer: string;
  distributor: string;
  pharmacy: string;
  status: ShipmentStatus;
  lastUpdate: string;
  temperature: number;
  humidity: number;
  location: string;
}

export type InventoryStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export interface InventoryItem {
    id: string;
    drugName: string;
    batchId: string;
    manufacturer: string;
    quantity: number;
    expiryDate: string;
    status: InventoryStatus;
}
