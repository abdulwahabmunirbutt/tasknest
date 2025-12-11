import Sidebar from '@/components/layout/Sidebar';
import MobileHeader from '@/components/layout/MobileHeader';
import DashboardHeader from '@/components/layout/DashboardHeader';
import { setRequestLocale } from 'next-intl/server';

export default async function DashboardLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex min-h-screen bg-secondary/20 font-sans">
      {/* Desktop Sidebar - hidden on mobile */}
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-h-screen md:ms-64 transition-all duration-300 ease-in-out">
        {/* Mobile Header - visible only on mobile */}
        <MobileHeader />
        
        {/* Desktop Header - visible only on desktop */}
        <DashboardHeader />
        
        <div className="flex-1 p-4 md:p-8 overflow-y-auto">
            {children}
        </div>
      </main>
    </div>
  );
}
