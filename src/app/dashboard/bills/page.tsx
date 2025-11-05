
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function BillsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight font-headline">Bills</h1>
      <Card>
        <CardHeader>
          <CardTitle>Billing Information</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This page is under construction. Billing details will be available here soon.</p>
        </CardContent>
      </Card>
    </div>
  );
}
