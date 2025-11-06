



import type { User, Shipment, InventoryItem, Bill, NeededSupply, Order, OrderTracking, BlockchainTransaction } from './types';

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
    idealTemperatureRange: { min: 15, max: 25 },
    idealHumidityRange: { min: 40, max: 60 },
    expiryDate: '2025-10-31',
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
    idealTemperatureRange: { min: 15, max: 25 },
    idealHumidityRange: { min: 40, max: 65 },
    expiryDate: '2024-12-15',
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
    idealTemperatureRange: { min: 20, max: 25 },
    idealHumidityRange: { min: 50, max: 65 },
    expiryDate: '2025-05-20',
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
    idealTemperatureRange: { min: 20, max: 25 },
    idealHumidityRange: { min: 50, max: 60 },
    expiryDate: '2026-02-28',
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
    idealTemperatureRange: { min: 15, max: 30 },
    idealHumidityRange: { min: 30, max: 70 },
    expiryDate: '2024-11-30',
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
        status: 'In Stock',
        idealTemperatureRange: { min: 15, max: 25 },
        idealHumidityRange: { min: 40, max: 60 },
    },
    {
        id: 'INV002',
        drugName: 'Lisinopril',
        batchId: 'BATCH-C3D4',
        manufacturer: 'MediGen',
        quantity: 250,
        expiryDate: '2024-12-15',
        status: 'In Stock',
        idealTemperatureRange: { min: 15, max: 25 },
        idealHumidityRange: { min: 40, max: 65 },
    },
    {
        id: 'INV003',
        drugName: 'Atorvastatin',
        batchId: 'BATCH-E5F6',
        manufacturer: 'PharmaCo',
        quantity: 40,
        expiryDate: '2025-05-20',
        status: 'Low Stock',
        idealTemperatureRange: { min: 20, max: 25 },
        idealHumidityRange: { min: 50, max: 65 },
    },
    {
        id: 'INV004',
        drugName: 'Amoxicillin',
        batchId: 'BATCH-G7H8',
        manufacturer: 'BioPharm',
        quantity: 300,
        expiryDate: '2026-02-28',
        status: 'In Stock',
        idealTemperatureRange: { min: 20, max: 25 },
        idealHumidityRange: { min: 50, max: 60 },
    },
    {
        id: 'INV005',
        drugName: 'Ibuprofen',
        batchId: 'BATCH-I9J0',
        manufacturer: 'MediGen',
        quantity: 0,
        expiryDate: '2024-11-30',
        status: 'Out of Stock',
        idealTemperatureRange: { min: 15, max: 30 },
        idealHumidityRange: { min: 30, max: 70 },
    },
    {
        id: 'INV006',
        drugName: 'Omeprazole',
        batchId: 'BATCH-K1L2',
        manufacturer: 'HealthWell',
        quantity: 150,
        expiryDate: '2025-08-01',
        status: 'In Stock',
        idealTemperatureRange: { min: 15, max: 25 },
        idealHumidityRange: { min: 40, max: 60 },
    }
];

