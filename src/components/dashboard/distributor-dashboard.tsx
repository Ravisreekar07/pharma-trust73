
'use client';
import { Truck, AlertTriangle, CheckCircle, Map } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { OverviewCard } from './overview-card';
import { ShipmentsTable } from './shipments-table';
import { IotChart } from './iot-chart';
import { Button } from '../ui/button';
import { useAppData } from '@/contexts/app-data-provider';

export function DistributorDashboard() {
  const { shipments } = useAppData();
  return (
    <div className="space-y-4">
       <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight font-headline">Distributor Dashboard</h1>
            <Button>Update Delivery Status</Button>
       </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <OverviewCard
          title="In-Transit Shipments"
          value="42"
          description="Across 8 routes"
          Icon={Truck}
        />
        <OverviewCard
          title="Deliveries Today"
          value="18"
          description="5 completed"
          Icon={CheckCircle}
        />
        <OverviewCard
          title="Route Alerts"
          value="2"
          description="Temperature deviation"
          Icon={AlertTriangle}
        />
        <OverviewCard
          title="Fleet Status"
          value="98% Online"
          description="2 vehicles under maintenance"
          Icon={Map}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Live IoT Data</CardTitle>
            <CardDescription>
              Environmental monitoring for active shipments.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <IotChart shipments={shipments} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Recent Shipments</CardTitle>
          </CardHeader>
          <CardContent>
            <ShipmentsTable shipments={shipments} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
