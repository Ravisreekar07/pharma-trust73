
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { bills as initialBills } from '@/lib/data';
import type { Bill } from '@/lib/types';
import { BillsTable } from '@/components/dashboard/bills-table';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { BillScanner } from '@/components/dashboard/bill-scanner';
import { useToast } from '@/hooks/use-toast';
import { ScanBarcode } from 'lucide-react';

export default function BillsPage() {
  const [bills, setBills] = useState<Bill[]>(initialBills);
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const { toast } = useToast();

  const handleBillScanned = (newBill: Bill) => {
    setBills(prevBills => [newBill, ...prevBills]);
    setIsScannerOpen(false);
    toast({
        title: "Bill Added",
        description: `Bill ${newBill.id} has been successfully added.`,
    })
  };

  const salesBills = bills.filter(bill => bill.type === 'Sale');
  const purchaseBills = bills.filter(bill => bill.type === 'Purchase');
  const shippingBills = bills.filter(bill => bill.type === 'Shipping');

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight font-headline">Bills & Invoices</h1>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
                <CardTitle>Financial Overview</CardTitle>
                <CardDescription>
                    Manage all your incoming and outgoing payments.
                </CardDescription>
            </div>
            <Dialog open={isScannerOpen} onOpenChange={setIsScannerOpen}>
              <DialogTrigger asChild>
                <Button>
                    <ScanBarcode className="mr-2 h-4 w-4" />
                    Scan New Bill
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Scan Bill Barcode</DialogTitle>
                  <DialogDescription>
                    Position the barcode inside the frame to automatically add the bill.
                  </DialogDescription>
                </DialogHeader>
                <BillScanner onBillScanned={handleBillScanned} />
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="purchases">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="purchases">Purchases</TabsTrigger>
              <TabsTrigger value="sales">Sales</TabsTrigger>
              <TabsTrigger value="shipping">Shipping</TabsTrigger>
            </TabsList>
            <TabsContent value="purchases">
                <Card>
                    <CardHeader>
                        <CardTitle>Purchase Orders</CardTitle>
                        <CardDescription>Bills from manufacturers and suppliers.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <BillsTable bills={purchaseBills} />
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="sales">
                 <Card>
                    <CardHeader>
                        <CardTitle>Sales Invoices</CardTitle>
                        <CardDescription>Invoices for sales to patients and other entities.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <BillsTable bills={salesBills} />
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="shipping">
                 <Card>
                    <CardHeader>
                        <CardTitle>Shipping & Logistics</CardTitle>
                        <CardDescription>Invoices from distributors and logistics partners.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <BillsTable bills={shippingBills} />
                    </CardContent>
                </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
