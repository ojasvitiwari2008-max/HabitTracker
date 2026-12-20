import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { AppHeader } from './src/components/AppHeader';
import { EmptyState } from './src/components/EmptyState';
import { HabitCard } from './src/components/HabitCard';
import { ProgressCard } from './src/components/ProgressCard';
import { UndoToast } from './src/components/UndoToast';
import { AddHabitScreen } from './src/screens/AddHabitScreen';
import { colors, radius, shadows, spacing, typography } from './src/theme/tokens';
import {
  ActiveView,
  CategoryOption,
  DEFAULT_CATEGORIES,
  Habit,
  Priority,
} from './src/types/habit';
import {
  formatHeaderDate,
  generateHabitId,
  getGreeting,
  getTodayKey,
  loadStoredData,
  saveStoredData,
  sortHabits,
} from './src/utils/storage';

function HabitFlowApp() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [customCategories, setCustomCategories] = useState<CategoryOption[]>([]);
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [deletedHabit, setDeletedHabit] = useState<Habit | null>(null);

  const undoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const now = useMemo(() => new Date(), []);
  const dateLabel = useMemo(() => formatHeaderDate(now), [now]);
  const greeting = useMemo(() => getGreeting(now), [now]);

  // Load persisted data once on mount before enabling writes
  useEffect(() => {
    let isMounted = true;
    loadStoredData().then((data) => {
      if (!isMounted) return;
      setHabits(data.habits);
      setCustomCategories(data.customCategories);
      setIsHydrated(true);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // Persist changes to AsyncStorage after initial hydration
  useEffect(() => {
    if (!isHydrated) return;
    void saveStoredData({
      habits,
      customCategories,
      lastActiveDate: getTodayKey(),
    });
  }, [habits, customCategories, isHydrated]);

  useEffect(() => {
    return () => {
      if (undoTimerRef.current !== null) {
        clearTimeout(undoTimerRef.current);
      }
    };
  }, []);

  const categories = useMemo(
    () => [...DEFAULT_CATEGORIES, ...customCategories],
    [customCategories]
  );

  const sortedHabits = useMemo(() => sortHabits(habits), [habits]);

  const completedCount = useMemo(
    () => habits.reduce((count, habit) => count + (habit.completed ? 1 : 0), 0),
    [habits]
  );

  const handleToggleHabit = useCallback((id: string) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id ? { ...habit, completed: !habit.completed } : habit
      )
    );
  }, []);

  const handleDeleteHabit = useCallback(
    (id: string) => {
      const target = habits.find((h) => h.id === id);
      if (!target) return;

      setHabits((prev) => prev.filter((habit) => habit.id !== id));
      setDeletedHabit(target);

      if (undoTimerRef.current !== null) {
        clearTimeout(undoTimerRef.current);
      }
      undoTimerRef.current = setTimeout(() => {
        setDeletedHabit(null);
        undoTimerRef.current = null;
      }, 4500);
    },
    [habits]
  );

  const handleUndoDelete = useCallback(() => {
    if (!deletedHabit) return;
    setHabits((prev) =>
      prev.some((h) => h.id === deletedHabit.id) ? prev : [...prev, deletedHabit]
    );
    setDeletedHabit(null);
    if (undoTimerRef.current !== null) {
      clearTimeout(undoTimerRef.current);
      undoTimerRef.current = null;
    }
  }, [deletedHabit]);

  const handleAddCategory = useCallback((name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setCustomCategories((prev) => {
      const existsInDefaults = DEFAULT_CATEGORIES.some(
        (c) => c.name.toLowerCase() === trimmed.toLowerCase()
      );
      const existsInCustom = prev.some(
        (c) => c.name.toLowerCase() === trimmed.toLowerCase()
      );
      if (existsInDefaults || existsInCustom) return prev;
      return [...prev, { name: trimmed, icon: 'label' }];
    });
  }, []);

  const handleSaveHabit = useCallback(
    (title: string, category: string, priority: Priority) => {
      const newHabit: Habit = {
        id: generateHabitId(),
        title,
        category,
        priority,
        completed: false,
        createdAt: Date.now(),
      };
      setHabits((prev) => [...prev, newHabit]);
      setActiveView('home');
    },
    []
  );

  if (!isHydrated) {
    return (
      <SafeAreaView style={styles.loadingScreen}>
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  if (activeView === 'add') {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <AddHabitScreen
          categories={categories}
          onAddCategory={handleAddCategory}
          onSaveHabit={handleSaveHabit}
          onBack={() => setActiveView('home')}
        />
      </SafeAreaView>
    );
  }

  const isEmpty = habits.length === 0;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {isEmpty ? (
        <View style={styles.emptyContainer}>
          <AppHeader dateLabel={dateLabel} greeting={greeting} />
          <EmptyState onAddHabit={() => setActiveView('add')} />
        </View>
      ) : (
        <FlatList
          data={sortedHabits}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <HabitCard
              habit={item}
              onToggle={handleToggleHabit}
              onDelete={handleDeleteHabit}
            />
          )}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <AppHeader dateLabel={dateLabel} greeting={greeting} />
              <ProgressCard total={habits.length} completed={completedCount} />
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Today&apos;s Habits</Text>
                <Pressable
                  onPress={() => setActiveView('add')}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    styles.addPillBtn,
                    pressed && styles.addPillBtnPressed,
                  ]}
                >
                  <MaterialIcons name="add" size={18} color={colors.onPrimary} />
                  <Text style={styles.addPillText}>Add Habit</Text>
                </Pressable>
              </View>
            </View>
          }
        />
      )}

      <UndoToast
        visible={deletedHabit !== null}
        habitTitle={deletedHabit?.title ?? ''}
        onUndo={handleUndoDelete}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <HabitFlowApp />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingScreen: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyContainer: {
    flex: 1,
    paddingHorizontal: spacing.pageMargin,
    paddingTop: spacing.gutterXl,
    paddingBottom: spacing.gutterXl,
    gap: spacing.section,
  },
  listContent: {
    paddingHorizontal: spacing.pageMargin,
    paddingTop: spacing.gutterXl,
    paddingBottom: 112,
  },
  listHeader: {
    gap: spacing.section,
    marginBottom: spacing.gutterMd,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.gutterMd,
  },
  sectionTitle: {
    ...typography.headlineMd,
    color: colors.onSurface,
  },
  addPillBtn: {
    minHeight: 40,
    paddingHorizontal: spacing.gutterLg,
    paddingVertical: spacing.gutterSm,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.gutterXs,
    ...shadows.primaryBtn,
  },
  addPillBtnPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.98 }],
  },
  addPillText: {
    ...typography.labelMd,
    color: colors.onPrimary,
  },
  separator: {
    height: spacing.gutterMd,
  },
});
