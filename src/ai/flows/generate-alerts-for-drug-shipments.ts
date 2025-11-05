'use server';

/**
 * @fileOverview Generates alerts for unusual drug shipment events using generative AI.
 *
 * - generateAlertsForDrugShipment - A function that generates alerts for drug shipments.
 * - GenerateAlertsInput - The input type for the generateAlertsForDrugShipment function.
 * - GenerateAlertsOutput - The return type for the generateAlertsForDrugShipment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAlertsInputSchema = z.object({
  shipmentData: z
    .string()
    .describe('The data related to the drug shipment, including temperature, humidity, location, and status.'),
});
export type GenerateAlertsInput = z.infer<typeof GenerateAlertsInputSchema>;

const GenerateAlertsOutputSchema = z.object({
  alert: z.string().describe('The generated alert message based on the shipment data.'),
});
export type GenerateAlertsOutput = z.infer<typeof GenerateAlertsOutputSchema>;

export async function generateAlertsForDrugShipment(
  input: GenerateAlertsInput
): Promise<GenerateAlertsOutput> {
  return generateAlertsFlow(input);
}

const generateAlertsPrompt = ai.definePrompt({
  name: 'generateAlertsPrompt',
  input: {schema: GenerateAlertsInputSchema},
  output: {schema: GenerateAlertsOutputSchema},
  prompt: `You are an AI assistant that analyzes drug shipment data and generates alerts for unusual events.

  Analyze the following shipment data and generate an alert message if there are any potential issues, such as temperature deviations, delays, or suspicious activity. Be concise and specific in describing the issue and its potential impact.

  Shipment Data: {{{shipmentData}}}`,
});

const generateAlertsFlow = ai.defineFlow(
  {
    name: 'generateAlertsFlow',
    inputSchema: GenerateAlertsInputSchema,
    outputSchema: GenerateAlertsOutputSchema,
  },
  async input => {
    const {output} = await generateAlertsPrompt(input);
    return output!;
  }
);
