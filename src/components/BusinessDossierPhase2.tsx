import React from 'react';
import {
  Sparkles,
  Target,
  Scale,
  Network,
  CreditCard,
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  Layers,
  BookOpen,
  Compass,
  FileCheck2,
  Info,
  Activity,
  Calculator,
  UserCheck,
  Receipt,
} from 'lucide-react';
import { InteractiveBusinessModelCanvasPhase2 } from './InteractiveBusinessModelCanvasPhase2';
import { InteractiveStudentBenefitCalculator } from './InteractiveStudentBenefitCalculator';
import { InteractiveFlowDiagram } from './InteractiveFlowDiagram';

interface FeatureAuditRow {
  module: string;
  status: 'implemented' | 'simulated' | 'proposed';
  statusLabel: string;
  evidenceInCode: string;
  academicNote: string;
}

interface CompetitorRow {
  name: string;
  category: 'بومی (ایران)' | 'بین‌المللی' | 'جایگزین سنتی';
  targetAudience: string;
  courseMgmt: string;
  taskExam: string;
  timerPomodoro: string;
  notesResources: string;
  progressTracking: string;
  gamification: string;
  persianSupport: string;
  pricingModel: string;
  strengths: string;
  weaknesses: string;
  overlap: 'زیاد' | 'متوسط' | 'کم تا متوسط';
  sourceLabel: string;
  sourceUrl?: string;
}

const FEATURE_AUDIT_ROWS: FeatureAuditRow[] = [
  {
    module: 'صفحه معرفی، سؤالات متداول (FAQ) و سوئیچ زبان/تم',
    status: 'implemented',
    statusLabel: 'پیاده‌سازی‌شده (Implemented)',
    evidenceInCode: 'LandingPageView.tsx و App.tsx (پشتیبانی کامل فارسی RTL و انگلیسی + تم روشن/تیره)',
    academicNote: 'بخش نظرات کاربران و پیش‌نمایش جدول امتیازات در صفحه معرفی جنبه نمایشی دارد.',
  },
  {
    module: 'استخراج برنامه هفتگی از فایل PDF گزارش ۸۸ گلستان و OCR تصویری',
    status: 'implemented',
    statusLabel: 'پیاده‌سازی‌شده (Implemented)',
    evidenceInCode: 'golestanParser.ts و GolestanScheduleImportModal.tsx (pdfjs-dist، نرمال‌سازی NFKC، tesseract.js سمت کلاینت)',
    academicNote: 'در صورت نبود دسترسی یا خطای فایل، داده پیش‌فرض دانشگاه یزد به‌عنوان جایگزین نمایشی (Fallback) ارائه می‌شود.',
  },
  {
    module: 'جدول برنامه هفتگی مرتب‌شده زمانی و خروجی تصویر تمیز (PNG)',
    status: 'implemented',
    statusLabel: 'پیاده‌سازی‌شده (Implemented)',
    evidenceInCode: 'WeeklyScheduleView.tsx و scheduleExport.ts (مرتب‌سازی صعودی ساعت کلاس‌ها و رندر گرافیکی)',
    academicNote: 'قابل استفاده آفلاین بدون نیاز به سرور و ذخیره‌شده در localStorage مرورگر.',
  },
  {
    module: 'مدیریت دروس، تکالیف، امتحانات و خروجی تقویم Google (.ics)',
    status: 'implemented',
    statusLabel: 'پیاده‌سازی‌شده (Implemented)',
    evidenceInCode: 'CoursesView.tsx و TasksView.tsx (ساخت و دانلود فایل استاندارد iCalendar)',
    academicNote: 'داده‌های اولیه شروع کار از initialData.ts بارگذاری و با ویرایش کاربر جایگزین می‌شوند.',
  },
  {
    module: 'اتاق تمرکز، تایمر پومودورو و محاسبه‌گر قطعی نمره سلامت ترم',
    status: 'implemented',
    statusLabel: 'پیاده‌سازی‌شده (Implemented)',
    evidenceInCode: 'FocusTimerView.tsx و healthScoreCalculator.ts (محاسبه وزن‌دار تکالیف، ساعات مطالعه و پیشرفت دروس)',
    academicNote: 'ثبت لاگ مطالعه مستقیماً در مرورگر ذخیره می‌شود و نیازمند همگام‌سازی ابری آتی است.',
  },
  {
    module: 'بانک جزوات PDF و یادداشت‌گذاری صفحه‌به‌صفحه در مرورگر',
    status: 'implemented',
    statusLabel: 'پیاده‌سازی‌شده (Implemented)',
    evidenceInCode: 'AcademicResourcesView.tsx، PdfViewerModal.tsx و resourceStorage.ts (ذخیره‌سازی در IndexedDB)',
    academicNote: 'فضای ذخیره‌سازی محدود به حافظه مرورگر کاربر است؛ اشتراک‌گذاری ابری بین دانشجویان در نسخه فعلی فعال نیست.',
  },
  {
    module: 'مسیر تراکنش بازارچه خوابگاهی، پیش‌فاکتور ساختاریافته و دیوار «کی داره؟»',
    status: 'simulated',
    statusLabel: 'شبیه‌سازی تعاملی سمت کلاینت (Simulated)',
    evidenceInCode: 'MarketplaceView.tsx و NeedRequestsView.tsx (ثبت رزرو، پیش‌فاکتور شماره‌دار، کارمزد ۵٪ قابل تنظیم، قفل تماس قبل از ثبت درخواست، ذخیره تراکنش‌ها در localStorage)',
    academicNote: 'فرایند ثبت و صدور پیش‌فاکتور در مرورگر واقعی است، اما پرداخت شاپرک/زرین‌پال، احراز هویت دانشجویی و تسویه بین کاربران همچنان شبیه‌سازی دانشگاهی است.',
  },
  {
    module: 'نشان‌شده‌ها، اعتبارسنجی فرم‌ها و وضعیت‌های خالی تمام بخش‌ها',
    status: 'implemented',
    statusLabel: 'پیاده‌سازی‌شده (Implemented)',
    evidenceInCode: 'App.tsx (ty_favs_v6)، FavoritesView.tsx (پشتیبانی از تکالیف مهم)، validation.ts (تاریخ شمسی، تلگرام، قیمت مثبت و هشدارهای غیرمسدودکننده)',
    academicNote: 'تمامی هشدارهای مسدودکننده مرورگر (alert/confirm) با پنل‌های تایید و خطای درون‌برنامه‌ای فارسی جایگزین شده‌اند.',
  },
  {
    module: 'اشتراک پریمیوم (Freemium Pro)، درگاه پرداخت ریالی و همگام‌سازی ابری',
    status: 'proposed',
    statusLabel: 'پیشنهادی در مدل کسب‌وکار (Proposed)',
    evidenceInCode: 'در کد فعلی درگاه واقعی و سرور ابری پیاده‌سازی نشده است؛ تحلیل اقتصادی آن در بوم و نمودار جریان نقدینگی مستند شده است.',
    academicNote: 'جریان درآمدی اصلی ترم‌یار برای پایداری تجاری پس از سنجش تمایل به پرداخت دانشجویان.',
  },
];

