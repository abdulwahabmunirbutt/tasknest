import { Task } from '@/lib/mock-data';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Calendar, Tag, Flag, Paperclip, Upload, File as FileIcon, X } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface TaskDetailModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function TaskDetailModal({ task, isOpen, onClose }: TaskDetailModalProps) {
  const t = useTranslations('Dashboard.TaskDetail');

  if (!task) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium px-2 py-1 rounded-full bg-secondary text-secondary-foreground uppercase">
                {task.status}
            </span>
             {task.tags.map(tag => (
                <span key={tag} className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">
                    #{tag}
                </span>
             ))}
          </div>
          <DialogTitle className="text-2xl font-bold">{task.title}</DialogTitle>
          <DialogDescription className="text-base text-muted-foreground mt-2">
            {task.description || t('noDescription')}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
            <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground w-24">
                    <Calendar className="w-4 h-4" />
                    {t('dueDate')}
                </div>
                <div className="font-medium">
                    {task.dueDate?.toLocaleDateString() || t('noDueDate')}
                </div>
            </div>
             <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground w-24">
                    <Flag className="w-4 h-4" />
                    {t('priority')}
                </div>
                <div className="font-medium capitalize">
                    {task.priority}
                </div>
            </div>
             <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground w-24">
                    <Tag className="w-4 h-4" />
                    {t('nest')}
                </div>
                <div className="font-medium">
                    Nest ID: {task.nestId}
                </div>
            </div>
        </div>

        <div className="space-y-4 border-t pt-4">
            <h4 className="flex items-center gap-2 font-semibold">
                <Paperclip className="w-4 h-4" />
                {t('attachments')}
            </h4>
            
            <div className="border-2 border-dashed border-border/60 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-secondary/20 transition-colors cursor-pointer group">
                <div className="p-3 bg-secondary/50 rounded-full mb-2 group-hover:scale-110 transition-transform">
                   <Upload className="w-5 h-5 text-muted-foreground" />
                </div>
                <p className="text-sm font-medium">{t('uploadText')}</p>
                <p className="text-xs text-muted-foreground mt-1">{t('uploadFormats')}</p>
            </div>
            
            {/* Mock File List */}
            <div className="space-y-2 mt-2">
                <div className="flex items-center justify-between p-2 rounded-lg border bg-card hover:bg-secondary/20 transition-colors group">
                <div className="flex items-center gap-3 overflow-hidden">
                    <div className="p-2 bg-red-50 text-red-500 rounded-lg shrink-0">
                        <FileIcon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                        <p className="text-sm font-medium truncate">project_specs_v2.pdf</p>
                        <p className="text-xs text-muted-foreground">2.4 MB • Just now</p>
                    </div>
                </div>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity">
                    <X className="w-4 h-4" />
                </Button>
                </div>
            </div>
        </div>

        <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={onClose}>{t('close')}</Button>
            <Button>{t('save')}</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
