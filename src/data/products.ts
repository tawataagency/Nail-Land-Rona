import type { CategoryId } from './categories';

import uvLedLampImg from '../assets/images/product_uv_led_lamp_1796631457059.jpg';
import nailDrillImg from '../assets/images/product_nail_drill_1796631457175.jpg';
import gelPolishSetImg from '../assets/images/product_gel_polish_set_1796631456373.jpg';
import builderPolygelImg from '../assets/images/product_builder_polygel_1796631456605.jpg';
import manicureToolsImg from '../assets/images/product_manicure_tools_1796631457971.jpg';
import dustCollectorSvg from '../assets/images/product_dust_collector.svg';
import acrylicPowderSvg from '../assets/images/product_acrylic_powder.svg';
import tipsFormsSvg from '../assets/images/product_tips_forms.svg';
import nailPrepSvg from '../assets/images/product_nail_prep.svg';
import nailDesignSvg from '../assets/images/product_nail_design.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  showColorSelector?: boolean;
  colorSelectorLabel?: string;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'rona-nail-drill-pro',
    title: 'سوهان برقی براش‌لس سالنی مدل Master 35K',
    englishModel: 'Nail Land Rona · Master 35K Brushless (Sample)',
    brandName: 'Rona Pro',
    categoryId: 'devices',
    categoryLabel: 'دستگاه و تجهیزات برقی',
    image: nailDrillImg,
    gallery: [nailDrillImg, manicureToolsImg],
    hasVariants: true,
    showColorSelector: true,
    colorSelectorLabel: 'رنگ بدنه دستگاه',
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'مدل نمونه سوهان برقی کم‌لرزش با سرعت تا ۳۵٬۰۰۰ دور در دقیقه، نمایشگر دیجیتال و دسته سبک فلزی.',
    fullDescription:
      'این محصول به‌عنوان نمونه تجهیزات برقی میز ناخن برای فروشگاه نیل لند رونا طراحی شده است. دسته ارگونومیک با لرزش بسیار پایین، کنترل چرخش چپ‌گرد و راست‌گرد و نگه‌دارنده سرسوهان برای کار مداوم سالنی و آموزشی در نظر گرفته شده است.',
    variants: [
      {
        id: 'drill-champagne-35k',
        label: 'شامپاینی متالیک · ۳۵٬۰۰۰ دور',
        colorName: 'شامپاینی متالیک',
        colorHex: '#C4B39D',
        optionGroupLabel: 'مدل و توان موتور',
        optionValue: '35,000 RPM · دسته براش‌لس',
        price: 7850000,
        originalPrice: 8600000,
        stock: 6,
        image: nailDrillImg,
      },
      {
        id: 'drill-pearl-30k',
        label: 'سفید صدفی · ۳۰٬۰۰۰ دور',
        colorName: 'سفید صدفی',
        colorHex: '#E5E0E8',
        optionGroupLabel: 'مدل و توان موتور',
        optionValue: '30,000 RPM · مدل پایه سالنی',
        price: 6400000,
        stock: 9,
        image: nailDrillImg,
      },
    ],
    specs: [
      { label: 'نوع موتور (نمونه)', value: 'براش‌لس کم‌صدا با کنترل لرزش' },
      { label: 'حداکثر سرعت چرخش', value: '۳۵٬۰۰۰ دور در دقیقه (قابل تنظیم دیجیتال)' },
      { label: 'جهت چرخش', value: 'دوطرفه (چپ‌گرد و راست‌گرد)' },
      { label: 'اقلام همراه نمونه', value: 'پدال پایی، پایه دسته و ۶ عدد سرسوهان پایه' },
      { label: 'کاربرد پیشنهادی', value: 'ریموو ژل، مانیکور روسی و فرم‌دهی کاشت' },
    ],
    faqs: [
      {
        question: 'آیا مشخصات این سوهان برقی مربوط به موجودی قطعی فروشگاه است؟',
        answer: 'خیر، مشخصات، قیمت و تعداد موجودی نمایش‌داده‌شده در این پیش‌نمایش نمونه هستند و پیش از خرید واقعی قابل جایگزینی با مدل‌های موجود در فروشگاه خواهند بود.',
      },
      {
        question: 'تفاوت نسخه ۳۰٬۰۰۰ و ۳۵٬۰۰۰ دور در چیست؟',
        answer: 'در این سناریوی نمونه، نسخه ۳۵٬۰۰۰ دور گشتاور بالاتر و دسته براش‌لس برای حجم کار سنگین سالن دارد و نسخه ۳۰٬۰۰۰ دور برای هنرجویان و استفاده سبک‌تر تعریف شده است.',
      },
    ],
  },
  {
    id: 'rona-uv-led-lamp',
    title: 'دستگاه UV/LED خشک‌کن ناخن شارژی مدل Sun Pro 48W',
    englishModel: 'Nail Land Rona · UV/LED Curing Lamp (Sample)',
    brandName: 'Rona Pro',
    categoryId: 'devices',
    categoryLabel: 'دستگاه و تجهیزات برقی',
    image: uvLedLampImg,
    gallery: [uvLedLampImg],
    hasVariants: true,
    showColorSelector: true,
    colorSelectorLabel: 'رنگ بدنه دستگاه',
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'دستگاه خشک‌کن دوطیف UV/LED با تایمر دیجیتال ۴۵/۶۰/۹۰ ثانیه، کفی مگنتی جداشونده و سنسور خودکار.',
    fullDescription:
      'چیدمان ال‌ای‌دی‌های بدون نقطه کور در این مدل نمونه برای خشک‌کردن یکنواخت لاک ژل، بیلدر ژل و پلی‌ژل طراحی شده است. کفی جداشونده مگنتی کار پدیکور و تمیزکاری بین مراجعان را سریع‌تر می‌کند.',
    variants: [
      {
        id: 'lamp-pearl-48w',
        label: 'سفید صدفی · ۴۸ وات شارژی',
        colorName: 'سفید صدفی',
        colorHex: '#EFECEF',
        optionGroupLabel: 'نوع تغذیه و توان',
        optionValue: '48W · شارژی بدون سیم',
        price: 3950000,
        originalPrice: 4450000,
        stock: 11,
        image: uvLedLampImg,
      },
      {
        id: 'lamp-lilac-48w',
        label: 'یاسی ملایم · ۴۸ وات برقی',
        colorName: 'یاسی ملایم',
        colorHex: '#C9B1D4',
        optionGroupLabel: 'نوع تغذیه و توان',
        optionValue: '48W · آداپتور مستقیم',
        price: 3150000,
        stock: 7,
        image: uvLedLampImg,
      },
    ],
    specs: [
      { label: 'طول موج نور', value: 'دوگانه ۳۶۵ و ۴۰۵ نانومتر (UV + LED)' },
      { label: 'حالت‌های تایمر', value: '۱۰، ۳۰، ۶۰ و ۹۹ ثانیه کم‌حرارت (Low Heat)' },
      { label: 'طراحی کفی', value: 'مگنتی قابل جدا شدن برای مانیکور و پدیکور' },
      { label: 'نمایشگر', value: 'صفحه دیجیتال مخفی روی بدنه' },
    ],
    faqs: [
      {
        question: 'حالت ۹۹ ثانیه چه کاربردی دارد؟',
        answer: 'در کار با ژل‌های غلیظ و بیلدر ژل، افزایش تدریجی توان نور از احساس داغ‌شدن ناخن روی صدف ناخن جلوگیری می‌کند.',
      },
    ],
  },
  {
    id: 'rona-gel-polish-plum',
    title: 'لاک ژل تخصصی کالکشن کلاسیک (طیف آلویی، نود و زمردی)',
    englishModel: 'Nail Land Rona · Studio Gel Polish 15ml (Sample)',
    brandName: 'Rona Studio',
    categoryId: 'gel-polish',
    categoryLabel: 'لاک ژل',
    image: gelPolishSetImg,
    gallery: [gelPolishSetImg],
    hasVariants: true,
    showColorSelector: true,
    colorSelectorLabel: 'انتخاب طیف و کد رنگ',
    isSpecialOffer: true,
    specialBadge: 'تنوع رنگ',
    bestSellerRank: 3,
    shortDescription:
      'لاک ژل پیگمنت بالا با قلم‌موی بادبزنی، پوشش‌دهی یک‌دست و بافت خودتراز در بطری ۱۵ میلی‌لیتری.',
    fullDescription:
      'کالکشن نمونه لاک ژل نیل لند رونا شامل رنگ‌های پرکاربرد سالنی از آلویی عمیق و نود طبیعی تا رز چرک و سبز زمردی است. رنگ هر بطری در تصویر به‌صورت طبیعی حفظ شده و کد رنگ هر گزینه در انتخاب تنوع درج شده است.',
    variants: [
      {
        id: 'gel-plum-140',
        label: 'کد ۱۴۰ · آلویی مخملی (۱۵ میل)',
        colorName: 'آلویی مخملی · کد ۱۴۰',
        colorHex: '#4E1D4B',
        optionGroupLabel: 'حجم و جلوه',
        optionValue: '۱۵ میلی‌لیتر · کرمی براق',
        price: 385000,
        originalPrice: 440000,
        stock: 18,
        image: gelPolishSetImg,
      },
      {
        id: 'gel-rose-118',
        label: 'کد ۱۱۸ · رز چرک (۱۵ میل)',
        colorName: 'رز چرک · کد ۱۱۸',
        colorHex: '#A66A6F',
        optionGroupLabel: 'حجم و جلوه',
        optionValue: '۱۵ میلی‌لیتر · کرمی پوشاننده',
        price: 385000,
        originalPrice: 440000,
        stock: 14,
        image: gelPolishSetImg,
      },
      {
        id: 'gel-nude-104',
        label: 'کد ۱۰۴ · نود کرمی (۱۵ میل)',
        colorName: 'نود کرمی · کد ۱۰۴',
        colorHex: '#C7A995',
        optionGroupLabel: 'حجم و جلوه',
        optionValue: '۱۵ میلی‌لیتر · نود طبیعی',
        price: 395000,
        stock: 22,
        image: gelPolishSetImg,
      },
      {
        id: 'gel-emerald-182',
        label: 'کد ۱۸۲ · سبز زمردی (۱۵ میل)',
        colorName: 'سبز زمردی · کد ۱۸۲',
        colorHex: '#1D5E44',
        optionGroupLabel: 'حجم و جلوه',
        optionValue: '۱۵ میلی‌لیتر · کرمی براق',
        price: 385000,
        stock: 0,
        image: gelPolishSetImg,
      },
    ],
    specs: [
      { label: 'حجم بطری', value: '۱۵ میلی‌لیتر (اطلاعات نمونه)' },
      { label: 'نوع جلوه', value: 'کرمی یک‌دست با درخشندگی بالا پس از تاپ‌کات' },
      { label: 'زمان خشک‌شدن', value: '۶۰ ثانیه در دستگاه UV/LED ۴۸ وات' },
      { label: 'نوع قلم‌مو', value: 'برس منعطف گرد برای کاور دقیق کنار کوتیکول' },
    ],
    faqs: [
      {
        question: 'آیا کد رنگ‌های لاک ژل در نسخه نمایشی واقعی هستند؟',
        answer: 'شماره کدها و رنگ‌های این کارت به‌عنوان نمونه ساختار انتخاب رنگ لاک ژل ساخته شده‌اند تا پیش از بارگذاری کالکشن واقعی برند تست شوند.',
      },
    ],
  },
  {
    id: 'rona-builder-gel',
    title: 'بیلدر ژل کاسه‌ای کاشت و استحکام‌سازی ناخن',
    englishModel: 'Nail Land Rona · Self-Leveling Builder Gel (Sample)',
    brandName: 'Rona Gel',
    categoryId: 'gel',
    categoryLabel: 'ژل و پلی‌ژل',
    image: builderPolygelImg,
    gallery: [builderPolygelImg],
    hasVariants: true,
    showColorSelector: true,
    colorSelectorLabel: 'رنگ ژل',
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ژل ساختمانی با غلظت کنترل‌شده و خاصیت خودترازی مناسب لمینت، کاشت با فرمر و ترمیم سریع.',
    fullDescription:
      'بیلدر ژل نمونه نیل لند رونا برای ساخت ساختار مقاوم ناخن بدون شره‌کردن به کناره‌ها طراحی شده و در رنگ‌های شفاف، کاور صورتی و شیری برای سبک‌های طبیعی و فرنچ قابل انتخاب است.',
    variants: [
      {
        id: 'builder-clear-30g',
        label: 'شفاف کریستالی · ۳۰ گرم',
        colorName: 'شفاف کریستالی',
        colorHex: '#E8E4EB',
        optionGroupLabel: 'وزن بسته',
        optionValue: '۳۰ گرم · کاسه‌ای',
        price: 720000,
        originalPrice: 820000,
        stock: 15,
        image: builderPolygelImg,
      },
      {
        id: 'builder-pink-50g',
        label: 'صورتی کاور · ۵۰ گرم',
        colorName: 'صورتی کاور',
        colorHex: '#E6B6C0',
        optionGroupLabel: 'وزن بسته',
        optionValue: '۵۰ گرم · کاسه‌ای اقتصادی',
        price: 1090000,
        stock: 8,
        image: builderPolygelImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'بیلدر ژل (Builder Gel) خودتراز' },
      { label: 'کاربرد', value: 'لمینت، کاشت ژل با فرمر یا تیپ و اصلاح فرم' },
      { label: 'زمان کیور', value: '۶۰ تا ۹۰ ثانیه در دستگاه UV/LED' },
      { label: 'مناسب برای', value: 'ناخن‌کاران حرفه‌ای و هنرجویان دوره‌های ژل' },
    ],
    faqs: [
      {
        question: 'پیش از زدن بیلدر ژل چه موادی نیاز است؟',
        answer: 'در روتین استاندارد کاشت ژل، استفاده از دیهیدراتور، پرایمر بدون اسید و یک لایه نازک رابر بیس پیش از بیلدر ژل توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'rona-polygel-kit',
    title: 'پلی‌ژل تیوپی کاشت ناخن همراه قلم‌اسپاتول دوطرفه',
    englishModel: 'Nail Land Rona · Polygel 30g + Dual Brush (Sample)',
    brandName: 'Rona Gel',
    categoryId: 'gel',
    categoryLabel: 'ژل و پلی‌ژل',
    image: builderPolygelImg,
    gallery: [builderPolygelImg, tipsFormsSvg],
    hasVariants: true,
    showColorSelector: true,
    colorSelectorLabel: 'رنگ پلی‌ژل',
    bestSellerRank: 5,
    shortDescription:
      'بافت خمیری بدون بو با کنترل آسان روی قالب دوال یا فرمر؛ مناسب قددهی مستحکم و سبک.',
    fullDescription:
      'پلی‌ژل تیوپی ترکیب دوام پودر و انعطاف ژل را بدون بوی تند لیکوئید فراهم می‌کند. تا زمان قرارگیری دست داخل دستگاه UV/LED خشک نمی‌شود و به ناخن‌کار زمان کافی برای فرم‌دهی می‌دهد.',
    variants: [
      {
        id: 'polygel-nude-30',
        label: 'نود هلویی · ۳۰ گرم',
        colorName: 'نود هلویی',
        colorHex: '#DFB6AB',
        optionGroupLabel: 'وزن تیوپ',
        optionValue: '۳۰ گرم · همراه اسپاتول',
        price: 640000,
        originalPrice: 730000,
        stock: 13,
        image: builderPolygelImg,
      },
      {
        id: 'polygel-milk-30',
        label: 'شیری طبیعی · ۳۰ گرم',
        colorName: 'شیری طبیعی',
        colorHex: '#F3ECEF',
        optionGroupLabel: 'وزن تیوپ',
        optionValue: '۳۰ گرم · همراه اسپاتول',
        price: 640000,
        stock: 6,
        image: builderPolygelImg,
      },
    ],
    specs: [
      { label: 'نوع متریال', value: 'پلی‌ژل (Acrygel) تیوپی' },
      { label: 'حالت‌پذیری', value: 'با کلینزر یا اسلیپ سلوشن و قلم‌اسپاتول' },
      { label: 'وزن خالص', value: '۳۰ گرم (نمونه)' },
    ],
    faqs: [],
  },
  {
    id: 'rona-manicure-set',
    title: 'ست ابزار مانیکور استیل ضدزنگ (نیپر، پوشر، قیچی و قلم)',
    englishModel: 'Nail Land Rona · Stainless Manicure Tools (Sample)',
    brandName: 'Rona Tools',
    categoryId: 'manicure-tools',
    categoryLabel: 'ابزار مانیکور',
    image: manicureToolsImg,
    gallery: [manicureToolsImg],
    hasVariants: true,
    showColorSelector: false,
    isSpecialOffer: true,
    bestSellerRank: 6,
    shortDescription:
      'مجموعه دقیق ابزارهای استیل جراحی برای مانیکور روسی، مرتب‌سازی کوتیکول و طراحی خطوط ظریف.',
    fullDescription:
      'این مجموعه نمونه شامل نیپر با فنر دوبل روان، پوشر دوطرفه با دسته آج‌دار ضدلغزش، قیچی انحنادار کوتیکول و قلم طراحی لاینر بسیار ظریف است که برای کار روزمره سالن و کیت هنرجویی انتخاب شده‌اند.',
    variants: [
      {
        id: 'tools-nipper-5mm',
        label: 'ست کامل · نیپر تیغه ۵ میلی‌متری',
        colorName: 'استیل مات',
        colorHex: '#9A9EA6',
        optionGroupLabel: 'اندازه تیغه نیپر',
        optionValue: 'تیغه ۵ میلی‌متری · ظریف',
        price: 1280000,
        originalPrice: 1450000,
        stock: 10,
        image: manicureToolsImg,
      },
      {
        id: 'tools-nipper-7mm',
        label: 'ست کامل · نیپر تیغه ۷ میلی‌متری',
        colorName: 'استیل مات',
        colorHex: '#9A9EA6',
        optionGroupLabel: 'اندازه تیغه نیپر',
        optionValue: 'تیغه ۷ میلی‌متری · استاندارد',
        price: 1320000,
        stock: 5,
        image: manicureToolsImg,
      },
    ],
    specs: [
      { label: 'نوع ابزارها', value: 'نیپر کوتیکول، پوشر دوطرفه، قیچی و قلم لاینر' },
      { label: 'جنس بدنه', value: 'استیل ضدزنگ قابل ضدعفونی و اتوکلاو' },
      { label: 'اندازه تیغه نیپر', value: '۵ یا ۷ میلی‌متر (بسته به انتخاب)' },
      { label: 'دسته پوشر', value: 'آج‌دار ضدلغزش برای کنترل دقیق کنار ناخن' },
    ],
    faqs: [
      {
        question: 'آیا ابزارهای استیل قابل قرارگیری در دستگاه استریل هستند؟',
        answer: 'ابزارهای استیل ضدزنگ استاندارد در برابر محلول‌های ضدعفونی ابزار و حرارت خشک اتوکلاو مقاوم هستند؛ در انتخاب محصول واقعی، راهنمای درج‌شده روی بسته‌بندی سازنده ملاک خواهد بود.',
      },
    ],
  },
  {
    id: 'rona-dust-collector',
    title: 'فن زیر دستی سالنی ساکشن‌دار مدل Pure Air 80W',
    englishModel: 'Nail Land Rona · Salon Dust Collector 80W (Sample)',
    brandName: 'Rona Pro',
    categoryId: 'devices',
    categoryLabel: 'دستگاه و تجهیزات برقی',
    image: dustCollectorSvg,
    gallery: [dustCollectorSvg],
    hasVariants: false,
    showColorSelector: false,
    bestSellerRank: 7,
    shortDescription:
      'دستگاه جمع‌آوری گرد سوهان‌کشی با توری استیل، فیلتر قابل تعویض و پد نرم استراحت دست.',
    fullDescription:
      'فن زیر دستی برای حفظ پاکیزگی میز ناخن و کاهش پخش گرد مواد کاشت هنگام سوهان‌کشی طراحی شده است و با ولوم چرخان تنظیم مکش، برای کار طولانی‌مدت در سالن کاربرد دارد.',
    variants: [
      {
        id: 'dust-80w-std',
        label: 'مدل ۸۰ وات سالنی با فیلتر کشویی',
        colorName: 'سفید / توری استیل',
        colorHex: '#E8E3EC',
        optionGroupLabel: 'توان مکش',
        optionValue: '80W · تنظیم سرعت ولومی',
        price: 2950000,
        originalPrice: 3300000,
        stock: 9,
        image: dustCollectorSvg,
      },
    ],
    specs: [
      { label: 'توان مکش (نمونه)', value: '۸۰ وات با فن توربو کم‌صدا' },
      { label: 'نوع فیلتر', value: 'فیلتر کاغذی کشویی قابل شست‌وشوی سطحی و تعویض' },
      { label: 'طراحی رویه', value: 'توری استیل ضدزنگ همراه بالشتک استراحت مچ' },
    ],
    faqs: [],
  },
  {
    id: 'rona-acrylic-system',
    title: 'پودر کاشت ناخن و لیکوئید کم‌بو مدل Salon Pro',
    englishModel: 'Nail Land Rona · Acrylic Powder & Monomer (Sample)',
    brandName: 'Rona Acrylic',
    categoryId: 'acrylic',
    categoryLabel: 'پودر و لیکوئید',
    image: acrylicPowderSvg,
    gallery: [acrylicPowderSvg],
    hasVariants: true,
    showColorSelector: true,
    colorSelectorLabel: 'طیف رنگ پودر',
    bestSellerRank: 8,
    shortDescription:
      'پودر ریزدانه با ترکیب‌پذیری یکنواخت همراه با لیکوئید کم‌بو و کنترل زمان خشک‌شدن.',
    fullDescription:
      'سیستم پودر و لیکوئید نمونه نیل لند رونا برای کاشت پودری کلاسیک، کاور صدف ناخن و ترمیم مقاوم ساخته شده است تا مواد به‌صورت یکنواخت و بدون ایجاد حباب روی ناخن بخوابند.',
    variants: [
      {
        id: 'acrylic-cover-pink',
        label: 'پودر کاور پینک ۶۰ گرم + لیکوئید ۱۲۰ میل',
        colorName: 'کاور پینک',
        colorHex: '#E9B2BE',
        optionGroupLabel: 'وزن و ترکیب',
        optionValue: '۶۰ گرم پودر + ۱۲۰ میل لیکوئید',
        price: 940000,
        originalPrice: 1080000,
        stock: 14,
        image: acrylicPowderSvg,
      },
      {
        id: 'acrylic-clear',
        label: 'پودر شفاف (کلیر) ۶۰ گرم + لیکوئید ۱۲۰ میل',
        colorName: 'شفاف کلیر',
        colorHex: '#EFECEF',
        optionGroupLabel: 'وزن و ترکیب',
        optionValue: '۶۰ گرم پودر + ۱۲۰ میل لیکوئید',
        price: 890000,
        stock: 11,
        image: acrylicPowderSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'پودر اکریلیک ریزدانه + مونومر کم‌بو' },
      { label: 'وزن و حجم', value: 'پودر ۶۰ گرم · لیکوئید ۱۲۰ میلی‌لیتر' },
      { label: 'سرعت خشک‌شدن', value: 'متعادل (مناسب سالن و آموزش)' },
    ],
    faqs: [],
  },
  {
    id: 'rona-tips-forms',
    title: 'جعبه تیپ ژل‌ایکس سافت‌ژل ۵۰۰ عددی همراه رول فرمر پروانه‌ای',
    englishModel: 'Nail Land Rona · Soft Gel Tips & Gold Forms (Sample)',
    brandName: 'Rona Tips',
    categoryId: 'tips-forms',
    categoryLabel: 'تیپ و فرمر',
    image: tipsFormsSvg,
    gallery: [tipsFormsSvg],
    hasVariants: true,
    showColorSelector: false,
    bestSellerRank: 9,
    shortDescription:
      'تیپ‌های سافت‌ژل مات‌شده در ۱۰ سایز تفکیک‌شده به‌همراه رول فرمر کاغذی خط‌کشی‌شده.',
    fullDescription:
      'مناسب برای کاشت سریع ژل‌ایکس و کاشت اصولی با فرمر؛ تیپ‌های انعطاف‌پذیر در ناحیه کوتیکول نازک طراحی شده‌اند و فرمرهای کاغذی دارای خطوط راهنمای زاویه و قد ناخن هستند.',
    variants: [
      {
        id: 'tips-almond-med',
        label: 'فرم بادامی متوسط (Almond Medium) · ۵۰۰ عددی',
        colorName: 'شفاف مات',
        colorHex: '#EDEAF0',
        optionGroupLabel: 'فرم و تعداد تیپ',
        optionValue: 'بادامی متوسط · ۵۰۰ عدد + رول فرمر',
        price: 540000,
        originalPrice: 620000,
        stock: 20,
        image: tipsFormsSvg,
      },
      {
        id: 'tips-square-short',
        label: 'فرم مربعی کوتاه (Short Square) · ۵۰۰ عددی',
        colorName: 'شفاف مات',
        colorHex: '#EDEAF0',
        optionGroupLabel: 'فرم و تعداد تیپ',
        optionValue: 'مربعی کوتاه · ۵۰۰ عدد + رول فرمر',
        price: 520000,
        stock: 16,
        image: tipsFormsSvg,
      },
    ],
    specs: [
      { label: 'نوع تیپ', value: 'سافت‌ژل (Soft Gel) با بخش کوتیکول نازک' },
      { label: 'تعداد در جعبه', value: '۵۰۰ عدد در ۱۰ سایز استاندارد' },
      { label: 'فرمر همراه', value: 'فرمر پروانه‌ای با چسبندگی قوی و خط راهنما' },
    ],
    faqs: [],
  },
  {
    id: 'rona-prep-trio',
    title: 'ست آماده‌سازی ناخن: پرایمر بدون اسید، دیهیدراتور و کلینزر',
    englishModel: 'Nail Land Rona · Nail Prep System (Sample)',
    brandName: 'Rona Prep',
    categoryId: 'prep',
    categoryLabel: 'مواد آماده‌سازی ناخن',
    image: nailPrepSvg,
    gallery: [nailPrepSvg],
    hasVariants: false,
    showColorSelector: false,
    shortDescription:
      'مجموعه سه‌گانه زیرسازی استاندارد برای چربی‌زدایی، افزایش چسبندگی مواد و پاک‌کردن لایه نوچ.',
    fullDescription:
      'زیرسازی اصولی مهم‌ترین مرحله در جلوگیری از لیفت و هواگرفتن کاشت ناخن است. این پک نمونه شامل ضدقارچ (دیهیدراتور)، پرایمر بدون اسید ملایم و کلینزر پمپی است.',
    variants: [
      {
        id: 'prep-trio-std',
        label: 'پک کامل ۳ عددی آماده‌سازی',
        colorName: 'شفاف',
        colorHex: '#E9F2E4',
        optionGroupLabel: 'محتویات پک',
        optionValue: 'پرایمر ۱۵ میل + دیهیدراتور ۱۵ میل + کلینزر ۱۵۰ میل',
        price: 690000,
        originalPrice: 780000,
        stock: 17,
        image: nailPrepSvg,
      },
    ],
    specs: [
      { label: 'مراحل مصرف', value: '۱. دیهیدراتور · ۲. پرایمر بدون اسید · ۳. کلینزر' },
      { label: 'حجم بطری‌ها', value: 'پرایمر و ضدقارچ ۱۵ میل · کلینزر ۱۵۰ میل' },
      { label: 'نوع پرایمر', value: 'بدون اسید (Non-Acid) مناسب صدف ناخن حساس' },
    ],
    faqs: [],
  },
  {
    id: 'rona-chrome-foil',
    title: 'پک دیزاین ناخن: پودر کروم آینه‌ای، ورق طلا و قلم‌ابر',
    englishModel: 'Nail Land Rona · Mirror Chrome & Foil Kit (Sample)',
    brandName: 'Rona Design',
    categoryId: 'design',
    categoryLabel: 'دیزاین و اکسسوری ناخن',
    image: nailDesignSvg,
    gallery: [nailDesignSvg],
    hasVariants: true,
    showColorSelector: true,
    colorSelectorLabel: 'طیف رنگ کروم',
    shortDescription:
      'پودر کروم ریزدانه با جلوه آینه‌ای و صدفی به‌همراه قوطی ورق طلا و اپلیکاتور اسفنجی.',
    fullDescription:
      'برای اجرای طراحی‌های کروم صدفی، گلیز دوناث و تزیینات ورق طلا روی لاک ژل؛ بافت بسیار نرم پودر بدون ایجاد دانه‌های درشت روی تاپ‌کات بدون کلینزر می‌نشیند.',
    variants: [
      {
        id: 'chrome-lilac-pearl',
        label: 'کروم صدفی یاسی + ورق طلا',
        colorName: 'صدفی یاسی',
        colorHex: '#D1A7DE',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: '۲ عدد کروم + ۱ قوطی ورق طلا',
        price: 340000,
        originalPrice: 395000,
        stock: 24,
        image: nailDesignSvg,
      },
      {
        id: 'chrome-gold-champagne',
        label: 'کروم طلایی شامپاینی + ورق طلا',
        colorName: 'طلایی شامپاینی',
        colorHex: '#DFBA5B',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: '۲ عدد کروم + ۱ قوطی ورق طلا',
        price: 340000,
        stock: 19,
        image: nailDesignSvg,
      },
    ],
    specs: [
      { label: 'نوع افکت', value: 'آینه‌ای / صدفی ریزدانه' },
      { label: 'نحوه اجرا', value: 'روی تاپ‌کات بدون کلینزر نیمه‌گرم با اپلیکاتور ابری' },
      { label: 'اقلام همراه', value: 'ورق طلای تزیینی و اپلیکاتور دیزاین' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
