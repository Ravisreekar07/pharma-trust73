

export type Role = 'FDA' | 'Manufacturer' | 'Distributor' | 'Pharmacy' | 'Patient';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export type ShipmentStatus = 'Pending' | 'In-Transit' | 'Delivered' | 'Delayed' | 'Alert';

export interface Range {
    min: number;
    max: number;
}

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
  idealTemperatureRange: Range;
  idealHumidityRange: Range;
  expiryDate: string;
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
    idealTemperatureRange: Range;
    idealHumidityRange: Range;
}

export type BillType = 'Purchase' | 'Sale' | 'Shipping';
export type BillStatus = 'Paid' | 'Pending' | 'Overdue';

export interface BillItem {
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
}

export interface Bill {
    id: string;
    type: BillType;
    from: string;
    to: string;
    date: string;
    dueDate: string;
    items: BillItem[];
    subtotal: number;
    gst: number;
    totalAmount: number;
    status: BillStatus;
}

export type NeededSupplyCategory = 'Drug' | 'Syrup' | 'Saline' | 'Injection' | 'Bandage' | 'Sanitary' | 'Cotton' | 'Protein Powder' | 'First Aid Kit' | 'Other';

export interface NeededSupply {
  id: string;
  name: string;
  category: NeededSupplyCategory;
  presentQuantity: number;
  neededQuantity: number;
  pricePerUnit: number;
}

export type OrderStatus = 'Placed' | 'Processing' | 'Shipped' | 'In-Transit' | 'Delivered';
export type PaymentMethod = 'Credit Card' | 'Net Banking' | 'COD' | 'Scan & Pay' | 'UPI' | `UPI (${string})`;


export interface OrderItem {
    name: string;
    quantity: number;
    pricePerUnit: number;
}

export interface Order {
    id: string;
    items: OrderItem[];
    totalCost: number;
    orderDate: string;
    status: OrderStatus;
    trackingId: string;
    paymentMethod: PaymentMethod;
}

export interface TrackingUpdate {
    timestamp: string;
    location: string;
    status: string;
}

export interface OrderTracking {
    trackingId: string;
    updates: TrackingUpdate[];
}

export interface Alert {
    id: string;
    shipmentId: string;
    message: string;
}

export interface BlockchainTransaction {
    blockNumber: number;
    transactionHash: string;
    timestamp: string;
    event: string;
    data: Record<string, any>;
}
