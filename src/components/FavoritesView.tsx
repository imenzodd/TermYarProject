import React, { useState } from 'react';
import {
  Heart,
  ShoppingBag,
  BookOpen,
  FileCheck,
  MapPin,
  ArrowRight,
  Calendar,
  CheckCircle2,
} from 'lucide-react';
import { Course, MarketItem, Task } from '../types';
import { formatToman, toPersianDigits } from '../utils/persian';
import { BackButton } from './BackButton';

interface FavoritesViewProps {
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  marketItems: MarketItem[];
  courses: Course[];
  tasks: Task[];
  lang?: 'en' | 'fa';
  onNavigateTab: (tab: string) => void;
  onBack?: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  favoriteIds,
  onToggleFavorite,
  marketItems,
  courses,
  tasks,
  lang = 'fa',
  onNavigateTab,
  onBack,
}) => {
  const [filterType, setFilterType] = useState<'all' | 'market' | 'course' | 'task'>('all');
  const isFa = lang === 'fa';

  const favoritedMarket = marketItems.filter((item) => favoriteIds.includes(item.id));
  const favoritedCourses = courses.filter((c) => favoriteIds.includes(c.id));
  const favoritedTasks = tasks.filter((t) => favoriteIds.includes(t.id));

  const totalCount = favoritedMarket.length + favoritedCourses.length + favoritedTasks.length;

  const isSelectedCategoryEmpty =
    (filterType === 'all' && totalCount === 0) ||
    (filterType === 'market' && favoritedMarket.length === 0) ||
    (filterType === 'course' && favoritedCourses.length === 0) ||
    (filterType === 'task' && favoritedTasks.length === 0);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-3">
          {onBack && (
            <BackButton
              onBack={onBack}
              previousPageName={isFa ? 'داشبورد' : 'Dashboard'}
              lang={lang}
            />
          )}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-500 flex items-center justify-center">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                {isFa ? 'نشان‌شده‌ها و مورد علاقه‌ها' : 'Favorites & Bookmarks'}
              </h1>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {isFa
                ? 'دسترسی سریع به اقلام بازارچه خوابگاهی، دروس و تکالیف نشان‌شده شما'
                : 'Quick access to your saved dorm items, courses, and pinned tasks'}
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-medium overflow-x-auto no-scrollbar max-w-full">
          <button
            type="button"
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              filterType === 'all'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-2xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isFa ? 'همه' : 'All'} ({toPersianDigits(totalCount)})
          </button>
          <button
            type="button"
            onClick={() => setFilterType('market')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              filterType === 'market'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-2xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isFa ? 'اقلام بازارچه' : 'Marketplace'} ({toPersianDigits(favoritedMarket.length)})
          </button>
          <button
            type="button"
            onClick={() => setFilterType('course')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              filterType === 'course'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-2xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isFa ? 'دروس' : 'Courses'} ({toPersianDigits(favoritedCourses.length)})
          </button>
          <button
            type="button"
            onClick={() => setFilterType('task')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              filterType === 'task'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-2xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isFa ? 'تکالیف مهم' : 'Tasks'} ({toPersianDigits(favoritedTasks.length)})
          </button>
        </div>
      </div>

      {/* Category-aware Empty State */}
      {isSelectedCategoryEmpty && (
        <div className="dash-card p-10 text-center max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-500 flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {filterType === 'market'
              ? 'هیچ کالایی از بازارچه نشان نشده است'
              : filterType === 'course'
              ? 'هیچ درسی نشان نشده است'
              : filterType === 'task'
              ? 'هیچ تکلیف یا امتحانی نشان نشده است'
              : isFa
              ? 'هنوز موردی را نشان نکرده‌اید'
              : 'No favorites saved yet'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {filterType === 'task'
              ? 'با زدن آیکون قلب در بخش «تکالیف و امتحانات»، وظایف مهم خود را برای دسترسی سریع در اینجا ذخیره کنید.'
              : filterType === 'course'
              ? 'با زدن آیکون قلب روی کارت هر درس در بخش «دروس من»، درس‌های کلیدی ترم را پین کنید.'
              : 'با کلیک بر روی آیکون قلب در بازارچه خوابگاهی، دروس یا تکالیف، موارد دلخواه خود را برای دسترسی سریع ذخیره کنید.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigateTab('marketplace')}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{isFa ? 'مشاهده بازارچه خوابگاه' : 'Browse Marketplace'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('courses')}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isFa ? 'دروس من' : 'View Courses'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('tasks')}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <FileCheck className="w-3.5 h-3.5" />
              <span>{isFa ? 'تکالیف و امتحانات' : 'View Tasks'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Favorited Marketplace Items Section */}
      {(filterType === 'all' || filterType === 'market') && favoritedMarket.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-200">
            <ShoppingBag className="w-4 h-4 text-indigo-600" />
            <span>{isFa ? 'اقلام نشان‌شده بازارچه خوابگاهی' : 'Saved Marketplace Items'}</span>
            <span className="text-xs bg-indigo-50 dark:bg-indigo-950 text-indigo-600 px-2 py-0.5 rounded-full font-semibold">
              {toPersianDigits(favoritedMarket.length)}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {favoritedMarket.map((item) => (
              <div
                key={item.id}
                className="dash-card p-4 flex flex-col justify-between hover:shadow-md transition-shadow relative group"
              >
                <button
                  type="button"
                  onClick={() => onToggleFavorite(item.id)}
                  title="حذف از نشان‌شده‌ها"
                  className="absolute top-3 right-3 p-1.5 rounded-full bg-white/90 dark:bg-slate-800/90 text-rose-500 hover:bg-rose-50 shadow-xs z-10 transition-colors cursor-pointer"
                >
                  <Heart className="w-4 h-4 fill-current" />
                </button>

                <div>
                  <div className="w-full h-32 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 mb-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1 mb-1">
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mb-2">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span>{item.dormLocation}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    {item.dealType === 'rent' || item.dealType === 'both' ? (
                      <span className="font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">
                        {isFa ? `${formatToman(item.rentPriceDaily || 0)} روزانه` : `$${item.rentPriceDaily || 10}/day`}
                      </span>
                    ) : (
                      <span className="font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                        {isFa ? `${formatToman(item.sellPrice || 0)} خرید` : `$${item.sellPrice || 50} Buy`}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('marketplace')}
                    className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isFa ? 'مشاهده و رزرو' : 'View Item'}</span>
                    <ArrowRight className="w-3 h-3 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Favorited Courses Section */}
      {(filterType === 'all' || filterType === 'course') && favoritedCourses.length > 0 && (
        <div className="space-y-3 pt-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-200">
            <BookOpen className="w-4 h-4 text-emerald-600" />
            <span>{isFa ? 'دروس پین‌شده' : 'Pinned Courses'}</span>
            <span className="text-xs bg-emerald-50 dark:bg-emerald-950 text-emerald-600 px-2 py-0.5 rounded-full font-semibold">
              {toPersianDigits(favoritedCourses.length)}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {favoritedCourses.map((c) => (
              <div key={c.id} className="dash-card p-4 relative group space-y-3">
                <button
                  type="button"
                  onClick={() => onToggleFavorite(c.id)}
                  title="حذف از نشان‌شده‌ها"
                  className="absolute top-3 left-3 p-1.5 rounded-full bg-slate-50 dark:bg-slate-800 text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <Heart className="w-4 h-4 fill-current" />
                </button>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 font-bold text-xs shrink-0">
                    {c.code.slice(0, 4)}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {c.name}
                    </h4>
                    <div className="text-[11px] text-slate-400 truncate">
                      {c.code} • {c.professor}
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-slate-500">
                    <span>{isFa ? 'پیشرفت سرفصل' : 'Progress'}</span>
                    <span className="font-bold tabular-nums">{toPersianDigits(c.progress)}٪</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="h-1.5 rounded-full bg-indigo-600"
                      style={{ width: `${c.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Favorited Tasks Section */}
      {(filterType === 'all' || filterType === 'task') && favoritedTasks.length > 0 && (
        <div className="space-y-3 pt-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-200">
            <FileCheck className="w-4 h-4 text-rose-500" />
            <span>{isFa ? 'تکالیف و امتحانات مهم' : 'Pinned Tasks & Exams'}</span>
            <span className="text-xs bg-rose-50 dark:bg-rose-950 text-rose-600 px-2 py-0.5 rounded-full font-semibold">
              {toPersianDigits(favoritedTasks.length)}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {favoritedTasks.map((task) => (
              <div
                key={task.id}
                className="dash-card p-4 relative group flex flex-col justify-between space-y-3"
              >
                <button
                  type="button"
                  onClick={() => onToggleFavorite(task.id)}
                  title="حذف از نشان‌شده‌ها"
                  className="absolute top-3 left-3 p-1.5 rounded-full bg-slate-50 dark:bg-slate-800 text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <Heart className="w-4 h-4 fill-current" />
                </button>

                <div className="space-y-2 pl-8">
                  <div className="flex items-center gap-1.5">
                    {task.done && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                    <h4
                      className={`text-xs font-bold leading-snug ${
                        task.done
                          ? 'line-through text-slate-400'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {task.title}
                    </h4>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    {task.courseName && (
                      <span className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 font-semibold">
                        {task.courseName}
                      </span>
                    )}
                    <span className="flex items-center gap-1 tabular-nums">
                      <Calendar className="w-3 h-3" />
                      <span>{toPersianDigits(task.date)}</span>
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                  <span
                    className={`px-2 py-0.5 rounded-full font-bold ${
                      task.priority === 'high'
                        ? 'bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-300'
                        : task.priority === 'medium'
                        ? 'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    اولویت {task.priority === 'high' ? 'بالا' : task.priority === 'medium' ? 'متوسط' : 'کم'}
                  </span>

                  <button
                    type="button"
                    onClick={() => onNavigateTab(task.type === 'exam' ? 'exams' : 'tasks')}
                    className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isFa ? 'مدیریت در لیست' : 'Open'}</span>
                    <ArrowRight className="w-3 h-3 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
