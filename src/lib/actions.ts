'use server';

import { generateAlertsForDrugShipment } from '@/ai/flows/generate-alerts-for-drug-shipments';

export async function generateAlertAction(shipmentData: string) {
  try {
    const result = await generateAlertsForDrugShipment({ shipmentData });
    return { success: true, alert: result.alert };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate alert.' };
  }
}
