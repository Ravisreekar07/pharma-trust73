
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    TableFooter
  } from '@/components/ui/table';
  import { Badge } from '@/components/ui/badge';
  import type { Bill, BillStatus } from '@/lib/types';
  import { format, parseISO } from 'date-fns';
  
  const statusVariant: Record<BillStatus, 'default' | 'secondary' | 'destructive'> = {
    Paid: 'default',
    Pending: 'secondary',
    Overdue: 'destructive',
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  }
  
  export function BillsTable({ bills }: { bills: Bill[] }) {
    if (bills.length === 0) {
        return <p className="text-muted-foreground text-center">No bills in this category.</p>;
    }

    const total = bills.reduce((acc, bill) => acc + bill.totalAmount, 0);

    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Invoice ID</TableHead>
            <TableHead>Billed To</TableHead>
            <TableHead>Billed From</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bills.map((bill) => (
            <TableRow key={bill.id}>
              <TableCell className="font-medium font-mono">{bill.id}</TableCell>
              <TableCell>{bill.to}</TableCell>
              <TableCell>{bill.from}</TableCell>
              <TableCell>{format(parseISO(bill.date), 'MMM d, yyyy')}</TableCell>
              <TableCell>{format(parseISO(bill.dueDate), 'MMM d, yyyy')}</TableCell>
              <TableCell>
                <Badge variant={statusVariant[bill.status]}>{bill.status}</Badge>
              </TableCell>
              <TableCell className="text-right">{formatCurrency(bill.totalAmount)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
            <TableRow>
                <TableCell colSpan={6} className="text-right font-bold">Total</TableCell>
                <TableCell className="text-right font-bold">{formatCurrency(total)}</TableCell>
            </TableRow>
        </TableFooter>
      </Table>
    );
  }
  