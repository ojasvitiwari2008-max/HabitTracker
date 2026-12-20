import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, radius, shadows, spacing, typography } from '../theme/tokens';

interface AppHeaderProps {
  dateLabel: string;
  greeting: string;
}

export function AppHeader({ dateLabel, greeting }: AppHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.brandGroup}>
          <View style={styles.brandIconWrap}>
            <MaterialIcons name="check-circle" size={20} color={colors.onPrimary} />
          </View>
          <Text style={styles.brandTitle}>HabitTracker</Text>
        </View>

        <View style={styles.datePill}>
          <MaterialIcons name="calendar-today" size={14} color={colors.primary} />
          <Text style={styles.dateText}>{dateLabel}</Text>
        </View>
      </View>

      <View style={styles.greetingWrap}>
        <Text style={styles.greetingTitle}>{greeting}</Text>
        <Text style={styles.greetingSubtitle}>
          Small steps every day build lasting momentum.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.gutterSm,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.gutterMd,
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterSm,
  },
  brandIconWrap: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.primaryBtn,
  },
  brandTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
    letterSpacing: -0.2,
  },
  datePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterXs,
    paddingHorizontal: spacing.gutterMd,
    paddingVertical: spacing.gutterXs + 2,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  dateText: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
    fontVariant: ['tabular-nums'],
  },
  greetingWrap: {
    paddingTop: spacing.gutterXs,
  },
  greetingTitle: {
    ...typography.displayLgMobile,
    color: colors.onSurface,
  },
  greetingSubtitle: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginTop: spacing.gutterXs,
  },
});
