

'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { OrdersTable } from '@/components/dashboard/orders-table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { useAppData } from '@/contexts/app-data-provider';

export default function OrdersPage() {
  const { orders } = useAppData();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight font-headline">Supply Orders</h1>
      <Card>
        <CardHeader>
            <div className="flex items-center justify-between">
                <div>
                    <CardTitle>Order History</CardTitle>
                    <CardDescription>A list of all placed orders for medical supplies.</CardDescription>
                </div>
                <Button asChild>
                    <Link href="/dashboard/needed-drugs">
                        <Plus className="mr-2 h-4 w-4" />
                        New Order
                    </Link>
                </Button>
            </div>
        </CardHeader>
        <CardContent>
          <OrdersTable orders={orders} />
        </CardContent>
      </Card>
    </div>
  );
}