export const bills: Bill[] = [
    {
      id: 'BILL-001',
      type: 'Purchase',
      from: 'PharmaCo',
      to: 'HealthFirst Pharmacy',
      date: '2023-10-20T00:00:00Z',
      dueDate: '2023-11-19T00:00:00Z',
      items: [
        { description: 'Metformin (500mg, 1000 units)', quantity: 1, unitPrice: 2000, total: 2000 },
        { description: 'Atorvastatin (20mg, 500 units)', quantity: 1, unitPrice: 1500, total: 1500 },
      ],
      subtotal: 3500,
      gst: 5,
      totalAmount: 3675,
      status: 'Paid',
    },
    {
      id: 'BILL-002',
      type: 'Shipping',
      from: 'QuickShip',
      to: 'HealthFirst Pharmacy',
      date: '2023-10-22T00:00:00Z',
      dueDate: '2023-11-21T00:00:00Z',
      items: [{ description: 'Logistics for Shipment S001 & S003', quantity: 1, unitPrice: 350, total: 350 }],
      subtotal: 350,
      gst: 18,
      totalAmount: 413,
      status: 'Pending',
    },
    {
      id: 'BILL-003',
      type: 'Sale',
      from: 'HealthFirst Pharmacy',
      to: 'Alice Johnson',
      date: '2023-10-28T00:00:00Z',
      dueDate: '2023-10-28T00:00:00Z',
      items: [{ description: 'Metformin (30-day supply)', quantity: 1, unitPrice: 25, total: 25 }],
      subtotal: 25,
      gst: 0,
      totalAmount: 25,
      status: 'Paid',
    },
    {
        id: 'BILL-004',
        type: 'Purchase',
        from: 'MediGen',
        to: 'Wellness Drugstore',
        date: '2023-10-15T00:00:00Z',
        dueDate: '2023-11-14T00:00:00Z',
        items: [
          { description: 'Lisinopril (10mg, 800 units)', quantity: 1, unitPrice: 1800, total: 1800 },
        ],
        subtotal: 1800,
        gst: 5,
        totalAmount: 1890,
        status: 'Overdue',
    },
    {
        id: 'BILL-005',
        type: 'Shipping',
        from: 'LogiCare',
        to: 'Wellness Drugstore',
        date: '2023-10-18T00:00:00Z',
        dueDate: '2023-11-17T00:00:00Z',
        items: [{ description: 'Logistics for Shipment S002', quantity: 1, unitPrice: 250, total: 250 }],
        subtotal: 250,
        gst: 18,
        totalAmount: 295,
        status: 'Paid',
    }
  ];

export const neededSupplies: NeededSupply[] = [
    { id: 'NS001', name: 'Ibuprofen (200mg)', category: 'Drug', presentQuantity: 0, neededQuantity: 200, pricePerUnit: 8.50 },
    { id: 'NS002', name: 'Cough Syrup (100ml)', category: 'Syrup', presentQuantity: 15, neededQuantity: 100, pricePerUnit: 5.00 },
    { id: 'NS003', name: 'Saline Solution (500ml)', category: 'Saline', presentQuantity: 5, neededQuantity: 50, pricePerUnit: 12.00 },
    { id: 'NS004', name: 'Syringes (10ml)', category: 'Injection', presentQuantity: 150, neededQuantity: 500, pricePerUnit: 0.50 },
    { id: 'NS005', name: 'Adhesive Bandages (Box of 100)', category: 'Bandage', presentQuantity: 20, neededQuantity: 50, pricePerUnit: 3.25 },
    { id: 'NS006', name: 'Sanitizer (250ml)', category: 'Sanitary', presentQuantity: 30, neededQuantity: 100, pricePerUnit: 4.00 },
    { id: 'NS007', name: 'Cotton Rolls', category: 'Cotton', presentQuantity: 10, neededQuantity: 40, pricePerUnit: 2.00 },
    { id: 'NS008', name: 'Whey Protein (1kg)', category: 'Protein Powder', presentQuantity: 8, neededQuantity: 20, pricePerUnit: 30.00 },
    { id: 'NS009', name: 'Standard First Aid Kit', category: 'First Aid Kit', presentQuantity: 3, neededQuantity: 15, pricePerUnit: 25.00 },
    { id: 'NS010', name: 'Atorvastatin (20mg)', category: 'Drug', presentQuantity: 40, neededQuantity: 150, pricePerUnit: 22.00 },
];

