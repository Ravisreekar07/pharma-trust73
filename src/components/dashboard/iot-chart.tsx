'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

const data = [
  { name: 'S001', temp: 18, humidity: 55 },
  { name: 'S002', temp: 20, humidity: 60 },
  { name: 'S003', temp: 28, humidity: 70 },
  { name: 'S004', temp: 22, humidity: 58 },
  { name: 'S005', temp: 21, humidity: 62 },
  { name: 'S006', temp: 19, humidity: 59 },
  { name: 'S007', temp: 25, humidity: 65 },
];

export function IotChart() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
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
