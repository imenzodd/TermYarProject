import React, { useState } from 'react';
import {
  Database,
  Coins,
  ArrowLeft,
  CheckCircle2,
  FlaskConical,
  Sparkles,
  FileText,
  HardDrive,
  ShieldCheck,
  CreditCard,
  Layers,
} from 'lucide-react';

type FlowMode = 'data' | 'cash';
type StatusFilter = 'all' | 'implemented' | 'simulated_proposed';

interface FlowStep {
  id: string;
  stepNumber: number;
  title: string;
  actor: string;
  status: 'implemented' | 'simulated' | 'proposed';
  statusBadge: string;
  inputLabel: string;
  outputLabel: string;
  codeReference: string;
  description: string;
  riskOrControl: string;
}

const DATA_FLOW_STEPS: FlowStep[] = [
  {
    id: 'df-1',
    stepNumber: 1,
    title: 'دریافت داده خام دانشگاهی',
    actor: 'دانشجو / سامانه گلستان',
    status: 'implemented',
    statusBadge: 'پیاده‌سازی‌شده در کلاینت',
    inputLabel: 'فایل PDF گزارش ۸۸ یا تصویر برنامه هفتگی',
    outputLabel: 'رشته متنی استخراج‌شده + کد درس/استاد/ساعت',
    codeReference: 'GolestanScheduleImportModal.tsx + golestanParser.ts',
    description:
      'دانشجو فایل PDF گزارش ۸۸ یا تصویر برنامه خود را بارگذاری می‌کند؛ کتابخانه‌های pdfjs-dist و tesseract.js بدون ارسال فایل به سرور خارجی، متن فارسی را در مرورگر استخراج و حروف چسبیده را نرمال‌سازی می‌کنند.',
    riskOrControl: 'پردازش ۱۰۰٪ سمت کلاینت باعث حفظ حریم خصوصی اطلاعات تحصیلی دانشجو می‌شود.',
  },
  {
    id: 'df-2',
    stepNumber: 2,
    title: 'ساختاردهی و ذخیره‌سازی محلی',
    actor: 'هسته کلاینت ترم‌یار',
    status: 'implemented',
    statusBadge: 'پیاده‌سازی‌شده در کلاینت',
    inputLabel: 'دروس استخراج‌شده، تکالیف، لاگ مطالعه و PDF جزوات',
    outputLabel: 'پایگاه محلی ساختاریافته (State + IndexedDB)',
    codeReference: 'App.tsx + resourceStorage.ts (localStorage + IndexedDB)',
    description:
      'دروس، برنامه هفتگی مرتب‌شده، تکالیف، لاگ تایمر پومودورو و نشان‌شده‌ها در localStorage و فایل‌های PDF جزوات به‌همراه یادداشت صفحه‌محور در IndexedDB مرورگر ذخیره می‌شوند.',
    riskOrControl: 'استفاده از safeReadStorage از خطای JSON خراب جلوگیری می‌کند؛ محدودیت فعلی: وابستگی به مرورگر تک‌دستگاهی.',
  },
  {
    id: 'df-3',
    stepNumber: 3,
    title: 'تبدیل به خروجی‌های کاربردی',
    actor: 'ماژول‌های تحلیل و خروجی',
    status: 'implemented',
    statusBadge: 'پیاده‌سازی‌شده در کلاینت',
    inputLabel: 'وضعیت تکالیف، دروس و جلسات مطالعه',
    outputLabel: 'نمره سلامت ترم + تصویر PNG + فایل تقویم .ics',
    codeReference: 'healthScoreCalculator.ts + scheduleExport.ts + TasksView.tsx',
    description:
      'داده‌های ذخیره‌شده به‌صورت قطعی به شاخص «نمره سلامت ترم» تبدیل می‌شوند و دانشجو می‌تواند خروجی PNG برنامه هفتگی یا فایل استاندارد .ics تقویم گوگل را دریافت کند.',
    riskOrControl: 'عدم قفل‌سازی خروجی‌ها اعتماد دانشجو را در فاز رایگان جلب می‌کند.',
  },
  {
    id: 'df-4',
    stepNumber: 4,
    title: 'تراکنش و نیازهای خوابگاهی',
    actor: 'بازارچه و دیوار «کی داره؟»',
    status: 'simulated',
    statusBadge: 'شبیه‌سازی کلاینتی',
    inputLabel: 'فرم درخواست خرید/اجاره یا پاسخ به نیاز فوری',
    outputLabel: 'پیش‌فاکتور ساختاریافته + تغییر وضعیت آگهی + سابقه پاسخ',
    codeReference: 'MarketplaceView.tsx + NeedRequestsView.tsx',
    description:
      'اطلاعات تماس فروشنده پیش از ثبت درخواست در پلتفرم مخفی می‌ماند؛ پس از ثبت و اعتبارسنجی فرم، پیش‌فاکتور صادر و در localStorage ذخیره می‌شود تا مسیر تراکنش قابل ردیابی باشد.',
    riskOrControl: 'فقدان احراز هویت دانشجویی واقعی و دیتابیس متمرکز؛ صرفاً در سطح مرورگر جاری شبیه‌سازی شده است.',
  },
  {
    id: 'df-5',
    stepNumber: 5,
    title: 'همگام‌سازی ابری چنددستگاهی (آتی)',
    actor: 'سرویس ابری ترم‌یار Pro',
    status: 'proposed',
    statusBadge: 'پیشنهادی (معماری آتی)',
    inputLabel: 'حساب کاربری دانشجو + نسخه پشتیبان رمزنگاری‌شده',
    outputLabel: 'سینک لحظه‌ای بین موبایل و لپ‌تاپ + آرشیو چندترمی',
    codeReference: 'در کد فعلی پیاده‌سازی نشده (مطرح‌شده در فاز ۲)',
    description:
      'در فاز تجاری بعدی، داده‌های محلی کاربران نسخه Pro با یک بک‌اند امن همگام‌سازی می‌شوند تا نگرانی از دست رفتن اطلاعات با پاک شدن کش مرورگر برطرف شود.',
    riskOrControl: 'محدود کردن هزینه سرور ابری صرفاً به مشترکین Pro برای حفظ پایداری مالی.',
  },
];

