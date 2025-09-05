'use client';

import { useState } from 'react';
import type { Medication } from '@/lib/types';
import useLocalStorage from '@/hooks/use-local-storage';
import Header from '@/components/header';
import MedicationList from '@/components/medication-list';
import MedicationForm from '@/components/medication-form';
import Image from 'next/image';

export default function Home() {
  const [medications, setMedications] = useLocalStorage<Medication[]>('medications', []);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [medicationToEdit, setMedicationToEdit] = useState<Medication | undefined>(undefined);

  const handleAddMedication = () => {
    setMedicationToEdit(undefined);
    setIsSheetOpen(true);
  };

  const handleEditMedication = (med: Medication) => {
    setMedicationToEdit(med);
    setIsSheetOpen(true);
  };

  const handleDeleteMedication = (id: string) => {
    setMedications(meds => meds.filter(m => m.id !== id));
  };
  
  const handleSaveMedication = (med: Omit<Medication, 'id' | 'reminder'>, id?: string) => {
    if (id) {
      // Update existing
      setMedications(meds => meds.map(m => m.id === id ? { ...medications.find(med=>med.id === id), ...med } : m));
    } else {
      // Add new
      setMedications(meds => [...meds, { ...med, id: crypto.randomUUID() }]);
    }
    setIsSheetOpen(false);
  };

  const handleUpdateReminder = (id: string, reminder: Medication['reminder']) => {
    setMedications(meds => meds.map(m => m.id === id ? { ...m, reminder } : m));
  };

  return (
    <div className="flex flex-col h-full bg-background text-foreground">
      <Header onAddMedication={handleAddMedication} />
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {medications.length > 0 ? (
            <MedicationList 
              medications={medications} 
              onEdit={handleEditMedication}
              onDelete={handleDeleteMedication}
              onUpdateReminder={handleUpdateReminder}
            />
          ) : (
            <div className="text-center py-20 px-4">
              <Image 
                src="https://picsum.photos/300/300" 
                alt="Empty medication list illustration" 
                data-ai-hint="health empty"
                width={300}
                height={300}
                className="mx-auto rounded-full mb-8 opacity-70 shadow-lg" 
              />
              <h2 className="text-2xl font-bold mb-2 font-headline">Your Medication List is Empty</h2>
              <p className="text-muted-foreground">Click "Add Medication" to start building your personalized schedule.</p>
            </div>
          )}
        </div>
      </main>
      <MedicationForm
        isOpen={isSheetOpen}
        onOpenChange={setIsSheetOpen}
        onSave={handleSaveMedication}
        medication={medicationToEdit}
      />
    </div>
  );
}
