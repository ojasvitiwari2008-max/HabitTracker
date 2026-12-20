import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Habit } from '../types/habit';
import { colors, radius, shadows, spacing, typography } from '../theme/tokens';

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function HabitCard({ habit, onToggle, onDelete }: HabitCardProps) {
  const { id, title, category, priority, completed } = habit;

  return (
    <View style={[styles.card, completed ? styles.cardCompleted : styles.cardPending]}>
      <Pressable
        onPress={() => onToggle(id)}
        style={({ pressed }) => [styles.toggleArea, pressed && styles.pressed]}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: completed }}
        accessibilityLabel={`Mark ${title} as ${completed ? 'incomplete' : 'completed'}`}
      >
        <View style={[styles.checkbox, completed ? styles.checkboxChecked : styles.checkboxUnchecked]}>
          {completed && <MaterialIcons name="check" size={16} color={colors.onPrimary} />}
        </View>

        <View style={styles.textColumn}>
          <Text
            numberOfLines={1}
            style={[styles.title, completed ? styles.titleCompleted : styles.titlePending]}
          >
            {title}
          </Text>

          {priority === 'High' ? (
            <View style={styles.metaRow}>
              <View
                style={[
                  styles.priorityBadge,
                  completed ? styles.priorityBadgeCompleted : styles.priorityBadgePending,
                ]}
              >
                <Text
                  style={[
                    styles.priorityText,
                    completed ? styles.priorityTextCompleted : styles.priorityTextPending,
                  ]}
                >
                  High
                </Text>
              </View>
              <Text
                numberOfLines={1}
                style={[
                  styles.categoryText,
                  completed ? styles.categoryCompleted : styles.categoryPending,
                ]}
              >
                : {category}
              </Text>
            </View>
          ) : (
            <Text
              numberOfLines={1}
              style={[
                styles.categoryText,
                completed ? styles.categoryCompleted : styles.categoryPending,
              ]}
            >
              {category}
            </Text>
          )}
        </View>
      </Pressable>

      <View style={styles.actions}>
        {completed && (
          <View style={styles.doneBadge}>
            <Text style={styles.doneText}>Done</Text>
          </View>
        )}
        <Pressable
          onPress={() => onDelete(id)}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel={`Delete ${title}`}
          style={({ pressed }) => [
            styles.deleteBtn,
            pressed && styles.deleteBtnPressed,
          ]}
        >
          <MaterialIcons
            name="delete-outline"
            size={20}
            color={completed ? colors.onAccentContainer : colors.onSurfaceVariant}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: radius.lg,
    paddingHorizontal: spacing.gutterLg,
    paddingVertical: spacing.gutterMd,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.gutterMd,
  },
  cardPending: {
    backgroundColor: colors.surfaceCard,
    borderColor: colors.outlineVariant,
    ...shadows.cardSoft,
  },
  cardCompleted: {
    backgroundColor: colors.accentContainer,
    borderColor: colors.accent,
  },
  toggleArea: {
    flex: 1,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterMd,
  },
  pressed: {
    opacity: 0.78,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: radius.full,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxUnchecked: {
    borderColor: colors.primary,
    backgroundColor: 'transparent',
  },
  checkboxChecked: {
    borderColor: colors.accent,
    backgroundColor: colors.accent,
  },
  textColumn: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    ...typography.titleMd,
  },
  titlePending: {
    color: colors.onSurface,
  },
  titleCompleted: {
    color: colors.onAccentContainer,
    textDecorationLine: 'line-through',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  priorityBadgePending: {
    backgroundColor: colors.errorContainerSoft,
  },
  priorityBadgeCompleted: {
    backgroundColor: colors.surfaceCardSoft,
  },
  priorityText: {
    ...typography.labelSm,
  },
  priorityTextPending: {
    color: colors.onErrorContainer,
  },
  priorityTextCompleted: {
    color: colors.onAccentContainer,
  },
  categoryText: {
    ...typography.bodySm,
    flexShrink: 1,
  },
  categoryPending: {
    color: colors.onSurfaceVariant,
  },
  categoryCompleted: {
    color: colors.onAccentContainer,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterXs,
  },
  doneBadge: {
    paddingHorizontal: spacing.gutterSm,
    paddingVertical: spacing.gutterXs,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceCard,
  },
  doneText: {
    ...typography.labelSm,
    color: colors.onAccentContainer,
  },
  deleteBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteBtnPressed: {
    backgroundColor: colors.errorContainer,
    transform: [{ scale: 0.95 }],
  },
});