const CASH_FLOW_STEPS: FlowStep[] = [
  {
    id: 'cf-1',
    stepNumber: 1,
    title: 'جذب رایگان و خلق عادت ترمی',
    actor: 'کاربر پلن رایگان (Free)',
    status: 'implemented',
    statusBadge: 'فعال (۰ تومان)',
    inputLabel: 'استفاده کامل از پلنر، پومودورو، PDF Vault و گزارش ۸۸',
    outputLabel: 'کاربر فعال درگیر در طول ۱۶ هفته ترم',
    codeReference: 'کل ماژول‌های اصلی برنامه',
    description:
      'در مدل فریمیوم، هزینه استفاده از ابزارهای پایه صفر است و هزینه حاشیه‌ای سرور نیز به‌دلیل اجرای سمت کلاینت تقریباً صفر نگه داشته می‌شود.',
    riskOrControl: 'پرهیز از پرداخت اجباری در روز اول، مانع ریزش دانشجویان حساس به قیمت می‌شود.',
  },
  {
    id: 'cf-2',
    stepNumber: 2,
    title: 'ارتقا به پاس ترمی / اشتراک Pro (اصلی)',
    actor: 'مشترک پریمیوم ← درگاه شاپرک/زرین‌پال',
    status: 'proposed',
    statusBadge: 'پیشنهادی (بدون درگاه واقعی)',
    inputLabel: 'درخواست همگام‌سازی ابری، آرشیو چندترمی و یادآور پیامکی',
    outputLabel: 'درآمد اشتراک ترمی یا سالانه به حساب ترم‌یار',
    codeReference: 'BusinessDossierPhase2.tsx + InteractiveMarketEconomics.tsx',
    description:
      'جریان درآمدی اصلی ترم‌یار از پرداخت شفاف برای پاس ترمی (متناسب با نیم‌سال تحصیلی ایران) از طریق درگاه پرداخت ریالی تأمین می‌شود.',
    riskOrControl: 'کسر کارمزد درگاه شاپرک؛ نیاز به تایید تمایل به پرداخت با آزمون Van Westendorp پیش از پیاده‌سازی.',
  },
  {
    id: 'cf-3',
    stepNumber: 3,
    title: 'ثبت معامله و صدور پیش‌فاکتور بازارچه (مکمل)',
    actor: 'خریدار/مستاجر ← پلتفرم ترم‌یار',
    status: 'simulated',
    statusBadge: 'شبیه‌سازی‌شده در رابط کاربری',
    inputLabel: 'مبلغ پایه کالا/اجاره + ودیعه امانی + نرخ کارمزد قابل تنظیم (۵٪)',
    outputLabel: 'پیش‌فاکتور ساختاریافته با تفکیک مبلغ، ودیعه و خالص فروشنده',
    codeReference: 'MarketplaceView.tsx (ty_market_transactions_v1 + ty_market_config_v1)',
    description:
      'خریدار فرم رزرو را ثبت کرده و پیش‌فاکتور شامل مبلغ پایه، ودیعه (بدون کارمزد)، کارمزد پلتفرم از مبلغ پایه و مجموع قابل پرداخت را مشاهده و تایید شبیه‌سازی‌شده انجام می‌دهد.',
    riskOrControl: 'هشدار صریح «شبیه‌سازی دانشگاهی — بدون درگاه بانکی واقعی» برای جلوگیری از سوءتفاهم مالی.',
  },
  {
    id: 'cf-4',
    stepNumber: 4,
    title: 'تسویه امانی و تفکیک سهم فروشنده (آتی)',
    actor: 'حساب امانی ← فروشنده و ترم‌یار',
    status: 'proposed',
    statusBadge: 'پیشنهادی (در صورت فعال‌سازی درگاه)',
    inputLabel: 'تایید تحویل سالم کالا در لابی خوابگاه',
    outputLabel: 'خالص پرداختی به فروشنده (مبلغ پایه منهای کارمزد) + عودت ودیعه',
    codeReference: 'منطق محاسباتی در MarketplaceView.tsx؛ تسویه بانکی آتی',
    description:
      'در نسخه تجاری کامل بازارچه، مبلغ ودیعه پس از عودت سالم کالا آزاد می‌شود و کارمزد پلتفرم صرفاً از مبلغ واقعی اجاره یا فروش کسر می‌گردد.',
    riskOrControl: 'تخصیص هزینه توسعه، نگهداری و پشتیبانی از محل مجموع درآمد اشتراک و کارمزد مکمل.',
  },
];