export const orders: Order[] = [
    {
      id: 'ORD-001',
      items: [{ name: 'Ibuprofen (200mg)', quantity: 200, pricePerUnit: 8.50 }],
      totalCost: 1700,
      orderDate: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString(),
      status: 'Delivered',
      trackingId: 'TID-001',
      paymentMethod: 'Credit Card',
    },
    {
      id: 'ORD-002',
      items: [
        { name: 'Cough Syrup (100ml)', quantity: 85, pricePerUnit: 5.00 },
        { name: 'Saline Solution (500ml)', quantity: 45, pricePerUnit: 12.00 }
      ],
      totalCost: 965,
      orderDate: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(),
      status: 'Shipped',
      trackingId: 'TID-002',
      paymentMethod: 'Net Banking',
    },
    {
      id: 'ORD-003',
      items: [{ name: 'Standard First Aid Kit', quantity: 12, pricePerUnit: 25.00 }],
      totalCost: 300,
      orderDate: new Date().toISOString(),
      status: 'Processing',
      trackingId: 'TID-003',
      paymentMethod: 'COD',
    }
  ];
  
  export const orderTrackings: OrderTracking[] = [
    {
      trackingId: 'TID-001',
      updates: [
        { timestamp: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString(), location: 'Warehouse A', status: 'Order Placed' },
        { timestamp: new Date(new Date().setDate(new Date().getDate() - 4)).toISOString(), location: 'Warehouse A', status: 'Processing' },
        { timestamp: new Date(new Date().setDate(new Date().getDate() - 4)).toISOString(), location: 'Distribution Center X', status: 'Shipped' },
        { timestamp: new Date(new Date().setDate(new Date().getDate() - 3)).toISOString(), location: 'City Hub Z', status: 'In-Transit' },
        { timestamp: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(), location: 'Your Pharmacy', status: 'Out for Delivery' },
        { timestamp: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(), location: 'Your Pharmacy', status: 'Delivered' }
      ]
    },
    {
      trackingId: 'TID-002',
      updates: [
        { timestamp: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(), location: 'Warehouse B', status: 'Order Placed' },
        { timestamp: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(), location: 'Warehouse B', status: 'Processing' },
        { timestamp: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(), location: 'Distribution Center Y', status: 'Shipped' }
      ]
    },
    {
        trackingId: 'TID-003',
        updates: [
          { timestamp: new Date().toISOString(), location: 'Warehouse C', status: 'Order Placed' },
          { timestamp: new Date().toISOString(), location: 'Warehouse C', status: 'Processing' }
        ]
      }
  ];

  // Helper function to create a simple hash
const simpleHash = (data: string) => {
  let hash = 0;
  for (let i = 0; i < data.length; i++) {
      const char = data.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash |= 0; // Convert to 32bit integer
  }
  return '0x' + Math.abs(hash).toString(16).padStart(8, '0');
};

const generateBlockchainData = (): BlockchainTransaction[] => {
    const transactions: BlockchainTransaction[] = [];
    let blockNumber = 1024;
    
    shipments.forEach((shipment, index) => {
        // Transaction for Batch Creation
        transactions.push({
            blockNumber: blockNumber++,
            transactionHash: simpleHash(shipment.batchId + 'created'),
            timestamp: new Date(new Date(shipment.lastUpdate).getTime() - 86400000 * 2).toISOString(), // 2 days before last update
            event: 'Batch Created',
            data: { 
                batchId: shipment.batchId, 
                drugName: shipment.drugName, 
                manufacturer: shipment.manufacturer 
            },
        });

        // Transaction for Shipment Pending/In-Transit
        transactions.push({
            blockNumber: blockNumber++,
            transactionHash: simpleHash(shipment.id + shipment.status),
            timestamp: shipment.lastUpdate,
            event: `Shipment ${shipment.status}`,
            data: { 
                shipmentId: shipment.id,
                status: shipment.status,
                location: shipment.location,
                distributor: shipment.distributor
            },
        });

        // Transaction for Delivery
        if (shipment.status === 'Delivered') {
             transactions.push({
                blockNumber: blockNumber++,
                transactionHash: simpleHash(shipment.id + 'delivered'),
                timestamp: new Date(new Date(shipment.lastUpdate).getTime() + 3600000).toISOString(), // 1 hour after last update
                event: 'Shipment Delivered',
                data: { 
                    shipmentId: shipment.id,
                    pharmacy: shipment.pharmacy,
                    location: shipment.location,
                },
            });
        }
    });

    return transactions.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

export const blockchain: BlockchainTransaction[] = generateBlockchainData();
