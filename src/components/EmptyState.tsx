import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { EMPTY_STATE_ILLUSTRATION_URL } from '../types/habit';
import { colors, radius, shadows, spacing, typography } from '../theme/tokens';

interface EmptyStateProps {
  onAddHabit: () => void;
}

export function EmptyState({ onAddHabit }: EmptyStateProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.imageBox}>
          {!imageError ? (
            <Image
              source={{ uri: EMPTY_STATE_ILLUSTRATION_URL }}
              accessibilityLabel="Minimalist illustration of a growing sprout beside a habit checklist"
              style={styles.image}
              resizeMode="contain"
              onError={() => setImageError(true)}
            />
          ) : (
            <View style={styles.fallbackBox}>
              <MaterialIcons name="spa" size={64} color={colors.accent} />
            </View>
          )}
        </View>

        <View style={styles.copyGroup}>
          <Text style={styles.title}>No habits yet!</Text>
          <Text style={styles.subtitle}>
            Start small today. Create your first habit and build a calm, consistent daily routine.
          </Text>
        </View>

        <Pressable
          onPress={onAddHabit}
          accessibilityRole="button"
          style={({ pressed }) => [styles.ctaButton, pressed && styles.ctaPressed]}
        >
          <MaterialIcons name="add" size={20} color={colors.onPrimary} />
          <Text style={styles.ctaText}>Add Habit</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: colors.surfaceCard,
    borderRadius: radius.lg,
    padding: spacing.gutterXl,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    gap: spacing.gutterLg,
    ...shadows.card,
  },
  imageBox: {
    width: 192,
    height: 192,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.surfaceCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallbackBox: {
    width: '100%',
    height: '100%',
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copyGroup: {
    alignItems: 'center',
    gap: spacing.gutterSm,
    maxWidth: 280,
  },
  title: {
    ...typography.headlineLg,
    color: colors.onSurface,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
  },
  ctaButton: {
    width: '100%',
    minHeight: 52,
    paddingHorizontal: spacing.gutterXl,
    paddingVertical: spacing.gutterMd,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.gutterSm,
    ...shadows.ctaLg,
  },
  ctaPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.98 }],
  },
  ctaText: {
    ...typography.labelLg,
    color: colors.onPrimary,
  },
});
