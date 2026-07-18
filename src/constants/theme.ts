import { Platform } from 'react-native';

// ── Legacy (kept for existing boilerplate components) ─────────────
export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: { sans: 'system-ui', serif: 'ui-serif', rounded: 'ui-rounded', mono: 'ui-monospace' },
  default: { sans: 'normal', serif: 'serif', rounded: 'normal', mono: 'monospace' },
  web: { sans: 'var(--font-display)', serif: 'var(--font-serif)', rounded: 'var(--font-rounded)', mono: 'var(--font-mono)' },
});

export const Spacing = {
  half: 2, one: 4, two: 8, three: 16, four: 24, five: 32, six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

// ── MaInven design tokens ─────────────────────────────────────────

export const Color = {
  bg: '#F4F3F1',
  card: '#FFFFFF',
  ink: '#1A1A1E',
  ink2: '#52525B',
  ink3: '#8A8A93',
  hair: 'rgba(20,20,30,0.07)',
  good: '#15803D',
  goodBg: '#E9F5EE',
  warn: '#B45309',
  warnBg: '#FBF0DF',
  accent: '#2563EB',
  red: '#E5484D',
} as const;

export const FontFamily = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semiBold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  extraBold: 'PlusJakartaSans_800ExtraBold',
};

export const Radius = {
  card: 22,
  input: 16,
  chip: 999,
  tabBar: 26,
} as const;

export const Shadow = {
  card: {
    shadowColor: '#14141E',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  sm: {
    shadowColor: '#14141E',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
} as const;

// ── IDR formatting ────────────────────────────────────────────────

export function groupThousands(n: number): string {
  const neg = n < 0;
  const s = Math.abs(Math.round(n))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (neg ? '-' : '') + s;
}

export function formatRupiah(n: number): string {
  const neg = n < 0;
  return (neg ? '-' : '') + 'Rp' + groupThousands(Math.abs(n));
}

export function parseRupiah(s: string): number {
  return parseInt(s.replace(/\./g, '').replace(/[^\d]/g, ''), 10) || 0;
}

// ── Product tile helpers ──────────────────────────────────────────

const TILE_TINTS: [string, string][] = [
  ['#E3EDFB', '#1D4ED8'],
  ['#E6F4EC', '#15803D'],
  ['#FBEAE7', '#C2410C'],
  ['#EDE9FB', '#5B21B6'],
  ['#FCF3DC', '#A16207'],
  ['#E4F3F4', '#0E7490'],
  ['#F8E8F1', '#9D2667'],
];

export function tintFor(name: string): [string, string] {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = ((h * 31 + name.charCodeAt(i)) >>> 0);
  return TILE_TINTS[h % TILE_TINTS.length];
}

export function initials(name: string): string {
  const clean = name.replace(/[0-9]+ml/gi, '').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

// ── Date helpers ─────────────────────────────────────────────────

export function startOfDay(date: Date): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1, 0, 0, 0, 0);
}

export function formatDateISO(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function formatDateDisplay(isoDate: string): string {
  const d = new Date(isoDate + 'T00:00:00');
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ── Contact normalization ─────────────────────────────────────────

export function normalizeContact(value: string): string {
  return value.toLowerCase().replace(/\s/g, '');
}
