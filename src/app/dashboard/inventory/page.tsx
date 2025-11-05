
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function InventoryPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight font-headline">Inventory</h1>
      <Card>
        <CardHeader>
          <CardTitle>Inventory Management</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Inventory management features are coming soon.</p>
        </CardContent>
      </Card>
    </div>
  );
}
