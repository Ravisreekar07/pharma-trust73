
'use client';
import { useState } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table';
  import { Badge } from '@/components/ui/badge';
  import { Progress } from '@/components/ui/progress';
  import type { NeededSupply, PaymentMethod } from '@/lib/types';
  import { Button } from '../ui/button';
  import { ShoppingCart } from 'lucide-react';
  import { useToast } from '@/hooks/use-toast';
  import { useRouter } from 'next/navigation';
  import { useAppData } from '@/contexts/app-data-provider';
  import { PaymentDialog } from './payment-dialog';
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  }

  const getStockStatus = (present: number, needed: number): {label: string, variant: 'default' | 'secondary' | 'destructive', value: number} => {
    if (present === 0) return { label: 'Out of Stock', variant: 'destructive', value: 0};
    const percentage = (present / needed) * 100;
    if (percentage < 25) return { label: 'Critically Low', variant: 'destructive', value: percentage};
    if (percentage < 50) return { label: 'Low Stock', variant: 'secondary', value: percentage};
    return { label: 'In Stock', variant: 'default', value: percentage};
  }
  
  export function NeededSuppliesTable({ supplies }: { supplies: NeededSupply[] }) {
    const { toast } = useToast();
    const router = useRouter();
    const { addOrder } = useAppData();
    const [selectedSupply, setSelectedSupply] = useState<NeededSupply | null>(null);

    if (supplies.length === 0) {
        return <p className="text-muted-foreground text-center">No supplies are currently needed.</p>;
    }

    const handleOrderClick = (supply: NeededSupply) => {
        setSelectedSupply(supply);
    }
    
    const handlePaymentConfirm = (supply: NeededSupply, paymentMethod: PaymentMethod) => {
        addOrder(supply, paymentMethod);
        toast({
            title: "Order Placed",
            description: `An order for ${supply.neededQuantity} units of ${supply.name} has been initiated.`,
        });
        setSelectedSupply(null);
        router.push('/dashboard/orders');
    }

    return (
      <>
        <Table>
            <TableHeader>
            <TableRow>
                <TableHead>Item Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Stock Level</TableHead>
                <TableHead>Needed</TableHead>
                <TableHead>Unit Price</TableHead>
                <TableHead className="text-right">Action</TableHead>
            </TableRow>
            </TableHeader>
            <TableBody>
            {supplies.map((supply) => {
                const stock = getStockStatus(supply.presentQuantity, supply.neededQuantity);
                return (
                    <TableRow key={supply.id}>
                        <TableCell className="font-medium">{supply.name}</TableCell>
                        <TableCell><Badge variant="outline">{supply.category}</Badge></TableCell>
                        <TableCell>
                            <div className="flex flex-col gap-2">
                            <Progress value={stock.value} className="h-2"/>
                            <span className="text-sm text-muted-foreground">{supply.presentQuantity.toLocaleString()} units available</span>
                            </div>
                        </TableCell>
                        <TableCell>{supply.neededQuantity.toLocaleString()}</TableCell>
                        <TableCell>{formatCurrency(supply.pricePerUnit)}</TableCell>
                        <TableCell className="text-right">
                            <Button variant="outline" size="sm" onClick={() => handleOrderClick(supply)}>
                            <ShoppingCart className="mr-2 h-4 w-4" />
                            Order
                            </Button>
                        </TableCell>
                    </TableRow>
                )
            })}
            </TableBody>
        </Table>
        {selectedSupply && (
            <PaymentDialog
                supply={selectedSupply}
                isOpen={!!selectedSupply}
                onClose={() => setSelectedSupply(null)}
                onConfirm={handlePaymentConfirm}
            />
        )}
      </>
    );
  }
  
