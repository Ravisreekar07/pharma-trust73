
import type { User, Shipment, InventoryItem } from './types';

export const users: User[] = [
  { id: '1', name: 'Dr. Evelyn Reed', email: 'fda@pharmatrust.com', role: 'FDA', avatar: `https://picsum.photos/seed/1/80/80` },
  { id: '2', name: 'John Smith', email: 'manufacturer@pharmatrust.com', role: 'Manufacturer', avatar: `https://picsum.photos/seed/2/80/80` },
  { id: '3', name: 'Maria Garcia', email: 'distributor@pharmatrust.com', role: 'Distributor', avatar: `https://picsum.photos/seed/3/80/80` },
  { id: '4', name: 'Chen Wei', email: 'pharmacy@pharmatrust.com', role: 'Pharmacy', avatar: `https://picsum.photos/seed/4/80/80` },
  { id: '5', name: 'Alice Johnson', email: 'patient@pharmatrust.com', role: 'Patient', avatar: `https://picsum.photos/seed/5/80/80` },
];

export const shipments: Shipment[] = [
  {
    id: 'S001',
    drugName: 'Metformin',
    batchId: 'BATCH-A1B2',
    manufacturer: 'PharmaCo',
    distributor: 'QuickShip',
    pharmacy: 'HealthFirst Pharmacy',
    status: 'Delivered',
    location: 'HealthFirst Pharmacy',
    lastUpdate: '2023-10-26T10:00:00Z',
    temperature: 18,
    humidity: 55,
  },
  {
    id: 'S002',
    drugName: 'Lisinopril',
    batchId: 'BATCH-C3D4',
    manufacturer: 'MediGen',
    distributor: 'LogiCare',
    pharmacy: 'Wellness Drugstore',
    status: 'In-Transit',
    location: 'City Y Hub',
    lastUpdate: '2023-10-27T14:30:00Z',
    temperature: 20,
    humidity: 60,
  },
  {
    id: 'S003',
    drugName: 'Atorvastatin',
    batchId: 'BATCH-E5F6',
    manufacturer: 'PharmaCo',
    distributor: 'QuickShip',
    pharmacy: 'HealthFirst Pharmacy',
    status: 'Alert',
    location: 'Warehouse B, City Y',
    lastUpdate: '2023-10-27T08:45:00Z',
    temperature: 28,
    humidity: 70,
  },
  {
    id: 'S004',
    drugName: 'Amoxicillin',
    batchId: 'BATCH-G7H8',
    manufacturer: 'BioPharm',
    distributor: 'LogiCare',
    pharmacy: 'CarePlus Pharmacy',
    status: 'Pending',
    location: 'BioPharm Warehouse',
    lastUpdate: '2023-10-28T09:00:00Z',
    temperature: 22,
    humidity: 58,
  },
  {
    id: 'S005',
    drugName: 'Ibuprofen',
    batchId: 'BATCH-I9J0',
    manufacturer: 'MediGen',
    distributor: 'QuickShip',
    pharmacy: 'Wellness Drugstore',
    status: 'Delayed',
    location: 'Regional Hub, City X',
    lastUpdate: '2023-10-25T18:00:00Z',
    temperature: 21,
    humidity: 62,
  },
];

export const inventory: InventoryItem[] = [
    {
        id: 'INV001',
        drugName: 'Metformin',
        batchId: 'BATCH-A1B2',
        manufacturer: 'PharmaCo',
        quantity: 500,
        expiryDate: '2025-10-31',
        status: 'In Stock'
    },
    {
        id: 'INV002',
        drugName: 'Lisinopril',
        batchId: 'BATCH-C3D4',
        manufacturer: 'MediGen',
        quantity: 250,
        expiryDate: '2024-12-15',
        status: 'In Stock'
    },
    {
        id: 'INV003',
        drugName: 'Atorvastatin',
        batchId: 'BATCH-E5F6',
        manufacturer: 'PharmaCo',
        quantity: 40,
        expiryDate: '2025-05-20',
        status: 'Low Stock'
    },
    {
        id: 'INV004',
        drugName: 'Amoxicillin',
        batchId: 'BATCH-G7H8',
        manufacturer: 'BioPharm',
        quantity: 300,
        expiryDate: '2026-02-28',
        status: 'In Stock'
    },
    {
        id: 'INV005',
        drugName: 'Ibuprofen',
        batchId: 'BATCH-I9J0',
        manufacturer: 'MediGen',
        quantity: 0,
        expiryDate: '2024-11-30',
        status: 'Out of Stock'
    },
    {
        id: 'INV006',
        drugName: 'Omeprazole',
        batchId: 'BATCH-K1L2',
        manufacturer: 'HealthWell',
        quantity: 150,
        expiryDate: '2025-08-01',
        status: 'In Stock'
    }
];
