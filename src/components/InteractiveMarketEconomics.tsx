import React, { useState } from 'react';
import {
  TrendingUp,
  DollarSign,
  PieChart,
  Users,
  Target,
  Layers,
  Sparkles,
  Calculator,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export const InteractiveMarketEconomics: React.FC = () => {
  // Sliders for dynamic hypothetical scenario sensitivity modeling (not verified field data)
  const [activeUsers, setActiveUsers] = useState<number>(25000); // 5,000 to 100,000
  const [proConversionRate, setProConversionRate] = useState<number>(4.5); // 1% to 10%
  const [proPriceToman, setProPriceToman] = useState<number>(29000); // 15,000 to 50,000 Tomans (Van Westendorp test target)
  const [marketplaceCommissionPct, setMarketplaceCommissionPct] = useState<number>(5); // configurable 0% - 10%

  // Computations (Freemium primary + complementary campus marketplace)
  const proSubscribers = Math.round(activeUsers * (proConversionRate / 100));
  const monthlySubscriptionRevenue = proSubscribers * proPriceToman;
  const annualSubscriptionRevenue = monthlySubscriptionRevenue * 9; // 9 academic active months

  // Complementary marketplace fee: assumed avg transaction 120,000 Tomans, 0.2 items/semester per active user
  const avgMarketplaceItemsMonthly = Math.round(activeUsers * (0.2 / 3));
  const monthlyMarketplaceFeeRevenue = Math.round(
    avgMarketplaceItemsMonthly * 120000 * (marketplaceCommissionPct / 100)
  );
  const annualMarketplaceRevenue = monthlyMarketplaceFeeRevenue * 9;

  const totalMonthlyGross = monthlySubscriptionRevenue + monthlyMarketplaceFeeRevenue;
  const totalAnnualGross = annualSubscriptionRevenue + annualMarketplaceRevenue;

  // Infrastructure cost estimation: Serverless hosting + optional SMS verification assumption
  const annualInfrastructureCost = Math.round(activeUsers * 2200);
  const netAnnualMargin = totalAnnualGross - annualInfrastructureCost;
  const marginPercentage = totalAnnualGross > 0 ? Math.round((netAnnualMargin / totalAnnualGross) * 100) : 0;

  return (
    <div className="p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-white dark:bg-gradient-to-br dark:from-[#090D1A] dark:via-[#0E1528] dark:to-[#0A0E1A] border border-emerald-200 dark:border-emerald-500/30 shadow-lg dark:shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              تحلیل حساسیت اندازه بازار (TAM/SAM/SOM) و شبیه‌ساز پارامتریک اقتصاد واحد
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            ابزار آزمایش سناریوهای فرضی برای مدل اصلی <strong>فریمیوم (اشتراک پیشنهادی)</strong> در کنار <strong>بازارچه مکمل خوابگاهی</strong>. تمام اعداد پیش‌فرض فرضیه‌محور هستند و برای اعتبارسنجی پایلوت طراحی شده‌اند.
          </p>
        </div>
        <div className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30 self-start sm:self-auto">
          سناریوی فرضی / آزمایش حساسیت (تومان)
        </div>
      </div>

      {/* TAM / SAM / SOM Concentric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {/* TAM */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 relative overflow-hidden space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border border-blue-200/70 dark:border-transparent">
              کل بازار در دسترس (TAM)
            </span>
            <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
            ۳,۲۰۰,۰۰۰
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
            کل جمعیت دانشجویان دانشگاه‌های دولتی، آزاد، پیام‌نور و غیرانتفاعی سراسر کشور.
          </p>
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500">
            <span>سقف نهایی مقیاس‌پذیری</span>
            <span className="font-bold text-blue-600 dark:text-blue-400">۱۰۰٪ بازار</span>
          </div>
        </div>

        {/* SAM */}
        <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-slate-900/80 border border-indigo-200 dark:border-indigo-500/30 relative overflow-hidden space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-transparent">
              بازار قابل دسترس مستقیم (SAM)
            </span>
            <Target className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="text-2xl font-black text-indigo-900 dark:text-indigo-200 font-mono">
            ۱,۱۰۰,۰۰۰
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
            دانشجویان دوره‌های کارشناسی و ارشد دانشگاه‌های دولتی و واحدهای جامع با نرخ اقامت خوابگاهی بالا.
          </p>
          <div className="pt-2 border-t border-indigo-200/70 dark:border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500">
            <span>بخش پربازده و متمرکز</span>
            <span className="font-bold text-indigo-600 dark:text-indigo-400">۳۴.۳٪ از کل TAM</span>
          </div>
        </div>

        {/* SOM */}
        <div className="p-4 rounded-2xl bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-950/40 dark:to-slate-900/90 border border-emerald-300 dark:border-emerald-500/40 relative overflow-hidden space-y-2 ring-1 ring-emerald-500/15 dark:ring-emerald-500/20">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300">
              هدف فاز اول پرتاب (SOM)
            </span>
            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-700 dark:text-emerald-300 font-mono">
            ۱۱۰,۰۰۰
          </div>
          <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
            دانشجویان دانشگاه‌های تهران، صنعتی شریف، امیرکبیر، علم‌وصنعت و شهید بهشتی در پایلوت نخست.
          </p>
          <div className="pt-2 border-t border-emerald-200 dark:border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
            <span>سهم هدف سال اول</span>
            <span className="font-bold text-emerald-700 dark:text-emerald-400">۱۰٪ از بازار SAM</span>
          </div>
        </div>
      </div>

      {/* Interactive Revenue & Unit Economics Simulator */}
      <div className="p-4 sm:p-6 rounded-2xl bg-slate-50/70 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 space-y-5">
        <div className="flex items-center gap-2">
          <Calculator className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
            شبیه‌ساز تعاملی جریان‌های درآمدی و حاشیه سود ناخالص:
          </h4>
        </div>

        {/* 4 Interactive Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Slider 1: Active Users */}
          <div className="p-3.5 rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-700 dark:text-slate-300 font-medium">کاربران فعال سال اول (فرضی):</span>
              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                {activeUsers.toLocaleString('fa-IR')} کاربر
              </span>
            </div>
            <input
              type="range"
              min={5000}
              max={100000}
              step={5000}
              value={activeUsers}
              onChange={(e) => setActiveUsers(Number(e.target.value))}
              className="w-full accent-emerald-600 dark:accent-emerald-500 bg-slate-200 dark:bg-slate-800 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 tabular-nums">
              <span>۵,۰۰۰</span>
              <span>۵۰,۰۰۰</span>
              <span>۱۰۰,۰۰۰</span>
            </div>
          </div>

          {/* Slider 2: PRO Conversion */}
          <div className="p-3.5 rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-700 dark:text-slate-300 font-medium">نرخ تبدیل فریمیوم به پلاس (فرضی):</span>
              <span className="font-mono font-bold text-indigo-700 dark:text-indigo-400 tabular-nums">
                {proConversionRate}٪
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              step={0.5}
              value={proConversionRate}
              onChange={(e) => setProConversionRate(Number(e.target.value))}
              className="w-full accent-indigo-600 dark:accent-indigo-500 bg-slate-200 dark:bg-slate-800 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 tabular-nums">
              <span>۱٪ (بدبینانه)</span>
              <span>۴.۵٪ (مبنا)</span>
              <span>۱۰٪ (خوش‌بینانه)</span>
            </div>
          </div>

          {/* Slider 3: Monthly PRO Price */}
          <div className="p-3.5 rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-700 dark:text-slate-300 font-medium">قیمت آزمایشی اشتراک پلاس:</span>
              <span className="font-mono font-bold text-cyan-700 dark:text-cyan-400 tabular-nums">
                {proPriceToman.toLocaleString('fa-IR')} ت
              </span>
            </div>
            <input
              type="range"
              min={15000}
              max={50000}
              step={2000}
              value={proPriceToman}
              onChange={(e) => setProPriceToman(Number(e.target.value))}
              className="w-full accent-cyan-600 dark:accent-cyan-500 bg-slate-200 dark:bg-slate-800 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 tabular-nums">
              <span>۱۵,۰۰۰ ت</span>
              <span>۲۹,۰۰۰ ت</span>
              <span>۵۰,۰۰۰ ت</span>
            </div>
          </div>

          {/* Slider 4: Complementary Marketplace Commission */}
          <div className="p-3.5 rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-700 dark:text-slate-300 font-medium">کارمزد بازارچه مکمل:</span>
              <span className="font-mono font-bold text-amber-700 dark:text-amber-400 tabular-nums">
                {marketplaceCommissionPct}٪
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={10}
              step={1}
              value={marketplaceCommissionPct}
              onChange={(e) => setMarketplaceCommissionPct(Number(e.target.value))}
              className="w-full accent-amber-600 dark:accent-amber-500 bg-slate-200 dark:bg-slate-800 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 tabular-nums">
              <span>۰٪ (رایگان)</span>
              <span>۵٪ (استاندارد)</span>
              <span>۱۰٪</span>
            </div>
          </div>
        </div>

        {/* Calculated Financial Dashboard Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {/* Monthly MRR */}
          <div className="p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <span className="text-[10px] text-slate-500 dark:text-slate-400">درآمد ماهانه شبیه‌سازی‌شده (MRR):</span>
            <div className="text-base sm:text-lg font-black text-slate-900 dark:text-white font-mono mt-1 tabular-nums">
              {Math.round(totalMonthlyGross / 1000000).toLocaleString('fa-IR')} میلیون ت
            </div>
            <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold mt-0.5 block tabular-nums">
              {proSubscribers.toLocaleString('fa-IR')} مشترک پلاس (فرضی)
            </span>
          </div>

          {/* Annual ARR */}
          <div className="p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <span className="text-[10px] text-slate-500 dark:text-slate-400">سهم فریمیوم در سال تحصیلی:</span>
            <div className="text-base sm:text-lg font-black text-emerald-700 dark:text-emerald-400 font-mono mt-1 tabular-nums">
              {Math.round(annualSubscriptionRevenue / 1000000).toLocaleString('fa-IR')} میلیون ت
            </div>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-500 font-semibold mt-0.5 block tabular-nums">
              بازارچه مکمل: {Math.round(annualMarketplaceRevenue / 1000000).toLocaleString('fa-IR')} م ت
            </span>
          </div>

          {/* Infrastructure Cost */}
          <div className="p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <span className="text-[10px] text-slate-500 dark:text-slate-400">برآورد هزینه سرور و پیامک:</span>
            <div className="text-base sm:text-lg font-black text-rose-600 dark:text-rose-400 font-mono mt-1 tabular-nums">
              {Math.round(annualInfrastructureCost / 1000000).toLocaleString('fa-IR')} میلیون ت
            </div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 block tabular-nums">
              فرض ۲,۲۰۰ ت به ازای هر کاربر
            </span>
          </div>

          {/* Net Margin */}
          <div className="p-3.5 rounded-xl bg-gradient-to-br from-emerald-50 to-white dark:from-emerald-950/40 dark:to-slate-950 border border-emerald-300 dark:border-emerald-500/30">
            <span className="text-[10px] text-emerald-800 dark:text-emerald-300 font-medium">تراز عملیاتی شبیه‌سازی‌شده:</span>
            <div className="text-base sm:text-lg font-black text-emerald-700 dark:text-emerald-300 font-mono mt-1 tabular-nums">
              {Math.round(netAnnualMargin / 1000000).toLocaleString('fa-IR')} میلیون ت
            </div>
            <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold mt-0.5 block tabular-nums">
              حاشیه تئوریک: {marginPercentage}٪
            </span>
          </div>
        </div>

        <p className="text-[11px] text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-700/40 rounded-xl p-3 leading-relaxed">
          ⚠️ <strong>تذکر روش‌شناسی:</strong> اعداد بالا بیانگر درآمد واقعی نیستند و بر پایه مفروضات آزمایشگاهی جهت بررسی حساسیت مدل <strong>فریمیوم (هسته اصلی) + بازارچه مکمل</strong> محاسبه می‌شوند. قیمت نهایی اشتراک پلاس پس از آزمون Van Westendorp در پایلوت تعیین می‌گردد.
        </p>
      </div>
    </div>
  );
};
