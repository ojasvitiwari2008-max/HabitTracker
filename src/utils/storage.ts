import AsyncStorage from '@react-native-async-storage/async-storage';
import { CategoryOption, Habit, MaterialIconName, StoredData } from '../types/habit';

const STORAGE_KEY = 'habitflow_state_v1';

export function getTodayKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatHeaderDate(date: Date = new Date()): string {
  const weekdays = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  return `${weekdays[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`;
}

export function getGreeting(date: Date = new Date()): string {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function generateHabitId(): string {
  return `habit-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export const INITIAL_HABITS: Habit[] = [
  {
    id: 'habit-morning-workout',
    title: 'Morning workout',
    category: 'Fitness',
    priority: 'High',
    completed: false,
    createdAt: 1,
  },
  {
    id: 'habit-sprint-review',
    title: 'Sprint review prep',
    category: 'Work',
    priority: 'High',
    completed: false,
    createdAt: 2,
  },
  {
    id: 'habit-drink-water',
    title: 'Drink 2L of water',
    category: 'Health',
    priority: 'Normal',
    completed: true,
    createdAt: 3,
  },
  {
    id: 'habit-mindful-breathing',
    title: 'Mindful breathing',
    category: 'Mindfulness',
    priority: 'Normal',
    completed: true,
    createdAt: 4,
  },
  {
    id: 'habit-screen-free-evening',
    title: 'Screen-free evening',
    category: 'Sleep',
    priority: 'Normal',
    completed: true,
    createdAt: 5,
  },
];

export function sortHabits(habits: Habit[]): Habit[] {
  return [...habits].sort((a, b) => {
    if (a.priority !== b.priority) {
      return a.priority === 'High' ? -1 : 1;
    }
    return a.createdAt - b.createdAt;
  });
}

export async function loadStoredData(): Promise<StoredData> {
  const today = getTodayKey();
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        habits: INITIAL_HABITS,
        customCategories: [],
        lastActiveDate: today,
      };
    }

    const parsed = JSON.parse(raw) as Partial<StoredData>;
    const rawHabits = Array.isArray(parsed.habits) ? parsed.habits : INITIAL_HABITS;
    const customCategories: CategoryOption[] = Array.isArray(parsed.customCategories)
      ? parsed.customCategories
          .filter(
            (c): c is CategoryOption =>
              typeof c === 'object' &&
              c !== null &&
              typeof c.name === 'string' &&
              c.name.trim().length > 0 &&
              typeof c.icon === 'string'
          )
          .map((c) => ({
            name: c.name,
            icon: (c.icon.replace(/_/g, '-') as MaterialIconName) || 'label',
          }))
      : [];

    const validHabits: Habit[] = rawHabits
      .filter(
        (h): h is Habit =>
          typeof h === 'object' &&
          h !== null &&
          typeof h.id === 'string' &&
          typeof h.title === 'string' &&
          typeof h.category === 'string'
      )
      .map((h) => ({
        id: h.id,
        title: h.title,
        category: h.category,
        priority: h.priority === 'High' ? 'High' : 'Normal',
        // Automatically reset daily completions when a new calendar day starts
        completed: parsed.lastActiveDate === today ? Boolean(h.completed) : false,
        createdAt: typeof h.createdAt === 'number' ? h.createdAt : Date.now(),
      }));

    return {
      habits: validHabits,
      customCategories,
      lastActiveDate: today,
    };
  } catch {
    return {
      habits: INITIAL_HABITS,
      customCategories: [],
      lastActiveDate: today,
    };
  }
}

export async function saveStoredData(data: StoredData): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Handle storage write failures gracefully without crashing UI
  }
}
