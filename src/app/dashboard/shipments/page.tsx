
import { ShipmentsTable } from '@/components/dashboard/shipments-table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { shipments } from '@/lib/data';

export default function ShipmentsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight font-headline">Shipments</h1>
      <Card>
        <CardHeader>
          <CardTitle>All Shipments</CardTitle>
        </CardHeader>
        <CardContent>
          <ShipmentsTable shipments={shipments} />
        </CardContent>
      </Card>
    </div>
  );
}
