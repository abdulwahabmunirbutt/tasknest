import { Nest } from '@/lib/mock-data';
import { Briefcase, User, Dumbbell, BookOpen, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

// Map string names to Lucide components
const iconMap: Record<string, any> = {
  Briefcase,
  User,
  Dumbbell,
  BookOpen,
  default: LayoutGrid
};

// Map icon types to pastel color themes
const colorThemes: Record<string, string> = {
    Briefcase: "bg-blue-50 text-blue-600 hover:shadow-blue-100",
    User: "bg-purple-50 text-purple-600 hover:shadow-purple-100",
    BookOpen: "bg-amber-50 text-amber-600 hover:shadow-amber-100",
    Dumbbell: "bg-emerald-50 text-emerald-600 hover:shadow-emerald-100",
    default: "bg-gray-50 text-gray-600 hover:shadow-gray-100"
};

export default function NestCard({ nest }: { nest: Nest }) {
  const t = useTranslations('Dashboard');
  const Icon = iconMap[nest.icon] || iconMap.default;
  // Use the icon name to pick a color, fallback to gray
  const colorClass = colorThemes[nest.icon] || colorThemes.default;

  return (
    <div className={cn(
        "group relative p-6 rounded-3xl transition-all duration-300 cursor-pointer flex flex-col items-center justify-center text-center gap-4 border-2 border-transparent",
        "hover:scale-105 hover:shadow-xl",
        colorClass
    )}>
      <div className="p-4 rounded-2xl bg-white/80 shadow-sm ring-1 ring-black/5 group-hover:scale-110 transition-transform backdrop-blur-sm">
        <Icon className="w-8 h-8" />
      </div>
      <div>
        <h3 className="font-bold text-lg text-foreground/90">{nest.title}</h3>
        <p className="text-sm font-medium opacity-60 mt-1">{t('tasksCount', {count: nest.count || 0})}</p>
      </div>
    </div>
  );
}
