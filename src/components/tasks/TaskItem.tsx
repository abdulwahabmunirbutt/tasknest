import { Task } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { Check, Clock, Bell } from 'lucide-react';
import { useLocale } from 'next-intl';

interface TaskItemProps {
  task: Task;
  onClick?: () => void;
}

export default function TaskItem({ task, onClick }: TaskItemProps) {
  const locale = useLocale();

  return (
    <div 
        onClick={onClick}
        className={cn(
            "group flex items-center gap-4 p-4 bg-card rounded-2xl border border-border/40 shadow-sm hover:shadow-md transition-all cursor-pointer relative overflow-hidden",
            task.priority === 'high' && "hover:border-red-200"
        )}
    >
      {/* Priority Indicator Line */}
      <div className={cn(
          "absolute start-0 top-0 bottom-0 w-1 transition-colors",
          task.priority === 'high' ? "bg-red-500" :
          task.priority === 'medium' ? "bg-amber-400" : "bg-transparent"
      )} />

      <div className={cn(
        "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ms-2",
        task.status === 'done'
            ? "bg-primary border-primary text-primary-foreground scale-110" 
            : "border-muted-foreground/30 group-hover:border-primary/50 bg-background"
      )}>
        {task.status === 'done' && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
            <h4 className={cn(
                "font-semibold truncate transition-colors", 
                task.status === 'done' ? "line-through text-muted-foreground" : "text-foreground"
            )}>
                {task.title}
            </h4>
            {/* Mock Reminder Icon - Logic would check task.reminders */}
            <Bell className="w-3 h-3 text-orange-400 fill-orange-400/20" />
        </div>
        {task.description && (
            <p className="text-xs text-muted-foreground truncate opacity-80 group-hover:opacity-100 transition-opacity">
                {task.description}
            </p>
        )}
      </div>

      <div className="flex flex-col items-end gap-1 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-secondary/50">
            <Clock className="w-3 h-3" />
            <span>{task.dueDate?.toLocaleDateString(locale)}</span>
        </div>
        
        {task.tags?.map(tag => (
             <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded-md bg-secondary/30 text-muted-foreground uppercase tracking-wider">
                {tag}
            </span>
        ))}
      </div>
    </div>
  );
}
