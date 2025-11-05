import { ScanLine, Pill } from 'lucide-react';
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

export function PatientDashboard() {
    const { user } = useAuth();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight font-headline">Welcome, {user?.name.split(' ')[0]}</h1>
      <p className="text-muted-foreground">
        Use this portal to check the authenticity of your medication.
      </p>
      <Card className="max-w-2xl mx-auto mt-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Pill className="text-primary"/>
            Verify Your Drug
          </CardTitle>
          <CardDescription>
            Enter the batch ID or scan the QR code found on your medication's packaging.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
              <Label htmlFor="batch-id">Batch ID or QR Code</Label>
              <Input id="batch-id" placeholder="e.g., BATCH-A1B2" />
          </div>
          <Button className="w-full">
              <ScanLine className="mr-2 h-4 w-4" />
              Check Authenticity
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
