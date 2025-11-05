'use client';

import type { ReactNode } from 'react';
import React, { createContext, useState, useContext } from 'react';
import type { Bill, Order, NeededSupply } from '@/lib/types';
import { bills as initialBills, orders as initialOrders } from '@/lib/data';

interface AppDataContextType {
  bills: Bill[];
  orders: Order[];
  addOrder: (supply: NeededSupply) => void;
  addBill: (bill: Bill) => void;
}

const AppDataContext = createContext<AppDataContextType | undefined>(undefined);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [bills, setBills] = useState<Bill[]>(initialBills);
  const [orders, setOrders] = useState<Order[]>(initialOrders);

  const addBill = (newBill: Bill) => {
    setBills(prevBills => [newBill, ...prevBills]);
  };

  const addOrder = (supply: NeededSupply) => {
    const newOrderId = `ORD-${(orders.length + 1).toString().padStart(3, '0')}`;
    const newTrackingId = `TID-${(orders.length + 1).toString().padStart(3, '0')}`;
    const paymentMethods: ('Credit Card' | 'Net Banking' | 'COD')[] = ['Credit Card', 'Net Banking', 'COD'];
    const randomPaymentMethod = paymentMethods[Math.floor(Math.random() * paymentMethods.length)];

    const newOrder: Order = {
      id: newOrderId,
      items: [{ name: supply.name, quantity: supply.neededQuantity, pricePerUnit: supply.pricePerUnit }],
      totalCost: supply.neededQuantity * supply.pricePerUnit,
      orderDate: new Date().toISOString(),
      status: 'Processing',
      trackingId: newTrackingId,
      paymentMethod: randomPaymentMethod,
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
        status: 'Pending',
    };
    addBill(newBill);
  };

  return (
    <AppDataContext.Provider value={{ bills, orders, addOrder, addBill }}>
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
