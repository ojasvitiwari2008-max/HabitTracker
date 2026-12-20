import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius, shadows, spacing, typography } from '../theme/tokens';

interface UndoToastProps {
  visible: boolean;
  habitTitle: string;
  onUndo: () => void;
}

export function UndoToast({ visible, habitTitle, onUndo }: UndoToastProps) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(12)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      opacity.setValue(0);
      translateY.setValue(12);
    }
  }, [visible, opacity, translateY]);

  if (!visible) return null;

  return (
    <Animated.View
      accessibilityLiveRegion="polite"
      style={[
        styles.toast,
        {
          opacity,
          transform: [{ translateY }],
        },
      ]}
    >
      <Text numberOfLines={1} style={styles.message}>
        Removed &ldquo;{habitTitle}&rdquo;
      </Text>
      <Pressable
        onPress={onUndo}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Undo delete"
      >
        <Text style={styles.undoText}>Undo</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    bottom: 24,
    left: spacing.pageMargin,
    right: spacing.pageMargin,
    backgroundColor: colors.onSurface,
    borderRadius: radius.full,
    paddingHorizontal: spacing.gutterLg,
    paddingVertical: spacing.gutterSm + 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.gutterMd,
    ...shadows.toast,
  },
  message: {
    ...typography.bodySm,
    color: colors.surfaceCard,
    flex: 1,
  },
  undoText: {
    ...typography.labelMd,
    color: colors.primaryContainer,
  },
});
