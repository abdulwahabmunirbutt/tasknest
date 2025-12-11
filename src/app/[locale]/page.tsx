import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Button} from '@/components/ui/button';
import {Link} from '@/i18n/routing';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FeatureCard from '@/components/layout/FeatureCard';
import { Zap, LayoutGrid, Target, CheckCircle2, BarChart3, Clock, Bell, Settings, Home, Calendar, Flag } from 'lucide-react';

export default async function HomePage({
    params
}: {
    params: Promise<{locale: string}>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tHero = await getTranslations('Hero');
  const tFeatures = await getTranslations('Features');
  const tLanding = await getTranslations('Landing');

  const icons = [Zap, LayoutGrid, Target, BarChart3, CheckCircle2, Clock];
  const titles = [
      tFeatures('quickAdd'), 
      tFeatures('nests'), 
      tFeatures('focus'),
      tLanding('visualProgress'),
      tLanding('smartStatus'),
      tLanding('focusTimer')
  ];
  const descs = [
      tFeatures('quickAddDesc'),
      tFeatures('nestsDesc'),
      tFeatures('focusDesc'),
      tLanding('visualProgressDesc'),
      tLanding('smartStatusDesc'),
      tLanding('focusTimerDesc')
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans overflow-x-hidden selection:bg-primary/20">
      <Navbar />
      
      <main className="flex-1 w-full flex flex-col pt-16">
        {/* Dynamic Hero Section */}
        <section className="relative w-full pt-20 pb-32 px-4 flex flex-col items-center text-center overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-500/20 rounded-[100%] blur-[120px] -z-10 opacity-60 animate-pulse-slow" />
            
            <div className="container max-w-6xl space-y-8 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-border/50 text-sm font-medium text-muted-foreground animate-fade-in-up">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    {tLanding('badge')}
                </div>

                <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-foreground via-indigo-600 to-purple-600 pb-2 leading-tight animate-fade-in-up [animation-delay:200ms]">
                    {tHero.rich('title', {
                        br: () => <br />
                    })}
                </h1>
                
                <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up [animation-delay:400ms]">
                    {tHero('subtitle')}
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 animate-fade-in-up [animation-delay:600ms]">
                     <Link href="/dashboard">
                        <Button size="lg" className="h-14 text-lg px-8 rounded-full shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300 bg-gradient-to-r from-indigo-600 to-purple-600 border-0">
                            {tHero('cta')}
                        </Button>
                    </Link>
                    <Link href="#features">
                        <Button variant="outline" size="lg" className="h-14 text-lg px-8 rounded-full border-2 hover:bg-secondary/50">
                            {tLanding('explore')}
                        </Button>
                    </Link>
                </div>

                {/* HIGH FIDELITY MOCKUP */}
                <div className="mt-20 relative mx-auto max-w-5xl group perspective-1000 animate-fade-in-up [animation-delay:800ms]">
                    <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 opacity-30 blur-lg group-hover:opacity-50 transition-opacity duration-1000" />
                    <div className="relative rounded-2xl bg-card border shadow-2xl overflow-hidden aspect-[16/9] md:aspect-[21/9] flex text-left">
                        {/* Realistic Sidebar Mock */}
                        <div className="w-64 bg-secondary/30 border-e hidden md:flex flex-col p-4 gap-6">
                             <div className="flex items-center gap-2 px-2">
                                <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                                    <LayoutGrid className="h-5 w-5 text-white" />
                                </div>
                                <span className="font-bold text-lg">TaskNest</span>
                             </div>
                             <div className="space-y-1">
                                <div className="flex items-center gap-3 p-2 bg-secondary/80 rounded-lg text-sm font-medium">
                                    <Home className="h-4 w-4 text-primary" /> {tLanding('heroMockup.task1Meta').split('•')[0]} 
                                </div>
                                <div className="flex items-center gap-3 p-2 text-muted-foreground hover:bg-secondary/50 rounded-lg text-sm transition-colors">
                                    <CheckCircle2 className="h-4 w-4" /> My Tasks
                                </div>
                                <div className="flex items-center gap-3 p-2 text-muted-foreground hover:bg-secondary/50 rounded-lg text-sm transition-colors">
                                    <Calendar className="h-4 w-4" /> Calendar
                                </div>
                             </div>
                             <div className="mt-auto flex items-center gap-3 p-3 bg-card border rounded-xl shadow-sm">
                                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500" />
                                <div className="text-xs">
                                    <p className="font-semibold">Alex Doe</p>
                                    <p className="text-muted-foreground">Pro Plan</p>
                                </div>
                             </div>
                        </div>

                        {/* Realistic Content Mock */}
                        <div className="flex-1 p-6 md:p-8 bg-background/50 backdrop-blur-sm flex flex-col">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h2 className="text-2xl font-bold">{tLanding('heroMockup.greeting', {name: 'Alex'})} ☀️</h2>
                                    <p className="text-muted-foreground">{tLanding('heroMockup.pending', {count: 5})}</p>
                                </div>
                                <div className="flex gap-2">
                                    <Button size="icon" variant="ghost"><Bell className="h-5 w-5" /></Button>
                                    <Button size="icon" variant="ghost"><Settings className="h-5 w-5" /></Button>
                                </div>
                            </div>

                            <div className="flex-1 space-y-4">
                                {/* Task 1 */}
                                <div className="flex items-center gap-4 p-4 rounded-xl bg-card border hover:border-primary/50 transition-colors shadow-sm group/task cursor-pointer">
                                    <div className="h-5 w-5 rounded-full border-2 border-primary/30 group-hover/task:border-primary flex items-center justify-center">
                                        <div className="h-2.5 w-2.5 rounded-full bg-primary opacity-0 group-hover/task:opacity-100 transition-opacity" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium">{tLanding('heroMockup.task1')}</p>
                                        <p className="text-xs text-muted-foreground">{tLanding('heroMockup.task1Meta')}</p>
                                    </div>
                                    <div className="px-2 py-1 rounded bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 text-xs font-medium flex items-center gap-1">
                                        <Flag className="h-3 w-3" /> High
                                    </div>
                                </div>

                                {/* Task 2 */}
                                <div className="flex items-center gap-4 p-4 rounded-xl bg-card border hover:border-primary/50 transition-colors shadow-sm group/task cursor-pointer">
                                    <div className="h-5 w-5 rounded-full border-2 border-muted-foreground/30 group-hover/task:border-primary" />
                                    <div className="flex-1">
                                        <p className="font-medium text-muted-foreground">{tLanding('heroMockup.task2')}</p>
                                        <p className="text-xs text-muted-foreground">{tLanding('heroMockup.task2Meta')}</p>
                                    </div>
                                </div>

                                {/* Task 3 */}
                                <div className="flex items-center gap-4 p-4 rounded-xl bg-card border hover:border-primary/50 transition-colors shadow-sm group/task cursor-pointer">
                                    <div className="h-5 w-5 rounded-full border-2 border-muted-foreground/30 group-hover/task:border-primary" />
                                    <div className="flex-1">
                                        <p className="font-medium text-muted-foreground">{tLanding('heroMockup.task3')}</p>
                                        <p className="text-xs text-muted-foreground">{tLanding('heroMockup.task3Meta')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Features Grids */}
        <section id="features" className="w-full py-24 bg-gradient-to-b from-background to-secondary/20 relative">
             <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
             
            <div className="container mx-auto px-4">
                <div className="text-center max-w-xl mx-auto mb-20 animate-fade-in-up">
                     <h2 className="text-indigo-600 font-semibold tracking-wide uppercase text-sm mb-3">{tLanding('powerfullySimple')}</h2>
                    <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">{tLanding('everythingYouNeed')}</h3>
                    <p className="text-muted-foreground text-lg">{tLanding('designedForFlow')}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {icons.map((Icon, i) => (
                        <div key={i} className={`animate-fade-in-up [animation-delay:${200 * (i+1)}ms]`}>
                            <FeatureCard 
                                icon={Icon} 
                                title={titles[i]} 
                                description={descs[i]}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Pricing Section (Placeholder) */}
        <section id="pricing" className="w-full py-24 bg-secondary/20">
            <div className="container mx-auto px-4 text-center">
                 <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-indigo-600 uppercase bg-indigo-50 rounded-full">{tLanding('comingSoon')}</div>
                 <h2 className="text-3xl font-bold mb-4">{tLanding('pricingTitle')}</h2>
                 <p className="text-muted-foreground max-w-lg mx-auto">
                    {tLanding('pricingDesc')}
                 </p>
                 <div className="mt-8 p-8 border border-dashed rounded-3xl max-w-sm mx-auto bg-background/50">
                    <h3 className="text-2xl font-bold">{tLanding('proPlan')}</h3>
                    <div className="text-4xl font-extrabold my-4">$? <span className="text-lg font-normal text-muted-foreground">/mo</span></div>
                    <Button disabled className="w-full">{tLanding('joinWaitlist')}</Button>
                 </div>
            </div>
        </section>

        {/* About Section (Placeholder) */}
        <section id="about" className="w-full py-24 bg-background">
            <div className="container mx-auto px-4 text-center max-w-2xl">
                 <h2 className="text-3xl font-bold mb-6">{tLanding('aboutTitle')}</h2>
                 <p className="text-muted-foreground leading-loose text-lg">
                    {tLanding.rich('aboutDesc', {
                        bold: (chunks) => <strong className="text-foreground">{chunks}</strong>
                    })}
                 </p>
            </div>
        </section>
        
        {/* Real Metrics / Trust */}
        <section className="py-20 border-t bg-background">
             <div className="container text-center">
                <p className="text-sm font-semibold text-muted-foreground mb-8 tracking-wider uppercase">{tLanding('trustedBy')}</p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                     <div className="space-y-2">
                        <h4 className="text-4xl font-bold text-foreground">10k+</h4>
                        <p className="text-sm text-muted-foreground">{tLanding('tasksCompleted')}</p>
                     </div>
                     <div className="space-y-2">
                        <h4 className="text-4xl font-bold text-foreground">500+</h4>
                        <p className="text-sm text-muted-foreground">{tLanding('activeNests')}</p>
                     </div>
                     <div className="space-y-2">
                        <h4 className="text-4xl font-bold text-foreground">99%</h4>
                        <p className="text-sm text-muted-foreground">{tLanding('focusScore')}</p>
                     </div>
                     <div className="space-y-2">
                        <h4 className="text-4xl font-bold text-foreground">Zero</h4>
                        <p className="text-sm text-muted-foreground">{tLanding('clutter')}</p>
                     </div>
                </div>
             </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
