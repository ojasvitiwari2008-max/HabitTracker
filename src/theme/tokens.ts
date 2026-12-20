import { Platform, TextStyle, ViewStyle } from 'react-native';

export const colors = {
  primary: '#315BBD',
  onPrimary: '#FFFFFF',
  primaryContainer: '#E4ECFF',
  onPrimaryContainer: '#002B75',
  accent: '#2E9E6B',
  onAccent: '#002112',
  accentContainer: '#E3F5EC',
  onAccentContainer: '#005232',
  background: '#F5F7FB',
  onBackground: '#0F1A38',
  surface: '#F5F7FB',
  onSurface: '#0F1A38',
  surfaceCard: '#FFFFFF',
  onSurfaceCard: '#0F1A38',
  surfaceContainerLow: '#F0F3FA',
  surfaceContainer: '#E8ECF6',
  onSurfaceVariant: '#535D7F',
  outline: '#747684',
  outlineVariant: '#DCE2EE',
  error: '#BA1A1A',
  onError: '#FFFFFF',
  errorContainer: '#FFDAD6',
  onErrorContainer: '#93000A',
  errorContainerSoft: 'rgba(255, 218, 214, 0.6)',
  primaryBorderSoft: 'rgba(49, 91, 189, 0.2)',
  surfaceCardSoft: 'rgba(255, 255, 255, 0.7)',
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const spacing = {
  gutterXs: 4,
  gutterSm: 8,
  gutterMd: 12,
  gutterLg: 16,
  gutterXl: 24,
  section: 24,
  pageMargin: 20,
} as const;

export const typography: Record<
  | 'displayLgMobile'
  | 'headlineLg'
  | 'headlineMd'
  | 'titleLg'
  | 'titleMd'
  | 'bodyLg'
  | 'bodyMd'
  | 'bodySm'
  | 'labelLg'
  | 'labelMd'
  | 'labelSm',
  TextStyle
> = {
  displayLgMobile: {
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.25,
    fontWeight: '700',
  },
  headlineLg: {
    fontSize: 26,
    lineHeight: 32,
    letterSpacing: -0.25,
    fontWeight: '700',
  },
  headlineMd: {
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.15,
    fontWeight: '600',
  },
  titleLg: {
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: 0,
    fontWeight: '600',
  },
  titleMd: {
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0,
    fontWeight: '600',
  },
  bodyLg: {
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
    fontWeight: '400',
  },
  bodyMd: {
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
    fontWeight: '400',
  },
  bodySm: {
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: 0.1,
    fontWeight: '400',
  },
  labelLg: {
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
    fontWeight: '600',
  },
  labelMd: {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.2,
    fontWeight: '600',
  },
  labelSm: {
    fontSize: 12,
    lineHeight: 14,
    letterSpacing: 0.3,
    fontWeight: '500',
  },
};

export const shadows: Record<'card' | 'cardSoft' | 'primaryBtn' | 'ctaLg' | 'toast' | 'segment', ViewStyle> = {
  card: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#0F1A38',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.06,
      shadowRadius: 12,
    },
    android: {
      elevation: 2,
    },
    default: {},
  })!,
  cardSoft: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#0F1A38',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 8,
    },
    android: {
      elevation: 1,
    },
    default: {},
  })!,
  primaryBtn: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#315BBD',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
    },
    android: {
      elevation: 3,
    },
    default: {},
  })!,
  ctaLg: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#315BBD',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.35,
      shadowRadius: 10,
    },
    android: {
      elevation: 4,
    },
    default: {},
  })!,
  toast: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#0F1A38',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.28,
      shadowRadius: 16,
    },
    android: {
      elevation: 6,
    },
    default: {},
  })!,
  segment: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#0F1A38',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 2,
    },
    android: {
      elevation: 1,
    },
    default: {},
  })!,
};
