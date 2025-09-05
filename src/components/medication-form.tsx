'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import type { Medication } from "@/lib/types";
import { useEffect } from "react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  dosage: z.string().min(1, "Dosage is required."),
  frequency: z.string().min(3, "Frequency must be at least 3 characters."),
  userSchedule: z.string().optional(),
});

type MedicationFormProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (medication: Omit<Medication, 'id' | 'reminder'>, id?: string) => void;
  medication?: Medication;
};

export default function MedicationForm({ isOpen, onOpenChange, onSave, medication }: MedicationFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      dosage: "",
      frequency: "",
      userSchedule: "",
    },
  });

  useEffect(() => {
    if (isOpen) {
      if (medication) {
        form.reset(medication);
      } else {
        form.reset({ name: "", dosage: "", frequency: "", userSchedule: "" });
      }
    }
  }, [medication, isOpen, form]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    onSave(values, medication?.id);
  }

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-lg">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col h-full">
            <SheetHeader>
              <SheetTitle className="font-headline">{medication ? 'Edit Medication' : 'Add Medication'}</SheetTitle>
              <SheetDescription>
                {medication ? 'Update the details of your medication.' : 'Add a new medication to your list. Fill in the details below.'}
              </SheetDescription>
            </SheetHeader>
            <div className="flex-1 py-6 space-y-4 overflow-y-auto px-1">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Medication Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Ibuprofen" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="dosage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Dosage</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 200mg" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="frequency"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Frequency</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Twice a day" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="userSchedule"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Daily Schedule</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 7am wake up, 12pm lunch, 10pm sleep..."
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Optional, but helps the AI create better reminders.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <SheetFooter>
              <SheetClose asChild>
                <Button type="button" variant="outline">Cancel</Button>
              </SheetClose>
              <Button type="submit" variant="default">{medication ? 'Save Changes' : 'Add Medication'}</Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
