import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'lamp'
  | 'drill'
  | 'polish'
  | 'gel'
  | 'powder'
  | 'tools'
  | 'tips'
  | 'sparkles';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-drill',
    title: 'سوهان برقی',
    icon: 'drill',
    badge: 'جدید',
    slides: [
      {
        id: 'st-drill-1',
        headline: 'سوهان برقی براش‌لس میز ناخن',
        caption: 'دسته سبک با لرزش پایین و تنظیم دیجیتال دور موتور برای ریموو و مانیکور تمیز.',
        accentLabel: 'تجهیزات برقی',
        targetProductId: 'rona-nail-drill-pro',
        gradientClass: 'from-[#221728] via-[#462052] to-[#1f1924]',
      },
      {
        id: 'st-drill-2',
        headline: 'تفاوت دور ۳۰٬۰۰۰ و ۳۵٬۰۰۰ در کار سالنی',
        caption: 'در صفحه کالا می‌توانید دو مدل نمونه را از نظر سرعت و کاربرد مقایسه کنید.',
        accentLabel: 'راهنمای انتخاب',
        targetProductId: 'rona-nail-drill-pro',
        gradientClass: 'from-[#1f1924] via-[#341c3c] to-[#26381e]',
      },
    ],
  },
  {
    id: 'story-uv',
    title: 'دستگاه یووی',
    icon: 'lamp',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-uv-1',
        headline: 'دستگاه UV/LED خشک‌کن شارژی ۴۸ وات',
        caption: 'حالت کم‌حرارت ۹۹ ثانیه برای جلوگیری از سوزش هنگام کار با بیلدر ژل و پلی‌ژل.',
        accentLabel: 'تجهیزات برقی',
        targetProductId: 'rona-uv-led-lamp',
        gradientClass: 'from-[#1e1724] via-[#3a2046] to-[#241b2c]',
      },
    ],
  },
  {
    id: 'story-gel-polish',
    title: 'لاک ژل',
    icon: 'polish',
    badge: 'پرطرفدار',
    slides: [
      {
        id: 'st-gp-1',
        headline: 'طیف رنگ‌های آلویی، نود، رز چرک و زمردی',
        caption: 'انتخاب رنگ همراه با کد نمونه و مشاهده موجودی هر شید در صفحه محصول.',
        accentLabel: 'کالکشن لاک ژل',
        targetProductId: 'rona-gel-polish-plum',
        gradientClass: 'from-[#2e1633] via-[#5c2263] to-[#241928]',
      },
    ],
  },
  {
    id: 'story-builder',
    title: 'ژل و پلی‌ژل',
    icon: 'gel',
    slides: [
      {
        id: 'st-gel-1',
        headline: 'بیلدر ژل خودتراز و پلی‌ژل تیوپی',
        caption: 'متریال استحکام‌سازی ناخن طبیعی، لمینت و قددهی بادوام با فرمر و قالب.',
        accentLabel: 'مواد کاشت ژل',
        targetProductId: 'rona-builder-gel',
        gradientClass: 'from-[#1f261b] via-[#334b25] to-[#1f1924]',
      },
    ],
  },
  {
    id: 'story-acrylic',
    title: 'پودر و لیکوئید',
    icon: 'powder',
    slides: [
      {
        id: 'st-acr-1',
        headline: 'پودر کاشت ریزدانه با لیکوئید کم‌بو',
        caption: 'پودر کاور پینک و شفاف کلیر با زمان خشک‌شدن متعادل برای سالن و آموزش.',
        accentLabel: 'مواد کاشت پودری',
        targetProductId: 'rona-acrylic-system',
        gradientClass: 'from-[#291b2d] via-[#4a2752] to-[#1f1924]',
      },
    ],
  },
  {
    id: 'story-tools',
    title: 'ابزار مانیکور',
    icon: 'tools',
    slides: [
      {
        id: 'st-tools-1',
        headline: 'ست نیپر، پوشر، قیچی و قلم طراحی',
        caption: 'ابزارهای استیل ضدزنگ برای مانیکور روسی و طراحی خطوط دقیق ناخن.',
        accentLabel: 'ابزار کار حرفه‌ای',
        targetProductId: 'rona-manicure-set',
        gradientClass: 'from-[#231d27] via-[#3d2e46] to-[#1e1822]',
      },
    ],
  },
  {
    id: 'story-tips',
    title: 'تیپ و فرمر',
    icon: 'tips',
    slides: [
      {
        id: 'st-tips-1',
        headline: 'تیپ ژل‌ایکس و فرمر پروانه‌ای خط‌دار',
        caption: 'فرم‌دهی سریع و یکدست در سایزهای تفکیک‌شده برای میز کار شلوغ.',
        accentLabel: 'زیرساخت کاشت',
        targetProductId: 'rona-tips-forms',
        gradientClass: 'from-[#221a28] via-[#45244e] to-[#2e3a20]',
      },
    ],
  },
  {
    id: 'story-design',
    title: 'دیزاین و کروم',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-des-1',
        headline: 'پودر کروم آینه‌ای و ورق طلای دیزاین',
        caption: 'اجرای افکت‌های صدفی و متالیک روی لاک ژل با بافت ریز و یکدست.',
        accentLabel: 'طراحی ناخن',
        targetProductId: 'rona-chrome-foil',
        gradientClass: 'from-[#27182d] via-[#662672] to-[#28202c]',
      },
    ],
  },
];
