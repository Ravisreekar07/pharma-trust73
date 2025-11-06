
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AnalyticsTable } from '@/components/dashboard/analytics-table';
import { shipments as initialShipments } from '@/lib/data';
import type { Shipment } from '@/lib/types';

const locations = [
  'Warehouse A, City X',
  'City X Hub',
  'Highway 101',
  'City Y Hub',
  'Warehouse B, City Y',
  'Regional Hub, City Z',
  'Local Distribution Center',
];

export default function AnalyticsPage() {
  const [shipments, setShipments] = useState<Shipment[]>(initialShipments);

  useEffect(() => {
    const interval = setInterval(() => {
      setShipments((prevShipments) => {
        // Pick a random shipment to update, but not a delivered one
        const updatableShipments = prevShipments.filter(s => s.status !== 'Delivered');
        if (updatableShipments.length === 0) return prevShipments;

        const randomIndex = Math.floor(Math.random() * updatableShipments.length);
        const shipmentToUpdate = updatableShipments[randomIndex];
        
        // Find its index in the original array
        const originalIndex = prevShipments.findIndex(s => s.id === shipmentToUpdate.id);

        const newShipments = [...prevShipments];
        const updatedShipment = { ...newShipments[originalIndex] };

        // Update location
        const currentLocationIndex = locations.indexOf(updatedShipment.location);
        const nextLocationIndex = (currentLocationIndex + 1) % locations.length;
        updatedShipment.location = locations[nextLocationIndex];

        // Update temperature and humidity with some random fluctuation
        updatedShipment.temperature = parseFloat((updatedShipment.temperature + (Math.random() - 0.5) * 2).toFixed(1));
        updatedShipment.humidity = parseFloat((updatedShipment.humidity + (Math.random() - 0.5) * 5).toFixed(1));
        
        // Clamp values to be realistic
        if (updatedShipment.temperature > 40) updatedShipment.temperature = 40;
        if (updatedShipment.temperature < -10) updatedShipment.temperature = -10;
        if (updatedShipment.humidity > 100) updatedShipment.humidity = 100;
        if (updatedShipment.humidity < 20) updatedShipment.humidity = 20;

        // Check if out of range and set status to Alert
        const tempOutOfRange = updatedShipment.temperature < updatedShipment.idealTemperatureRange.min || updatedShipment.temperature > updatedShipment.idealTemperatureRange.max;
        const humidityOutOfRange = updatedShipment.humidity < updatedShipment.idealHumidityRange.min || updatedShipment.humidity > updatedShipment.idealHumidityRange.max;

        if (tempOutOfRange || humidityOutOfRange) {
          updatedShipment.status = 'Alert';
        } else if (updatedShipment.status === 'Alert') {
          // If it was an alert but now it's fine, move it back to In-Transit
          updatedShipment.status = 'In-Transit';
        }

        updatedShipment.lastUpdate = new Date().toISOString();

        newShipments[originalIndex] = updatedShipment;
        return newShipments;
      });
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight font-headline">Shipment Analytics</h1>
      <Card>
        <CardHeader>
          <CardTitle>Live Monitoring</CardTitle>
          <CardDescription>
            Detailed analytics of all shipments, including environmental data and compliance status. Data auto-refreshes every 3 seconds.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AnalyticsTable shipments={shipments} />
        </CardContent>
      </Card>
    </div>
  );
}
