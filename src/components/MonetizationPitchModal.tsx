import React from 'react';
import { 
  Sparkles, 
  X, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  DollarSign, 
  Users, 
  Zap, 
  ShoppingBag,
  ArrowRight,
  Flame
} from 'lucide-react';

interface MonetizationPitchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGoToMarket: () => void;
}

export const MonetizationPitchModal: React.FC<MonetizationPitchModalProps> = ({
  isOpen,
  onClose,
  onGoToMarket,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto border border-slate-200 dark:border-slate-800 shadow-2xl p-4 sm:p-8 space-y-5 sm:space-y-6 text-right">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                نقشه راه درآمدزایی یکپارچه ترم‌یار (فریمیوم + بازارچه مکمل خوابگاهی)
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                هم‌راستا با گزارش تحلیلی فاز دوم: مدل اصلی اشتراک فریمیوم در کنار خدمات مبادلاتی دانشجویی
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* The Verdict Banner */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-500/10 via-emerald-500/10 to-cyan-500/10 border border-indigo-500/30 space-y-2">
          <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-extrabold text-sm">
            <Flame className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>استراتژی هم‌سو: هسته فریمیوم برای مدیریت ترم + بازارچه مکمل درون‌دانشگاهی</span>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            در فاز ۲ تحلیل کسب‌وکار، مشخص شد که <strong>مدیریت برنامه هفتگی، تکالیف، امتحانات و خزانه جزوات باید همیشه در سطح رایگان</strong> باقی بماند تا عادت روزانه دانشجو شکل گیرد. درآمد اصلی از ارتقای اختیاری به <strong>نسخه پیشنهادی پلاس/پریمیوم (همگام‌سازی ابری چنددستگاهی، آرشیو چندترمی و یادآورهای هوشمند)</strong> به دست می‌آید و <strong>بازارچه خوابگاهی</strong> به عنوان جریان مکمل با کارمزد شفاف روی رزرو کالاها عمل می‌کند (در حال حاضر به صورت شبیه‌سازی دانشگاهی بدون پرداخت بانکی واقعی).
          </p>
        </div>

        {/* 3 Pillars of Success */}
        <div className="space-y-3">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-indigo-600" />
            <span>چرا ترکیب فریمیوم و بازارچه خوابگاهی (Hyperlocal Complement) کارآمد است؟</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-1.5">
              <strong className="block text-slate-900 dark:text-white font-bold text-xs">
                ۱. پایه رایگان و ماندگاری روزانه (Freemium Hook)
              </strong>
              <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
                واردکردن خودکار برنامه گلستان (گزارش ۸۸) و مدیریت تکالیف به صورت رایگان، دانشجو را هر روز به سامانه برمی‌گرداند و نیاز به همگام‌سازی بین ترم‌ها را ایجاد می‌کند.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-1.5">
              <strong className="block text-slate-900 dark:text-white font-bold text-xs">
                ۲. بازارچه مکمل با تحویل ۳ دقیقه‌ای
              </strong>
              <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
                دانشجوی حاضر در سامانه، برای ابزارهایی مثل ماشین حساب یا لوازم خوابگاهی هزینه پست نمی‌دهد و با صدور پیش‌فاکتور، کالا را در لابی خوابگاه تحویل می‌گیرد.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-1.5">
              <strong className="block text-slate-900 dark:text-white font-bold text-xs">
                ۳. جلوگیری از دور زدن پلتفرم
              </strong>
              <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
                اطلاعات تماس مستقیم فروشنده پس از ثبت درخواست رسمی و صدور پیش‌فاکتور درون‌سامانه‌ای نمایش داده می‌شود تا تاریخچه تعامل و ودیعه مستند بماند.
              </p>
            </div>

          </div>
        </div>

        {/* Unified Revenue Architecture */}
        <div className="space-y-3">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-emerald-600" />
            <span>جریان‌های درآمدی پیشنهادی (مدل اصلی + جریان مکمل):</span>
          </h3>

          <div className="space-y-2.5 text-xs">
            
            <div className="flex items-start gap-3 p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/50">
              <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                ۱
              </span>
              <div>
                <strong className="block font-bold text-slate-900 dark:text-white text-xs">
                  جریان اصلی — اشتراک پیشنهادی ترمیار پلاس (Freemium Pro):
                </strong>
                <p className="text-slate-600 dark:text-slate-400 text-[11px] mt-0.5 leading-relaxed">
                  بکاپ‌گیری ابری میان موبایل و لپ‌تاپ، آرشیو نامحدود ترم‌های گذشته، یادآورهای پیامکی/تلگرامی و تحلیل‌های چندترمی (قیمت‌گذاری نهایی منوط به آزمون میدان Van Westendorp است و در نسخه فعلی شبیه‌سازی تئوریک است).
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40">
              <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                ۲
              </span>
              <div>
                <strong className="block font-bold text-slate-900 dark:text-white text-xs">
                  جریان مکمل — کارمزد قابل تنظیم و پیش‌فاکتور بازارچه خوابگاهی:
                </strong>
                <p className="text-slate-600 dark:text-slate-400 text-[11px] mt-0.5 leading-relaxed">
                  در بازارچه مکمل خوابگاهی، هنگام ثبت درخواست و صدور پیش‌فاکتور، کارمزد پلتفرم (پیش‌فرض ۵٪ و قابل تنظیم در پنل بازارچه) و ودیعه امانت محاسبه می‌شود. فرآیند پرداخت این بخش در نسخه کنونی <strong>شبیه‌سازی دانشگاهی</strong> است.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50">
              <span className="w-6 h-6 rounded-lg bg-slate-700 text-white font-bold text-xs flex items-center justify-center shrink-0">
                ۳
              </span>
              <div>
                <strong className="block font-bold text-slate-900 dark:text-white text-xs">
                  آگهی فوری («کی داره؟») و بسته‌های پایان ترم (آتی):
                </strong>
                <p className="text-slate-600 dark:text-slate-400 text-[11px] mt-0.5 leading-relaxed">
                  پین‌کردن اختیاری درخواست‌های اضطراری شب امتحان و بسته‌های واگذاری پایان ترم به ورودی‌های جدید به عنوان جریان‌های توسعه آتی پس از پایداری کاربر فعال.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Trust & Safety Solution */}
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-amber-900 dark:text-amber-200">
            <ShieldCheck className="w-4 h-4 text-amber-600" />
            <span>توجه شفاف دانشگاهی (حالت شبیه‌سازی):</span>
          </div>
          <p className="text-amber-800 dark:text-amber-300 text-[11px] leading-relaxed">
            در نسخه فعلی وب‌اپلیکیشن، تمامی پرداخت‌ها، اشتراک پلاس و پیش‌فاکتورهای بازارچه برای نمایش و ارزیابی فرآیند در پروژه درس تجارت الکترونیک شبیه‌سازی شده‌اند و هیچ تراکنش بانکی واقعی (شاپرکی) یا احراز هویت سمت سرور متصل نیست.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            بستن پنجره
          </button>

          <button
            onClick={() => {
              onClose();
              onGoToMarket();
            }}
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/30 flex items-center gap-2 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>مشاهده و تست بازارچه در ترم‌یار</span>
          </button>
        </div>

      </div>
    </div>
  );
};
