
'use client';

import { useState } from 'react';
import { Store, Package, Users, ScanLine } from 'lucide-react';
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
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { useToast } from '@/hooks/use-toast';
import type { Shipment } from '@/lib/types';
import { format } from 'date-fns';

export function PharmacyDashboard() {
  const { toast } = useToast();
  const [batchId, setBatchId] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleVerification = () => {
    if (!batchId) {
      toast({
        variant: 'destructive',
        title: 'Verification Failed',
        description: 'Please enter a batch ID.',
      });
      return;
    }

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      const shipment = shipments.find(
        (s) => s.batchId.toLowerCase() === batchId.toLowerCase()
      );
      if (shipment) {
        toast({
          title: 'Verification Successful',
          description: `Drug: ${shipment.drugName}, Manufacturer: ${shipment.manufacturer}. Last seen at ${shipment.location} on ${format(new Date(shipment.lastUpdate), "MMM d, yyyy 'at' p")}. The drug is authentic.`,
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Verification Failed',
          description: 'No drug found with this batch ID. The drug may be counterfeit.',
        });
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight font-headline">Pharmacy Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <OverviewCard
          title="Incoming Shipments"
          value="8"
          description="2 arriving today"
          Icon={Package}
        />
        <OverviewCard
          title="Total Inventory"
          value="4,520 Units"
          description="Across 45 drug types"
          Icon={Store}
        />
        <OverviewCard
          title="Drugs Dispensed Today"
          value="125"
          description="To 89 patients"
          Icon={Users}
        />
        <OverviewCard
          title="Authenticity Checks"
          value="32"
          description="100% success rate"
          Icon={ScanLine}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Incoming Shipments</CardTitle>
          </CardHeader>
          <CardContent>
            <ShipmentsTable shipments={shipments.filter(s => s.status !== 'Delivered')} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Verify Drug Authenticity</CardTitle>
            <CardDescription>
              Enter a batch ID to verify a drug's authenticity.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
                <Label htmlFor="batch-id">Batch ID or QR Code</Label>
                <Input 
                  id="batch-id" 
                  placeholder="Enter Batch ID"
                  value={batchId}
                  onChange={(e) => setBatchId(e.target.value)}
                />
            </div>
            <Button onClick={handleVerification} disabled={isLoading}>
                <ScanLine className="mr-2 h-4 w-4" />
                {isLoading ? 'Verifying...' : 'Verify Authenticity'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
