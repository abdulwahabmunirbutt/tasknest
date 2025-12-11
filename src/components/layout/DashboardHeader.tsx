'use client';

import { Bell, Search, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'; 
import { useTranslations, useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';

export default function DashboardHeader() {
  const t = useTranslations('Dashboard');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLanguage = () => {
    const nextLocale = locale === 'en' ? 'ar' : 'en';
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <header className="hidden md:flex items-center justify-between px-8 py-4 bg-background/50 backdrop-blur-sm border-b sticky top-0 z-30">
      <div className="flex-1 max-w-xl">
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground rtl:left-auto rtl:right-3" />
            <Input 
                placeholder={t('searchPlaceholder')} 
                className="pl-9 bg-secondary/50 border-transparent focus:bg-background transition-all rounded-xl rtl:pl-3 rtl:pr-9"
            />
        </div>
      </div>

      <div className="flex items-center gap-4 ml-4 rtl:ml-0 rtl:mr-4">
        {/* Language Toggle */}
        <Button 
            variant="ghost" 
            size="icon" 
            className="text-muted-foreground hover:text-primary"
            onClick={toggleLanguage}
            title={locale === 'en' ? "Switch to Arabic" : "Switch to English"}
        >
            <Globe className="h-5 w-5" />
        </Button>

        {/* Notifications */}
        <div className="relative">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                <Bell className="h-5 w-5" />
            </Button>
            <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full ring-2 ring-background" />
        </div>

        {/* Profile */}
        <Avatar className="h-8 w-8 cursor-pointer hover:ring-2 hover:ring-primary/20 transition-all">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback className="bg-gradient-to-tr from-indigo-500 to-purple-500 text-white font-bold text-xs">US</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
