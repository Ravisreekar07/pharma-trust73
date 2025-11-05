import { Package, Truck, Cpu, Factory } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { OverviewCard } from './overview-card';
import { ShipmentsTable } from './shipments-table';
import { shipments } from '@/lib/data';
import { IotChart } from './iot-chart';
import { Button } from '../ui/button';

export function ManufacturerDashboard() {
  return (
    <div className="space-y-4">
       <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight font-headline">Manufacturer Dashboard</h1>
            <div className="flex items-center gap-2">
                <Button>Request FDA Approval</Button>
                <Button variant="secondary">Initiate Distribution</Button>
            </div>
       </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <OverviewCard
          title="Batches Produced"
          value="78"
          description="+5 from last week"
          Icon={Factory}
        />
        <OverviewCard
          title="Inventory"
          value="12,450 Units"
          description="Across 12 drug types"
          Icon={Package}
        />
        <OverviewCard
          title="Active Shipments"
          value="15"
          description="3 new shipments today"
          Icon={Truck}
        />
        <OverviewCard
          title="IoT Sensors Online"
          value="320"
          description="99.8% uptime"
          Icon={Cpu}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Recent Shipments</CardTitle>
          </CardHeader>
          <CardContent>
            <ShipmentsTable shipments={shipments} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Live IoT Data</CardTitle>
            <CardDescription>
              Environmental monitoring for active shipments.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <IotChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
