'use client';

import { useState } from 'react';
import { MOCK_TASKS, Task } from '@/lib/mock-data';
import TaskItem from '@/components/tasks/TaskItem';
import TaskDetailModal from '@/components/tasks/TaskDetailModal';
import CreateTaskModal from '@/components/tasks/CreateTaskModal';
import { Button } from '@/components/ui/button';
import { Plus, Filter } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function TasksPage() {
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const t = useTranslations('Dashboard');

    const localTasks = MOCK_TASKS.map(task => {
        // Map static IDs to translation keys
        // Mock IDs are '1', '2', '3'
        const keyMap: Record<string, string> = {
            '1': 'task1',
            '2': 'task2',
            '3': 'task3'
        };
        
        const key = keyMap[task.id];
        if (key && t.has(`mockTasks.${key}`)) {
            return {
                ...task,
                title: t(`mockTasks.${key}`),
                description: task.id === '1' ? t('mockTasks.task1Desc') : task.description
            };
        }
        return task;
    });

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">{t('myTasks')}</h1>
            <p className="text-muted-foreground mt-1">{t('tasksDesc', {defaultMessage: "Manage and organize your to-dos."})}</p>
        </div>
        <div className="flex gap-2">
             <Button variant="outline" size="icon">
                <Filter className="w-4 h-4" />
            </Button>
            <Button className="gap-2" onClick={() => setIsCreateOpen(true)}>
                <Plus className="w-4 h-4" />
                {t('CreateTask.create')}
            </Button>
        </div>
      </div>

      <div className="space-y-3">
        {localTasks.map((task) => (
            <TaskItem 
                key={task.id} 
                task={task} 
                onClick={() => setSelectedTask(task)}
            />
        ))}
      </div>

      <TaskDetailModal 
        task={selectedTask} 
        isOpen={!!selectedTask} 
        onClose={() => setSelectedTask(null)} 
      />
      <CreateTaskModal 
        isOpen={isCreateOpen} 
        onClose={() => setIsCreateOpen(false)} 
      />
    </div>
  );
}
