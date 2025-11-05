'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { generateAlertAction } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  shipmentData: z.string().min(10, {
    message: 'Shipment data must be at least 10 characters.',
  }),
});

const defaultShipmentData = JSON.stringify(
    {
      "shipmentId": "S003",
      "location": "Warehouse B, City Y",
      "timestamp": "2023-10-27T08:45:00Z",
      "temperature_celsius": 28,
      "humidity_percent": 70,
      "status": "In-Transit",
      "expected_delivery": "2023-10-28T12:00:00Z"
    }, null, 2);

export function AlertGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      shipmentData: defaultShipmentData,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const result = await generateAlertAction(values.shipmentData);
    setIsLoading(false);

    if (result.success && result.alert) {
      setAlert(result.alert);
      setIsDialogOpen(true);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'An unknown error occurred.',
      });
    }
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="shipmentData"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Shipment Data (JSON)</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Enter shipment data..."
                    className="min-h-[150px] font-mono"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Generate Alert
          </Button>
        </form>
      </Form>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="text-primary" /> AI-Generated Alert
            </DialogTitle>
            <DialogDescription>
              Based on the data provided, the system generated the following alert.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 rounded-lg border bg-muted p-4">
            <p>{alert}</p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
