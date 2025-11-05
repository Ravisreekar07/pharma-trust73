

'use client';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { orderTrackings } from '@/lib/data';
import { Order, OrderTracking, TrackingUpdate } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ArrowLeft, CheckCircle, Package, Truck, Warehouse } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { format, parseISO } from 'date-fns';
import { useAppData } from '@/contexts/app-data-provider';

const statusIcons: { [key: string]: React.ReactNode } = {
    'Order Placed': <Package className="h-5 w-5 text-primary" />,
    'Processing': <Warehouse className="h-5 w-5 text-primary" />,
    'Shipped': <Truck className="h-5 w-5 text-primary" />,
    'In-Transit': <Truck className="h-5 w-5 text-primary animate-pulse" />,
    'Out for Delivery': <Truck className="h-5 w-5 text-primary" />,
    'Delivered': <CheckCircle className="h-5 w-5 text-green-500" />,
};

function TrackingTimeline({ updates }: { updates: TrackingUpdate[] }) {
    return (
        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:bg-gray-200 dark:before:bg-gray-700">
            {updates.map((update, index) => (
                <div key={index} className="relative flex items-start">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center z-10">
                        {statusIcons[update.status] || <Package className="h-5 w-5 text-primary" />}
                    </div>
                    <div className="ml-4">
                        <h4 className="font-semibold">{update.status}</h4>
                        <p className="text-sm text-muted-foreground">{update.location}</p>
                        <p className="text-xs text-muted-foreground">{format(parseISO(update.timestamp), "MMM d, yyyy 'at' hh:mm a")}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default function OrderTrackingPage() {
  const { orderId } = useParams();
  const { orders } = useAppData();
  const order: Order | undefined = orders.find(o => o.id === orderId);
  const trackingInfo: OrderTracking | undefined = order ? orderTrackings.find(t => t.trackingId === order.trackingId) : undefined;

  // Simulate tracking for newly created orders
    if (order && !trackingInfo) {
        return (
            <div className="space-y-4">
                <Button variant="outline" asChild>
                    <Link href="/dashboard/orders">
                        <ArrowLeft className="mr-2 h-4 w-4"/> Back to Orders
                    </Link>
                </Button>
                <Card>
                    <CardHeader>
                    <CardTitle>Tracking Order: {order.id}</CardTitle>
                    <CardDescription>
                        Live updates for tracking ID: {order.trackingId}
                    </CardDescription>
                    </CardHeader>
                    <CardContent>
                       <p className="text-muted-foreground">Tracking information for this new order will be available shortly.</p>
                    </CardContent>
                </Card>
            </div>
        )
    }

  if (!order || !trackingInfo) {
    return (
      <div className="space-y-4">
        <Button variant="outline" asChild>
            <Link href="/dashboard/orders">
                <ArrowLeft className="mr-2 h-4 w-4"/> Back to Orders
            </Link>
        </Button>
        <Alert variant="destructive">
          <AlertTitle>Order Not Found</AlertTitle>
          <AlertDescription>The requested order could not be found.</AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="space-y-4">
        <Button variant="outline" asChild>
            <Link href="/dashboard/orders">
                <ArrowLeft className="mr-2 h-4 w-4"/> Back to Orders
            </Link>
        </Button>
      <Card>
        <CardHeader>
          <CardTitle>Tracking Order: {order.id}</CardTitle>
          <CardDescription>
            Live updates for tracking ID: {order.trackingId}
          </CardDescription>
        </CardHeader>
        <CardContent>
            <TrackingTimeline updates={trackingInfo.updates} />
        </CardContent>
      </Card>
    </div>
  );
}
