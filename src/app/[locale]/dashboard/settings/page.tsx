'use client';

import { useTheme } from 'next-themes';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function SettingsPage() {
    const { theme, setTheme } = useTheme();
    const t = useTranslations('Settings');

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>
        <p className="text-muted-foreground">{t('subtitle')}</p>
      </div>

      <div className="space-y-6">
        <div className="p-6 bg-card rounded-2xl border shadow-sm space-y-4">
            <h2 className="text-xl font-semibold">{t('profile')}</h2>
            <div className="space-y-2">
                <Label>{t('fullName')}</Label>
                <Input defaultValue="User" />
            </div>
             <div className="space-y-2">
                <Label>{t('email')}</Label>
                <Input defaultValue="user@example.com" disabled />
            </div>
             <Button>{t('saveChanges')}</Button>
        </div>

        <div className="p-6 bg-card rounded-2xl border shadow-sm space-y-4">
            <h2 className="text-xl font-semibold">{t('preferences')}</h2>
             <div className="flex items-center justify-between">
                <div>
                    <Label htmlFor="dark-mode" className="font-medium text-base">{t('darkMode')}</Label>
                    <p className="text-sm text-muted-foreground">{t('darkModeDesc')}</p>
                </div>
                 <Switch 
                    id="dark-mode" 
                    checked={theme === 'dark'}
                    onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                />
            </div>
        </div>
      </div>
    </div>
  );
}
