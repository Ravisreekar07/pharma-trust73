
'use client';
import { useState, useRef, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CreditCard, Landmark, Scan, Truck, Loader2, Camera, QrCode, AtSign } from 'lucide-react';
import type { NeededSupply, PaymentMethod } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Input } from '../ui/input';

interface PaymentDialogProps {
  supply: NeededSupply;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (supply: NeededSupply, paymentMethod: PaymentMethod) => void;
}

const paymentOptions: {
  value: PaymentMethod;
  label: string;
  icon: React.ReactNode;
}[] = [
  { value: 'Scan & Pay', label: 'Scan & Pay', icon: <Scan className="h-5 w-5" /> },
  { value: 'UPI', label: 'UPI', icon: <AtSign className="h-5 w-5" /> },
  { value: 'Net Banking', label: 'Net Banking', icon: <Landmark className="h-5 w-5" /> },
  { value: 'Credit Card', label: 'Credit Card', icon: <CreditCard className="h-5 w-5" /> },
  { value: 'COD', label: 'Cash on Delivery (COD)', icon: <Truck className="h-5 w-5" /> },
];

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

function QRScanner({ onScanSuccess }: { onScanSuccess: () => void }) {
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
          toast({ title: 'Payment Successful', description: 'Your QR code payment was processed.' });
          onScanSuccess();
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
                        <p className="text-sm text-muted-foreground">Please allow camera access.</p>
                    </div>
                )}
                 <div className="absolute inset-0 flex items-center justify-center">
                    <QrCode className="w-1/2 h-1/2 text-white/20"/>
                 </div>
            </div>

            <Button onClick={handleSimulateScan} disabled={isScanning || !hasCameraPermission} className="w-full">
                {isScanning ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Scan className="mr-2 h-4 w-4" />}
                {isScanning ? 'Processing Payment...' : 'Simulate Scan'}
            </Button>
        </div>
    )
}

export function PaymentDialog({ supply, isOpen, onClose, onConfirm }: PaymentDialogProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('Scan & Pay');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [upiId, setUpiId] = useState('');
  const { toast } = useToast();

  const totalCost = supply.neededQuantity * supply.pricePerUnit;

  const processPayment = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
        onConfirm(supply, selectedMethod === 'UPI' ? `UPI (${upiId})` as PaymentMethod : selectedMethod);
        setIsProcessing(false);
        setShowScanner(false);
        setUpiId('');
    }, 1500);
  }

  const handleConfirm = () => {
    if (selectedMethod === 'Scan & Pay') {
        setShowScanner(true);
    } else if (selectedMethod === 'UPI') {
        if (!upiId.includes('@')) {
            toast({
                variant: 'destructive',
                title: 'Invalid UPI ID',
                description: 'Please enter a valid UPI ID in the format "name@bank".'
            });
            return;
        }
        processPayment();
    }
    else {
        processPayment();
    }
  };

  const handleClose = () => {
    if (isProcessing) return;
    setShowScanner(false);
    onClose();
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        {showScanner ? (
            <>
                <DialogHeader>
                    <DialogTitle>Scan QR Code to Pay</DialogTitle>
                    <DialogDescription>
                        Use the scanner below to complete your payment of {formatCurrency(totalCost)}.
                    </DialogDescription>
                </DialogHeader>
                <QRScanner onScanSuccess={processPayment} />
                <DialogFooter>
                    <Button variant="outline" onClick={() => setShowScanner(false)} disabled={isProcessing}>Back</Button>
                </DialogFooter>
            </>
        ) : (
            <>
                <DialogHeader>
                <DialogTitle>Complete Your Order</DialogTitle>
                <DialogDescription>
                    Confirm payment for your order of {supply.neededQuantity}x {supply.name}.
                </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="flex items-center justify-between font-semibold">
                        <span>Total Amount:</span>
                        <span>{formatCurrency(totalCost)}</span>
                    </div>
                    <RadioGroup value={selectedMethod} onValueChange={(value: PaymentMethod) => setSelectedMethod(value)} className="space-y-2">
                        {paymentOptions.map((option) => (
                            <div key={option.value}>
                                <RadioGroupItem value={option.value} id={option.value} className="peer sr-only" />
                                <Label
                                htmlFor={option.value}
                                className="flex items-center gap-3 rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                                >
                                {option.icon}
                                {option.label}
                                </Label>
                            </div>
                        ))}
                    </RadioGroup>
                    {selectedMethod === 'UPI' && (
                        <div className="space-y-2 pt-2">
                            <Label htmlFor="upi-id">UPI ID</Label>
                            <Input 
                                id="upi-id" 
                                placeholder="your-name@bank" 
                                value={upiId} 
                                onChange={(e) => setUpiId(e.target.value)} 
                            />
                        </div>
                    )}
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={handleClose} disabled={isProcessing}>Cancel</Button>
                    <Button onClick={handleConfirm} disabled={isProcessing}>
                        {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isProcessing ? 'Processing...' : `Confirm & Pay`}
                    </Button>
                </DialogFooter>
            </>
        )}
      </DialogContent>
    </Dialog>
  );
}
