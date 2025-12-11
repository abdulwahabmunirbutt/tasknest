'use client';

import {useLocale} from 'next-intl';
import {usePathname, useRouter} from '@/i18n/routing';
import {ChangeEvent, useTransition} from 'react';

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const [isPending, startTransition] = useTransition();

  const handleChange = (nextLocale: string) => {
    startTransition(() => {
      router.replace(pathname, {locale: nextLocale});
    });
  };

  return (
    <div className="flex gap-2 bg-secondary p-1 rounded-full">
        <button 
            onClick={() => handleChange('en')}
            className={`px-3 py-1 text-sm rounded-full transition-all ${locale === 'en' ? 'bg-background shadow-sm font-medium' : 'text-muted-foreground hover:text-foreground'}`}
            disabled={isPending}
        >
            En
        </button>
         <button 
            onClick={() => handleChange('ar')}
             className={`px-3 py-1 text-sm rounded-full transition-all ${locale === 'ar' ? 'bg-background shadow-sm font-medium' : 'text-muted-foreground hover:text-foreground'}`}
            disabled={isPending}
        >
            عربي
        </button>
    </div>
  );
}
