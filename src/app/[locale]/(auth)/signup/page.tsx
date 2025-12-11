import {Link} from '@/i18n/routing';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import { LayoutGrid } from 'lucide-react';

export default async function SignupPage({
  params
}: {
  params: Promise<{locale: string}>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tCommon = await getTranslations('Common');
  
  return (
    <div className="flex flex-col space-y-6">
      <div className="flex flex-col items-center space-y-2 text-center">
         <div className="p-3 bg-primary/10 rounded-2xl mb-2">
             <LayoutGrid className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">
          {tCommon('signup')}
        </h1>
        <p className="text-sm text-muted-foreground">
           Create an account to start nesting your tasks
        </p>
      </div>
      <div className="space-y-4">
         <div className="space-y-2">
          <Label htmlFor="name">{tCommon('fullName')}</Label>
          <Input id="name" placeholder="John Doe" required type="text" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">{tCommon('email')}</Label>
          <Input id="email" placeholder="m@example.com" required type="email" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">{tCommon('password')}</Label>
          <Input id="password" required type="password" />
        </div>
        <Button className="w-full" type="submit">
           {tCommon('signup')}
        </Button>
      </div>

       <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-card px-2 text-muted-foreground">
            {tCommon('or')}
          </span>
        </div>
      </div>
       <Button variant="outline" className="w-full" type="button">
        {tCommon('continueWithGoogle')}
      </Button>

       <div className="text-center text-sm text-muted-foreground mt-4">
        {tCommon('haveAccount')}{" "}
        <Link href="/login" className="underline hover:text-primary">
             {tCommon('login')}
        </Link>
      </div>
    </div>
  );
}
