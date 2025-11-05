
'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { Camera, Scan, Loader2 } from 'lucide-react';
import type { Bill } from '@/lib/types';
import { bills } from '@/lib/data';

interface BillScannerProps {
  onBillScanned: (bill: Bill) => void;
}

const newScannableBill: Bill = {
    id: 'BILL-006',
    type: 'Purchase',
    from: 'BioPharm',
    to: 'CarePlus Pharmacy',
    date: new Date().toISOString(),
    dueDate: new Date(new Date().setDate(new Date().getDate() + 30)).toISOString(),
    items: [{ description: 'Amoxicillin (250mg, 1000 units)', quantity: 1, unitPrice: 1200, total: 1200 }],
    subtotal: 1200,
    gst: 5,
    totalAmount: 1260,
    status: 'Pending',
};

export function BillScanner({ onBillScanned }: BillScannerProps) {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions to use this feature.',
        });
      }
    };

    getCameraPermission();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [toast]);

  const handleSimulateScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      // In a real app, you would use a library to decode the barcode from the video stream.
      // Here, we'll just simulate a successful scan.
      const alreadyExists = bills.some(b => b.id === newScannableBill.id);
      if (alreadyExists) {
        toast({
            variant: "destructive",
            title: "Scan Error",
            description: "This bill has already been added."
        })
      } else {
        onBillScanned(newScannableBill);
      }
      setIsScanning(false);
    }, 1500);
  };

  return (
    <div className="space-y-4">
      <div className="relative w-full aspect-video bg-muted rounded-md overflow-hidden flex items-center justify-center">
        <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
        {hasCameraPermission === false && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 text-center p-4">
                <Camera className="h-10 w-10 text-muted-foreground mb-2"/>
                <p className="font-semibold">Camera Access Required</p>
                <p className="text-sm text-muted-foreground">Please allow camera access in your browser settings.</p>
            </div>
        )}
        <div className="absolute inset-4 border-2 border-dashed border-primary/50 rounded-lg" />
      </div>

      <Button onClick={handleSimulateScan} disabled={isScanning || !hasCameraPermission} className="w-full">
        {isScanning ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Scan className="mr-2 h-4 w-4" />
        )}
        {isScanning ? 'Scanning...' : 'Simulate Scan'}
      </Button>
    </div>
  );
}
