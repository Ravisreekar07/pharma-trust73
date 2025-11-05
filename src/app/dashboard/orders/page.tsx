

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { orders } from '@/lib/data';
import { OrdersTable } from '@/components/dashboard/orders-table';

export default function OrdersPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight font-headline">Supply Orders</h1>
      <Card>
        <CardHeader>
          <CardTitle>Order History</CardTitle>
          <CardDescription>A list of all placed orders for medical supplies.</CardDescription>
        </CardHeader>
        <CardContent>
          <OrdersTable orders={orders} />
        </CardContent>
      </Card>
    </div>
  );
}
