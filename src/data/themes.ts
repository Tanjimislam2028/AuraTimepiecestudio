import type { ThemePreset } from '../types/watch.ts';

export const LUXURY_THEMES: ThemePreset[] = [
  {
    id: '#1',
    name: 'Obsidian Royal Gold',
    nameBn: 'অবসিডিয়ান রয়্যাল গোল্ড',
    bg: '#070709',
    surface: '#121216',
    surfaceElevated: '#1A1A22',
    border: '#232329',
    accent: '#D4AF37',
    accentHover: '#C5A059',
    btnText: '#070709',
    secondary: '#F3E5AB',
    text: '#F8FAFC',
    textMuted: '#9CA3AF',
  },
  {
    id: '#2',
    name: 'Midnight Cyan Horology',
    nameBn: 'মিডনাইট সায়ান হরোলজি',
    bg: '#040B14',
    surface: '#081626',
    surfaceElevated: '#0F2238',
    border: '#152C44',
    accent: '#10B9E8',
    accentHover: '#0EA5E9',
    btnText: '#040B14',
    secondary: '#D4AF37',
    text: '#F8FAFC',
    textMuted: '#94A3B8',
  },
  {
    id: '#3',
    name: 'Titanium Gunmetal',
    nameBn: 'টাইটেনিয়াম গানমেটাল',
    bg: '#0B0D10',
    surface: '#161A20',
    surfaceElevated: '#1E242D',
    border: '#262C36',
    accent: '#38BDF8',
    accentHover: '#0EA5E9',
    btnText: '#0B0D10',
    secondary: '#E2E8F0',
    text: '#F8FAFC',
    textMuted: '#94A3B8',
  },
  {
    id: '#4',
    name: 'British Racing Emerald',
    nameBn: 'ব্রিটিশ রেসিং এমারেল্ড',
    bg: '#04120D',
    surface: '#0A2118',
    surfaceElevated: '#0F2F23',
    border: '#143A2B',
    accent: '#10B981',
    accentHover: '#059669',
    btnText: '#04120D',
    secondary: '#E5C158',
    text: '#F8FAFC',
    textMuted: '#9CAFA6',
  },
  {
    id: '#5',
    name: 'Deep Sapphire & Platinum',
    nameBn: 'ডিপ স্যাফায়ার ও প্ল্যাটিনাম',
    bg: '#050A18',
    surface: '#0D1730',
    surfaceElevated: '#142246',
    border: '#1B2C52',
    accent: '#3B82F6',
    accentHover: '#2563EB',
    btnText: '#FFFFFF',
    secondary: '#E2E8F0',
    text: '#F8FAFC',
    textMuted: '#94A3B8',
  },
  {
    id: '#6',
    name: 'Burgundy Crimson Velvet',
    nameBn: 'বার্গান্ডি ক্রিমসন ভেলভেট',
    bg: '#120408',
    surface: '#210A11',
    surfaceElevated: '#2D0F18',
    border: '#3B1320',
    accent: '#E11D48',
    accentHover: '#BE123C',
    btnText: '#FFFFFF',
    secondary: '#F59E0B',
    text: '#FFF1F2',
    textMuted: '#C4A4AD',
  },
  {
    id: '#7',
    name: 'Rose Gold & Espresso',
    nameBn: 'রোজ গোল্ড ও এসপ্রেসো',
    bg: '#100A08',
    surface: '#1D1310',
    surfaceElevated: '#281B17',
    border: '#36231D',
    accent: '#E09F7D',
    accentHover: '#CD8B68',
    btnText: '#100A08',
    secondary: '#FDE68A',
    text: '#FAF5F2',
    textMuted: '#B5A39B',
  },
  {
    id: '#8',
    name: 'Imperial Amethyst',
    nameBn: 'ইম্পেরিয়াল অ্যামেথিস্ট',
    bg: '#0B0614',
    surface: '#160D26',
    surfaceElevated: '#201437',
    border: '#2A1947',
    accent: '#A855F7',
    accentHover: '#9333EA',
    btnText: '#FFFFFF',
    secondary: '#FACC15',
    text: '#F8FAFC',
    textMuted: '#A89EC2',
  },
  {
    id: '#9',
    name: 'Noir Copper Chronograph',
    nameBn: 'নোয়ার কপার ক্রোনোগ্রাফ',
    bg: '#09090B',
    surface: '#18181B',
    surfaceElevated: '#222227',
    border: '#27272A',
    accent: '#F97316',
    accentHover: '#EA580C',
    btnText: '#09090B',
    secondary: '#FDBA74',
    text: '#FAFAFA',
    textMuted: '#A1A1AA',
  },
  {
    id: '#10',
    name: 'Ivory Pearl & Navy',
    nameBn: 'আইভরি পার্ল ও নেভি',
    isLight: true,
    bg: '#F8FAFC',
    surface: '#FFFFFF',
    surfaceElevated: '#F1F5F9',
    border: '#E2E8F0',
    accent: '#0F172A',
    accentHover: '#1E293B',
    btnText: '#FFFFFF',
    secondary: '#B45309',
    text: '#0F172A',
    textMuted: '#475569',
  },
];

export const THEME_STORAGE_KEY = 'aura_active_theme';

export function getThemeById(themeId?: string | null): ThemePreset {
  return LUXURY_THEMES.find((t) => t.id === themeId) || LUXURY_THEMES[0];
}

export function applyThemeToDocument(themeId?: string | null): ThemePreset {
  const theme = getThemeById(themeId);
  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    root.style.setProperty('--theme-bg', theme.bg);
    root.style.setProperty('--theme-surface', theme.surface);
    root.style.setProperty('--theme-surface-elevated', theme.surfaceElevated);
    root.style.setProperty('--theme-border', theme.border);
    root.style.setProperty('--theme-accent', theme.accent);
    root.style.setProperty('--theme-accent-hover', theme.accentHover);
    root.style.setProperty('--theme-btn-text', theme.btnText);
    root.style.setProperty('--theme-secondary', theme.secondary);
    root.style.setProperty('--theme-text', theme.text);
    root.style.setProperty('--theme-text-muted', theme.textMuted);

    if (theme.isLight) {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
    }
  }
  return theme;
}
