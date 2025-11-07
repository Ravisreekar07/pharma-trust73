
'use client';

import type { ReactNode } from 'react';
import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import type { Bill, Order, NeededSupply, PaymentMethod, Shipment } from '@/lib/types';
import { bills as initialBills, orders as initialOrders, shipments as initialShipments } from '@/lib/data';
import { useAlerts } from './alerts-provider';

interface AppDataContextType {
  bills: Bill[];
  orders: Order[];
  shipments: Shipment[];
  addOrder: (supply: NeededSupply, paymentMethod: PaymentMethod) => void;
  addBill: (bill: Bill) => void;
}

const AppDataContext = createContext<AppDataContextType | undefined>(undefined);

const locations = [
  'Warehouse A, City X',
  'City X Hub',
  'Highway 101',
  'City Y Hub',
  'Warehouse B, City Y',
  'Regional Hub, City Z',
  'Local Distribution Center',
];

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [bills, setBills] = useState<Bill[]>(initialBills);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [shipments, setShipments] = useState<Shipment[]>(initialShipments);
  const { addAlert } = useAlerts();

  const addBill = (newBill: Bill) => {
    setBills(prevBills => [newBill, ...prevBills]);
  };

  const addOrder = (supply: NeededSupply, paymentMethod: PaymentMethod) => {
    const newOrderId = `ORD-${(orders.length + 1).toString().padStart(3, '0')}`;
    const newTrackingId = `TID-${(orders.length + 1).toString().padStart(3, '0')}`;
    
    const newOrder: Order = {
      id: newOrderId,
      items: [{ name: supply.name, quantity: supply.neededQuantity, pricePerUnit: supply.pricePerUnit }],
      totalCost: supply.neededQuantity * supply.pricePerUnit,
      orderDate: new Date().toISOString(),
      status: 'Processing',
      trackingId: newTrackingId,
      paymentMethod: paymentMethod,
    };
    setOrders(prevOrders => [newOrder, ...prevOrders]);

    // Also create a corresponding bill
    const newBillId = `BILL-${(bills.length + 1).toString().padStart(3, '0')}`;
    const totalAmount = newOrder.totalCost * 1.05; // Assuming 5% GST
    const newBill: Bill = {
        id: newBillId,
        type: 'Purchase',
        from: 'Assorted Medical Supplier',
        to: 'CarePlus Pharmacy',
        date: new Date().toISOString(),
        dueDate: new Date(new Date().setDate(new Date().getDate() + 30)).toISOString(),
        items: [{
            description: `${supply.name} (x${supply.neededQuantity})`,
            quantity: 1,
            unitPrice: newOrder.totalCost,
            total: newOrder.totalCost,
        }],
        subtotal: newOrder.totalCost,
        gst: 5,
        totalAmount: totalAmount,
        status: paymentMethod === 'COD' ? 'Pending' : 'Paid',
    };
    addBill(newBill);
  };

  const generateAlerts = useCallback((shipment: Shipment) => {
    const { temperature, humidity, idealTemperatureRange, idealHumidityRange, expiryDate, drugName, id } = shipment;
    
    const tempOutOfRange = temperature < idealTemperatureRange.min || temperature > idealTemperatureRange.max;
    const humidityOutOfRange = humidity < idealHumidityRange.min || humidity > idealHumidityRange.max;
    
    if (tempOutOfRange) {
        addAlert({
            id: `${id}-temp`,
            shipmentId: id,
            message: `${drugName} (${id}): Temperature is ${temperature}°C, outside the ideal range of ${idealTemperatureRange.min}-${idealTemperatureRange.max}°C.`
        });
    }
    if (humidityOutOfRange) {
        addAlert({
            id: `${id}-humidity`,
            shipmentId: id,
            message: `${drugName} (${id}): Humidity is ${humidity}%, outside the ideal range of ${idealHumidityRange.min}-${idealHumidityRange.max}%.`
        });
    }
  }, [addAlert]);

  // Effect to generate alerts when shipments change
  useEffect(() => {
    shipments.forEach(shipment => {
        generateAlerts(shipment);
    })
  }, [shipments, generateAlerts]);

  // Effect to simulate live shipment updates
  useEffect(() => {
    const interval = setInterval(() => {
      setShipments((prevShipments) => {
        const updatableShipments = prevShipments.filter(s => s.status !== 'Delivered');
        if (updatableShipments.length === 0) return prevShipments;

        const randomIndex = Math.floor(Math.random() * updatableShipments.length);
        const shipmentToUpdate = updatableShipments[randomIndex];
        
        const originalIndex = prevShipments.findIndex(s => s.id === shipmentToUpdate.id);

        const newShipments = [...prevShipments];
        const updatedShipment = { ...newShipments[originalIndex] };

        const currentLocationIndex = locations.indexOf(updatedShipment.location);
        const nextLocationIndex = (currentLocationIndex + 1) % locations.length;
        updatedShipment.location = locations[nextLocationIndex];

        // Simulate temperature correction
        const tempIsTooHigh = updatedShipment.temperature > updatedShipment.idealTemperatureRange.max;
        const tempIsTooLow = updatedShipment.temperature < updatedShipment.idealTemperatureRange.min;

        if (tempIsTooHigh) {
            // Apply "coolant"
            updatedShipment.temperature = parseFloat((updatedShipment.temperature - Math.random() * 1.5).toFixed(1));
        } else if (tempIsTooLow) {
            // Apply "heating agent"
            updatedShipment.temperature = parseFloat((updatedShipment.temperature + Math.random() * 1.5).toFixed(1));
        } else {
            // Normal fluctuation
            updatedShipment.temperature = parseFloat((updatedShipment.temperature + (Math.random() - 0.5) * 2).toFixed(1));
        }

        updatedShipment.humidity = parseFloat((updatedShipment.humidity + (Math.random() - 0.5) * 5).toFixed(1));
        
        // Clamp values to reasonable limits
        if (updatedShipment.temperature > 40) updatedShipment.temperature = 40;
        if (updatedShipment.temperature < -10) updatedShipment.temperature = -10;
        if (updatedShipment.humidity > 100) updatedShipment.humidity = 100;
        if (updatedShipment.humidity < 20) updatedShipment.humidity = 20;

        const tempOutOfRange = updatedShipment.temperature < updatedShipment.idealTemperatureRange.min || updatedShipment.temperature > updatedShipment.idealTemperatureRange.max;
        const humidityOutOfRange = updatedShipment.humidity < updatedShipment.idealHumidityRange.min || updatedShipment.humidity > updatedShipment.idealHumidityRange.max;

        if (tempOutOfRange || humidityOutOfRange) {
          updatedShipment.status = 'Alert';
        } else if (updatedShipment.status === 'Alert') {
          updatedShipment.status = 'In-Transit'; // Return to normal status after correction
        }

        updatedShipment.lastUpdate = new Date().toISOString();
        newShipments[originalIndex] = updatedShipment;
        return newShipments;
      });
    }, 3000); 

    return () => clearInterval(interval);
  }, []);


  return (
    <AppDataContext.Provider value={{ bills, orders, shipments, addOrder, addBill }}>
      {children}
    </AppDataContext.Provider>
  );
}

export const useAppData = () => {
  const context = useContext(AppDataContext);
  if (context === undefined) {
    throw new Error('useAppData must be used within an AppDataProvider');
  }
  return context;
};
