'use client';

import {Link} from '@/i18n/routing';
import {useTranslations} from 'next-intl';
import { Button } from '@/components/ui/button';
import LanguageSwitcher from './LanguageSwitcher';
import { LayoutGrid, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const t = useTranslations('Navbar');
  const tCommon = useTranslations('Common');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 border-b bg-background/60 backdrop-blur-xl supports-[backdrop-filter]:bg-background/40 transition-all duration-300">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 rounded-xl">
                <LayoutGrid className="h-6 w-6 text-primary" />
            </div>
            <span className="font-bold text-xl tracking-tight">{t('title')}</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
            <Link href="/#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                {t('products')}
            </Link>
            <Link href="/#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                {t('pricing')}
            </Link>
             <Link href="/#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                {t('about')}
            </Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
            <LanguageSwitcher />
            <div className="flex items-center gap-2">
                <Link href="/login">
                     <Button variant="ghost" size="sm">{tCommon('login')}</Button>
                </Link>
                <Link href="/signup">
                    <Button size="sm">{tCommon('signup')}</Button>
                </Link>
            </div>
        </div>

        {/* Mobile Menu Toggle */}
        <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-background border-b shadow-lg p-4 flex flex-col gap-4 animate-in slide-in-from-top-2">
             <Link href="/#features" className="p-2 text-sm font-medium hover:bg-secondary rounded-lg" onClick={() => setIsMenuOpen(false)}>
                {t('products')}
            </Link>
            <Link href="/#pricing" className="p-2 text-sm font-medium hover:bg-secondary rounded-lg" onClick={() => setIsMenuOpen(false)}>
                {t('pricing')}
            </Link>
             <Link href="/#about" className="p-2 text-sm font-medium hover:bg-secondary rounded-lg" onClick={() => setIsMenuOpen(false)}>
                {t('about')}
            </Link>
            <div className="h-px bg-border my-2" />
            <div className="flex items-center justify-between p-2">
                 <span className="text-sm font-medium">Language</span>
                 <LanguageSwitcher />
            </div>
             <div className="grid grid-cols-2 gap-4 pt-2">
                <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                     <Button variant="outline" className="w-full">{tCommon('login')}</Button>
                </Link>
                <Link href="/signup" onClick={() => setIsMenuOpen(false)}>
                    <Button className="w-full">{tCommon('signup')}</Button>
                </Link>
            </div>
        </div>
      )}
    </nav>
  );
}
