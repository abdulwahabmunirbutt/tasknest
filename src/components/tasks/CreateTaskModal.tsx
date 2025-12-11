"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreateTaskModal({ isOpen, onClose }: CreateTaskModalProps) {
  const t = useTranslations('Dashboard.CreateTask');

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{t('title')}</DialogTitle>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="title">{t('taskTitle')}</Label>
            <Input id="title" placeholder={t('placeholderTitle')} />
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="description">{t('description')}</Label>
            <Input id="description" placeholder={t('placeholderDesc')} />
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="grid gap-2">
                <Label>{t('dueDate')}</Label>
                <Button variant="outline" className="justify-start text-left font-normal text-muted-foreground">
                    <Calendar className="mr-2 h-4 w-4" />
                    {t('pickDate')}
                </Button>
             </div>
             
             <div className="grid gap-2">
                <Label>{t('priority')}</Label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
             </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>{t('cancel')}</Button>
          <Button onClick={onClose}>{t('create')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
