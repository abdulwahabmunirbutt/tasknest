import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import React from 'react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string; // Allow custom classes
}

export default function FeatureCard({ icon: Icon, title, description, className }: FeatureCardProps) {
  return (
    <div className={cn(
        "group relative p-8 rounded-3xl bg-card border border-border/50 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1 overflow-hidden",
        className
    )}>
      <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
          <Icon className="w-32 h-32 -rotate-12 translate-x-8 -translate-y-8" />
      </div>
      
      <div className="flex flex-col gap-4 relative z-10">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
            <Icon className="h-6 w-6" />
        </div>
        <div>
            <h3 className="text-xl font-bold tracking-tight mb-2">{title}</h3>
            <p className="text-muted-foreground leading-relaxed">
            {description}
            </p>
        </div>
      </div>
    </div>
  );
}
