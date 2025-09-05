'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized medication reminders.
 *
 * The flow takes medication details as input and uses AI to determine the optimal reminder times.
 * It exports the PersonalizedMedicationRemindersInput and PersonalizedMedicationRemindersOutput types,
 * as well as the personalizedMedicationReminders function to trigger the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedMedicationRemindersInputSchema = z.object({
  medicationName: z.string().describe('The name of the medication.'),
  dosage: z.string().describe('The dosage of the medication (e.g., 200mg).'),
  frequency: z
    .string()
    .describe(
      'How often the medication should be taken (e.g., once daily, twice daily, every 4 hours).' // removed base64
    ),
  userSchedule: z
    .string()
    .optional()
    .describe(
      'Optional: The user provided daily schedule with times. Describe the day of the user in as much detail as possible. For example: 7am wake up, 7:30am breakfast, 8:30am get to work, 12:30pm lunch, 5:30pm get off of work, 7:00pm dinner, 10:00pm go to sleep. '
    ),
});

export type PersonalizedMedicationRemindersInput = z.infer<
  typeof PersonalizedMedicationRemindersInputSchema
>;

const PersonalizedMedicationRemindersOutputSchema = z.object({
  suggestedReminderTimes: z
    .string()
    .describe(
      'Suggested times for medication reminders, considering the medication frequency and user schedule. If a user schedule is included, then this should take priority over the frequency. If no user schedule is provided, make a determination based on medication frequency alone.'
    ),
  reasoning: z
    .string()
    .describe(
      'The AI reasoning for the suggested reminder times, taking into account medication frequency and user schedule.'
    ),
});

export type PersonalizedMedicationRemindersOutput = z.infer<
  typeof PersonalizedMedicationRemindersOutputSchema
>;

export async function personalizedMedicationReminders(
  input: PersonalizedMedicationRemindersInput
): Promise<PersonalizedMedicationRemindersOutput> {
  return personalizedMedicationRemindersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedMedicationRemindersPrompt',
  input: {schema: PersonalizedMedicationRemindersInputSchema},
  output: {schema: PersonalizedMedicationRemindersOutputSchema},
  prompt: `You are a helpful AI assistant that suggests personalized medication reminder times based on medication details and user schedules.

  Medication Name: {{{medicationName}}}
  Dosage: {{{dosage}}}
  Frequency: {{{frequency}}}
  User Schedule: {{{userSchedule}}}

  Consider the medication's frequency and any provided user schedule to determine the most optimal reminder times.
  Provide specific times and explain your reasoning for the suggestions.
  If a user schedule is included, then this should take priority over the frequency.
  If no user schedule is provided, make a determination based on medication frequency alone.

  Output the suggested reminder times and the reasoning behind them.
  `,
});

const personalizedMedicationRemindersFlow = ai.defineFlow(
  {
    name: 'personalizedMedicationRemindersFlow',
    inputSchema: PersonalizedMedicationRemindersInputSchema,
    outputSchema: PersonalizedMedicationRemindersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
