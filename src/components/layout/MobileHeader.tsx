'use client';

import { Menu, LayoutGrid } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import Sidebar from '@/components/layout/Sidebar'; // We'll reuse the Sidebar content
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';

export default function MobileHeader() {
  return (
    <div className="md:hidden flex items-center justify-between p-4 bg-background border-b sticky top-0 z-40">
      <div className="flex items-center gap-2">
         <div className="p-1.5 bg-primary/10 rounded-lg">
            <LayoutGrid className="h-5 w-5 text-primary" />
         </div>
         <span className="font-bold text-lg tracking-tight">TaskNest</span>
      </div>

      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-72">
            <div className="sr-only">
                <SheetTitle>Navigation Menu</SheetTitle>
            </div>
            {/* Reuse Sidebar but inside the sheet without the hidden class */}
            <div className="h-full">
                <Sidebar mobile />
            </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
