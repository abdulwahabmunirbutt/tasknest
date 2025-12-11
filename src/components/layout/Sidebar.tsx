'use client';

import {Link, usePathname} from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import { LayoutGrid, Home, Settings, LogOut, CheckSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  mobile?: boolean;
}

export default function Sidebar({ mobile }: SidebarProps) {
  const t = useTranslations('Dashboard');
  const tNavbar = useTranslations('Navbar');
  const tCommon = useTranslations('Common');
  const pathname = usePathname();

  const links = [
    { href: '/dashboard', label: t('overview'), icon: Home },
    { href: '/dashboard/tasks', label: t('myTasks'), icon: CheckSquare },
    { href: '/dashboard/settings', label: t('settings'), icon: Settings },
  ];

  return (
    <div className={cn(
        "flex-col border-e bg-card h-full", 
        mobile ? "flex w-full border-none" : "hidden md:flex w-64 fixed inset-y-0"
    )}>
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 rounded-xl">
                <LayoutGrid className="h-6 w-6 text-primary" />
            </div>
            <span className="font-bold text-xl tracking-tight">{tNavbar('title')}</span>
        </Link>
      </div>

      <div className="flex-1 px-4 py-4 space-y-2">
        {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
                <Link key={link.href} href={link.href} className="w-full block relative group">
                    {isActive && (
                        <div className="absolute start-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-e-full" />
                    )}
                    <Button
                        variant={isActive ? 'secondary' : 'ghost'}
                        className={cn(
                            "w-full justify-start gap-3 ps-6 transition-all", 
                            isActive && "font-semibold bg-primary/10 text-primary hover:bg-primary/15"
                        )}
                    >
                        <Icon className={cn("h-4 w-4", isActive && "text-primary")} />
                        {link.label}
                    </Button>
                </Link>
            )
        })}
      </div>

      <div className="p-4 border-t space-y-4">
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-secondary/50">
            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                US
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">User Name</p>
                <p className="text-xs text-muted-foreground truncate">user@example.com</p>
            </div>
            <Link href="/login">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                    <LogOut className="h-4 w-4" />
                </Button>
            </Link>
        </div>
      </div>
    </div>
  );
}
