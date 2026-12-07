import type { CategoryId } from './categories';

import heroNailStudioImg from '../assets/images/hero_nail_studio_1796631456576.jpg';
import uvLedLampImg from '../assets/images/product_uv_led_lamp_1796631457059.jpg';
import nailDrillImg from '../assets/images/product_nail_drill_1796631457175.jpg';
import gelPolishSetImg from '../assets/images/product_gel_polish_set_1796631456373.jpg';
import builderPolygelImg from '../assets/images/product_builder_polygel_1796631456605.jpg';
import manicureToolsImg from '../assets/images/product_manicure_tools_1796631457971.jpg';
import nailDesignSvg from '../assets/images/product_nail_design.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-studio-equipment',
    eyebrow: 'فروشگاه تخصصی تجهیزات ناخن · اصفهان',
    title: 'میز ناخن حرفه‌ای با نیل لند رونا',
    subtitle: 'تجهیزات برقی سالنی، متریال ژل، لاک ژل‌های تخصصی و ابزار مانیکور برای ناخن‌کاران و هنرجویان',
    ctaLabel: 'مشاهده سوهان برقی Master 35K',
    targetProductId: 'rona-nail-drill-pro',
    image: heroNailStudioImg,
    gradientBg: 'from-[#1f1626] via-[#341a3e] to-[#4f2059]',
  },
  {
    id: 'slide-gel-polish',
    eyebrow: 'کالکشن رنگ‌های پرکاربرد سالنی',
    title: 'لاک ژل‌های پیگمنت‌بالا با جلوه یک‌دست',
    subtitle: 'طیف رنگ‌های آلویی، نود طبیعی، رز چرک و سبز زمردی با قلم‌موی دقیق در بسته‌بندی ۱۵ میلی‌لیتری',
    ctaLabel: 'مشاهده کالکشن لاک ژل',
    targetProductId: 'rona-gel-polish-plum',
    image: gelPolishSetImg,
    gradientBg: 'from-[#221627] via-[#3f1d45] to-[#27381f]',
  },
  {
    id: 'slide-curing-gel',
    eyebrow: 'متریال کاشت و دستگاه‌های خشک‌کن',
    title: 'دستگاه UV/LED و بیلدر ژل‌های خودتراز',
    subtitle: 'کیور یکنواخت بدون نقطه کور در کنار بیلدر ژل و پلی‌ژل برای لمینت و کاشت اصولی ناخن',
    ctaLabel: 'مشاهده دستگاه‌های برقی',
    targetCategory: 'devices',
    image: uvLedLampImg,
    gradientBg: 'from-[#1c1520] via-[#2f2338] to-[#3f2148]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-devices',
    tag: 'میز کار سالنی',
    title: 'سوهان برقی و UV/LED',
    subtitle: 'تجهیزات برقی و فن زیر دستی',
    categoryId: 'devices',
    image: nailDrillImg,
    surfaceGradient: 'from-[#231929] via-[#382144] to-[#562562]',
  },
  {
    id: 'quad-gel-polish',
    tag: 'طیف رنگ سالنی',
    title: 'کالکشن لاک ژل',
    subtitle: 'نود، آلویی، پاستلی و شاین',
    categoryId: 'gel-polish',
    image: gelPolishSetImg,
    surfaceGradient: 'from-[#2b1a2e] via-[#4a214c] to-[#742c7e]',
  },
  {
    id: 'quad-gel',
    tag: 'مواد کاشت و لمینت',
    title: 'بیلدر ژل و پلی‌ژل',
    subtitle: 'خودتراز و مقاوم برای کاشت',
    categoryId: 'gel',
    image: builderPolygelImg,
    surfaceGradient: 'from-[#1f261b] via-[#2f4222] to-[#3f6b24]',
  },
  {
    id: 'quad-tools',
    tag: 'مانیکور و دیزاین',
    title: 'ابزار مانیکور و طراحی',
    subtitle: 'نیپر استیل، قلم و پودر کروم',
    categoryId: 'manicure-tools',
    image: manicureToolsImg,
    surfaceGradient: 'from-[#241c29] via-[#3b2c43] to-[#4f3b58]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'nb-kodi', name: 'Kodi Professional', subtitle: 'لاک ژل و متریال کاشت' },
  { id: 'nb-komilfo', name: 'Komilfo', subtitle: 'رابر بیس و بیلدر ژل' },
  { id: 'nb-uno', name: 'UNO', subtitle: 'ژل‌های پایه و تاپ شاین' },
  { id: 'nb-cnd', name: 'CND', subtitle: 'شلاک و مراقبت ناخن' },
  { id: 'nb-opi', name: 'OPI', subtitle: 'لاک ژل و زیرساز تخصصی' },
  { id: 'nb-gelish', name: 'Gelish', subtitle: 'سیستم‌های کاشت ژل' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'nb-marathon', name: 'Marathon', subtitle: 'سوهان برقی سالنی' },
  { id: 'nb-sunuv', name: 'SUNUV', subtitle: 'دستگاه‌های UV/LED' },
  { id: 'nb-staleks', name: 'Staleks Pro', subtitle: 'ابزار استیل مانیکور' },
  { id: 'nb-indigo', name: 'Indigo Nails', subtitle: 'پلی‌ژل و دیزاین' },
  { id: 'nb-kinetics', name: 'Kinetics', subtitle: 'تجهیزات مانیکور و ژل' },
  { id: 'nb-bornpretty', name: 'Born Pretty', subtitle: 'کروم، فویل و طراحی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-devices',
    title: 'تجهیزات برقی میز ناخن',
    subtitle: 'سوهان برقی، دستگاه UV/LED و فن زیر دستی',
    categoryId: 'devices',
    image: uvLedLampImg,
  },
  {
    id: 'spot-design',
    title: 'دیزاین، کروم و اکسسوری ناخن',
    subtitle: 'پودر کروم آینه‌ای، ورق طلا و ملزومات طراحی',
    categoryId: 'design',
    image: nailDesignSvg,
  },
];
