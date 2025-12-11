'use client';

import { useState } from 'react';
import { MOCK_NESTS, MOCK_TASKS, Task } from '@/lib/mock-data';
import { Link } from '@/i18n/routing';
import NestCard from '@/components/nests/NestCard';
import TaskItem from '@/components/tasks/TaskItem';
import QuickAdd from '@/components/tasks/QuickAdd';
import TaskDetailModal from '@/components/tasks/TaskDetailModal';
import CreateTaskModal from '@/components/tasks/CreateTaskModal';
import DashboardStats from '@/components/dashboard/DashboardStats';
import { useTranslations } from 'next-intl';

export default function DashboardPage() {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const t = useTranslations('Dashboard');

  // Localized Mocks
  const localNests = MOCK_NESTS.map(nest => ({
      ...nest,
      title: t.has(`mockNests.${nest.title.toLowerCase()}`) 
             ? t(`mockNests.${nest.title.toLowerCase()}`) 
             : nest.title
  }));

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

  // Calculate stats using localized tasks to be consistent (though status doesn't change)
  const pendingCount = localTasks.filter(t => t.status !== 'done').length;
  const highPriorityCount = localTasks.filter(t => t.status !== 'done' && t.priority === 'high').length;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
        <DashboardStats pendingCount={pendingCount} highPriorityCount={highPriorityCount} />
        
        {/* Pass an onAddClick prop if we want the QuickAdd + button to open modal */}
        <QuickAdd onAddClick={() => setIsCreateOpen(true)} /> 


        {/* Nests Grid */}
        <section>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">{t('yourNests')}</h2>
                <Link href="/dashboard/nests" className="text-sm text-primary font-medium hover:underline">
                    {t('manage')}
                </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {localNests.map((nest) => (
                    <NestCard key={nest.id} nest={nest} />
                ))}
            </div>
        </section>

        {/* Recent Tasks */}
        <section>
             <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">{t('todayTasks')}</h2>
                <Link href="/dashboard/tasks" className="text-sm text-primary font-medium hover:underline">
                    {t('viewAll')}
                </Link>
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
        </section>

        {/* Modals */}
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
