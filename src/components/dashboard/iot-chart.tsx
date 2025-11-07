
'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import type { Shipment } from '@/lib/types';

export function IotChart({ shipments }: { shipments: Shipment[] }) {
    const chartData = shipments
        .filter(s => s.status !== 'Delivered')
        .map(s => ({
            name: s.id,
            temp: s.temperature,
            humidity: s.humidity,
        }));

  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={chartData}>
        <XAxis
          dataKey="name"
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}`}
        />
        <Tooltip
            contentStyle={{ 
                background: "hsl(var(--background))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "var(--radius)"
            }}
        />
        <Bar dataKey="temp" name="Temperature (°C)" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
        <Bar dataKey="humidity" name="Humidity (%)" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
