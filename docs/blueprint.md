# **App Name**: MediList

## Core Features:

- Add Medication: Allow users to add a new medication to their list, specifying the name, dosage, and frequency. This will be stored in `localStorage`.
- View Medication List: Display all medications in a clear, readable list with their corresponding dosage and frequency. Retrieved from `localStorage`.
- Edit Medication: Allow users to edit existing medications, modify the name, dosage, or frequency. Changes will be saved to `localStorage`.
- Delete Medication: Enable users to remove medications from their list. Deletion will update `localStorage`.
- Medication Reminder: Uses generative AI to reason when a reminder would be most appropriate for the user to take each specific medicine. This AI "tool" personalizes the reminder timing, helping users adhere to complex schedules.

## Style Guidelines:

- Primary color: Calming blue (#64B5F6), reminiscent of health and trustworthiness.
- Background color: Very light blue (#E3F2FD), a gentle and unobtrusive background to improve readability.
- Accent color: Soft orange (#FFB74D), an analogous color to highlight interactive elements.
- Font: 'PT Sans', a humanist sans-serif font, for both headlines and body text due to its readability and modern feel.
- Use simple, clear icons from a consistent set (e.g. Material Design Icons) for actions like adding, editing, and deleting medications.
- A clean, card-based layout for medication entries, with clear visual hierarchy. Each medication should be clearly separated for easy scanning.
- Subtle animations when adding, editing, or deleting medications. A smooth transition when a reminder goes off.