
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
import { format, formatDistanceToNow } from 'date-fns';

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
          <TableHead>Location</TableHead>
          <TableHead>Last Update</TableHead>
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
            <TableCell>{shipment.location}</TableCell>
            <TableCell>
              <div className="flex flex-col">
                <span>{format(new Date(shipment.lastUpdate), "MM/dd/yyyy p")}</span>
                <span className="text-sm text-muted-foreground">
                  ({formatDistanceToNow(new Date(shipment.lastUpdate), { addSuffix: true })})
                </span>
              </div>
            </TableCell>
            <TableCell className="text-right font-mono">{shipment.batchId}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
