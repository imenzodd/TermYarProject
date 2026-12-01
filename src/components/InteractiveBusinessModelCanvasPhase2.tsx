import React, { useState } from 'react';
import {
  Users,
  Sparkles,
  Share2,
  HeartHandshake,
  Coins,
  Cpu,
  Wrench,
  Handshake,
  Receipt,
  CheckCircle2,
  AlertCircle,
  ArrowLeftRight,
  Layers,
} from 'lucide-react';

type BmcFocusFilter = 'all' | 'freemium' | 'marketplace';

interface BmcBlockData {
  id: string;
  number: number;
  titleFa: string;
  titleEn: string;
  pillar: 'infrastructure' | 'value' | 'customer' | 'finance';
  focusTags: ('freemium' | 'marketplace')[];
  implementationStatus: string;
  summary: string;
  freemiumItems: string[];
  marketplaceItems: string[];
  kpi: string;
  riskAndMitigation: string;
  connectedIds: string[];
}

const BMC_BLOCKS: BmcBlockData[] = [
  {
    id: 'kp',
    number: 8,
    titleFa: 'شرکای کلیدی',
    titleEn: 'Key Partnerships',
    pillar: 'infrastructure',
    focusTags: ['freemium', 'marketplace'],
    implementationStatus: 'فنی: اتصال استاندارد .ics به Google Calendar فعال است؛ شرکای تجاری و پرداخت پیشنهادی‌اند.',
    summary: 'شبکه همکاران فنی و دانشگاهی برای کاهش هزینه جذب کاربر و اعتباربخشی به سرویس.',
    freemiumItems: [
      'انجمن‌های علمی و شوراهای صنفی دانشجویی (مانند دانشگاه یزد) برای معرفی ارگانیک در هفته حذف‌واضافه',
      'اکوسیستم تقویم گوگل از طریق استاندارد باز iCalendar (.ics)',
      'در فاز تجاری: ارائه‌دهنده فضای ابری (Object Storage) و درگاه پرداخت ریالی شاپرک/زرین‌پال',
    ],
    marketplaceItems: [
      'نمایندگان بلوک‌های خوابگاهی و کمیته‌های رفاهی برای ترویج امانت‌سپاری امن در لابی خوابگاه',
      'همکاری آتی با کتاب‌فروشی‌های دانشگاهی برای اقلام پرفروش ترمی',
    ],
    kpi: 'سهم جذب ارگانیک از کانال‌های انجمن‌های علمی در ابتدای هر نیم‌سال',
    riskAndMitigation: 'وابستگی یک‌طرفه به سامانه گلستان؛ کاهش ریسک با پشتیبانی هم‌زمان از OCR تصویری و ورود دستی.',
    connectedIds: ['ka', 'kr', 'ch'],
  },
  {
    id: 'ka',
    number: 7,
    titleFa: 'فعالیت‌های کلیدی',
    titleEn: 'Key Activities',
    pillar: 'infrastructure',
    focusTags: ['freemium', 'marketplace'],
    implementationStatus: 'پارسر PDF، OCR تصویری، محاسبه سلامت ترم و صدور پیش‌فاکتور بازارچه در کلاینت اجرا می‌شوند.',
    summary: 'عملیات مستمر محصول برای پایداری استخراج برنامه و اعتمادسازی در تعاملات دانشجویی.',
    freemiumItems: [
      'نگهداری و به‌روزرسانی پارسر گزارش ۸۸ گلستان و دقت OCR فارسی (Tesseract)',
      'توسعه تجربه کاربری موبایل، تایمر تمرکز و شاخص قطعی سلامت ترم',
      'اجرای پژوهش قیمت‌گذاری (Van Westendorp) پیش از راه‌اندازی اشتراک پولی',
    ],
    marketplaceItems: [
      'اعتبارسنجی فرم آگهی‌ها، ثبت درخواست رزرو، صدور پیش‌فاکتور ساختاریافته و کنترل افشای تماس پیش از ثبت',
      'تنظیم شفاف نرخ کارمزد و قواعد ودیعه امانی در پنل شبیه‌سازی',
    ],
    kpi: 'نرخ موفقیت استخراج خودکار برنامه بدون نیاز به ویرایش دستی زیاد',
    riskAndMitigation: 'تغییر قالب خروجی PDF دانشگاه‌ها؛ پایش مستمر نمونه‌های گزارش ۸۸ پیش از شروع هر ترم.',
    connectedIds: ['kp', 'kr', 'vp'],
  },
  {
    id: 'kr',
    number: 6,
    titleFa: 'منابع کلیدی',
    titleEn: 'Key Resources',
    pillar: 'infrastructure',
    focusTags: ['freemium', 'marketplace'],
    implementationStatus: 'کدبیس React/TypeScript، موتور PDF/OCR، ذخیره IndexedDB و راهنماهای درون‌مرورگری موجود است.',
    summary: 'دارایی‌های نرم‌افزاری، دانش بومی و زیرساخت ذخیره‌سازی که ارزش پیشنهادی را می‌سازند.',
    freemiumItems: [
      'موتور بومی استخراج و نرمال‌سازی حروف چسبیده گلستان (golestanParser.ts)',
      'زیرساخت ذخیره‌سازی محلی مرورگر (localStorage و IndexedDB برای آرشیو PDF)',
      'در فاز تجاری: پایگاه‌داده ابری همگام‌سازی و زیرساخت احراز هویت ایمیل/کد دانشجویی',
    ],
    marketplaceItems: [
      'کاتالوگ آگهی‌ها، دیوار «کی داره؟» و دفتر کل تراکنش‌ها و پیش‌فاکتورهای ثبت‌شده',
      'مکانیسم محاسبه کارمزد و ودیعه در رابط کاربری',
    ],
    kpi: 'پایداری ذخیره فایل‌ها و خطای نزدیک به صفر در رندر برنامه هفتگی',
    riskAndMitigation: 'پاک‌شدن کش مرورگر در نسخه رایگان فعلی؛ راه‌حل: معرفی پشتیبان‌گیری JSON و همگام‌سازی ابری Pro.',
    connectedIds: ['ka', 'vp', 'cs_cost'],
  },
  {
    id: 'vp',
    number: 2,
    titleFa: 'ارزش‌های پیشنهادی',
    titleEn: 'Value Propositions',
    pillar: 'value',
    focusTags: ['freemium', 'marketplace'],
    implementationStatus: 'هسته رایگان به‌طور کامل در مرورگر فعال است؛ لایه Pro پیشنهادی و بازارچه به‌صورت دمو شبیه‌سازی شده است.',
    summary: 'یکپارچه‌سازی زیست‌پراکنده دانشجویی در یک محیط فارسی، بومی و فریمیوم همراه با بازارچه مکمل خوابگاهی.',
    freemiumItems: [
      'تبدیل فوری گزارش ۸۸ گلستان و تصویر برنامه به جدول هفتگی مرتب‌شده با خروجی PNG و تقویم .ics',
      'اتصال مستقیم دروس به تکالیف، امتحانات، تایمر پومودورو، بانک جزوات PDF و نمره سلامت ترم',
      'پیشنهاد پلن Pro: همگام‌سازی ابری موبایل/لپ‌تاپ، آرشیو چندترمی و یادآورهای خودکار',
    ],
    marketplaceItems: [
      'کاهش هزینه خرید ابزارهای موقت (ماشین حساب، تخته رسم، لوازم خوابگاه) با اجاره روزانه و تحویل در لابی',
      'ثبت شفاف شرایط معامله از طریق پیش‌فاکتور ساختاریافته پیش از تبادل حضوری',
    ],
    kpi: 'نمره سلامت ترم فعال و تکمیل چرخه «ورود برنامه ← مطالعه ← آرشیو»',
    riskAndMitigation: 'سردرگمی میان پلنر و بازارچه؛ مرزبندی صریح بازارچه به‌عنوان سرویس مکملِ اختیاری.',
    connectedIds: ['cs', 'ka', 'rs'],
  },
  {
    id: 'cr',
    number: 4,
    titleFa: 'ارتباط با مشتریان',
    titleEn: 'Customer Relationships',
    pillar: 'customer',
    focusTags: ['freemium', 'marketplace'],
    implementationStatus: 'سلف‌سرویس بدون لاگین اجباری و بازخورد درون‌داشبوردی فعال است.',
    summary: 'رابطه کم‌اصطکاک در ورود، تداوم با بازخورد تحلیلی و جلوگیری ارگانیک از دور زدن پلتفرم.',
    freemiumItems: [
      'شروع سلف‌سرویس بدون نیاز به ثبت‌نام و کارت بانکی در لایه رایگان',
      'بازخورد مستمر از طریق شاخص سلامت ترم، زنجیره مطالعه و نمودار هفتگی',
      'قیف تبدیل اخلاقی به Pro بدون قفل‌سازی آزاردهنده امکانات اصلی',
    ],
    marketplaceItems: [
      'بازدارندگی از دور زدن پلتفرم: مخفی‌سازی تماس مستقیم فروشنده تا پیش از ثبت رسمی درخواست و صدور پیش‌فاکتور',
      'پیگیری وضعیت رزرو و پاسخ‌های دیوار نیازمندی‌ها درون سامانه',
    ],
    kpi: 'نرخ بازگشت هفتگی دانشجو در طول ۱۶ هفته ترم',
    riskAndMitigation: 'افت انگیزه پس از هفته سوم؛ ایجاد ارزش تجمعی با اتصال یادداشت‌ها و ساعات مطالعه به دروس.',
    connectedIds: ['vp', 'cs', 'ch'],
  },
  {
    id: 'ch',
    number: 3,
    titleFa: 'کانال‌ها',
    titleEn: 'Channels',
    pillar: 'customer',
    focusTags: ['freemium', 'marketplace'],
    implementationStatus: 'وب‌اپلیکیشن واکنش‌گرا و خروجی تصویر اشتراک‌پذیر PNG فعال است.',
    summary: 'مسیرهای جذب، فعال‌سازی و توزیع ویروسی ترم‌یار میان جامعه دانشگاهی.',
    freemiumItems: [
      'پلتفرم وب واکنش‌گرا (موبایل و دسکتاپ) بدون نیاز به نصب استور',
      'انتشار ویروسی تصویر برنامه هفتگی (PNG با نشان ترمیار) در گروه‌های کلاسی و استوری',
      'معرفی در کانال‌های ورودی‌های جدید و انجمن‌های علمی دانشگاه‌ها',
    ],
    marketplaceItems: [
      'دسترسی مستقیم از منوی جانبی و ارجاع از دیوار نیازمندی فوری («کی داره؟»)',
    ],
    kpi: 'تعداد خروجی‌های PNG و .ics تولیدشده توسط کاربران در هفته آغازین ترم',
    riskAndMitigation: 'کندی کشف ارگانیک؛ تمرکز بر دانشگاه یزد به‌عنوان پایگاه آزمایشی نخست.',
    connectedIds: ['kp', 'cs', 'vp'],
  },
  {
    id: 'cs',
    number: 1,
    titleFa: 'بخش‌های مشتریان',
    titleEn: 'Customer Segments',
    pillar: 'customer',
    focusTags: ['freemium', 'marketplace'],
    implementationStatus: 'پروفایل دانشجویی و فیلتر خوابگاه/درس منطبق با ساختار ایران طراحی شده است.',
    summary: 'دانشجویان دانشگاه‌های ایران با نیازهای متمایز در طول ترم و اقامت خوابگاهی.',
    freemiumItems: [
      'بخش اصلی (Early Adopters): دانشجویان کارشناسی مهندسی و علوم پایه در دانشگاه‌های دارای گلستان',
      'دانشجویان ارشد و دکتری نیازمند آرشیو منسجم جزوات PDF و تمرکز طولانی',
      'نمایندگان کلاس و فعالان انجمن‌های علمی',
    ],
    marketplaceItems: [
      'دانشجویان خوابگاهی و غیربومی نیازمند لوازم موقت پخت‌وپز یا ابزار آزمایشگاه و طراحی',
      'دانشجویان ترم‌بالایی دارای اقلام کم‌استفاده قابل اجاره یا فروش دست‌دوم',
    ],
    kpi: 'نسبت کاربران فعال ترمی در دانشکده‌های هدف',
    riskAndMitigation: 'حساسیت قیمتی شدید دانشجویان؛ رایگان‌ماندن هسته برنامه‌ریزی و قیمت‌گذاری منعطف ترمی.',
    connectedIds: ['vp', 'cr', 'rs'],
  },
  {
    id: 'cs_cost',
    number: 9,
    titleFa: 'ساختار هزینه‌ها',
    titleEn: 'Cost Structure',
    pillar: 'finance',
    focusTags: ['freemium', 'marketplace'],
    implementationStatus: 'در معماری فعلی کلاینت‌محور، هزینه زیرساخت سرور نزدیک به صفر است.',
    summary: 'معماری کم‌هزینه در MVP با انتقال تدریجی به هزینه‌های متغیر متناسب با درآمد Pro.',
    freemiumItems: [
      'فاز کنونی (Client-Side MVP): میزبانی استاتیک، پردازش PDF/OCR و ذخیره IndexedDB بدون هزینه سرور سنگین',
      'فاز تجاری پیشنهادی: هزینه سرور همگام‌سازی ابری، فضای ذخیره PDF کاربران Pro، ارسال پیامک یادآور و نگهداری کد',
    ],
    marketplaceItems: [
      'هزینه پشتیبانی و داوری اختلافات در صورت راه‌اندازی پرداخت امانی واقعی در آینده',
      'کارمزد درگاه پرداخت شاپرک/زرین‌پال در تراکنش‌های واقعی آینده',
    ],
    kpi: 'هزینه نگهداری هر کاربر فعال رایگان (CAC و هزینه میزبانی حاشیه‌ای)',
    riskAndMitigation: 'افزایش هزینه سرور پیش از درآمدزایی؛ جلوگیری با محدود کردن زیرساخت ابری صرفاً به کاربران Pro.',
    connectedIds: ['kr', 'rs'],
  },
  {
    id: 'rs',
    number: 5,
    titleFa: 'جریان‌های درآمدی',
    titleEn: 'Revenue Streams',
    pillar: 'finance',
    focusTags: ['freemium', 'marketplace'],
    implementationStatus: 'درآمدزایی در کد فعلی به‌صورت شبیه‌سازی محاسباتی و مدل پیشنهادی است (بدون درگاه بانکی واقعی).',
    summary: 'جریان درآمدی اصلی از اشتراک فریمیوم + جریان مکمل اختیاری از کارمزد بازارچه خوابگاهی.',
    freemiumItems: [
      'جریان اصلی (پیشنهادی): پاس ترمی (۴ تا ۵ ماهه)، اشتراک ماهانه و سالانه برای همگام‌سازی ابری و آرشیو نامحدود',
      'بدون قفل‌کردن ابزارهای روزانه (برنامه هفتگی، پومودورو و نمره سلامت ترم رایگان می‌مانند)',
    ],
    marketplaceItems: [
      'جریان مکمل (شبیه‌سازی‌شده): کارمزد درصدی قابل تنظیم (پیش‌فرض ۵٪ از مبلغ پایه معامله) هنگام ثبت و تسویه امانی آتی',
      'پشتیبانی از ودیعه امانی (بدون اخذ کارمزد از ودیعه قابل عودت)',
    ],
    kpi: 'نرخ تبدیل فرضی Free-to-Pro و سهم درآمد اشتراک در مقایسه با کارمزد مکمل',
    riskAndMitigation: 'عدم تمایل به پرداخت؛ آزمون واقعی دکمه ارتقا (Fake Door) و نظرسنجی Van Westendorp پیش از توسعه درگاه.',
    connectedIds: ['vp', 'cs', 'cs_cost'],
  },
];

