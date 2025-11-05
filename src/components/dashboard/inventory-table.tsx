
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { InventoryItem, InventoryStatus } from '@/lib/types';
import { format } from 'date-fns';

const statusVariant: Record<InventoryStatus, 'default' | 'secondary' | 'destructive'> = {
  'In Stock': 'default',
  'Low Stock': 'secondary',
  'Out of Stock': 'destructive',
};

export function InventoryTable({ inventory }: { inventory: InventoryItem[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Drug Name</TableHead>
          <TableHead>Batch ID</TableHead>
          <TableHead>Quantity</TableHead>
          <TableHead>Expiry Date</TableHead>
          <TableHead className="text-right">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {inventory.map((item) => (
          <TableRow key={item.id}>
            <TableCell>
              <div className="font-medium">{item.drugName}</div>
              <div className="hidden text-sm text-muted-foreground md:inline">
                {item.manufacturer}
              </div>
            </TableCell>
            <TableCell className="font-mono">{item.batchId}</TableCell>
            <TableCell>{item.quantity.toLocaleString()}</TableCell>
            <TableCell>{format(new Date(item.expiryDate), 'MM/dd/yyyy')}</TableCell>
            <TableCell className="text-right">
              <Badge variant={statusVariant[item.status]}>
                {item.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
