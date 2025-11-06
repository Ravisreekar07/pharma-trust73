
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BlockchainLedger } from '@/components/dashboard/blockchain-ledger';
import { blockchain } from '@/lib/data';
import { Blocks } from 'lucide-react';

export default function BlockchainPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight font-headline">Blockchain Ledger</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Blocks />
            Transaction History
          </CardTitle>
          <CardDescription>
            An immutable record of all supply chain events, secured by the blockchain.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <BlockchainLedger transactions={blockchain} />
        </CardContent>
      </Card>
    </div>
  );
}
