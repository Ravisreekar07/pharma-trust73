
'use client';

import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Button } from '@/components/ui/button';
import { ChevronsUpDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { BlockchainTransaction } from '@/lib/types';
import { format, parseISO } from 'date-fns';

const eventVariant: Record<string, 'default' | 'secondary' | 'destructive'> = {
  'Batch Created': 'default',
  'Shipment Pending': 'secondary',
  'Shipment In-Transit': 'secondary',
  'Shipment Delivered': 'default',
  'Shipment Alert': 'destructive',
  'Shipment Delayed': 'destructive',
};

const JsonViewer = ({ data }: { data: Record<string, any> }) => (
  <pre className="text-xs bg-muted p-2 rounded-md overflow-x-auto">
    {JSON.stringify(data, null, 2)}
  </pre>
);

export function BlockchainLedger({ transactions }: { transactions: BlockchainTransaction[] }) {
  const [openRows, setOpenRows] = useState<Record<number, boolean>>({});

  if (transactions.length === 0) {
    return <p className="text-muted-foreground text-center">No blockchain data available.</p>;
  }

  const toggleRow = (blockNumber: number) => {
    setOpenRows(prev => ({ ...prev, [blockNumber]: !prev[blockNumber] }));
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Block #</TableHead>
          <TableHead>Event</TableHead>
          <TableHead>Timestamp</TableHead>
          <TableHead>Transaction Hash</TableHead>
          <TableHead className="text-right w-[100px]">Details</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.map((tx) => (
          <React.Fragment key={tx.blockNumber}>
            <TableRow>
              <TableCell className="font-mono">{tx.blockNumber}</TableCell>
              <TableCell>
                <Badge variant={eventVariant[tx.event] || 'secondary'}>{tx.event}</Badge>
              </TableCell>
              <TableCell>{format(parseISO(tx.timestamp), "MMM d, yyyy 'at' hh:mm a")}</TableCell>
              <TableCell className="font-mono text-xs">{tx.transactionHash}</TableCell>
              <TableCell className="text-right">
                 <Collapsible open={openRows[tx.blockNumber] || false} onOpenChange={() => toggleRow(tx.blockNumber)}>
                    <CollapsibleTrigger asChild>
                        <Button variant="ghost" size="sm">
                            <span className="sr-only">Toggle Details</span>
                            <ChevronsUpDown className="h-4 w-4" />
                        </Button>
                    </CollapsibleTrigger>
                </Collapsible>
              </TableCell>
            </TableRow>
            <CollapsibleContent asChild>
                <TableRow>
                    <TableCell colSpan={5} className="p-0">
                        {openRows[tx.blockNumber] && (
                            <div className="p-4 bg-muted/50">
                                <h4 className="font-semibold mb-2">Transaction Data:</h4>
                                <JsonViewer data={tx.data} />
                            </div>
                        )}
                    </TableCell>
                </TableRow>
            </CollapsibleContent>
          </React.Fragment>
        ))}
      </TableBody>
    </Table>
  );
}
