'use client';

import { useTranslations } from 'next-intl';
import { CheckCircle2, Clock, Zap } from 'lucide-react';

interface StatsProps {
  pendingCount: number;
  highPriorityCount: number;
}

export default function DashboardStats({ pendingCount, highPriorityCount }: StatsProps) {
  const t = useTranslations('Dashboard');
  const progress = 65; // Mock progress percentage

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Main Welcome Card */}
      <div className="md:col-span-2 p-8 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 text-white shadow-xl shadow-indigo-500/20 relative overflow-hidden group">
        <div className="absolute top-0 end-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <Zap className="w-32 h-32" />
        </div>
        
        <div className="relative z-10">
            <h1 className="text-3xl font-bold mb-2">{t('goodMorning', {name: 'User'})}</h1>
            <p className="text-indigo-100 max-w-md">
                {t.rich('pendingTasks', {
                    count: pendingCount,
                    bold: (chunks) => <span className="font-bold text-white">{chunks}</span>
                })}
                {highPriorityCount > 0 && ` ${t('focusText', {count: highPriorityCount})}`}
            </p>
            
            <div className="mt-8">
                <div className="flex justify-between text-sm font-medium mb-2 text-indigo-100">
                    <span>{t('dailyProgress')}</span>
                    <span>{progress}%</span>
                </div>
                <div className="h-2 bg-black/20 rounded-full overflow-hidden backdrop-blur-sm">
                    <div 
                        className="h-full bg-white rounded-full transition-all duration-1000 ease-out" 
                        style={{ width: `${progress}%` }} 
                        dir="ltr"
                    />
                </div>
            </div>
        </div>
      </div>

      {/* Quick Stats Column */}
      <div className="space-y-4">
        <div className="p-6 rounded-3xl bg-white dark:bg-card border border-border/50 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="p-3 rounded-2xl bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400">
                <Clock className="w-6 h-6" />
            </div>
            <div>
                <p className="text-sm text-muted-foreground font-medium">{t('pending')}</p>
                <p className="text-2xl font-bold dark:text-foreground">{pendingCount}</p>
            </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-card border border-border/50 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
                <p className="text-sm text-muted-foreground font-medium">{t('completed')}</p>
                <p className="text-2xl font-bold dark:text-foreground">12</p>
            </div>
        </div>
      </div>
    </div>
  );
}
