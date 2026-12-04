export interface LuxuryThemePreset {
  id: string;
  number: number;
  tag: string;
  name: string;
  nameBn: string;
  isLight: boolean;
  bg: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  accent: string;
  btnText: string;
  secondary: string;
  text: string;
  textMuted: string;
}

export const LUXURY_THEMES: LuxuryThemePreset[] = [
  {
    id: 'obsidian-royal-gold',
    number: 1,
    tag: '#1',
    name: 'Obsidian Royal Gold',
    nameBn: 'অবসিডিয়ান রয়্যাল গোল্ড (ডিফল্ট)',
    isLight: false,
    bg: '#070709',
    surface: '#121216',
    surfaceElevated: '#1A1A21',
    border: '#232329',
    accent: '#D4AF37',
    btnText: '#070709',
    secondary: '#F3E5AB',
    text: '#F8FAFC',
    textMuted: '#9CA3AF',
  },
  {
    id: 'midnight-cyan-horology',
    number: 2,
    tag: '#2',
    name: 'Midnight Cyan Horology',
    nameBn: 'মিডনাইট সায়ান হরোলজি',
    isLight: false,
    bg: '#040B14',
    surface: '#081626',
    surfaceElevated: '#0F2238',
    border: '#152C44',
    accent: '#10B9E8',
    btnText: '#040B14',
    secondary: '#D4AF37',
    text: '#F8FAFC',
    textMuted: '#94A3B8',
  },
  {
    id: 'titanium-gunmetal',
    number: 3,
    tag: '#3',
    name: 'Titanium Gunmetal',
    nameBn: 'টাইটানিয়াম গানমেটাল',
    isLight: false,
    bg: '#0B0D10',
    surface: '#161A20',
    surfaceElevated: '#1E242D',
    border: '#262C36',
    accent: '#38BDF8',
    btnText: '#0B0D10',
    secondary: '#E2E8F0',
    text: '#F8FAFC',
    textMuted: '#94A3B8',
  },
  {
    id: 'british-racing-emerald',
    number: 4,
    tag: '#4',
    name: 'British Racing Emerald',
    nameBn: 'ব্রিটিশ রেসিং এমারেল্ড',
    isLight: false,
    bg: '#04120D',
    surface: '#0A2118',
    surfaceElevated: '#102D22',
    border: '#143A2B',
    accent: '#10B981',
    btnText: '#04120D',
    secondary: '#E5C158',
    text: '#F8FAFC',
    textMuted: '#9CAFA6',
  },
  {
    id: 'deep-sapphire-platinum',
    number: 5,
    tag: '#5',
    name: 'Deep Sapphire & Platinum',
    nameBn: 'ডিপ সাফায়ার ও প্ল্যাটিনাম',
    isLight: false,
    bg: '#050A18',
    surface: '#0D1730',
    surfaceElevated: '#132042',
    border: '#1B2C52',
    accent: '#3B82F6',
    btnText: '#FFFFFF',
    secondary: '#E2E8F0',
    text: '#F8FAFC',
    textMuted: '#94A3B8',
  },
  {
    id: 'burgundy-crimson-velvet',
    number: 6,
    tag: '#6',
    name: 'Burgundy Crimson Velvet',
    nameBn: 'বার্গান্ডি ক্রিমসন ভেলভেট',
    isLight: false,
    bg: '#120408',
    surface: '#210A11',
    surfaceElevated: '#2D0F18',
    border: '#3B1320',
    accent: '#E11D48',
    btnText: '#FFFFFF',
    secondary: '#F59E0B',
    text: '#FFF1F2',
    textMuted: '#C4A4AD',
  },
  {
    id: 'rose-gold-espresso',
    number: 7,
    tag: '#7',
    name: 'Rose Gold & Espresso',
    nameBn: 'রোজ গোল্ড ও এসপ্রেসো',
    isLight: false,
    bg: '#100A08',
    surface: '#1D1310',
    surfaceElevated: '#291B17',
    border: '#36231D',
    accent: '#E09F7D',
    btnText: '#100A08',
    secondary: '#FDE68A',
    text: '#FAF5F2',
    textMuted: '#B5A39B',
  },
  {
    id: 'imperial-amethyst',
    number: 8,
    tag: '#8',
    name: 'Imperial Amethyst',
    nameBn: 'ইম্পেরিয়াল অ্যামেথিস্ট',
    isLight: false,
    bg: '#0B0614',
    surface: '#160D26',
    surfaceElevated: '#1F1336',
    border: '#2A1947',
    accent: '#A855F7',
    btnText: '#FFFFFF',
    secondary: '#FACC15',
    text: '#F8FAFC',
    textMuted: '#A89EC2',
  },
  {
    id: 'noir-copper-chronograph',
    number: 9,
    tag: '#9',
    name: 'Noir Copper Chronograph',
    nameBn: 'নোয়ার কপার ক্রোনোগ্রাফ',
    isLight: false,
    bg: '#09090B',
    surface: '#18181B',
    surfaceElevated: '#222227',
    border: '#27272A',
    accent: '#F97316',
    btnText: '#09090B',
    secondary: '#FDBA74',
    text: '#FAFAFA',
    textMuted: '#A1A1AA',
  },
  {
    id: 'ivory-pearl-navy',
    number: 10,
    tag: '#10',
    name: 'Ivory Pearl & Navy',
    nameBn: 'আইভরি পার্ল ও নেভি (লাইট লাক্সারি)',
    isLight: true,
    bg: '#F8FAFC',
    surface: '#FFFFFF',
    surfaceElevated: '#F1F5F9',
    border: '#E2E8F0',
    accent: '#0F172A',
    btnText: '#FFFFFF',
    secondary: '#B45309',
    text: '#0F172A',
    textMuted: '#475569',
  },
];

