import { ComponentProps } from 'react';
import { MaterialIcons } from '@expo/vector-icons';

export type MaterialIconName = ComponentProps<typeof MaterialIcons>['name'];

export type Priority = 'Normal' | 'High';

export type ActiveView = 'home' | 'add';

export interface Habit {
  id: string;
  title: string;
  category: string;
  priority: Priority;
  completed: boolean;
  createdAt: number;
}

export interface CategoryOption {
  name: string;
  icon: MaterialIconName;
}

export interface StoredData {
  habits: Habit[];
  customCategories: CategoryOption[];
  lastActiveDate: string;
}

export const DEFAULT_CATEGORIES: CategoryOption[] = [
  { name: 'Health', icon: 'favorite' },
  { name: 'Mindfulness', icon: 'self-improvement' },
  { name: 'Learning', icon: 'menu-book' },
  { name: 'Fitness', icon: 'directions-run' },
  { name: 'Productivity', icon: 'bolt' },
  { name: 'Sleep', icon: 'bedtime' },
];

export const EMPTY_STATE_ILLUSTRATION_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBLvD59iPhsHXI8EjWUmHtj5lOt_k0m50nsnmqTwVQjhchVLLIOQ-RKt_8EEJv6uVfg7H1m9cNGNXWPYPutZ950VTFNyZbSizyQxEFZ5JgmRJkbZcU3qsWtHGczozz8r6-6uN4uui6mkPOWD8s-p03MKCN6gRWegL6_humMgm9pkVgjyi1RS0gz0IafqVTZB3ZW47Im4fJvXRU96-DpiaFnNtWIPp4MNri7aM6Z0h9CT5iUshVK6FCEOnNDoIbwnwT6ILT1';
