export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate?: Date;
  priority: 'low' | 'medium' | 'high';
  status: 'todo' | 'in-progress' | 'done';
  tags: string[];
  nestId: string;
}

export interface Nest {
  id: string;
  title: string;
  icon: string; // Lucide icon name or emoji
  color: string; // Tailwind color class or hex
  count?: number;
}

export const MOCK_NESTS: Nest[] = [
  { id: '1', title: 'Work', icon: 'Briefcase', color: 'bg-blue-500', count: 3 },
  { id: '2', title: 'Personal', icon: 'User', color: 'bg-purple-500', count: 5 },
  { id: '3', title: 'Fitness', icon: 'Dumbbell', color: 'bg-emerald-500', count: 2 },
  { id: '4', title: 'Learning', icon: 'BookOpen', color: 'bg-amber-500', count: 4 },
];

export const MOCK_TASKS: Task[] = [
  {
    id: '1',
    title: 'Design TaskNest Dashboard',
    description: 'Create the sidebar and main grid layout.',
    priority: 'high',
    status: 'in-progress',
    tags: ['work', 'design'],
    nestId: '1',
    dueDate: new Date(),
  },
  {
    id: '2',
    title: 'Buy Groceries',
    priority: 'medium',
    status: 'todo',
    tags: ['personal'],
    nestId: '2',
    dueDate: new Date(Date.now() + 86400000), // Tomorrow
  },
  {
    id: '3',
    title: 'Morning Run',
    priority: 'low',
    status: 'done',
    tags: ['health'],
    nestId: '3',
    dueDate: new Date(),
  },
];
