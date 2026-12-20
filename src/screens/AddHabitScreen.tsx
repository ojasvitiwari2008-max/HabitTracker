import React, { useEffect, useRef, useState } from 'react';
import {
  BackHandler,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { CategoryOption, Priority } from '../types/habit';
import { colors, radius, shadows, spacing, typography } from '../theme/tokens';

interface AddHabitScreenProps {
  categories: CategoryOption[];
  onAddCategory: (name: string) => void;
  onSaveHabit: (title: string, category: string, priority: Priority) => void;
  onBack: () => void;
}

export function AddHabitScreen({
  categories,
  onAddCategory,
  onSaveHabit,
  onBack,
}: AddHabitScreenProps) {
  const [name, setName] = useState('');
  const [priority, setPriority] = useState<Priority>('Normal');
  const [selectedCategory, setSelectedCategory] = useState(
    categories[0]?.name ?? 'Health'
  );
  const [error, setError] = useState('');
  const [showCustomCategory, setShowCustomCategory] = useState(false);
  const [customCategoryName, setCustomCategoryName] = useState('');

  const nameInputRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const customCategoryInputRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (showCustomCategory) {
        setShowCustomCategory(false);
        setCustomCategoryName('');
        return true;
      }
      onBack();
      return true;
    });
    return () => subscription.remove();
  }, [onBack, showCustomCategory]);

  useEffect(() => {
    if (showCustomCategory) {
      customCategoryInputRef.current?.focus();
    }
  }, [showCustomCategory]);

  const handleAddCustomCategory = () => {
    const trimmed = customCategoryName.trim();
    if (!trimmed) return;

    const existing = categories.find(
      (cat) => cat.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (existing) {
      setSelectedCategory(existing.name);
    } else {
      onAddCategory(trimmed);
      setSelectedCategory(trimmed);
    }

    setCustomCategoryName('');
    setShowCustomCategory(false);
  };

  const handleSubmit = () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Please enter a habit name.');
      nameInputRef.current?.focus();
      return;
    }

    onSaveHabit(trimmedName, selectedCategory, priority);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.topSection}>
          {/* Contextual Top Bar */}
          <View style={styles.header}>
            <Pressable
              onPress={onBack}
              accessibilityRole="button"
              accessibilityLabel="Back to Home"
              style={({ pressed }) => [styles.backBtn, pressed && styles.backBtnPressed]}
            >
              <MaterialIcons name="arrow-back" size={20} color={colors.onSurface} />
            </Pressable>

            <View style={styles.headerTextWrap}>
              <Text style={styles.headerTitle}>New Habit</Text>
              <Text style={styles.headerSubtitle}>Add a daily habit to your routine</Text>
            </View>
          </View>

          {/* Habit Name & Priority Card */}
          <View style={styles.card}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Habit name</Text>
              <TextInput
                ref={nameInputRef}
                value={name}
                onChangeText={(value) => {
                  setName(value);
                  if (error) setError('');
                }}
                placeholder="e.g., Drink 8 glasses of water"
                placeholderTextColor={colors.onSurfaceVariant}
                maxLength={80}
                returnKeyType="done"
                onSubmitEditing={handleSubmit}
                style={[styles.textInput, error ? styles.textInputError : null]}
                accessibilityLabel="Habit name"
              />
              {error ? (
                <Text style={styles.errorText}>{error}</Text>
              ) : (
                <Text style={styles.hintText}>
                  Keep it clear and easy to complete daily.
                </Text>
              )}
            </View>

            <View style={styles.priorityRow}>
              <View style={styles.priorityTextWrap}>
                <Text style={styles.label}>Priority</Text>
                <Text style={styles.hintText}>Pin to top of Today&apos;s Habits</Text>
              </View>

              <View
                style={styles.segmentWrap}
                accessibilityRole="radiogroup"
                accessibilityLabel="Habit priority"
              >
                <Pressable
                  onPress={() => setPriority('Normal')}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: priority === 'Normal' }}
                  style={[
                    styles.segmentBtn,
                    priority === 'Normal' && styles.segmentNormalActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.segmentText,
                      priority === 'Normal'
                        ? styles.segmentNormalTextActive
                        : styles.segmentTextInactive,
                    ]}
                  >
                    Normal
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => setPriority('High')}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: priority === 'High' }}
                  style={[
                    styles.segmentBtn,
                    priority === 'High' && styles.segmentHighActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.segmentText,
                      priority === 'High'
                        ? styles.segmentHighTextActive
                        : styles.segmentTextInactive,
                    ]}
                  >
                    High
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>

          {/* Category Selection Card */}
          <View style={[styles.card, styles.categoryCard]}>
            <View style={styles.categoryHeader}>
              <View style={styles.categoryHeaderText}>
                <Text style={styles.categoryTitle}>Category</Text>
                <Text style={styles.hintText}>Choose the area this habit supports.</Text>
              </View>

              <Pressable
                onPress={() => setShowCustomCategory((prev) => !prev)}
                accessibilityRole="button"
                accessibilityLabel="Add custom category"
                accessibilityState={{ expanded: showCustomCategory }}
                style={({ pressed }) => [
                  styles.addCatBtn,
                  pressed && styles.pressedScale,
                ]}
              >
                <MaterialIcons
                  name={showCustomCategory ? 'close' : 'add'}
                  size={16}
                  color={colors.onPrimaryContainer}
                />
              </Pressable>
            </View>

            {showCustomCategory && (
              <View style={styles.customCatRow}>
                <TextInput
                  ref={customCategoryInputRef}
                  value={customCategoryName}
                  onChangeText={setCustomCategoryName}
                  placeholder="New category name"
                  placeholderTextColor={colors.onSurfaceVariant}
                  maxLength={24}
                  returnKeyType="done"
                  onSubmitEditing={handleAddCustomCategory}
                  style={styles.customCatInput}
                  accessibilityLabel="New category name"
                />
                <Pressable
                  onPress={handleAddCustomCategory}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    styles.customCatSaveBtn,
                    pressed && styles.pressedScale,
                  ]}
                >
                  <Text style={styles.customCatSaveText}>Add</Text>
                </Pressable>
              </View>
            )}

            <View style={styles.chipGrid}>
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat.name;
                return (
                  <Pressable
                    key={cat.name}
                    onPress={() => setSelectedCategory(cat.name)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    style={[
                      styles.chip,
                      isSelected ? styles.chipSelected : styles.chipUnselected,
                    ]}
                  >
                    <MaterialIcons
                      name={cat.icon}
                      size={18}
                      color={
                        isSelected
                          ? colors.onPrimaryContainer
                          : colors.onSurfaceVariant
                      }
                    />
                    <Text
                      style={[
                        styles.chipText,
                        isSelected
                          ? styles.chipTextSelected
                          : styles.chipTextUnselected,
                      ]}
                    >
                      {cat.name}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>

        {/* Save Habit Primary CTA */}
        <View style={styles.ctaWrap}>
          <Pressable
            onPress={handleSubmit}
            accessibilityRole="button"
            style={({ pressed }) => [styles.saveBtn, pressed && styles.saveBtnPressed]}
          >
            <Text style={styles.saveBtnText}>Save Habit</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: spacing.pageMargin,
    paddingTop: spacing.gutterXl,
    paddingBottom: spacing.gutterXl,
    gap: spacing.section,
  },
  topSection: {
    gap: spacing.section,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterMd,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnPressed: {
    backgroundColor: colors.surfaceContainerLow,
    transform: [{ scale: 0.95 }],
  },
  headerTextWrap: {
    flex: 1,
  },
  headerTitle: {
    ...typography.headlineLg,
    color: colors.onSurface,
  },
  headerSubtitle: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  card: {
    backgroundColor: colors.surfaceCard,
    borderRadius: radius.lg,
    padding: spacing.gutterXl,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.card,
  },
  fieldGroup: {
    gap: spacing.gutterSm,
  },
  label: {
    ...typography.labelMd,
    color: colors.onSurface,
  },
  textInput: {
    minHeight: 52,
    paddingHorizontal: spacing.gutterLg,
    paddingVertical: spacing.gutterMd,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceContainerLow,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...typography.bodyLg,
    color: colors.onSurface,
  },
  textInputError: {
    borderColor: colors.error,
  },
  hintText: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  errorText: {
    ...typography.bodySm,
    color: colors.error,
  },
  priorityRow: {
    marginTop: spacing.gutterMd,
    paddingTop: spacing.gutterMd,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.gutterMd,
  },
  priorityTextWrap: {
    flex: 1,
  },
  segmentWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterXs,
    padding: 4,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceContainerLow,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  segmentBtn: {
    minHeight: 36,
    paddingHorizontal: spacing.gutterMd,
    paddingVertical: 4,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentNormalActive: {
    backgroundColor: colors.surfaceCard,
    ...shadows.segment,
  },
  segmentHighActive: {
    backgroundColor: colors.errorContainerSoft,
    ...shadows.segment,
  },
  segmentText: {
    ...typography.labelMd,
  },
  segmentNormalTextActive: {
    color: colors.onSurface,
  },
  segmentHighTextActive: {
    color: colors.onErrorContainer,
  },
  segmentTextInactive: {
    color: colors.onSurfaceVariant,
  },
  categoryCard: {
    gap: spacing.gutterMd,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.gutterMd,
  },
  categoryHeaderText: {
    flex: 1,
    gap: spacing.gutterXs,
  },
  categoryTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  addCatBtn: {
    minHeight: 36,
    paddingHorizontal: spacing.gutterMd,
    paddingVertical: 6,
    borderRadius: radius.full,
    backgroundColor: colors.primaryContainer,
    borderWidth: 1,
    borderColor: colors.primaryBorderSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  customCatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterSm,
  },
  customCatInput: {
    flex: 1,
    minHeight: 44,
    paddingHorizontal: spacing.gutterMd,
    paddingVertical: spacing.gutterXs,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceContainerLow,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  customCatSaveBtn: {
    minHeight: 44,
    paddingHorizontal: spacing.gutterLg,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  customCatSaveText: {
    ...typography.labelMd,
    color: colors.onPrimary,
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.gutterSm,
  },
  chip: {
    minHeight: 44,
    paddingHorizontal: spacing.gutterLg,
    paddingVertical: spacing.gutterSm,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterSm,
  },
  chipSelected: {
    backgroundColor: colors.primaryContainer,
    borderColor: colors.primary,
  },
  chipUnselected: {
    backgroundColor: colors.surfaceCard,
    borderColor: colors.outlineVariant,
  },
  chipText: {
    ...typography.labelMd,
  },
  chipTextSelected: {
    color: colors.onPrimaryContainer,
  },
  chipTextUnselected: {
    color: colors.onSurfaceVariant,
  },
  pressedScale: {
    opacity: 0.9,
    transform: [{ scale: 0.95 }],
  },
  ctaWrap: {
    paddingTop: spacing.gutterMd,
  },
  saveBtn: {
    width: '100%',
    minHeight: 52,
    paddingHorizontal: spacing.gutterXl,
    paddingVertical: spacing.gutterMd,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.ctaLg,
  },
  saveBtnPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.98 }],
  },
  saveBtnText: {
    ...typography.labelLg,
    color: colors.onPrimary,
  },
});
