'use client';

import { MOCK_NESTS } from '@/lib/mock-data';
import NestCard from '@/components/nests/NestCard';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function NestsPage() {
  const t = useTranslations('Dashboard');

  const localNests = MOCK_NESTS.map(nest => ({
      ...nest,
      title: t.has(`mockNests.${nest.title.toLowerCase()}`) 
             ? t(`mockNests.${nest.title.toLowerCase()}`) 
             : nest.title
  }));

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">{t('yourNests')}</h1>
            <p className="text-muted-foreground mt-1">{t('nestsDesc', {defaultMessage: "Organize your tasks into categories."})}</p>
        </div>
        <Button className="gap-2">
            <Plus className="w-4 h-4" />
            {t('createNest', {defaultMessage: "Create Nest"})}
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {localNests.map((nest) => (
            <NestCard key={nest.id} nest={nest} />
        ))}
      </div>
    </div>
  );
}