const COMPETITOR_ROWS: CompetitorRow[] = [
  {
    name: 'کلاس پلاس (ClassPlus)',
    category: 'بومی (ایران)',
    targetAudience: 'دانش‌آموزان و دانشجویان ایرانی',
    courseMgmt: 'موجود (برنامه هفتگی و مدیریت ساعات دروس)',
    taskExam: 'موجود (یادآور تکالیف، پروژه‌ها و امتحانات)',
    timerPomodoro: 'تأیید نشده در صفحه رسمی بازار',
    notesResources: 'شناسایی نشده در معرفی رسمی کافه‌بازار',
    progressTracking: 'موجود به‌صورت جزئی (پیگیری انجام وظایف)',
    gamification: 'تأیید نشده',
    persianSupport: 'موجود (رابط کامل فارسی و بومی)',
    pricingModel: 'رایگان با پرداخت درون‌برنامه‌ای (جزئیات تعرفه در وب‌سایت عمومی تأیید نشد)',
    strengths: 'بومی‌سازی مناسب برای تقویم آموزشی ایران، سادگی ثبت برنامه هفتگی و یادآوری کلاس‌ها',
    weaknesses: 'عدم تمرکز بر استخراج خودکار PDF گزارش ۸۸ گلستان و نبود بانک جزوات PDF صفحه‌محور',
    overlap: 'زیاد',
    sourceLabel: 'کافه‌بازار (ir.noghteh.classplus)',
    sourceUrl: 'https://cafebazaar.ir/app/ir.noghteh.classplus',
  },
  {
    name: 'درستو (Dorosto)',
    category: 'بومی (ایران)',
    targetAudience: 'عمدتاً دانش‌آموزان و داوطلبان کنکور (کاربرد دانشگاهی جزئی)',
    courseMgmt: 'موجود به‌صورت جزئی (لیست دروس و زمان‌بندی مطالعه بدون ساختار واحد/ترم دانشگاهی)',
    taskExam: 'موجود به‌صورت جزئی (تفکیک مطالعه امتحان و تست)',
    timerPomodoro: 'موجود (تایمر و کرنومتر مطالعه اختصاصی)',
    notesResources: 'شناسایی نشده',
    progressTracking: 'موجود (نمودارهای دایره‌ای و ستونی ساعات مطالعه)',
    gamification: 'تأیید نشده',
    persianSupport: 'موجود (رابط کامل فارسی)',
    pricingModel: 'فریمیوم با خرید اشتراک درون‌برنامه‌ای در مایکت/بازار (نرخ دقیق متغیر و تأیید نشده)',
    strengths: 'تایمر دقیق مطالعه، تفکیک مطالعه و استراحت و نمودارهای گزارش‌گیری فارسی',
    weaknesses: 'طراحی کنکورمحور؛ فاقد مدیریت امتحانات ترمی، واحدهای دانشگاهی و خروجی تقویم دانشگاهی',
    overlap: 'متوسط',
    sourceLabel: 'مایکت (com.movahedi.curriculumplanning)',
    sourceUrl: 'https://myket.ir/app/com.movahedi.curriculumplanning',
  },
  {
    name: 'درس‌یار (DarsYar)',
    category: 'بومی (ایران)',
    targetAudience: 'دانش‌آموزان، داوطلبان کنکور و دانشجویان',
    courseMgmt: 'موجود (برنامه‌ریزی روزانه/هفتگی و پیشنهاد برنامه با هوش مصنوعی)',
    taskExam: 'موجود (ثبت آزمون‌ها و تکالیف)',
    timerPomodoro: 'موجود (تایمر تمرکز و تکنیک پومودورو)',
    notesResources: 'موجود به‌صورت جزئی (یادداشت‌برداری متنی نکات؛ فاقد آرشیو PDF درس‌محور)',
    progressTracking: 'موجود (نمودار مقایسه ساعات مطالعه روزانه و هفتگی)',
    gamification: 'تأیید نشده',
    persianSupport: 'موجود (رابط کامل فارسی)',
    pricingModel: 'فریمیوم؛ دانلود رایگان همراه با اشتراک درون‌برنامه‌ای (مبلغ دقیق اشتراک در جستجوی عمومی تأیید نشد)',
    strengths: 'ترکیب پومودورو، نمودار پیشرفت مطالعه و برنامه‌ریزی خودکار در محیط فارسی',
    weaknesses: 'وابستگی قابلیت‌های تحلیلی پیشرفته به اشتراک پولی و عدم یکپارچگی با سامانه گلستان دانشگاه‌ها',
    overlap: 'زیاد',
    sourceLabel: 'وب‌سایت رسمی (dy-app.ir) و مایکت',
    sourceUrl: 'https://dy-app.ir/',
  },
  {
    name: 'MyStudyLife',
    category: 'بین‌المللی',
    targetAudience: 'دانش‌آموزان و دانشجویان بین‌المللی',
    courseMgmt: 'موجود (برنامه چرخشی، هفتگی و دسته‌بندی رنگی دروس)',
    taskExam: 'موجود (شمارنده امتحانات، شماره صندلی و تکالیف)',
    timerPomodoro: 'موجود (تایمر پومودورو داخلی)',
    notesResources: 'شناسایی نشده (فاقد فضای آرشیو PDF با یادداشت صفحه‌به‌صفحه)',
    progressTracking: 'موجود (نمای پیشرفت تکالیف و برنامه مرور)',
    gamification: 'تأیید نشده',
    persianSupport: 'شناسایی نشده (فاقد بومی‌سازی رسمی فارسی و تقویم هجری شمسی)',
    pricingModel: 'فریمیوم: پایه رایگان (محدود به ۵ تکلیف فعال)؛ نسخه +MSL حدود ۶.۹۹ دلار ماهانه یا ۳۹.۹۹ دلار سالانه',
    strengths: 'همگام‌سازی ابری بین وب و موبایل، ساختار اختصاصی دانشگاهی و همگام‌سازی با تقویم گوگل در پلن پولی',
    weaknesses: 'محدودیت شدید ۵ تکلیف در نسخه رایگان، پرداخت دلاری غیرممکن برای عموم دانشجویان ایران و نبود تقویم شمسی',
    overlap: 'زیاد',
    sourceLabel: 'وب‌سایت رسمی mystudylife.com',
    sourceUrl: 'https://mystudylife.com/',
  },
  {
    name: 'Notion',
    category: 'بین‌المللی',
    targetAudience: 'دانشجویان، تیم‌ها و کاربران حرفه‌ای بهره‌وری',
    courseMgmt: 'موجود به‌صورت جزئی (نیازمند ساخت قالب دستی یا نصب تمپلیت)',
    taskExam: 'موجود به‌صورت جزئی (دیتابیس‌های سفارشی بدون تقویم شمسی)',
    timerPomodoro: 'شناسایی نشده به‌صورت بومی (نیازمند ویجت خارجی)',
    notesResources: 'موجود (یادداشت‌برداری و پایگاه دانش قدرتمند؛ آپلود فایل ۵ مگابایت در پلن رایگان عادی)',
    progressTracking: 'موجود به‌صورت جزئی (از طریق فرمول‌های دستی دیتابیس)',
    gamification: 'شناسایی نشده',
    persianSupport: 'موجود به‌صورت جزئی (پشتیبانی از تایپ فارسی بدون رابط و چیدمان کاملاً بومی RTL/شمسی)',
    pricingModel: 'فریمیوم؛ پلن Education رایگان با ایمیل دانشگاهی معتبر (معادل پلن Plus با ارزش ۱۰ دلار ماهانه)، غیر از آن رایگان با محدودیت آپلود و پولی ۱۰ دلار ماهانه',
    strengths: 'انعطاف‌پذیری بی‌نظیر در یادداشت‌برداری و مدیریت دانش برای دانشجویان آشنا به ابزار',
    weaknesses: 'منحنی یادگیری تند، نیاز به طراحی دستی ساختار ترم و دشواری استفاده با ایمیل‌های غیرمعتبر در طرح آموزشی',
    overlap: 'متوسط',
    sourceLabel: 'صفحه قیمت‌گذاری notion.com/pricing',
    sourceUrl: 'https://www.notion.com/pricing',
  },
  {
    name: 'TickTick',
    category: 'بین‌المللی',
    targetAudience: 'عموم کاربران مدیریت کار و دانشجویان',
    courseMgmt: 'شناسایی نشده به‌صورت تخصصی دانشگاهی',
    taskExam: 'موجود (مدیریت پیشرفته وظایف و یادآورها)',
    timerPomodoro: 'موجود (تایمر پومودورو و صدای پس‌زمینه)',
    notesResources: 'موجود به‌صورت جزئی (یادداشت متنی؛ فاقد کتابخانه PDF درسی)',
    progressTracking: 'موجود (ردیاب عادت‌ها و آمار تمرکز)',
    gamification: 'موجود به‌صورت جزئی (امتیاز بهره‌وری)',
    persianSupport: 'موجود به‌صورت جزئی (چالش‌های شناخته‌شده RTL و ترجمه ناقص فارسی)',
    pricingModel: 'فریمیوم؛ پایه رایگان (محدود به ۹ لیست) و نسخه پریمیوم ۴۹.۹۹ دلار سالانه',
    strengths: 'سرعت بالا، پومودوروی یکپارچه با لیست وظایف و همگام‌سازی روان',
    weaknesses: 'عدم درک مفهوم واحد درسی، نمره سلامت ترم و گزارش ۸۸ گلستان؛ چالش RTL و پرداخت ارزی',
    overlap: 'متوسط',
    sourceLabel: 'وب‌سایت رسمی ticktick.com',
    sourceUrl: 'https://ticktick.com/',
  },
  {
    name: 'Forest',
    category: 'بین‌المللی',
    targetAudience: 'دانشجویان، دانش‌آموزان و علاقه‌مندان به سم‌زدایی دیجیتال',
    courseMgmt: 'شناسایی نشده',
    taskExam: 'شناسایی نشده',
    timerPomodoro: 'موجود (تایمر تمرکز از ۱۰ تا ۱۲۰ دقیقه با جریمه خروج از اپ)',
    notesResources: 'شناسایی نشده',
    progressTracking: 'موجود (جنگل آماری ساعات تمرکز روزانه، هفتگی و ماهانه)',
    gamification: 'موجود (کاشت درخت مجازی، سکه و کاشت درخت واقعی از طریق شرکا)',
    persianSupport: 'تأیید نشده به‌صورت بومی کامل',
    pricingModel: 'اپ موبایل با پرداخت تک‌باره حدود ۳.۹۹ دلار (نسخه Pro/Plus) به همراه خرید درون‌برنامه‌ای/اشتراک در برخی پلتفرم‌ها',
    strengths: 'قوی‌ترین انگیزه روان‌شناختی و گیمیفیکیشن برای دوری از گوشی حین مطالعه',
    weaknesses: 'ابزار تک‌کارکرده؛ فاقد برنامه هفتگی، لیست تکالیف، امتحانات و بانک منابع درسی',
    overlap: 'کم تا متوسط',
    sourceLabel: 'وب‌سایت رسمی forestapp.cc',
    sourceUrl: 'https://www.forestapp.cc/',
  },
  {
    name: 'Google Calendar',
    category: 'بین‌المللی',
    targetAudience: 'عموم کاربران شخصی، دانشگاهی و سازمانی',
    courseMgmt: 'موجود به‌صورت جزئی (رویدادهای تکرارشونده هفتگی بدون اطلاعات واحد/استاد)',
    taskExam: 'موجود به‌صورت جزئی (درج رویداد امتحان و ادغام ساده با Google Tasks)',
    timerPomodoro: 'شناسایی نشده',
    notesResources: 'شناسایی نشده',
    progressTracking: 'شناسایی نشده',
    gamification: 'شناسایی نشده',
    persianSupport: 'موجود به‌صورت جزئی (رابط فارسی دارد اما ساختار ترمی دانشگاهی و جایگذاری خودکار گلستان ندارد)',
    pricingModel: 'رایگان برای حساب‌های شخصی Gmail؛ نسخه‌های سازمانی Google Workspace از حدود ۷ دلار به ازای کاربر در ماه',
    strengths: 'اعتماد بالا، همگام‌سازی فوری روی تمام دستگاه‌ها و دریافت مستقیم فایل .ics از ترمیار',
    weaknesses: 'فقدان تفکیک دروس، نمره سلامت ترم، پومودورو و مخزن جزوات؛ رقیب مکملی که ترمیار به آن متصل می‌شود',
    overlap: 'کم تا متوسط',
    sourceLabel: 'تقویم گوگل calendar.google.com',
    sourceUrl: 'https://calendar.google.com/',
  },
  {
    name: 'ابزارهای جایگزین سنتی (دفتر کاغذی، اکسل، تلگرام/ایتا و پرتال گلستان)',
    category: 'جایگزین سنتی',
    targetAudience: 'اکثریت دانشجویان ایرانی به‌عنوان عادت روزمره فعلی',
    courseMgmt: 'پراکنده (ثبت دستی در کاغذ یا مشاهده ساکن جدول در گلستان)',
    taskExam: 'دستی و بدون هشدار هوشمند خودکار',
    timerPomodoro: 'شناسایی نشده (نیاز به کرنومتر یا اپ جداگانه)',
    notesResources: 'پراکنده در کانال‌های تلگرام/ایتا با خطر گم‌شدن فایل‌ها',
    progressTracking: 'شناسایی نشده',
    gamification: 'شناسایی نشده',
    persianSupport: 'بومی و طبیعی برای کاربر ایرانی',
    pricingModel: 'رایگان (یا هزینه اندک خرید دفترچه کاغذی)',
    strengths: 'بدون منحنی یادگیری، هزینه صفر و عادت رفتاری ریشه‌دار',
    weaknesses: 'تکه‌تکه‌شدن شدید زیست تحصیلی، گم‌شدن جزوات و تکالیف در پیام‌رسان‌ها و نبود دید یکپارچه از سلامت ترم',
    overlap: 'زیاد',
    sourceLabel: 'مشاهده رفتاری زیست دانشجویی ایران (بدون URL اختصاصی)',
  },
];