export const InteractiveBusinessModelCanvasPhase2: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('vp');
  const [focusFilter, setFocusFilter] = useState<BmcFocusFilter>('all');

  const selectedBlock = BMC_BLOCKS.find((b) => b.id === selectedId) || BMC_BLOCKS[3];

  const renderCard = (block: BmcBlockData, extraHeightClass = '') => {
    const isSelected = block.id === selectedId;
    const isConnected = selectedBlock.connectedIds.includes(block.id);
    const isValueProp = block.id === 'vp';

    return (
      <button
        key={block.id}
        type="button"
        onClick={() => setSelectedId(block.id)}
        className={`text-right rounded-2xl p-3.5 sm:p-4 border transition-all flex flex-col justify-between gap-2.5 cursor-pointer w-full ${extraHeightClass} ${
          isSelected
            ? 'bg-indigo-50/90 dark:bg-indigo-950/50 border-indigo-500 ring-2 ring-indigo-500/25 shadow-md'
            : isConnected
            ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-600/50 hover:border-indigo-400'
            : isValueProp
            ? 'bg-indigo-50/40 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-500/30 hover:border-indigo-400'
            : 'bg-white dark:bg-slate-900/70 border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-slate-700'
        }`}
      >
        <div className="space-y-2 w-full">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[11px] font-black text-indigo-700 dark:text-indigo-300">
              {block.number}. {block.titleFa}
            </span>
            {isSelected ? (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-600 text-white">
                انتخاب‌شده
              </span>
            ) : isConnected ? (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                مرتبط
              </span>
            ) : null}
          </div>

          <div className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
            {block.titleEn}
          </div>

          <ul className="space-y-1 text-[11px] text-slate-700 dark:text-slate-300 leading-5">
            {(focusFilter === 'all' || focusFilter === 'freemium') &&
              block.freemiumItems.slice(0, focusFilter === 'freemium' ? 3 : 2).map((item, idx) => (
                <li key={`f-${idx}`} className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0 mt-1.5" />
                  <span className="line-clamp-2">{item}</span>
                </li>
              ))}
            {(focusFilter === 'all' || focusFilter === 'marketplace') &&
              block.marketplaceItems.slice(0, focusFilter === 'marketplace' ? 3 : 1).map((item, idx) => (
                <li key={`m-${idx}`} className="flex items-start gap-1.5 text-slate-600 dark:text-slate-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                  <span className="line-clamp-2">{item}</span>
                </li>
              ))}
          </ul>
        </div>

        <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 w-full">
          <span>مشاهده جزئیات تحلیلی</span>
          <span className="font-bold text-indigo-600 dark:text-indigo-400">←</span>
        </div>
      </button>
    );
  };

  const getBlock = (id: string) => BMC_BLOCKS.find((b) => b.id === id)!;

  return (
    <div className="space-y-5">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
        <div className="space-y-1">
          <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>بوم تعاملی هم‌سازشده فاز ۲ (مدل اصلی فریمیوم + لایه مکمل بازارچه خوابگاهی)</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            روی هر یک از ۹ بلوک بوم کلیک کنید تا پیوندهای سیستمی، تفکیک هسته فریمیوم از بازارچه و ریسک‌های اجرایی نمایش داده شود.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-xs shrink-0">
          {[
            { id: 'all' as BmcFocusFilter, label: 'نمای یکپارچه' },
            { id: 'freemium' as BmcFocusFilter, label: 'هسته فریمیوم (اصلی)' },
            { id: 'marketplace' as BmcFocusFilter, label: 'لایه بازارچه (مکمل)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFocusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                focusFilter === tab.id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 px-2 text-[11px] text-slate-600 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-indigo-500" />
          <span>اجزای هسته اصلی (پلتفرم مدیریت ترم فریمیوم)</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          <span>اجزای سرویس مکمل (بازارچه امانت و خرید خوابگاهی)</span>
        </span>
      </div>

      {/* Authentic 9-Block Osterwalder Canvas Layout */}
      <div className="space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 items-stretch">
          {/* Col 1: Key Partners */}
          {renderCard(getBlock('kp'), 'h-full')}

          {/* Col 2: Key Activities + Key Resources */}
          <div className="flex flex-col gap-3 h-full">
            {renderCard(getBlock('ka'), 'flex-1')}
            {renderCard(getBlock('kr'), 'flex-1')}
          </div>

          {/* Col 3: Value Propositions */}
          {renderCard(getBlock('vp'), 'h-full')}

          {/* Col 4: Customer Relationships + Channels */}
          <div className="flex flex-col gap-3 h-full">
            {renderCard(getBlock('cr'), 'flex-1')}
            {renderCard(getBlock('ch'), 'flex-1')}
          </div>

          {/* Col 5: Customer Segments */}
          {renderCard(getBlock('cs'), 'h-full')}
        </div>

        {/* Bottom Row: Cost Structure + Revenue Streams */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {renderCard(getBlock('cs_cost'))}
          {renderCard(getBlock('rs'))}
        </div>
      </div>

      {/* Interactive Deep Detail Inspector */}
      <div className="rounded-2xl p-5 sm:p-6 bg-white dark:bg-slate-900/80 border border-indigo-200 dark:border-indigo-500/35 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-lg text-xs font-black bg-indigo-600 text-white">
                بلوک {selectedBlock.number}
              </span>
              <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                {selectedBlock.titleFa} ({selectedBlock.titleEn})
              </h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-6">
              {selectedBlock.summary}
            </p>
          </div>
        </div>

        {/* Implementation Status Banner */}
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2 leading-6">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-slate-900 dark:text-white">وضعیت تطبیق با کدبیس فعلی:</strong>{' '}
            {selectedBlock.implementationStatus}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Core Freemium */}
          <div className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-500/30 space-y-2">
            <div className="text-xs font-extrabold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>بخش الف) هسته اصلی: مدیریت ترم فریمیوم</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-200 leading-6 list-disc list-inside">
              {selectedBlock.freemiumItems.map((it, idx) => (
                <li key={idx}>{it}</li>
              ))}
            </ul>
          </div>

          {/* Complementary Marketplace */}
          <div className="p-4 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-500/30 space-y-2">
            <div className="text-xs font-extrabold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
              <Coins className="w-4 h-4 shrink-0" />
              <span>بخش ب) لایه مکمل: بازارچه خوابگاهی (شبیه‌سازی‌شده)</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-200 leading-6 list-disc list-inside">
              {selectedBlock.marketplaceItems.map((it, idx) => (
                <li key={idx}>{it}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* KPI + Risk + Coherence Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1">
            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>شاخص کلیدی سنجش (KPI)</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-6">{selectedBlock.kpi}</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1">
            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
              <span>ریسک و راهکار کنترل</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-6">{selectedBlock.riskAndMitigation}</p>
          </div>
        </div>

        {/* Connected Blocks Quick Jump */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs">
          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>پیوند مستقیم این بلوک در بوم:</span>
          </span>
          {selectedBlock.connectedIds.map((cid) => {
            const target = getBlock(cid);
            return (
              <button
                key={cid}
                type="button"
                onClick={() => setSelectedId(cid)}
                className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 text-slate-800 dark:text-slate-200 font-semibold transition-colors cursor-pointer"
              >
                {target.number}. {target.titleFa}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
