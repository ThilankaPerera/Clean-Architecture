export const lightColors = {
  background: '#F8FAFC',
  surface: '#FFFFFF',
  text: '#0F172A',
  textMuted: '#64748B',
  border: '#E2E8F0',
  primary: '#2563EB',
  primaryText: '#FFFFFF',
  danger: '#DC2626',
} as const;

export const darkColors = {
  background: '#0B1220',
  surface: '#111827',
  text: '#F8FAFC',
  textMuted: '#94A3B8',
  border: '#1F2937',
  primary: '#3B82F6',
  primaryText: '#FFFFFF',
  danger: '#F87171',
} as const;

export type ColorScheme = 'light' | 'dark';
