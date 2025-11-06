
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AnalyticsTable } from '@/components/dashboard/analytics-table';
import { useAppData } from '@/contexts/app-data-provider';

export default function AnalyticsPage() {
  const { shipments } = useAppData();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight font-headline">Shipment Analytics</h1>
      <Card>
        <CardHeader>
          <CardTitle>Live Monitoring</CardTitle>
          <CardDescription>
            Detailed analytics of all shipments, including environmental data and compliance status. Data auto-refreshes every 3 seconds.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AnalyticsTable shipments={shipments} />
        </CardContent>
      </Card>
    </div>
  );
}
