import React, { useState } from 'react';
import { Calculator, Clock, Wallet, Info, Sparkles, Scale } from 'lucide-react';
import { formatToman, toPersianDigits } from '../utils/persian';

export const InteractiveStudentBenefitCalculator: React.FC = () => {
  const [coursesCount, setCoursesCount] = useState<number>(6);
  const [weeklyFragmentedMins, setWeeklyFragmentedMins] = useState<number>(45);
  const [semesterWeeks, setSemesterWeeks] = useState<number>(16);
  const [hourlyValueToman, setHourlyValueToman] = useState<number>(60000);
  const [tempItemsCount, setTempItemsCount] = useState<number>(2);
  const [hypotheticalTermSubToman, setHypotheticalTermSubToman] = useState<number>(79000);

  // Analytical estimation formulas (transparently displayed)
  // 1. Setup savings at start of term: ~6 mins saved per course via Golestan Report 88 PDF/OCR import vs manual entry
  const onboardingMinutesSaved = coursesCount * 6;

  // 2. Weekly fragmented search/switch savings: TermYar centralizes schedule, tasks, Pomodoro & PDF vault (~65% reduction of fragmented search)
  const weeklySavedMinutes = Math.round(weeklyFragmentedMins * 0.65);
  const semesterRoutineMinutesSaved = weeklySavedMinutes * semesterWeeks;

  const totalMinutesSaved = onboardingMinutesSaved + semesterRoutineMinutesSaved;
  const totalHoursSaved = Number((totalMinutesSaved / 60).toFixed(1));

  // Manual fragmented hours over semester vs with TermYar
  const manualTotalMinutes = coursesCount * 8 + weeklyFragmentedMins * semesterWeeks;
  const termyarTotalMinutes = Math.max(10, manualTotalMinutes - totalMinutesSaved);

  // Optional financial equivalent of time saved
  const timeMonetaryEquivalent = Math.round((totalMinutesSaved / 60) * hourlyValueToman);

  // Optional direct savings from renting/borrowing temporary items vs buying new (hypothetical campus average)
  // Avg new purchase ~950,000 Toman vs avg 3-day rent ~140,000 Toman => ~810,000 saving per item if borrowed instead of bought new
  const marketplaceEstimatedSavingPerItem = 810000;
  const marketplaceTotalSaving = tempItemsCount * marketplaceEstimatedSavingPerItem;

  const totalCombinedAnalyticalBenefit = timeMonetaryEquivalent + marketplaceTotalSaving;
  const benefitToSubRatio =
    hypotheticalTermSubToman > 0
      ? (totalCombinedAnalyticalBenefit / hypotheticalTermSubToman).toFixed(1)
      : '∞';

  return (
    <div className="rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
              <Calculator className="w-4 h-4" />
            </span>
            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              ماشین‌حساب تحلیلی صرفه‌جویی و ارزش اقتصادی دانشجو
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            برآورد شفاف صرفه‌جویی زمانی در مدیریت ترم + صرفه‌جویی مالی احتمالی از امانت موقت اقلام خوابگاهی در مقایسه با اشتراک فرضی
          </p>
        </div>
        <span className="px-3 py-1 rounded-lg text-[11px] font-bold bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30 self-start sm:self-auto">
          برآورد تحلیلی / غیرمیدانی
        </span>
      </div>

      {/* Main Content */}
      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Inputs Column */}
        <div className="lg:col-span-6 space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label className="font-bold text-slate-800 dark:text-slate-200">
                ۱. تعداد دروس اخذشده در ترم:
              </label>
              <span className="font-black text-indigo-600 dark:text-indigo-400 tabular-nums">
                {toPersianDigits(coursesCount)} درس
              </span>
            </div>
            <input
              type="range"
              min={3}
              max={10}
              step={1}
              value={coursesCount}
              onChange={(e) => setCoursesCount(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label className="font-bold text-slate-800 dark:text-slate-200">
                ۲. زمان هفتگی جست‌وجوی پراکنده (تلگرام، گلستان، یادداشت):
              </label>
              <span className="font-black text-indigo-600 dark:text-indigo-400 tabular-nums">
                {toPersianDigits(weeklyFragmentedMins)} دقیقه / هفته
              </span>
            </div>
            <input
              type="range"
              min={15}
              max={120}
              step={5}
              value={weeklyFragmentedMins}
              onChange={(e) => setWeeklyFragmentedMins(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label className="font-bold text-slate-800 dark:text-slate-200">
                ۳. طول ترم تحصیلی:
              </label>
              <span className="font-black text-indigo-600 dark:text-indigo-400 tabular-nums">
                {toPersianDigits(semesterWeeks)} هفته
              </span>
            </div>
            <input
              type="range"
              min={14}
              max={18}
              step={1}
              value={semesterWeeks}
              onChange={(e) => setSemesterWeeks(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label className="font-bold text-slate-800 dark:text-slate-200">
                ۴. ارزش ساعتی زمان دانشجو (اختیاری برای برآورد ریالی):
              </label>
              <span className="font-black text-emerald-600 dark:text-emerald-400 tabular-nums">
                {formatToman(hourlyValueToman)} / ساعت
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={150000}
              step={10000}
              value={hourlyValueToman}
              onChange={(e) => setHourlyValueToman(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label className="font-bold text-slate-800 dark:text-slate-200">
                ۵. تعداد اقلام موقت امانتی در بازارچه خوابگاهی به‌جای خرید نو:
              </label>
              <span className="font-black text-amber-600 dark:text-amber-400 tabular-nums">
                {toPersianDigits(tempItemsCount)} قلم در ترم
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={5}
              step={1}
              value={tempItemsCount}
              onChange={(e) => setTempItemsCount(Number(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label className="font-bold text-slate-800 dark:text-slate-200">
                ۶. تعرفه فرضی پاس ترمی نسخه Pro (برای مقایسه ارزش مبادله‌ای):
              </label>
              <span className="font-black text-slate-700 dark:text-slate-300 tabular-nums">
                {formatToman(hypotheticalTermSubToman)}
              </span>
            </div>
            <input
              type="range"
              min={39000}
              max={199000}
              step={10000}
              value={hypotheticalTermSubToman}
              onChange={(e) => setHypotheticalTermSubToman(Number(e.target.value))}
              className="w-full accent-slate-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Outputs Column */}
        <div className="lg:col-span-6 space-y-4">
          {/* KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-500/30 space-y-1">
              <div className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>کل زمان صرفه‌جویی‌شده در ترم</span>
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
                {toPersianDigits(totalHoursSaved)} ساعت
              </div>
              <div className="text-[11px] text-slate-600 dark:text-slate-400 tabular-nums">
                ({toPersianDigits(totalMinutesSaved)} دقیقه — معادل ~{toPersianDigits(weeklySavedMinutes)} دقیقه در هفته)
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-500/30 space-y-1">
              <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                <Wallet className="w-3.5 h-3.5" />
                <span>برآورد ارزش اقتصادی کل</span>
              </div>
              <div className="text-xl font-black text-slate-900 dark:text-white tabular-nums">
                {formatToman(totalCombinedAnalyticalBenefit)}
              </div>
              <div className="text-[11px] text-slate-600 dark:text-slate-400 tabular-nums">
                ارزش زمان ({formatToman(timeMonetaryEquivalent)}) + امانت ({formatToman(marketplaceTotalSaving)})
              </div>
            </div>
          </div>

          {/* Manual vs TermYar Comparison Bars */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>مقایسه زمان هماهنگی در طول یک ترم ({toPersianDigits(semesterWeeks)} هفته)</span>
            </div>

            <div className="space-y-2">
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-600 dark:text-slate-400">روش پراکنده سنتی (تایپ دستی + جستجو در پیام‌رسان)</span>
                  <span className="font-bold text-rose-600 dark:text-rose-400 tabular-nums">
                    {toPersianDigits((manualTotalMinutes / 60).toFixed(1))} ساعت
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full w-full" />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-600 dark:text-slate-400">با گردش کار یکپارچه ترم‌یار</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    {toPersianDigits((termyarTotalMinutes / 60).toFixed(1))} ساعت
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min(100, Math.round((termyarTotalMinutes / manualTotalMinutes) * 100))}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Exchange Value Ratio Card */}
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>نسبت منفعت برآوردی به هزینه پاس ترمی فرضی:</span>
              </span>
              <span className="font-black text-base text-indigo-600 dark:text-indigo-400 tabular-nums">
                {toPersianDigits(benefitToSubRatio)} برابر
              </span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-5">
              نکته کلیدی مدل فریمیوم: دانشجو تنها زمانی هزینه اشتراک Pro ({formatToman(hypotheticalTermSubToman)} فرضی) را منطقی می‌داند که صرفه‌جویی و آرامش ذهنی نسخه رایگان را در هفته‌های نخست لمس کرده و سپس نیازمند همگام‌سازی ابری یا آرشیو چندترمی شود.
            </p>
          </div>

          {/* Transparent Formula & Disclaimer */}
          <div className="p-3.5 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-500/30 text-[11px] text-amber-900 dark:text-amber-200 flex items-start gap-2 leading-5">
            <Info className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong>شفافیت روش محاسبه و سلب مسئولیت پژوهشی:</strong> این ارقام بر اساس فرض تحلیلی ۶ دقیقه صرفه‌جویی ورود هر درس با گزارش ۸۸ و کاهش ۶۵٪ زمان جست‌وجوی پراکنده محاسبه می‌شوند و هیچ ادعایی مبنی بر اندازه‌گیری میدانی یا پیمایش آماری ندارند. داده‌های واقعی پس از اجرای پایلوت دانشگاه یزد جایگزین خواهند شد.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
