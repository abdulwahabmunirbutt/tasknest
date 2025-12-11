import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface QuickAddProps {
    onAddClick?: () => void;
}

export default function QuickAdd({ onAddClick }: QuickAddProps) {
  const [title, setTitle] = useState('');
  const t = useTranslations('Dashboard');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    console.log('Adding task:', title);
    setTitle('');
    alert('Task added (mock)!');
  };

  return (
    <div className="relative group mb-8">
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <form 
            onSubmit={handleSubmit} 
            className="relative flex items-center gap-2 p-2 bg-background/60 backdrop-blur-xl border rounded-2xl shadow-sm hover:shadow-lg focus-within:shadow-md focus-within:ring-1 ring-primary/20 transition-all duration-300"
        >
            <div className="pl-3 text-muted-foreground group-focus-within:text-primary transition-colors">
                 <Plus className="w-5 h-5" />
            </div>
            <Input 
                className="border-none shadow-none focus-visible:ring-0 bg-transparent h-11 text-lg placeholder:text-muted-foreground/50" 
                placeholder={t('quickAddPlaceholder')} 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <Button 
                size="icon" 
                type="button" 
                onClick={onAddClick}
                className="h-9 w-9 rounded-xl shadow-none shrink-0 opacity-80 hover:opacity-100 transition-opacity"
            >
                <Plus className="w-5 h-5" />
            </Button>
        </form>
    </div>
  );
}
