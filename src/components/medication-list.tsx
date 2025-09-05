import type { Medication } from '@/lib/types';
import MedicationCard from '@/components/medication-card';

type MedicationListProps = {
  medications: Medication[];
  onEdit: (medication: Medication) => void;
  onDelete: (id: string) => void;
  onUpdateReminder: (id: string, reminder: Medication['reminder']) => void;
};

export default function MedicationList({ medications, onEdit, onDelete, onUpdateReminder }: MedicationListProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {medications.map(med => (
        <MedicationCard 
          key={med.id} 
          medication={med} 
          onEdit={() => onEdit(med)}
          onDelete={() => onDelete(med.id)}
          onUpdateReminder={(reminder) => onUpdateReminder(med.id, reminder)}
        />
      ))}
    </div>
  );
}
