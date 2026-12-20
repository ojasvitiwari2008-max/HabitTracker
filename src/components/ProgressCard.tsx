import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import Svg, { Circle } from 'react-native-svg';
import { colors, radius, shadows, spacing, typography } from '../theme/tokens';

interface ProgressCardProps {
  total: number;
  completed: number;
}

const RING_SIZE = 56;
const RING_RADIUS = 23;
const RING_STROKE = 5;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function ProgressCard({ total, completed }: ProgressCardProps) {
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
  const dashOffset = RING_CIRCUMFERENCE * (1 - pct / 100);
  const isAllDone = pct === 100 && total > 0;

  return (
    <View style={styles.card} accessibilityLabel="Daily progress">
      <View style={styles.headerRow}>
        <View style={styles.titleGroup}>
          <Text style={styles.title}>Daily Progress</Text>
          <Text style={styles.subtitle}>
            {completed} of {total} {total === 1 ? 'habit' : 'habits'} completed
          </Text>
        </View>

        <View
          style={styles.ringContainer}
          accessibilityRole="progressbar"
          accessibilityValue={{ min: 0, max: 100, now: pct }}
          accessibilityLabel="Daily completion percentage"
        >
          <Svg width={RING_SIZE} height={RING_SIZE} viewBox="0 0 56 56">
            <Circle
              cx="28"
              cy="28"
              r={RING_RADIUS}
              fill="none"
              stroke={colors.primaryContainer}
              strokeWidth={RING_STROKE}
            />
            <Circle
              cx="28"
              cy="28"
              r={RING_RADIUS}
              fill="none"
              stroke={isAllDone ? colors.accent : colors.primary}
              strokeWidth={RING_STROKE}
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              rotation="-90"
              origin="28, 28"
            />
          </Svg>
          <Text style={styles.ringText}>{pct}%</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <View style={[styles.statIconWrap, styles.totalIconWrap]}>
            <MaterialIcons name="format-list-bulleted" size={18} color={colors.primary} />
          </View>
          <View>
            <Text style={styles.statLabel}>Total habits</Text>
            <Text style={styles.statValue}>{total}</Text>
          </View>
        </View>

        <View style={styles.statItem}>
          <View style={[styles.statIconWrap, styles.completedIconWrap]}>
            <MaterialIcons name="task-alt" size={18} color={colors.onAccentContainer} />
          </View>
          <View>
            <Text style={styles.statLabel}>Completed</Text>
            <Text style={styles.statValue}>{completed}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: colors.surfaceCard,
    borderRadius: radius.lg,
    padding: spacing.gutterXl,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.card,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.gutterMd,
    marginBottom: spacing.gutterMd,
  },
  titleGroup: {
    flex: 1,
    gap: spacing.gutterXs,
  },
  title: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  subtitle: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    fontVariant: ['tabular-nums'],
  },
  ringContainer: {
    width: RING_SIZE,
    height: RING_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringText: {
    position: 'absolute',
    ...typography.labelLg,
    color: colors.onSurface,
    fontVariant: ['tabular-nums'],
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.gutterMd,
    paddingTop: spacing.gutterMd,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
  },
  statItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterSm,
  },
  statIconWrap: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalIconWrap: {
    backgroundColor: colors.surfaceContainerLow,
  },
  completedIconWrap: {
    backgroundColor: colors.accentContainer,
  },
  statLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  statValue: {
    ...typography.titleMd,
    color: colors.onSurface,
    fontVariant: ['tabular-nums'],
  },
});