const StatusBadge: React.FC<{ status: FeatureAuditRow['status']; label: string }> = ({ status, label }) => {
  const styles =
    status === 'implemented'
      ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30'
      : status === 'simulated'
      ? 'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-500/30'
      : 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30';

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${styles}`}>
      {label}
    </span>
  );
};

export const BusinessDossierPhase2: React.FC = () => {
  return (
    <div className="space-y-12 sm:space-y-16 pt-8 border-t-2 border-indigo-200 dark:border-indigo-500/30">
      {/* ========================================================= */}
      {/* PHASE 2 ACADEMIC BANNER + FEATURE REALITY AUDIT */}
      {/* ========================================================= */}
      <section id="p2-audit" className="scroll-mt-28 space-y-6">
        <div className="rounded-2xl sm:rounded-3xl p-5 sm:p-8 bg-white dark:bg-gradient-to-br dark:from-slate-900/90 dark:via-[#0E1528]/90 dark:to-slate-900/90 border border-indigo-200 dark:border-indigo-500/30 shadow-md dark:shadow-xl space-y-4 print:border-slate-300 print:bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>فاز دوم پرونده تحلیلی کسب‌وکار (Phase 2 Academic Business Analysis)</span>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              دانشجو: امیر محمد اکبری • دانشگاه یزد • مدل کسب‌وکار: فریمیوم (Freemium)
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 dark:text-white leading-snug print:text-black">
            تحلیل ارزش پیشنهادی، اقتصاد ارزش، واسطه‌گری دیجیتال، بوم کسب‌وکار، معماری فریمیوم و ارزیابی رقبا
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-7 max-w-4xl print:text-slate-700">
            در ادامه بخش‌های ده‌گانه فاز نخست (که به‌طور کامل حفظ شده‌اند)، فاز دوم این گزارش با رویکردی تحلیلی، مستند به کدبیس واقعی نرم‌افزار و منطبق بر واقعیت‌های بازار آموزش عالی ایران، بر شش محور راهبردی تمرکز می‌کند: تدوین ارزش پیشنهادی، تفکیک ارزش مصرفی و مبادله‌ای، واسطه‌گری دیجیتال، بوم مدل کسب‌وکار منسجم، معماری درآمدی فریمیوم (Freemium) و ماتریس مقایسه رقبا.
          </p>

          <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 leading-6">
            <Info className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-1" />
            <div>
              <strong className="text-slate-900 dark:text-white">هم‌سازی راهبردی میان فاز اول و فاز دوم:</strong>{' '}
              مدل اصلی کسب‌وکار <strong>ترم‌یار (TermYar)</strong> به‌عنوان یک <strong>پلتفرم یکپارچه مدیریت ترم و بهره‌وری تحصیلی با مدل درآمدی فریمیوم (Freemium)</strong> تثبیت شده است. هم‌زمان، ماژول <strong>«بازارچه خوابگاهی و دیوار نیازمندی‌ها»</strong> که در فاز اول معرفی شده بود، به‌عنوان یک <strong>امکان مکمل درون‌دانشگاهی (Complementary Campus Service)</strong> در کد حفظ و به مسیر صدور پیش‌فاکتور ساختاریافته و کارمزد قابل‌تنظیم شبیه‌سازی‌شده ارتقا یافته است تا میان هر دو فاز انسجام کامل برقرار شود.
            </div>
          </div>
        </div>

        {/* Reality Audit Table */}
        <div className="rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden print:border-slate-300">
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                ممیزی صداقت فنی: تفکیک قابلیت‌های پیاده‌سازی‌شده، شبیه‌سازی‌شده و پیشنهادی در کدبیس فعلی
              </h3>
            </div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              بررسی‌شده بر مبنای سورس‌کد مخزن پروژه در تاریخ ۳۰ آبان ۱۴۰۵
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
                  <th className="p-3.5 font-bold text-slate-900 dark:text-white min-w-[200px]">ماژول / قابلیت</th>
                  <th className="p-3.5 font-bold text-slate-900 dark:text-white min-w-[165px]">وضعیت واقعی</th>
                  <th className="p-3.5 font-bold text-slate-900 dark:text-white min-w-[220px]">شواهد فنی در پروژه</th>
                  <th className="p-3.5 font-bold text-slate-900 dark:text-white min-w-[220px]">ملاحظه تحلیلی</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {FEATURE_AUDIT_ROWS.map((row) => (
                  <tr key={row.module} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                    <td className="p-3.5 font-bold text-slate-900 dark:text-white leading-5">{row.module}</td>
                    <td className="p-3.5">
                      <StatusBadge status={row.status} label={row.statusLabel} />
                    </td>
                    <td className="p-3.5 leading-6 text-slate-600 dark:text-slate-300">{row.evidenceInCode}</td>
                    <td className="p-3.5 leading-6 text-slate-600 dark:text-slate-400">{row.academicNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* PHASE 2 - SECTION 1: تدوین ارزش پیشنهادی */}
      {/* ========================================================= */}
      <section id="p2-value-prop" className="scroll-mt-28 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3.5 gap-2">
          <div>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">فاز دوم • بخش ۱</span>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 dark:text-white print:text-black">
              تدوین ارزش پیشنهادی (Value Proposition Formulation)
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            مبتنی بر چارچوب Value Proposition Canvas و جایگاه‌یابی جفری مور
          </span>
        </div>

        {/* 4 Core Pillars of Value Proposition */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2.5">
            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Target className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span>۱. مشتری هدف (Target Customer Profile)</span>
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-6">
              مخاطب محوری ترم‌یار، <strong>دانشجویان مقاطع کارشناسی، کارشناسی‌ارشد و دکتری در دانشگاه‌های ایران</strong> (دولتی، آزاد، پیام‌نور و غیرانتفاعی) هستند که در اکوسیستم آموزشی بومی با پرتال‌هایی نظیر گلستان یا سما کار می‌کنند. این بخش شامل ویژگی‌های زیر است:
            </p>
            <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-disc list-inside leading-6">
              <li><strong>الگوی رفتاری:</strong> مدیریت هم‌زمان ۵ تا ۸ درس ترمی، تمرین‌های هفتگی، پروژه‌ها و بازه فشرده امتحانات میان‌ترم و پایان‌ترم.</li>
              <li><strong>ویژگی دیجیتال:</strong> استفاده ترکیبی از موبایل و لپ‌تاپ، وابستگی زیاد به فایل‌های PDF اسلاید و جزوات، و حساسیت بالا به زبان فارسی و تقویم هجری شمسی.</li>
              <li><strong>بخش آغازین متمرکز (Early Adopters):</strong> دانشجویان کارشناسی رشته‌های مهندسی و علوم پایه (مانند جامعه دانشگاه یزد) که بیشترین تراکم تمرین و آزمایشگاه را دارند.</li>
            </ul>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2.5">
            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
              <span>۲. مسئله مشتری و درد پراکندگی (Fragmentation Pain)</span>
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-6">
              مسئله اصلی دانشجوی ایرانی «کمبود ابزار» نیست، بلکه <strong>گسستگی شدید میان مراحل برنامه‌ریزی، اجرا و پایش پیشرفت</strong> در ابزارهای ناهمگون است:
            </p>
            <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-disc list-inside leading-6">
              <li>سامانه‌های اداری (گلستان/سما) صرفاً جدول ساکن انتخاب واحد را به‌صورت فایل PDF گزارش ۸۸ ارائه می‌دهند و ابزار مدیریت روزانه ندارند.</li>
              <li>تکالیف، منابع درسی و فایل‌های PDF در گروه‌های پرحجم تلگرام و ایتا گم می‌شوند و یادداشت‌های شخصی به هر درس متصل نیستند.</li>
              <li>ابزارهای جهانی بهره‌وری (Notion، MyStudyLife، TickTick) فاقد درک از ترم‌بندی ایران، تقویم شمسی و ساختار فایل‌های گلستان بوده و هزینه دلاری دارند.</li>
            </ul>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2.5">
            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>۳. راه‌حل پیشنهادی و نگاشت به قابلیت‌های واقعی</span>
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-6">
              ترم‌یار چرخه کامل یک نیم‌سال تحصیلی را در یک محیط وب یکپارچه متصل می‌کند؛ به‌گونه‌ای که قابلیت‌های زیر <strong>هم‌اکنون در نسخه فعلی پیاده‌سازی شده‌اند</strong>:
            </p>
            <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-disc list-inside leading-6">
              <li><strong>کاهش اصطکاک شروع ترم:</strong> استخراج خودکار فایل PDF گزارش ۸۸ گلستان و OCR تصویر برنامه، به‌همراه خروجی تصویر PNG برنامه هفتگی.</li>
              <li><strong>اجرای متمرکز تکالیف و مطالعه:</strong> مدیریت یکپارچه تکالیف و امتحانات با خروجی استاندارد <code>.ics</code> برای Google Calendar و تایمر پومودوروی متصل به هر درس.</li>
              <li><strong>حفظ دانش و پایش سلامت ترم:</strong> آرشیو آفلاین جزوات PDF با یادداشت‌گذاری صفحه‌محور (IndexedDB) و محاسبه‌گر قطعی نمره سلامت ترم.</li>
            </ul>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2.5">
            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
              <span>۴. مزیت متمایزکننده (Differentiating Advantage)</span>
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-6">
              تمایز پایدار ترم‌یار از تجمیع سه عامل حاصل می‌شود که رقبای عمومی خارجی و تایمرهای تک‌منظوره داخلی به‌صورت هم‌زمان فاقد آن هستند:
            </p>
            <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-disc list-inside leading-6">
              <li><strong>بومی‌سازی ساختاری عمیق (Deep Academic Localization):</strong> تطبیق دقیق با گزارش ۸۸ گلستان، واحدهای درسی، تقویم شمسی و ادبیات دانشجویی ایران.</li>
              <li><strong>بوم یکپارچه «برنامه‌ریزی + اجرا + تحلیل»:</strong> پیوند مستقیم میان برنامه هفتگی، تایمر مطالعه، کتابخانه PDF و شاخص سلامت ترم بدون نیاز به جابه‌جایی میان ۴ اپلیکیشن.</li>
              <li><strong>شروع فوری بدون قفل ثبت‌نام (Zero-Friction Onboarding):</strong> اجرای بدون نیاز به ساخت حساب یا پرداخت اولیه با تکیه بر حافظه مرورگر کاربر.</li>
            </ul>
          </div>
        </div>

        {/* Value Proposition Canvas Table */}
        <div className="rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              بوم ارزش پیشنهادی (Value Proposition Canvas — Strategyzer) برای ترم‌یار
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-slate-200 dark:divide-slate-800 text-xs">
            <div className="p-4 sm:p-5 space-y-3">
              <div className="font-extrabold text-indigo-700 dark:text-indigo-300 text-sm">
                الف) نقشه ارزش (Value Map) — آن‌چه ترم‌یار ارائه می‌دهد
              </div>
              <div className="space-y-2.5 leading-6 text-slate-700 dark:text-slate-300">
                <div>
                  <strong className="text-slate-900 dark:text-white">محصولات و خدمات (Products & Services):</strong> داشبورد ترمی، واردساز PDF/OCR گلستان، جدول برنامه هفتگی، مدیریت تکالیف و امتحانات (.ics)، تایمر پومودورو، آرشیو PDF و نمره سلامت ترم.
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white">مسکن‌های درد (Pain Relievers):</strong> حذف تایپ دستی برنامه از گلستان، جلوگیری از تداخل و فراموشی امتحانات، پایان گم‌شدن جزوات در چت‌های متفرقه، و نمایش مرتب ساعات کلاسی از صبح به عصر.
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white">آفریننده‌های دستاورد (Gain Creators):</strong> دید کمی بر وضعیت سلامت ترم، تداوم مطالعه هفتگی، اشتراک‌گذاری سریع تصویر برنامه هفتگی (PNG) و تمرکز بدون حواس‌پرتی.
                </div>
              </div>
            </div>
            <div className="p-4 sm:p-5 space-y-3">
              <div className="font-extrabold text-emerald-700 dark:text-emerald-300 text-sm">
                ب) پروفایل مشتری (Customer Profile) — زیست واقعی دانشجوی ایرانی
              </div>
              <div className="space-y-2.5 leading-6 text-slate-700 dark:text-slate-300">
                <div>
                  <strong className="text-slate-900 dark:text-white">کارهای مشتری (Customer Jobs):</strong> تنظیم برنامه هفتگی ابتدای ترم، ثبت و تحویل به‌موقع تمرین‌ها، مطالعه مستمر دروس تخصصی و آمادگی برای فرجه‌ها و امتحانات پایانی.
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white">دردها (Pains):</strong> پراکندگی ابزارها، ورود خسته‌کننده داده‌های درسی، عدم پشتیبانی ابزارهای خارجی از فارسی و تقویم شمسی، ناتوانی مالی یا بانکی در پرداخت دلاری و اضطراب عقب‌افتادن از برنامه.
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white">دستاوردهای مطلوب (Gains):</strong> تسلط ذهنی بر برنامه کل ترم، دسترسی یک‌کلیکی به اسلاید و یادداشت هر درس، پیشگیری از افت معدل و آرامش در هفته‌های منتهی به امتحانات.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Geoffrey Moore Positioning + Concluding Statement */}
        <div className="p-4 sm:p-6 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-500/30 space-y-3">
          <div className="text-xs font-extrabold text-indigo-700 dark:text-indigo-300">
            بیانیه جمع‌بندی ارزش پیشنهادی (بر پایه الگوی جایگاه‌یابی جفری مور)
          </div>
          <blockquote className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-7 font-medium border-r-4 border-indigo-600 dark:border-indigo-400 pr-3.5">
            «برای <strong>دانشجویان دانشگاه‌های ایران</strong> که از پراکندگی برنامه کلاسی، فراموشی ددلاین تکالیف و امتحانات و گم‌شدن منابع درسی میان پرتال‌های اداری، پیام‌رسان‌ها و ابزارهای انگلیسی‌زبان رنج می‌برند، <strong>ترم‌یار (TermYar)</strong> یک پلتفرم یکپارچه مدیریت نیم‌سال تحصیلی است که برخلاف پلنرهای عمومی خارجی و تایمرهای تک‌کاره داخلی، از لحظه استخراج برنامه از فایل گزارش ۸۸ گلستان تا زمان‌بندی مطالعه، آرشیو جزوات PDF و پایش سلامت ترم را در یک محیط فارسی، بومی و فریمیوم به هم متصل می‌کند.»
          </blockquote>
        </div>
      </section>

      {/* ========================================================= */}
      {/* PHASE 2 - SECTION 2: تحلیل ارزش مصرفی و ارزش مبادله‌ای */}
      {/* ========================================================= */}
      <section id="p2-use-exchange" className="scroll-mt-28 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3.5 gap-2">
          <div>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">فاز دوم • بخش ۲</span>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 dark:text-white print:text-black">
              تحلیل ارزش مصرفی (Use Value) و ارزش مبادله‌ای (Exchange Value)
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            تحلیل مطلوبیت کارکردی در برابر منطق پرداخت در مدل فریمیوم
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Use Value */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-bold text-sm sm:text-base text-indigo-700 dark:text-indigo-300 flex items-center gap-2">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>الف) ارزش مصرفی (Use Value) — مطلوبیت مستقیم تحصیلی</span>
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                کاربرد روزانه
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-6">
              ارزش مصرفی بیانگر سودمندی واقعی پلتفرم در زیست روزمره دانشجوست که مستقیماً از استفاده منظم (حتی در پلن رایگان) به دست می‌آید:
            </p>
            <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300 leading-6">
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <strong>۱. کاهش بار شناختی (Cognitive Load Reduction):</strong> تجمیع برنامه هفتگی، تکالیف و ساعت کلاس‌ها در یک صفحه، ذهن دانشجو را از به‌خاطرسپاری مکان کلاس‌ها و ضرب‌الاجل‌های پراکنده آزاد می‌کند.
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <strong>۲. کاهش فراموشی تکالیف و امتحانات:</strong> شمارنده روزشمار امتحانات و انتقال یک‌کلیکی به Google Calendar (<code>.ics</code>) احتمال جا ماندن از کوئیز یا مهلت تحویل تمرین را کاهش می‌دهد.
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <strong>۳. تداوم مطالعه و شفافیت پیشرفت (Consistency & Visibility):</strong> تایمر پومودوروی متصل به دروس، فعالیت مطالعه هفتگی و شاخص سلامت ترم، تصویر ملموسی از عملکرد واقعی دانشجو در طول ترم ارائه می‌دهند.
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <strong>۴. کاهش پراکندگی و دسترسی سریع به منابع:</strong> نگهداری جزوات PDF و یادداشت‌های صفحه‌به‌صفحه در کنار هر درس، جستجوهای وقت‌گیر در کانال‌های پیام‌رسان را حذف می‌کند.
              </div>
            </div>
          </div>

          {/* Exchange Value */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-bold text-sm sm:text-base text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                <Scale className="w-4 h-4 shrink-0" />
                <span>ب) ارزش مبادله‌ای (Exchange Value) — منطق پرداخت در فریمیوم</span>
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                تبدیل مالی پیشنهادی
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-6">
              در محصولات نرم‌افزاری دانشجویی، داشتن ارزش مصرفی بالا به‌تنهایی به ارزش مبادله‌ای (پرداخت پول) منجر نمی‌شود؛ زیرا جایگزین‌های رایگان فراوان‌اند. از این رو مرز میان ارزش رایگان و ارزش قابل مبادله باید واقع‌بینانه تعریف شود:
            </p>
            <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300 leading-6">
              <div className="p-2.5 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/60">
                <strong>آن‌چه باید رایگان بماند (برای جذب و نگهداشت):</strong> برنامه هفتگی، استخراج اولیه PDF گزارش ۸۸، خروجی تصویر PNG و فایل <code>.ics</code>، تایمر پومودوروی پایه، مدیریت تکالیف و نمره سلامت ترم تک‌دستگاهی (ذخیره محلی).
              </div>
              <div className="p-2.5 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800/60">
                <strong>دلایل واقعی تمایل به پرداخت (Proposed Premium Triggers):</strong> همگام‌سازی ابری امن بین گوشی و لپ‌تاپ (برای جلوگیری از پاک شدن داده‌های مرورگر)، آرشیو ابری نامحدود جزوات و یادداشت‌ها در چند ترم پیاپی، گزارش‌های تحلیلی مقایسه چندترمی و یادآوری‌های پیامکی/تلگرامی خودکار فرجه‌ها.
              </div>
              <div className="p-2.5 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/60">
                <strong>عوامل بازدارنده پرداخت در بازار ایران (Barriers to Payment):</strong> حساسیت بسیار بالای قیمتی دانشجویان، دسترسی رایگان به گوگل کلندر و اکسل، خستگی از اشتراک‌های ماهانه، ترس از قطع شدن سرویس پس از پرداخت و بی‌اعتمادی به پرداخت تکرارشونده بدون اثبات ارزش ملموس در هفته‌های نخست.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* PHASE 2 - SECTION 3: تحلیل واسطه‌گری دیجیتال */}
      {/* ========================================================= */}
      <section id="p2-intermediation" className="scroll-mt-28 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3.5 gap-2">
          <div>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">فاز دوم • بخش ۳</span>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 dark:text-white print:text-black">
              تحلیل واسطه‌گری دیجیتال (Digital Intermediation Analysis)
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            چهار نقش واسطه‌گری، ارزش‌آفرینی در برابر دلالی و جلوگیری از دور زدن پلتفرم
          </span>
        </div>

        {/* 4 Roles of Digital Intermediation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Network className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span>۱. کاهش تعاملات پراکنده (Reduction of Interactions)</span>
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-6">
              در نبود ترم‌یار، دانشجو ناگزیر است میان سامانه گلستان (دریافت برنامه)، کانال تلگرام کلاس (یافتن فایل و تاریخ تمرین)، اپلیکیشن تقویم، PDFخوان و کرنومتر جابه‌جا شود. ترم‌یار با ایفای نقش <strong>لایه واسط هماهنگ‌کننده اطلاعات تحصیلی</strong>، تعداد نقاط تماس و تعاملات جستجو، تبدیل فرمت و یادآوری را به یک رابط واحد تقلیل می‌دهد.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>۲. مقیاس‌پذیری (Scalability)</span>
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-6">
              بخش عمده پردازش‌های کنونی (تجزیه PDF گزارش ۸۸، ذخیره جزوات در IndexedDB و محاسبه سلامت ترم) روی دستگاه کاربر اجرا می‌شوند. این معماری باعث می‌شود هزینه حاشیه‌ای افزوده شدن هر دانشجوی جدید در لایه رایگان نزدیک به صفر باشد و امکان گسترش الگو از دانشگاه یزد به سایر دانشگاه‌های کشور با سرعت بالا فراهم شود.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
              <span>۳. تخصصی‌شدن (Specialization)</span>
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-6">
              برخلاف ابزارهای عمومی مدیریت پروژه یا تقویم‌های همگانی، ترم‌یار واسطه‌ای تخصصی برای منطق آموزش عالی ایران است: مفهوم واحد درسی، نیم‌سال شمسی، فرجه امتحان، خروجی گزارش ۸۸ گلستان و پیوند ساعت مطالعه به دروس خاص، تخصصی‌شدن کارکردی پلتفرم را شکل می‌دهند.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>۴. کاهش ریسک تحصیلی (Risk Reduction)</span>
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-6">
              ترم‌یار ریسک‌های ملموس دوره تحصیل را کاهش می‌دهد: ریسک <strong>فراموشی تکلیف</strong> با رتبه‌بندی اولویت، ریسک <strong>از دست دادن ددلاین امتحان</strong> با شمارش معکوس و خروجی <code>.ics</code>، ریسک <strong>گم‌شدن منابع درسی</strong> با دسته‌بندی درس‌محور در Vault، ریسک <strong>برنامه‌ریزی ضعیف</strong> با نمایش ساعات مطالعه واقعی و ریسک <strong>بی‌اطلاعی از وضعیت پیشرفت</strong> با نمره سلامت ترم.
            </p>
          </div>
        </div>

        {/* Value-creating vs Unproductive Broker + Bypass Prevention */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
              واسطه ارزش‌آفرین (Value-Creating Intermediary) در برابر دلال غیرمولد (Unproductive Broker)
            </h3>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                    <th className="p-2.5 font-bold text-slate-900 dark:text-white">شاخص</th>
                    <th className="p-2.5 font-bold text-rose-700 dark:text-rose-400">دلال غیرمولد</th>
                    <th className="p-2.5 font-bold text-emerald-700 dark:text-emerald-400">جایگاه ترم‌یار (ارزش‌آفرین)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  <tr>
                    <td className="p-2.5 font-bold">ماهیت مداخله</td>
                    <td className="p-2.5">ایجاد اصطکاک یا انحصار دسترسی به داده عمومی</td>
                    <td className="p-2.5">تبدیل داده خام (PDF گلستان و فایل‌ها) به ساختار قابل اجرا</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">جریان داده</td>
                    <td className="p-2.5">محدودسازی خروجی و گروگان‌گیری اطلاعات کاربر</td>
                    <td className="p-2.5">امکان خروجی آزاد PNG و <code>.ics</code> بدون قفل اجباری</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">توجیه درآمدی</td>
                    <td className="p-2.5">اخذ هزینه بدون تولید بهره‌وری جدید</td>
                    <td className="p-2.5">کسب درآمد صرفاً در ازای ارزش افزوده ابری و تحلیلی پیشنهادی</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
              جلوگیری ارگانیک از دور زدن پلتفرم (Preventing Platform Bypass)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-6">
              خطر کلاسیک برای یک ابزار برنامه‌ریزی آن است که دانشجو فقط در هفته اول ترم برنامه خود را استخراج کند (دانلود PNG یا <code>.ics</code>) و سپس پلتفرم را کنار بگذارد. ترم‌یار به‌جای ایجاد محدودیت مصنوعی و آزاردهنده، از طریق <strong>ارزش تجمعی گردش کار (Workflow Accumulation)</strong> ماندگاری ارگانیک ایجاد می‌کند:
            </p>
            <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-1.5 list-disc list-inside leading-6">
              <li><strong>سوابق مستمر تحصیلی و تاریخچه مطالعه:</strong> انباشت ساعات مطالعه، پومودوروها و پیشرفت درسی هر درس در طول ۱۶ هفته ترم.</li>
              <li><strong>پیوند متقابل ماژول‌ها (Cross-Feature Integration):</strong> اتصال مستقیم هر جلسه تایمر، فایل PDF، یادداشت صفحه و تکلیف به نام و کد همان درس.</li>
              <li><strong>داشبورد و تحلیل‌های شخصی‌سازی‌شده:</strong> نمره سلامت ترم به‌صورت پویا از تعامل روزانه تغذیه می‌شود و با خروج از سامانه بی‌معنا می‌گردد.</li>
              <li><strong>قفل اطلاعات تماس پیش از ثبت درخواست در بازارچه مکمل:</strong> در ماژول بازارچه خوابگاهی، آیدی تلگرام و شماره تماس فروشنده تا پیش از ثبت رسمی درخواست رزرو و صدور پیش‌فاکتور پنهان می‌ماند تا تبادلات از بستر پلتفرم خارج نشوند.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* PHASE 2 - SECTION 4: بوم تعاملی مدل کسب‌وکار فاز ۲ */}
      {/* ========================================================= */}
      <section id="p2-bmc" className="scroll-mt-28 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3.5 gap-2">
          <div>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">فاز دوم • بخش ۴</span>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 dark:text-white print:text-black">
              بوم تعاملی مدل کسب‌وکار فاز دوم (Business Model Canvas — 9 Components)
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            منطبق با مدل اصلی فریمیوم و سرویس مکمل بازارچه خوابگاهی
          </span>
        </div>

        <InteractiveBusinessModelCanvasPhase2 />
      </section>

      {/* ========================================================= */}
      {/* PHASE 2 - SECTION 5: معماری درآمدی فریمیوم */}
      {/* ========================================================= */}
      <section id="p2-revenue" className="scroll-mt-28 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3.5 gap-2">
          <div>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">فاز دوم • بخش ۵</span>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 dark:text-white print:text-black">
              معماری درآمدی فریمیوم (Revenue Architecture — Freemium)
            </h2>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30 font-bold">
            مدل پیشنهادی کسب‌وکار (درگاه پرداخت در نسخه فعلی فعال نیست)
          </span>
        </div>

        {/* Free vs Proposed Premium Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                ۱. پلن رایگان (Free Plan) — موتور جذب و ارزش پایه واقعی
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                فعال در نسخه فعلی
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-6">
              پلن رایگان نباید «ناکارآمد» یا آزاردهنده طراحی شود؛ دانشجو باید بتواند یک ترم کامل را با کیفیت بالا مدیریت کند تا عادت روزانه شکل بگیرد:
            </p>
            <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-1.5 list-disc list-inside leading-6">
              <li>واردسازی برنامه از فایل PDF گزارش ۸۸ گلستان و OCR تصویر.</li>
              <li>برنامه هفتگی مرتب‌شده زمانی همراه با خروجی عکس PNG و خروجی <code>.ics</code> تقویم گوگل.</li>
              <li>ثبت دروس، مدیریت تکالیف و امتحانات ترم جاری و محاسبه نمره سلامت ترم.</li>
              <li>اتاق تمرکز با تایمر پومودورو و ثبت آمار مطالعه در مرورگر جاری.</li>
              <li>آرشیو جزوات PDF و یادداشت‌گذاری صفحه‌به‌صفحه در حافظه محلی مرورگر (<code>IndexedDB</code>).</li>
            </ul>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/25 border border-indigo-200 dark:border-indigo-500/30 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-bold text-sm sm:text-base text-indigo-950 dark:text-white">
                ۲. پلن پریمیوم / ویژه (Proposed Premium Plan)
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-500/30 text-indigo-800 dark:text-indigo-200">
                پیشنهادی (Proposed)
              </span>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-6">
              قابلیت‌های غیررایگان بر روی <strong>«تداوم بین دستگاه‌ها، مقیاس‌پذیری ذخیره‌سازی ابری و خودکارسازی یادآوری‌ها»</strong> متمرکز می‌شوند تا بدون ضربه به کارکرد پایه، ارزش اضافی ایجاد کنند:
            </p>
            <ul className="text-xs text-slate-700 dark:text-slate-200 space-y-1.5 list-disc list-inside leading-6">
              <li><strong>همگام‌سازی ابری بین دستگاه‌ها (Cloud Sync):</strong> اتصال بی‌درنگ برنامه، تکالیف و لاگ مطالعه میان موبایل و لپ‌تاپ با پشتیبان‌گیری خودکار.</li>
              <li><strong>آرشیو ابری چندترمی نامحدود:</strong> نگهداری و جستجوی متمرکز جزوات و یادداشت‌های ترم‌های پیشین بدون نگرانی از پاک شدن کش مرورگر.</li>
              <li><strong>تحلیلگر پیشرفته روند مطالعه و مقایسه چندترمی:</strong> گزارش‌های دقیق ساعت مطالعه به ازای هر درس، پیش‌بینی فشار هفته‌های امتحان و خروجی تحلیلی PDF.</li>
              <li><strong>اعلان‌های هوشمند پیامکی/تلگرامی:</strong> ارسال هشدار خودکار ۲۴ ساعت و ۲ ساعت پیش از ددلاین‌های بحرانی و امتحانات.</li>
              <li><strong>پشتیبانی از تبدیل پیشرفته فایل‌های تصویری/دستی و واردسازی گروهی کلاس:</strong> اشتراک‌گذاری یک‌کلیکی برنامه تنظیم‌شده با هم‌کلاسی‌ها.</li>
            </ul>
          </div>
        </div>

        {/* Funnel & Iranian Market Fit & Pricing Research Methodology */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2.5">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span>۳. سازوکار دوره اشتراک و قیف تبدیل</span>
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-6">
              به‌دلیل ماهیت فصلی آموزش عالی، <strong>«پاس ترمی / فصلی» (پوشش کامل یک نیم‌سال ۴ تا ۵ ماهه)</strong> در کنار پلن ماهانه و سالانه بیشترین تطابق را با ذهنیت دانشجوی ایرانی دارد؛ زیرا از خستگی اشتراک ماهانه جلوگیری کرده و پرداخت را به آغاز هر ترم گره می‌زند.
            </p>
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400 leading-5">
              <strong>قیف تبدیل اخلاقی:</strong> جذب با گزارش ۸۸ ← استفاده رایگان روزانه ← احساس نیاز به همگام‌سازی موبایل/لپ‌تاپ یا آرشیو ابری شب امتحان ← تبدیل به پلن ترمی بدون تحمیل محدودیت آزاردهنده به کاربران رایگان.
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2.5">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>۴. انطباق با واقعیت بازار ایران</span>
            </h4>
            <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-1.5 list-disc list-inside leading-6">
              <li><strong>حساسیت قیمتی و قدرت خرید:</strong> قیمت اشتراک دانشجویی باید در سطح هزینه یک نوشیدنی یا چاپ یک جزوه در ترم باشد، نه هم‌ردیف ابزارهای دلاری.</li>
              <li><strong>رفتار فصلی اوج:</strong> تقاضا در دو موج «حذف‌واضافه» و «بازه فرجه/امتحانات» اوج می‌گیرد و در تابستان کاهش می‌یابد.</li>
              <li><strong>خستگی اشتراک و اعتماد پرداخت:</strong> پرهیز از تمدید خودکار بدون اطلاع قبلی و استفاده از درگاه پرداخت ریالی معتبر (شاپرک/زرین‌پال) با بازگشت وجه شفاف.</li>
            </ul>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2.5">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Compass className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>۵. متدولوژی پژوهش قیمت‌گذاری (بدون عددسازی)</span>
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-6">
              به‌منظور پرهیز از پیش‌بینی‌های مالی غیرمستند یا تعیین قیمت سلیقه‌ای، در این فاز به‌جای ارائه عدد قطعی، <strong>پروتکل سنجش تمایل به پرداخت</strong> پیشنهاد می‌شود:
            </p>
            <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-1.5 list-disc list-inside leading-6">
              <li><strong>تست Van Westendorp:</strong> پرسش ۴ سطح قیمتی (بسیار ارزان، ارزان، گران، بسیار گران) در نظرسنجی دانشجویان دانشگاه یزد برای یافتن بازه پذیرفتنی ترمی.</li>
              <li><strong>آزمون Gabor-Granger و تست دکمه فیک (Fake Door Test):</strong> سنجش نرخ کلیک واقعی روی ارتقا به همگام‌سازی ابری پیش از سرمایه‌گذاری زیرساختی.</li>
              <li><strong>جریان مکمل بازارچه خوابگاهی (شبیه‌سازی):</strong> در کنار اشتراک Pro، ماژول بازارچه با نرخ کارمزد قابل‌تنظیم (پیش‌فرض ۵٪ از مبلغ پایه معامله و معافیت ودیعه امانی) به‌صورت شبیه‌سازی دانشگاهی در سامانه پیاده‌سازی شده است.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* PHASE 2 - SECTION 6: سناریوهای تکمیلی فاز ۲ و پیوند با فاز ۱ */}
      {/* ========================================================= */}
      <section id="p2-scenarios" className="scroll-mt-28 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3.5 gap-2">
          <div>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">فاز دوم • بخش ۶</span>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 dark:text-white print:text-black">
              سناریوهای عملیاتی تکمیلی فاز دوم (ادامه مسیر کاربران فاز اول)
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            گسترش سناریوهای سارا و علی با ۷ جزء ساختاری کامل
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Scenario A: Sara — Freemium Continuation */}
          <article className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-indigo-200 dark:border-indigo-500/30 shadow-sm space-y-4">
            <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <span className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                  <UserCheck className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="font-black text-sm sm:text-base text-slate-900 dark:text-white">
                    سناریوی الف: ادامه مسیر سارا — از پلن رایگان به تصمیم ارتقای فریمیوم
                  </h3>
                  <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold">
                    تداوم سناریوی ۱ فاز نخست (هسته اصلی مدیریت ترم)
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300 leading-6">
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <strong className="text-slate-900 dark:text-white">۱. وضعیت اولیه (Initial State):</strong>{' '}
                سارا (دانشجوی مهندسی کامپیوتر یزد) در هفته نخست ترم با آپلود فایل PDF گزارش ۸۸، جدول هفتگی خود را در ترمیار ساخته و تا هفته ششم به کمک تایمر پومودورو و آرشیو جزوات PDF، نمره سلامت ترم خود را به ۷۸ رسانده است.
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <strong className="text-slate-900 dark:text-white">۲. مسئله کاربر (User Problem):</strong>{' '}
                در آستانه هفته امتحانات میان‌ترم، سارا در کتابخانه با گوشی و در خوابگاه با لپ‌تاپ مطالعه می‌کند؛ او نگران است با ذخیره محلی فعلی مرورگر، یادداشت‌های صفحه‌به‌صفحه جزوه و ساعات مطالعه‌اش بین دو دستگاه همگام نباشد یا در بازه امتحانات یک ددلاین مهم را فراموش کند.
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <strong className="text-slate-900 dark:text-white">۳. تعامل کاربر با سامانه (Platform Interaction):</strong>{' '}
                سارا خروجی تقویم <code>.ics</code> امتحانات خود را دانلود می‌کند، جزوات را در Vault مرور می‌کند و از بخش «برنامه و درآمد / ارتقا» پلن‌های پاس ترمی Pro و ماشین‌حساب صرفه‌جویی زمانی را بررسی می‌نماید.
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <strong className="text-slate-900 dark:text-white">۴. پاسخ پلتفرم (Platform Response):</strong>{' '}
                ترمیار هیچ یک از امکانات روزانه فعلی (پومودورو، خروجی PNG/.ics یا جزوه فعلی) را قفل نمی‌کند و به‌صورت شفاف تنها ارزش افزوده‌های ابری پیشنهادی (همگام‌سازی موبایل و لپ‌تاپ، آرشیو چندترمی و یادآور خودکار پیامکی) را در ازای پاس ترمی نمایش می‌دهد.
              </div>
              <div className="p-2.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-500/30">
                <strong className="text-indigo-900 dark:text-indigo-200">۵. پیوند با مدل کسب‌وکار (Business Model Link):</strong>{' '}
                این مسیر مصداق دقیق «قیف تبدیل اخلاقی فریمیوم» در بلوک‌های Value Proposition، Customer Relationships و Revenue Streams است؛ ارزش مصرفی رایگان اعتماد می‌سازد و ارزش مبادله‌ای بر پایه نیاز به تداوم ابری شکل می‌گیرد.
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <strong className="text-slate-900 dark:text-white">۶. نتیجه نهایی (Final Outcome):</strong>{' '}
                در نسخه فعلی، سارا تمام داده‌هایش را با خروجی پشتیبان JSON و فایل <code>.ics</code> حفظ می‌کند و به‌عنوان کاندیدای اصلی خرید «پاس ترمی Pro» در فاز راه‌اندازی زیرساخت ابری ثبت می‌شود.
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/40">
                <strong className="text-emerald-800 dark:text-emerald-300">۷. ارزش خلق‌شده برای کاربر (Value Created):</strong>{' '}
                حفظ کامل تسلط بر برنامه ترم بدون پرداخت اجباری در روز اول و دریافت مسیر روشن برای همگام‌سازی امن در آستانه امتحانات.
              </div>
            </div>
          </article>

          {/* Scenario B: Ali — Complementary Marketplace Continuation */}
          <article className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-amber-200 dark:border-amber-500/30 shadow-sm space-y-4">
            <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <span className="p-2 rounded-xl bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300">
                  <Receipt className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="font-black text-sm sm:text-base text-slate-900 dark:text-white">
                    سناریوی ب: ادامه مسیر علی — تکمیل رزرو و صدور پیش‌فاکتور در بازارچه
                  </h3>
                  <span className="text-[11px] text-amber-700 dark:text-amber-400 font-semibold">
                    تداوم سناریوی ۲ فاز نخست (سرویس مکمل بازارچه خوابگاهی)
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300 leading-6">
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <strong className="text-slate-900 dark:text-white">۱. وضعیت اولیه (Initial State):</strong>{' '}
                علی (دانشجوی خوابگاهی) در شب پیش از امتحان ریاضی ۲ و فیزیک به ماشین حساب مهندسی کاسیو FX-991EX برای ۳ روز نیاز دارد؛ خرید نو حدود ۹۵۰ هزار تومان هزینه دارد و بودجه دانشجویی او محدود است.
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <strong className="text-slate-900 dark:text-white">۲. مسئله کاربر (User Problem):</strong>{' '}
                در گذشته اگر آگهی‌ها مستقیماً شماره تماس یا آیدی تلگرام را نمایش می‌دادند، کاربران پلتفرم را دور می‌زدند و هیچ سابقه مشخصی از مبلغ کرایه، ودیعه و زمان بازگرداندن کالا ثبت نمی‌شد.
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <strong className="text-slate-900 dark:text-white">۳. تعامل کاربر با سامانه (Platform Interaction):</strong>{' '}
                علی وارد تب «بازارچه خوابگاهی» می‌شود، مدت اجاره ۳ روزه را انتخاب می‌کند، نام، خوابگاه و آیدی تلگرام معتبر خود را وارد کرده و دکمه «ثبت درخواست در پلتفرم و صدور پیش‌فاکتور» را می‌زند.
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <strong className="text-slate-900 dark:text-white">۴. پاسخ پلتفرم (Platform Response):</strong>{' '}
                سامانه با اعمال نرخ کارمزد ۵٪ روی مبلغ پایه (۱۰۵ هزار تومان پایه، ۵٬۲۵۰ تومان کارمزد از سهم فروشنده، ۳۰۰ هزار تومان ودیعه امانی بدون کارمزد)، پیش‌فاکتور شماره‌دار <code>TY-INV-1405-...</code> را با برچسب شفاف «شبیه‌سازی دانشگاهی» صادر کرده، وضعیت آگهی را به «رزروشده» تغییر می‌دهد و تازه در این مرحله آیدی و تماس فروشنده را برای هماهنگی تحویل در لابی آزاد می‌کند.
              </div>
              <div className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-500/30">
                <strong className="text-amber-900 dark:text-amber-200">۵. پیوند با مدل کسب‌وکار (Business Model Link):</strong>{' '}
                اجرای واقعی بلوک‌های «جلوگیری از دور زدن پلتفرم (واسطه ارزش‌آفرین)» و «جریان درآمدی مکمل کارمزد درصدی» در کنار جریان اصلی فریمیوم.
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <strong className="text-slate-900 dark:text-white">۶. نتیجه نهایی (Final Outcome):</strong>{' '}
                پیش‌فاکتور در «سوابق رزرو و پیش‌فاکتورهای من» ذخیره می‌شود؛ علی با کلیک روی تایید نهایی شبیه‌سازی‌شده، کالا را در وضعیت «اجاره داده‌شده» می‌بیند و تحویل را در لابی خوابگاه انجام می‌دهد.
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/40">
                <strong className="text-emerald-800 dark:text-emerald-300">۷. ارزش خلق‌شده برای کاربر (Value Created):</strong>{' '}
                پرهیز از خرید کالای گران برای مصرف ۳ روزه، شفافیت کامل ودیعه و کرایه روی پیش‌فاکتور، و کاهش ریسک اختلاف مالی بین دو دانشجو.
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ========================================================= */}
      {/* PHASE 2 - SECTION 7: ماشین‌حساب صرفه‌جویی و ارزش اقتصادی دانشجو */}
      {/* ========================================================= */}
      <section id="p2-calculator" className="scroll-mt-28 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3.5 gap-2">
          <div>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">فاز دوم • بخش ۷</span>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 dark:text-white print:text-black flex items-center gap-2">
              <Calculator className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span>ماشین‌حساب ارزش اقتصادی و صرفه‌جویی دانشجو</span>
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            تبدیل ملموس ارزش مصرفی به شاخص زمان و معادل اقتصادی
          </span>
        </div>

        <InteractiveStudentBenefitCalculator />
      </section>

      {/* ========================================================= */}
      {/* PHASE 2 - SECTION 8: نمودار تعاملی جریان داده و نقدینگی */}
      {/* ========================================================= */}
      <section id="p2-flow-diagram" className="scroll-mt-28 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3.5 gap-2">
          <div>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">فاز دوم • بخش ۸</span>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 dark:text-white print:text-black flex items-center gap-2">
              <Activity className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span>نمودار تعاملی جریان داده (Data Flow) و جریان نقدینگی (Cash Flow)</span>
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            تفکیک دقیق پردازش کلاینت، شبیه‌سازی دانشگاهی و لایه تجاری آتی
          </span>
        </div>

        <InteractiveFlowDiagram />
      </section>

      {/* ========================================================= */}
      {/* PHASE 2 - SECTION 9: تحلیل رقبا و ماتریس مقایسه */}
      {/* ========================================================= */}
      <section id="p2-competitors" className="scroll-mt-28 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3.5 gap-2">
          <div>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">فاز دوم • بخش ۹</span>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 dark:text-white print:text-black">
              تحلیل رقبا، ماتریس مقایسه و جایگاه‌یابی رقابتی
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            تاریخ راستی‌آزمایی منابع وب: ۳۰ آبان ۱۴۰۵ (۲۰ نوامبر ۲۰۲۶)
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-7 print:text-slate-700">
          برای ارزیابی واقع‌بینانه موقعیت ترم‌یار، سه دسته رقیب و جایگزین شامل <strong>اپلیکیشن‌های بومی ایران</strong> (کلاس پلاس، درستو، درس‌یار)، <strong>ابزارهای بین‌المللی</strong> (MyStudyLife، Notion، TickTick، Forest، Google Calendar) و <strong>جایگزین‌های سنتی</strong> بررسی شدند. کلیه موارد زیر بر پایه بررسی منابع رسمی و فروشگاه‌های اپلیکیشن در تاریخ <strong>۳۰ آبان ۱۴۰۵</strong> گردآوری شده و موارد فاقد داده مستند صراحتاً با برچسب «شناسایی نشده» یا «تأیید نشده» ثبت گردیده‌اند.
        </p>

        {/* Full 12-Criteria Comparison Matrix */}
        <div className="rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden print:border-slate-300">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span>ماتریس جامع مقایسه رقبا بر اساس ۱۲ معیار کلیدی</span>
            </h3>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              برای مشاهده همه ستون‌ها در صفحات کوچک جدول را به‌صورت افقی اسکرول کنید
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-[11px] sm:text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-800">
                  <th className="p-3 font-bold min-w-[150px] sticky right-0 bg-slate-100 dark:bg-slate-950 z-10 border-l border-slate-200 dark:border-slate-800">نام رقیب و دسته</th>
                  <th className="p-3 font-bold min-w-[140px]">۱. مخاطب هدف</th>
                  <th className="p-3 font-bold min-w-[155px]">۲. مدیریت دروس و ترم</th>
                  <th className="p-3 font-bold min-w-[155px]">۳. تکالیف و امتحانات</th>
                  <th className="p-3 font-bold min-w-[140px]">۴. تایمر مطالعه / پومودورو</th>
                  <th className="p-3 font-bold min-w-[150px]">۵. منابع و یادداشت</th>
                  <th className="p-3 font-bold min-w-[145px]">۶. رصد پیشرفت</th>
                  <th className="p-3 font-bold min-w-[120px]">۷. گیمیفیکیشن</th>
                  <th className="p-3 font-bold min-w-[145px]">۸. پشتیبانی فارسی</th>
                  <th className="p-3 font-bold min-w-[175px]">۹. مدل قیمت‌گذاری</th>
                  <th className="p-3 font-bold min-w-[180px]">۱۰. نقاط قوت اصلی</th>
                  <th className="p-3 font-bold min-w-[180px]">۱۱. نقاط ضعف اصلی</th>
                  <th className="p-3 font-bold min-w-[110px]">۱۲. هم‌پوشانی با ترم‌یار</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {/* TermYar reference row */}
                <tr className="bg-indigo-50/70 dark:bg-indigo-950/30">
                  <td className="p-3 font-black text-indigo-900 dark:text-indigo-200 sticky right-0 bg-indigo-50 dark:bg-[#131A35] z-10 border-l border-indigo-200 dark:border-indigo-800/60">
                    <div>ترم‌یار (TermYar)</div>
                    <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400">محصول مرجع (پروژه)</span>
                  </td>
                  <td className="p-3">دانشجویان آموزش عالی ایران (کارشناسی تا دکتری)</td>
                  <td className="p-3 font-semibold text-emerald-700 dark:text-emerald-300">موجود (جدول هفتگی + استخراج PDF/OCR گزارش ۸۸ گلستان + PNG)</td>
                  <td className="p-3 font-semibold text-emerald-700 dark:text-emerald-300">موجود (تکالیف، شمارش امتحانات + خروجی <code>.ics</code>)</td>
                  <td className="p-3 font-semibold text-emerald-700 dark:text-emerald-300">موجود (پومودورو متصل به هر درس)</td>
                  <td className="p-3 font-semibold text-emerald-700 dark:text-emerald-300">موجود (بانک PDF و یادداشت صفحه‌محور در IndexedDB)</td>
                  <td className="p-3 font-semibold text-emerald-700 dark:text-emerald-300">موجود (نمره سلامت ترم + نمودار هفتگی)</td>
                  <td className="p-3">موجود به‌صورت جزئی (زنجیره مطالعه و نشان پیشرفت)</td>
                  <td className="p-3 font-semibold text-emerald-700 dark:text-emerald-300">موجود (کامل، RTL بومی و تقویم شمسی)</td>
                  <td className="p-3">فریمیوم پیشنهادی (پایه فعلی ۱۰۰٪ رایگان؛ پریمیوم ابری پیشنهادی)</td>
                  <td className="p-3">یکپارچگی کامل زیست ترمی + بومی‌سازی گزارش ۸۸ گلستان</td>
                  <td className="p-3">نداشتن اپلیکیشن نیتیو موبایل و نبود همگام‌سازی ابری در نسخه فعلی</td>
                  <td className="p-3 font-bold text-indigo-700 dark:text-indigo-300">مرجع مقایسه</td>
                </tr>

                {COMPETITOR_ROWS.map((comp) => (
                  <tr key={comp.name} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 align-top">
                    <td className="p-3 sticky right-0 bg-white dark:bg-[#0D1324] z-10 border-l border-slate-200 dark:border-slate-800">
                      <div className="font-bold text-slate-900 dark:text-white">{comp.name}</div>
                      <span className="inline-block mt-1 text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {comp.category}
                      </span>
                      <div className="mt-1.5 text-[10px]">
                        {comp.sourceUrl ? (
                          <a
                            href={comp.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline"
                          >
                            <span>{comp.sourceLabel}</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        ) : (
                          <span className="text-slate-500">{comp.sourceLabel}</span>
                        )}
                      </div>
                    </td>
                    <td className="p-3 leading-5">{comp.targetAudience}</td>
                    <td className="p-3 leading-5">{comp.courseMgmt}</td>
                    <td className="p-3 leading-5">{comp.taskExam}</td>
                    <td className="p-3 leading-5">{comp.timerPomodoro}</td>
                    <td className="p-3 leading-5">{comp.notesResources}</td>
                    <td className="p-3 leading-5">{comp.progressTracking}</td>
                    <td className="p-3 leading-5">{comp.gamification}</td>
                    <td className="p-3 leading-5">{comp.persianSupport}</td>
                    <td className="p-3 leading-5">{comp.pricingModel}</td>
                    <td className="p-3 leading-5">{comp.strengths}</td>
                    <td className="p-3 leading-5">{comp.weaknesses}</td>
                    <td className="p-3 font-bold">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] border ${
                          comp.overlap === 'زیاد'
                            ? 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30'
                            : comp.overlap === 'متوسط'
                            ? 'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-500/30'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {comp.overlap}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Competitive Positioning + Strategic Conclusion */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
              جایگاه‌یابی رقابتی (Competitive Positioning) — پاسخ به ۵ پرسش محوری
            </h3>
            <div className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300 leading-6">
              <div>
                <strong className="text-slate-900 dark:text-white">۱. نزدیک‌ترین رقیبان مستقیم کدام‌اند؟</strong>{' '}
                در بازار داخل <strong>کلاس پلاس</strong> (برنامه و تکالیف دانشگاهی) و <strong>درس‌یار</strong> (برنامه‌ریزی و پومودورو)، در بازار جهانی <strong>MyStudyLife</strong>، و در رفتار روزمره فعلی ترکیب <strong>تلگرام/ایتا + دفترچه کاغذی</strong> نزدیک‌ترین رقیبان ترم‌یار هستند.
              </div>
              <div>
                <strong className="text-slate-900 dark:text-white">۲. شکاف‌های کلیدی در راهکارهای رقیب چیست؟</strong>{' '}
                اپلیکیشن‌های بومی فاقد ورود خودکار گزارش ۸۸ گلستان، آرشیو PDF صفحه‌به‌صفحه و خروجی <code>.ics</code> هستند و بیشتر به سمت کنکور گرایش دارند؛ ابزارهای خارجی نیز با مانع زبان فارسی/RTL، نبود تقویم شمسی و پرداخت ارزی مواجهند.
              </div>
              <div>
                <strong className="text-slate-900 dark:text-white">۳. جایگاه‌یابی پیشنهادی ترم‌یار کجاست؟</strong>{' '}
                «میز کار یکپارچه و بومی نیم‌سال دانشگاهی ایران»؛ پلی میان سادگی پلنرهای دانشجویی، انضباط پومودورو و ساختار واقعی سامانه‌های آموزشی دانشگاه‌های ایران.
              </div>
              <div>
                <strong className="text-slate-900 dark:text-white">۴. مزیت قابل دفاع واقعی ترم‌یار چیست؟</strong>{' '}
                انباشت داده‌های به‌هم‌پیوسته ترمی (برنامه ← تکلیف ← تایمر ← PDF و یادداشت) به‌علاوه شناخت دقیق فرمت‌ها و فرهنگ دانشگاه‌های ایران (گلستان، فرجه، واحد) که کپی‌برداری آن برای رقبای عمومی اولویت ندارد.
              </div>
              <div>
                <strong className="text-slate-900 dark:text-white">۵. آسیب‌پذیری‌ها و نقاط ضعف ترم‌یار کدام‌اند؟</strong>{' '}
                نبود همگام‌سازی ابری چنددستگاهی در نسخه کنونی، نداشتن اپلیکیشن نیتیو موبایل و اعلان‌های پوش (Push Notification)، وابستگی موقت داده‌ها به مرورگر کاربر و حساسیت بالای دانشجو به پرداخت اشتراک.
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-indigo-50 via-white to-emerald-50/50 dark:from-indigo-950/50 dark:via-slate-900 dark:to-emerald-950/30 border border-indigo-200 dark:border-indigo-500/30 space-y-3">
            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
              نتیجه‌گیری استراتژیک فاز دوم و محدودیت‌های پژوهش
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-7">
              ارزیابی جامع فاز دوم نشان می‌دهد <strong>ترم‌یار</strong> در قالب فعلی به‌عنوان یک وب‌اپلیکیشن رایگان و بومی، از منظر <strong>ارزش مصرفی (Use Value)</strong> جایگاه روشنی در حل پراکندگی زیست تحصیلی دانشجوی ایرانی دارد؛ با این حال تبدیل آن به یک کسب‌وکار پایدار با مدل <strong>فریمیوم (Freemium)</strong> مستلزم پرهیز از محدودسازی زودهنگام نسخه پایه و تمرکز بر ارزش‌های مبادله‌ای واقعی (همگام‌سازی ابری بین دستگاه‌ها، آرشیو چندترمی و یادآورهای خودکار) است.
            </p>
            <div className="p-3.5 rounded-xl bg-white/80 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs text-slate-700 dark:text-slate-300 leading-6">
              <div className="font-bold text-amber-800 dark:text-amber-300">محدودیت‌های پژوهش (Research Limitations):</div>
              <ul className="list-disc list-inside space-y-1">
                <li>تعرفه دقیق ریالی اشتراک اپلیکیشن‌های داخلی (کلاس پلاس، درستو، درس‌یار) صرفاً در داخل محیط اپ/درگاه پرداخت قابل مشاهده است و در صفحات وب عمومی ثبت نشده بود.</li>
                <li>در زمان نگارش این گزارش، پژوهش میدانی کمی برای تعیین عدد بهینه اشتراک ترمی (با روش Van Westendorp) هنوز در دانشگاه یزد اجرا نشده است و در گام بعدی پروژه انجام خواهد شد.</li>
                <li>قابلیت‌های درگاه پرداخت، حساب کاربری ابری و همگام‌سازی هنوز در مرحله پیشنهاد معماری قرار دارند و در کد فعلی پیاده‌سازی نشده‌اند.</li>
              </ul>
            </div>
            <div className="pt-2 text-[11px] text-slate-500 dark:text-slate-400">
              منابع بررسی‌شده در ۳۰ آبان ۱۴۰۵: cafebazaar.ir • myket.ir • dy-app.ir • mystudylife.com • notion.com/pricing • ticktick.com • forestapp.cc • calendar.google.com
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
