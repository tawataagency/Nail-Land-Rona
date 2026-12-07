export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  city: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const BASE = import.meta.env.BASE_URL || '/';

export const BRAND: BrandConfig = {
  id: 'nail-land-rona',
  persianName: 'نیل لند رونا',
  latinName: 'Nail Land Rona',
  city: 'اصفهان',
  domainTitle: 'لوازم و تجهیزات تخصصی ناخن',
  slogan: 'تجهیزات و متریال تخصصی کاشت و طراحی ناخن در اصفهان',
  description:
    'پیش‌نمایش فروشگاه تخصصی نیل لند رونا در اصفهان برای ناخن‌کاران حرفه‌ای، صاحبان سالن‌های زیبایی، هنرجویان و مربیان آموزش ناخن؛ شامل تجهیزات برقی میز کار، ژل و پلی‌ژل، لاک ژل و ابزار مانیکور.',
  previewNotice: 'پیش‌نمایش طراحی فروشگاه؛ محصولات، قیمت‌ها و موجودی ثبت‌شده در این نسخه نمونه هستند.',
  logoUrl: `${BASE}assets/aistudio/772894210_17904444099516208_1955925124714123323_n_30b27a51.jpg`,
  palette: {
    primary: '#883496',
    primaryHover: '#6e277a',
    primarySoft: 'rgba(136, 52, 150, 0.1)',
    secondary: '#3f6b24',
    background: '#faf8fb',
    surface: '#ffffff',
    surfaceAlt: '#f3eff6',
    text: '#1c1520',
    muted: '#685c70',
    border: '#e7e0ec',
    dark: '#1f1924',
    darkElevated: '#2b2332',
  },
  searchKeywords: [
    'سوهان برقی',
    'دستگاه UV/LED',
    'لاک ژل',
    'بیلدر ژل و پلی‌ژل',
    'نیپر و ابزار مانیکور',
    'پودر و لیکوئید',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
