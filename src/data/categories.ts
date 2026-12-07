export type CategoryId =
  | 'all'
  | 'devices'
  | 'gel'
  | 'acrylic'
  | 'gel-polish'
  | 'manicure-tools'
  | 'tips-forms'
  | 'prep'
  | 'design';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام تجهیزات و متریال نمونه در فروشگاه نیل لند رونا',
  },
  {
    id: 'devices',
    title: 'دستگاه و تجهیزات برقی',
    shortTitle: 'تجهیزات برقی',
    description: 'سوهان برقی، دستگاه UV/LED خشک‌کن ناخن و فن زیر دستی سالنی',
  },
  {
    id: 'gel',
    title: 'ژل و پلی‌ژل',
    shortTitle: 'ژل و پلی‌ژل',
    description: 'بیلدر ژل، پلی‌ژل تیوپی، رابر بیس و تاپ کات بدون نیاز به کلینزر',
  },
  {
    id: 'acrylic',
    title: 'پودر و لیکوئید',
    shortTitle: 'پودر کاشت',
    description: 'پودر کاشت ناخن در طیف‌های شفاف و کاور به همراه لیکوئید کم‌بو',
  },
  {
    id: 'gel-polish',
    title: 'لاک ژل',
    shortTitle: 'لاک ژل',
    description: 'کالکشن لاک ژل‌های کرمی، نود، پاستلی و چشم‌گربه‌ای با پوشش یکنواخت',
  },
  {
    id: 'manicure-tools',
    title: 'ابزار مانیکور',
    shortTitle: 'ابزار مانیکور',
    description: 'نیپر، قیچی مانیکور، پوشر استیل، سرسوهان سرامیکی و قلم طراحی',
  },
  {
    id: 'tips-forms',
    title: 'تیپ و فرمر',
    shortTitle: 'تیپ و فرمر',
    description: 'تیپ ژل‌ایکس سافت‌ژل، قالب دوال و فرمر کاغذی برای فرم‌دهی دقیق',
  },
  {
    id: 'prep',
    title: 'مواد آماده‌سازی ناخن',
    shortTitle: 'آماده‌سازی',
    description: 'پرایمر بدون اسید، ضدقارچ (دیهیدراتور) و کلینزر استاندارد زیرسازی',
  },
  {
    id: 'design',
    title: 'دیزاین و اکسسوری ناخن',
    shortTitle: 'دیزاین',
    description: 'پودر کروم آینه‌ای، ورق طلا، فویل و ملزومات طراحی ناخن',
  },
];
