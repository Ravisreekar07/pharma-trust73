
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { neededSupplies } from '@/lib/data';
import { NeededSuppliesTable } from '@/components/dashboard/needed-supplies-table';

export default function NeededDrugsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight font-headline">Needed Medical Supplies</h1>
      <Card>
        <CardHeader>
          <CardTitle>Supply Requirements</CardTitle>
          <CardDescription>A list of all medical supplies that are running low or are out of stock.</CardDescription>
        </CardHeader>
        <CardContent>
          <NeededSuppliesTable supplies={neededSupplies} />
        </CardContent>
      </Card>
    </div>
  );
}
