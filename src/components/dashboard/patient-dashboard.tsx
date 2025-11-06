
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ScanLine, Pill, ShoppingCart } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { shipments } from '@/lib/data';
import { format } from 'date-fns';

export function PatientDashboard() {
    const { user } = useAuth();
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
            description: `Drug: ${shipment.drugName}, Manufacturer: ${shipment.manufacturer}. Last seen at ${shipment.location} on ${format(new Date(shipment.lastUpdate), "MMM d, yyyy 'at' p")}. Your medication is authentic.`,
          });
        } else {
          toast({
            variant: 'destructive',
            title: 'Verification Failed',
            description: 'No medication found with this batch ID. This may indicate a counterfeit product. Please contact your pharmacy.',
          });
        }
        setIsLoading(false);
      }, 500);
    };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight font-headline">Welcome, {user?.name.split(' ')[0]}</h1>
      <p className="text-muted-foreground">
        Use this portal to check the authenticity of your medication or order new supplies.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
            <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Pill className="text-primary"/>
                Verify Your Drug
            </CardTitle>
            <CardDescription>
                Enter the batch ID found on your medication's packaging to check its journey.
            </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
            <div className="grid gap-2">
                <Label htmlFor="batch-id">Batch ID</Label>
                <Input 
                    id="batch-id" 
                    placeholder="e.g., BATCH-A1B2" 
                    value={batchId}
                    onChange={(e) => setBatchId(e.target.value)}
                />
            </div>
            <Button className="w-full" onClick={handleVerification} disabled={isLoading}>
                <ScanLine className="mr-2 h-4 w-4" />
                {isLoading ? 'Checking...' : 'Check Authenticity'}
            </Button>
            </CardContent>
        </Card>
        <Card className="flex flex-col">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <ShoppingCart className="text-primary"/>
                    Order New Medicine
                </CardTitle>
                <CardDescription>
                    Browse available medical supplies and place a new order.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
                <Button className="w-full" asChild>
                    <Link href="/dashboard/needed-drugs">
                        Order Now
                    </Link>
                </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
