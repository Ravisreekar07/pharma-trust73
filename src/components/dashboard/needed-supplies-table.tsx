
'use client';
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
  import type { NeededSupply } from '@/lib/types';
  import { Button } from '../ui/button';
  import { ShoppingCart } from 'lucide-react';
  import { useToast } from '@/hooks/use-toast';
  import { useRouter } from 'next/navigation';
  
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

    if (supplies.length === 0) {
        return <p className="text-muted-foreground text-center">No supplies are currently needed.</p>;
    }

    const handleOrder = (supply: NeededSupply) => {
        // In a real app, this would trigger a more complex ordering flow.
        // For now, we'll just show a toast and redirect to the orders page.
        toast({
            title: "Order Placed",
            description: `An order for ${supply.neededQuantity} units of ${supply.name} has been initiated.`,
        });
        router.push('/dashboard/orders');
    }

    return (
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
                        <Button variant="outline" size="sm" onClick={() => handleOrder(supply)}>
                           <ShoppingCart className="mr-2 h-4 w-4" />
                           Order
                        </Button>
                    </TableCell>
                </TableRow>
            )
          })}
        </TableBody>
      </Table>
    );
  }
  
