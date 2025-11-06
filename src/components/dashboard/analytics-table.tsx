
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table';
  import { Badge } from '@/components/ui/badge';
  import type { Shipment, Range } from '@/lib/types';
  import { format, parseISO } from 'date-fns';
  import { Thermometer, Droplets, MapPin, AlertCircle, CheckCircle, ShieldAlert } from 'lucide-react';
  
  const ConditionIndicator = ({ value, range }: { value: number, range: Range }) => {
    const isOutOfRange = value < range.min || value > range.max;
    const Icon = isOutOfRange ? AlertCircle : CheckCircle;
    const color = isOutOfRange ? 'text-destructive' : 'text-green-500';
  
    return (
      <div className={`flex items-center gap-2 ${color}`}>
        <Icon className="h-4 w-4" />
        <span>{value}</span>
        <span className="text-xs text-muted-foreground">({range.min}-{range.max})</span>
      </div>
    );
  };

  const ExpiryIndicator = ({ expiryDate }: { expiryDate: string }) => {
    const now = new Date();
    const expiry = parseISO(expiryDate);
    const isExpired = expiry < now;
    const daysUntilExpiry = Math.floor((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    let badgeVariant: "default" | "secondary" | "destructive" = "default";
    let text = `Expires in ${daysUntilExpiry} days`;

    if (isExpired) {
        badgeVariant = 'destructive';
        text = `Expired ${Math.abs(daysUntilExpiry)} days ago`;
    } else if (daysUntilExpiry < 30) {
        badgeVariant = 'destructive';
    } else if (daysUntilExpiry < 90) {
        badgeVariant = 'secondary';
    }
    
    return <Badge variant={badgeVariant}>{text}</Badge>
  }
  
  export function AnalyticsTable({ shipments }: { shipments: Shipment[] }) {
    if (shipments.length === 0) {
        return <p className="text-muted-foreground text-center">No shipment data available.</p>;
    }

    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Drug Name</TableHead>
            <TableHead>Location</TableHead>
            <TableHead className="flex items-center gap-1"><Thermometer className="h-4 w-4" /> Temp (°C)</TableHead>
            <TableHead className="flex items-center gap-1"><Droplets className="h-4 w-4" /> Humidity (%)</TableHead>
            <TableHead>Expiry</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {shipments.map((shipment) => (
            <TableRow key={shipment.id} className={shipment.status === 'Alert' ? 'bg-destructive/10' : ''}>
              <TableCell className="font-medium">
                <div className="flex items-center gap-2">
                    {shipment.status === 'Alert' && <ShieldAlert className="h-4 w-4 text-destructive" />}
                    {shipment.drugName}
                </div>
                <div className="text-sm text-muted-foreground font-mono">{shipment.batchId}</div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    {shipment.location}
                </div>
              </TableCell>
              <TableCell>
                <ConditionIndicator value={shipment.temperature} range={shipment.idealTemperatureRange} />
              </TableCell>
              <TableCell>
                <ConditionIndicator value={shipment.humidity} range={shipment.idealHumidityRange} />
              </TableCell>
              <TableCell>
                <ExpiryIndicator expiryDate={shipment.expiryDate} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  }
