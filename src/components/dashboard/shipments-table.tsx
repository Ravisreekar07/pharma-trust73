import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Shipment, ShipmentStatus } from '@/lib/types';

const statusVariant: Record<ShipmentStatus, 'default' | 'secondary' | 'destructive'> = {
  Delivered: 'default',
  'In-Transit': 'secondary',
  Pending: 'secondary',
  Delayed: 'destructive',
  Alert: 'destructive',
};

export function ShipmentsTable({ shipments }: { shipments: Shipment[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Drug Name</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Distributor</TableHead>
          <TableHead className="text-right">Batch ID</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {shipments.map((shipment) => (
          <TableRow key={shipment.id}>
            <TableCell>
              <div className="font-medium">{shipment.drugName}</div>
              <div className="hidden text-sm text-muted-foreground md:inline">
                {shipment.manufacturer}
              </div>
            </TableCell>
            <TableCell>
              <Badge variant={statusVariant[shipment.status]}>
                {shipment.status}
              </Badge>
            </TableCell>
            <TableCell>{shipment.distributor}</TableCell>
            <TableCell className="text-right font-mono">{shipment.batchId}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
