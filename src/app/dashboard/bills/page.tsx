
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { bills } from '@/lib/data';
import { BillsTable } from '@/components/dashboard/bills-table';

export default function BillsPage() {
  const salesBills = bills.filter(bill => bill.type === 'Sale');
  const purchaseBills = bills.filter(bill => bill.type === 'Purchase');
  const shippingBills = bills.filter(bill => bill.type === 'Shipping');

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight font-headline">Bills & Invoices</h1>
      <Card>
        <CardHeader>
          <CardTitle>Financial Overview</CardTitle>
          <CardDescription>
            Manage all your incoming and outgoing payments.
          </CardDescription>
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