export const DEFAULT_THEME_TAG = '#1';
const THEME_STORAGE_KEY = 'aura_active_theme';

function hexToRgba(hex: string, alpha: number): string {
  const cleaned = hex.replace('#', '');
  const num = parseInt(
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned,
    16
  );
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function resolveThemePreset(rawId?: string | null): LuxuryThemePreset {
  const input = String(rawId || '').trim().toLowerCase();
  if (!input) return LUXURY_THEMES[0];

  const found = LUXURY_THEMES.find(
    (t) =>
      t.id.toLowerCase() === input ||
      t.tag.toLowerCase() === input ||
      String(t.number) === input ||
      t.name.toLowerCase() === input
  );
  return found || LUXURY_THEMES[0];
}

export function getStoredThemeId(): string {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return resolveThemePreset(saved).tag;
  } catch {
    return DEFAULT_THEME_TAG;
  }
}

export function applyThemePreset(rawId?: string | null, persistLocal = true): LuxuryThemePreset {
  const theme = resolveThemePreset(rawId);

  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    root.style.setProperty('--theme-bg', theme.bg);
    root.style.setProperty('--theme-surface', theme.surface);
    root.style.setProperty('--theme-surface-elevated', theme.surfaceElevated);
    root.style.setProperty('--theme-border', theme.border);
    root.style.setProperty('--theme-accent', theme.accent);
    root.style.setProperty('--theme-btn-text', theme.btnText);
    root.style.setProperty('--theme-secondary', theme.secondary);
    root.style.setProperty('--theme-text', theme.text);
    root.style.setProperty('--theme-text-muted', theme.textMuted);

    // Subtle translucent accent & surface helpers for gradients, rings, and glass headers
    root.style.setProperty('--theme-accent-10', hexToRgba(theme.accent, 0.1));
    root.style.setProperty('--theme-accent-15', hexToRgba(theme.accent, 0.15));
    root.style.setProperty('--theme-accent-20', hexToRgba(theme.accent, 0.2));
    root.style.setProperty('--theme-accent-35', hexToRgba(theme.accent, 0.35));
    root.style.setProperty('--theme-header-bg', hexToRgba(theme.bg, 0.92));
    root.style.setProperty('--theme-card-shadow', theme.isLight ? '0 12px 30px -12px rgba(15, 23, 42, 0.12)' : '0 18px 42px -15px rgba(0, 0, 0, 0.85)');

    if (theme.isLight) {
      root.classList.remove('dark');
      root.setAttribute('data-theme-mode', 'light');
    } else {
      root.classList.add('dark');
      root.setAttribute('data-theme-mode', 'dark');
    }
    root.setAttribute('data-active-theme', theme.tag);
  }

  if (persistLocal && typeof window !== 'undefined') {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme.tag);
    } catch {
      // Ignore storage quota errors
    }
  }

  return theme;
}
