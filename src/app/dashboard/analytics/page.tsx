
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AnalyticsTable } from '@/components/dashboard/analytics-table';
import { shipments } from '@/lib/data';

export default function AnalyticsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight font-headline">Shipment Analytics</h1>
      <Card>
        <CardHeader>
          <CardTitle>Live Monitoring</CardTitle>
          <CardDescription>
            Detailed analytics of all shipments, including environmental data and compliance status.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AnalyticsTable shipments={shipments} />
        </CardContent>
      </Card>
    </div>
  );
}
