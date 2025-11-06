
'use client';

import { Bell, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAlerts } from '@/contexts/alerts-provider';
import { Badge } from '../ui/badge';

export function AlertsMenu() {
  const { alerts, clearAlerts } = useAlerts();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="relative">
          <Bell className="h-4 w-4" />
          {alerts.length > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-1 text-xs"
            >
              {alerts.length}
            </Badge>
          )}
          <span className="sr-only">Toggle notifications</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80" align="end">
        <DropdownMenuLabel>
            <div className="flex items-center justify-between">
                <span>Active Alerts</span>
                {alerts.length > 0 && <Button variant="ghost" size="sm" onClick={clearAlerts}>Clear All</Button>}
            </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {alerts.length > 0 ? (
          alerts.map((alert) => (
            <DropdownMenuItem key={alert.id} className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-destructive mt-1 flex-shrink-0" />
              <p className="text-sm whitespace-normal">{alert.message}</p>
            </DropdownMenuItem>
          ))
        ) : (
          <DropdownMenuItem disabled>No new alerts</DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
