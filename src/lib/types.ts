export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  userSchedule?: string;
  reminder?: {
    suggestedReminderTimes: string;
    reasoning: string;
  };
}
