import { FileCheck, AlertTriangle, Truck, CheckCircle, Sparkles } from 'lucide-react';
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
import { AlertGenerator } from './alert-generator';

export function FdaDashboard() {
  return (
    <div className="space-y-4">
       <h1 className="text-2xl font-bold tracking-tight font-headline">FDA Regulator Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <OverviewCard
          title="Total Shipments"
          value="1,254"
          description="+20.1% from last month"
          Icon={Truck}
        />
        <OverviewCard
          title="Compliance Rate"
          value="98.2%"
          description="All-time average"
          Icon={FileCheck}
        />
        <OverviewCard
          title="Active Alerts"
          value="12"
          description="+5 since last week"
          Icon={AlertTriangle}
        />
        <OverviewCard
          title="Approvals Pending"
          value="3"
          description="From 2 manufacturers"
          Icon={CheckCircle}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Recent Shipments</CardTitle>
            <CardDescription>
              An overview of the most recent shipment activities.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ShipmentsTable shipments={shipments} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Sparkles className="text-primary"/>
                    Alert Generation
                </CardTitle>
                <CardDescription>
                    Analyze shipment data to generate alerts for unusual events.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <AlertGenerator />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
