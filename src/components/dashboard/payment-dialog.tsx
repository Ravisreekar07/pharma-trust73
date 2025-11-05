
'use client';
import { useState } from 'react';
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
import { CreditCard, Landmark, Scan, Truck, Loader2 } from 'lucide-react';
import type { NeededSupply, PaymentMethod } from '@/lib/types';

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
  { value: 'Net Banking', label: 'Net Banking', icon: <Landmark className="h-5 w-5" /> },
  { value: 'Credit Card', label: 'Credit Card', icon: <CreditCard className="h-5 w-5" /> },
  { value: 'COD', label: 'Cash on Delivery (COD)', icon: <Truck className="h-5 w-5" /> },
];

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

export function PaymentDialog({ supply, isOpen, onClose, onConfirm }: PaymentDialogProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('Scan & Pay');
  const [isProcessing, setIsProcessing] = useState(false);

  const totalCost = supply.neededQuantity * supply.pricePerUnit;

  const handleConfirm = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
        onConfirm(supply, selectedMethod);
        setIsProcessing(false);
    }, 1500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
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
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isProcessing}>Cancel</Button>
          <Button onClick={handleConfirm} disabled={isProcessing}>
            {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isProcessing ? 'Processing...' : `Confirm & Pay`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
