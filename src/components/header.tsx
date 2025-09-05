import { Pill, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

type HeaderProps = {
  onAddMedication: () => void;
};

export default function Header({ onAddMedication }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 bg-card/90 backdrop-blur-sm border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Pill className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold font-headline">MediList</h1>
          </div>
          <Button onClick={onAddMedication} variant="default">
            <Plus className="mr-2 h-4 w-4" />
            Add Medication
          </Button>
        </div>
      </div>
    </header>
  );
}
