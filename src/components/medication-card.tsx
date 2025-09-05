'use client';

import { useTransition } from 'react';
import type { Medication } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2, BrainCircuit, Loader2, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { personalizedMedicationReminders } from '@/ai/flows/personalized-medication-reminders';
import { useToast } from '@/hooks/use-toast';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

type MedicationCardProps = {
  medication: Medication;
  onEdit: () => void;
  onDelete: () => void;
  onUpdateReminder: (reminder: Medication['reminder']) => void;
};

export default function MedicationCard({ medication, onEdit, onDelete, onUpdateReminder }: MedicationCardProps) {
  const { toast } = useToast();
  const [isAiLoading, startAiTransition] = useTransition();

  const handleGetReminder = () => {
    startAiTransition(async () => {
      try {
        const result = await personalizedMedicationReminders({
          medicationName: medication.name,
          dosage: medication.dosage,
          frequency: medication.frequency,
          userSchedule: medication.userSchedule,
        });
        onUpdateReminder(result);
        toast({
          title: "Smart Reminder Generated!",
          description: "We've found the best times for your medication.",
        });
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error Generating Reminder",
          description: "Could not generate a smart reminder. Please try again.",
        });
      }
    });
  };

  return (
    <Card className="flex flex-col bg-card/80 backdrop-blur-sm shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="font-headline text-xl">{medication.name}</CardTitle>
          <Badge variant="secondary">{medication.dosage}</Badge>
        </div>
        <CardDescription>{medication.frequency}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <Collapsible>
          {medication.reminder ? (
            <>
              <CollapsibleTrigger asChild>
                 <Button variant="link" className="p-0 h-auto text-primary group">
                  View Smart Reminder
                  <ChevronDown className="h-4 w-4 ml-1 transition-transform group-data-[state=open]:rotate-180" />
                 </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-4 space-y-2 text-sm pt-2 border-t mt-2">
                <p>
                  <strong>Suggested Times: </strong><span className="text-primary font-semibold">{medication.reminder.suggestedReminderTimes}</span>
                </p>
                <p className="text-muted-foreground">
                  <strong>Reasoning: </strong>{medication.reminder.reasoning}
                </p>
              </CollapsibleContent>
            </>
          ) : (
            <Button variant="outline" size="sm" onClick={handleGetReminder} disabled={isAiLoading}>
              {isAiLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <BrainCircuit className="mr-2 h-4 w-4" />
              )}
              Get Smart Reminder
            </Button>
          )}
        </Collapsible>
      </CardContent>
      <CardFooter className="flex justify-end gap-2 bg-muted/50 py-3 px-6 rounded-b-lg">
        <Button variant="ghost" size="icon" onClick={onEdit} aria-label="Edit medication">
          <Pencil className="h-4 w-4" />
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" aria-label="Delete medication">
              <Trash2 className="h-4 w-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete your medication "{medication.name}" from your list.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={onDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
}