export const InteractiveFlowDiagram: React.FC = () => {
  const [mode, setMode] = useState<FlowMode>('data');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [selectedStepId, setSelectedStepId] = useState<string>('df-1');

  const steps = mode === 'data' ? DATA_FLOW_STEPS : CASH_FLOW_STEPS;

  const filteredSteps = steps.filter((s) => {
    if (statusFilter === 'implemented') return s.status === 'implemented';
    if (statusFilter === 'simulated_proposed') return s.status === 'simulated' || s.status === 'proposed';
    return true;
  });

  const activeStep =
    filteredSteps.find((s) => s.id === selectedStepId) ||
    filteredSteps[0] ||
    steps[0];

  const handleModeChange = (nextMode: FlowMode) => {
    setMode(nextMode);
    setSelectedStepId(nextMode === 'data' ? 'df-1' : 'cf-1');
  };

  const getBadgeStyle = (status: FlowStep['status']) => {
    if (status === 'implemented') {
      return 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30';
    }
    if (status === 'simulated') {
      return 'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-500/30';
    }
    return 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30';
  };

  return (
    <div className="rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
              <Layers className="w-4 h-4" />
            </span>
            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              نمودار تعاملی جریان داده و جریان نقدینگی ترم‌یار
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            تفکیک شفاف میان جریان داده‌های واقعی سمت کلاینت در نسخه فعلی و جریان مالی شبیه‌سازی‌شده یا پیشنهادی
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
            <button
              type="button"
              onClick={() => handleModeChange('data')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                mode === 'data'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>جریان داده (Data Flow)</span>
            </button>
            <button
              type="button"
              onClick={() => handleModeChange('cash')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                mode === 'cash'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Coins className="w-3.5 h-3.5" />
              <span>جریان نقدینگی (Cash Flow)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter strip */}
      <div className="px-5 sm:px-6 pt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all' as StatusFilter, label: 'نمایش همه گام‌ها' },
            { id: 'implemented' as StatusFilter, label: 'پیاده‌سازی واقعی کلاینت' },
            { id: 'simulated_proposed' as StatusFilter, label: 'شبیه‌سازی‌شده و پیشنهادی' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setStatusFilter(f.id)}
              className={`px-2.5 py-1 rounded-lg font-semibold border transition-colors cursor-pointer ${
                statusFilter === f.id
                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white'
                  : 'bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>واقعی در کلاینت</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <FlaskConical className="w-3.5 h-3.5 text-amber-500" />
            <span>شبیه‌سازی دانشگاهی</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            <span>پیشنهادی فاز تجاری</span>
          </span>
        </div>
      </div>

      {/* Visual RTL Pipeline Nodes */}
      <div className="p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 items-stretch">
          {filteredSteps.map((step, index) => {
            const isSelected = activeStep?.id === step.id;
            return (
              <div key={step.id} className="flex items-stretch gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedStepId(step.id)}
                  className={`flex-1 text-right p-4 rounded-2xl border transition-all flex flex-col justify-between gap-2.5 cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-50/90 dark:bg-indigo-950/50 border-indigo-500 ring-2 ring-indigo-500/20 shadow-md'
                      : 'bg-slate-50/70 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-1">
                      <span className="w-6 h-6 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-black flex items-center justify-center">
                        {step.stepNumber}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getBadgeStyle(step.status)}`}>
                        {step.statusBadge}
                      </span>
                    </div>

                    <div className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white leading-snug">
                      {step.title}
                    </div>
                    <div className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                      {step.actor}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 text-[10px] text-slate-500 dark:text-slate-400 line-clamp-2">
                    خروجی: {step.outputLabel}
                  </div>
                </button>

                {index < filteredSteps.length - 1 && (
                  <div className="hidden lg:flex items-center justify-center text-slate-400 dark:text-slate-600 shrink-0">
                    <ArrowLeft className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Active Step Inspector */}
        {activeStep && (
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                {mode === 'data' ? (
                  <HardDrive className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                ) : (
                  <CreditCard className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                )}
                <h4 className="font-black text-sm sm:text-base text-slate-900 dark:text-white">
                  گام {activeStep.stepNumber}: {activeStep.title}
                </h4>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border self-start sm:self-auto ${getBadgeStyle(activeStep.status)}`}>
                {activeStep.statusBadge}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-7">
              {activeStep.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                <div className="font-bold text-slate-500 dark:text-slate-400">ورودی گام</div>
                <div className="font-semibold text-slate-900 dark:text-white leading-5">{activeStep.inputLabel}</div>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                <div className="font-bold text-slate-500 dark:text-slate-400">خروجی گام</div>
                <div className="font-semibold text-slate-900 dark:text-white leading-5">{activeStep.outputLabel}</div>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                <div className="font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5" />
                  <span>مرجع در کدبیس</span>
                </div>
                <div className="font-mono text-[11px] text-indigo-700 dark:text-indigo-300 leading-5">
                  {activeStep.codeReference}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/40 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 dark:text-white">کنترل امنیتی و تجاری:</strong>{' '}
                {activeStep.riskOrControl}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
