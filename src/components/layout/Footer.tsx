import {useTranslations} from 'next-intl';
import { Link } from '@/i18n/routing';
import { LayoutGrid, Twitter, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  const t = useTranslations('Footer');

  return (
    <footer className="border-t bg-secondary/20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="space-y-4">
                 <Link href="/" className="flex items-center gap-2">
                    <div className="p-2 bg-primary/10 rounded-xl">
                        <LayoutGrid className="h-6 w-6 text-primary" />
                    </div>
                    <span className="font-bold text-xl tracking-tight">TaskNest</span>
                </Link>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                    {t('mission')}
                </p>
            </div>
            
            <div>
                <h4 className="font-semibold mb-4">{t('product')}</h4>
                <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                    <Link href="#features" className="hover:text-primary transition-colors">{t('features')}</Link>
                    <Link href="#pricing" className="hover:text-primary transition-colors">{t('pricing')}</Link>
                    <Link href="/dashboard" className="hover:text-primary transition-colors">{t('earlyAccess')}</Link>
                </div>
            </div>
            
             <div>
                <h4 className="font-semibold mb-4">{t('company')}</h4>
                <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                    <Link href="#about" className="hover:text-primary transition-colors">{t('about')}</Link>
                    <Link href="#" className="hover:text-primary transition-colors">{t('blog')}</Link>
                    <Link href="#" className="hover:text-primary transition-colors">Careers</Link>
                </div>
            </div>
            
             <div>
                <h4 className="font-semibold mb-4">{t('connect')}</h4>
                <div className="flex gap-4">
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-primary">
                        <Twitter className="h-5 w-5" />
                    </Button>
                     <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-primary">
                        <Github className="h-5 w-5" />
                    </Button>
                     <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-primary">
                        <Linkedin className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </div>
        
        <div className="pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4">
             <p className="text-center text-sm text-muted-foreground">
                {t('copyright')}
            </p>
             <p className="text-center text-sm text-muted-foreground">
                {t('builtWith')}
            </p>
        </div>
      </div>
    </footer>
  );
}
