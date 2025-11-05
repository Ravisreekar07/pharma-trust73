

'use client';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Order, OrderStatus } from '@/lib/types';
import { format, parseISO } from 'date-fns';
import { Button } from '../ui/button';
import { CreditCard, Truck } from 'lucide-react';
import { useRouter } from 'next/navigation';

const statusVariant: Record<OrderStatus, 'default' | 'secondary' | 'destructive'> = {
    'Placed': 'secondary',
    'Processing': 'secondary',
    'Shipped': 'secondary',
    'In-Transit': 'secondary',
    'Delivered': 'default',
};

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

export function OrdersTable({ orders }: { orders: Order[] }) {
    const router = useRouter();

    if (orders.length === 0) {
        return <p className="text-muted-foreground text-center">No orders have been placed yet.</p>;
    }

    const handleTrackOrder = (orderId: string) => {
        router.push(`/dashboard/orders/${orderId}`);
    };

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Total Cost</TableHead>
                    <TableHead>Payment</TableHead>
                    <TableHead className="text-right">Tracking</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {orders.map((order) => (
                    <TableRow key={order.id}>
                        <TableCell className="font-medium font-mono">{order.id}</TableCell>
                        <TableCell>
                            <ul>
                                {order.items.map(item => (
                                    <li key={item.name}>{item.name} (x{item.quantity})</li>
                                ))}
                            </ul>
                        </TableCell>
                        <TableCell>{format(parseISO(order.orderDate), 'MMM d, yyyy')}</TableCell>
                        <TableCell>
                            <Badge variant={statusVariant[order.status]}>{order.status}</Badge>
                        </TableCell>
                        <TableCell>{formatCurrency(order.totalCost)}</TableCell>
                        <TableCell>
                            <div className="flex items-center gap-2">
                                <CreditCard className="h-4 w-4 text-muted-foreground" />
                                <span>{order.paymentMethod}</span>
                            </div>
                        </TableCell>
                        <TableCell className="text-right">
                            <Button variant="outline" size="sm" onClick={() => handleTrackOrder(order.id)}>
                                <Truck className="mr-2 h-4 w-4" />
                                Track Order
                            </Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
