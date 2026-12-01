import React, { useState } from 'react';
import {
  ShoppingBag,
  Plus,
  MapPin,
  ShieldCheck,
  Send,
  Phone,
  CheckCircle,
  X,
  Heart,
  Receipt,
  SlidersHorizontal,
  Printer,
  AlertCircle,
  Lock,
  RotateCcw,
  FileText,
  XCircle,
} from 'lucide-react';
import {
  MarketCategory,
  MarketConfig,
  MarketItem,
  MarketTransaction,
  DealType,
  UserProfile,
} from '../types';
import { formatToman, toPersianDigits } from '../utils/persian';
import {
  formatTelegramHandle,
  validateRequiredText,
  validateTelegramHandle,
} from '../utils/validation';
import { BackButton } from './BackButton';

interface MarketplaceViewProps {
  items: MarketItem[];
  user: UserProfile;
  marketConfig: MarketConfig;
  onUpdateMarketConfig: (config: MarketConfig) => void;
  transactions: MarketTransaction[];
  onCreateTransaction: (tx: MarketTransaction) => void;
  onConfirmTransaction: (txId: string) => void;
  onCancelTransaction: (txId: string) => void;
  onOpenNewModal: () => void;
  onOpenNeedRequestTab: () => void;
  searchQuery: string;
  favoriteIds?: string[];
  onToggleFavorite?: (id: string) => void;
  onBack?: () => void;
}

export const MarketplaceView: React.FC<MarketplaceViewProps> = ({
  items,
  user,
  marketConfig,
  onUpdateMarketConfig,
  transactions,
  onCreateTransaction,
  onConfirmTransaction,
  onCancelTransaction,
  onOpenNewModal,
  onOpenNeedRequestTab,
  searchQuery,
  favoriteIds = [],
  onToggleFavorite,
  onBack,
}) => {
  const [subView, setSubView] = useState<'listings' | 'transactions'>('listings');
  const [showCommissionPanel, setShowCommissionPanel] = useState<boolean>(false);

  const [selectedCategory, setSelectedCategory] = useState<MarketCategory | 'all'>('all');
  const [selectedDealType, setSelectedDealType] = useState<DealType | 'all'>('all');
  const [selectedDorm, setSelectedDorm] = useState<string>('all');

  // Active Item Modal & Multi-Step Pro Forma Invoice State
  const [activeItemModal, setActiveItemModal] = useState<MarketItem | null>(null);
  const [selectedDealMode, setSelectedDealMode] = useState<'rent' | 'sell'>('rent');
  const [rentDurationDays, setRentDurationDays] = useState<number>(3);
  const [buyerName, setBuyerName] = useState<string>(user.name || '');
  const [buyerDorm, setBuyerDorm] = useState<string>(user.dormitory || '');
  const [buyerTelegram, setBuyerTelegram] = useState<string>('');
  const [buyerNotes, setBuyerNotes] = useState<string>('');
  const [formErrors, setFormErrors] = useState<string[]>([]);

  const [issuedTransactionId, setIssuedTransactionId] = useState<string | null>(null);
  const [showContactPhone, setShowContactPhone] = useState<boolean>(false);

  const categories: { id: MarketCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'همه اقلام' },
    { id: 'dorm_essentials', label: 'لوازم خوابگاه (قابلمه، کتری، اتو...)' },
    { id: 'engineering_tools', label: 'ابزار مهندسی (ماشین حساب، تخته رسم...)' },
    { id: 'books_notes', label: 'کتاب، جزوه و حل‌المسائل' },
    { id: 'electronics', label: 'دیجیتال و کابل' },
    { id: 'lab_medical', label: 'پزشکی و آزمایشگاه' },
  ];

  const filteredItems = items.filter((item) => {
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
    if (selectedDealType !== 'all') {
      if (selectedDealType === 'rent' && item.dealType === 'sell') return false;
      if (selectedDealType === 'sell' && item.dealType === 'rent') return false;
    }
    if (selectedDorm !== 'all' && !item.dormLocation.includes(selectedDorm)) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchOwner = item.ownerName.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchOwner) return false;
    }
    return true;
  });

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedDealType('all');
    setSelectedDorm('all');
  };

  const openItemModal = (item: MarketItem) => {
    setActiveItemModal(item);
    setSelectedDealMode(item.dealType === 'sell' ? 'sell' : 'rent');
    setRentDurationDays(3);
    setBuyerName(user.name || '');
    setBuyerDorm(user.dormitory || '');
    setBuyerTelegram('');
    setBuyerNotes('');
    setFormErrors([]);
    setShowContactPhone(false);

    // If there is already an active (non-cancelled) transaction for this item, open its invoice
    const existingActiveTx = transactions.find(
      (t) => t.itemId === item.id && t.status !== 'cancelled'
    );
    setIssuedTransactionId(existingActiveTx ? existingActiveTx.id : null);
  };

  const closeItemModal = () => {
    setActiveItemModal(null);
    setIssuedTransactionId(null);
    setShowContactPhone(false);
    setFormErrors([]);
  };

  const computePricing = (item: MarketItem, mode: 'rent' | 'sell', days: number) => {
    const baseAmount =
      mode === 'rent'
        ? (item.rentPriceDaily || 20000) * days
        : item.sellPrice || (item.rentPriceDaily || 50000) * 10;

    // Deposit applies to rentals (fallback to configurable % if item has no fixed deposit)
    const depositAmount =
      mode === 'rent'
        ? item.deposit && item.deposit > 0
          ? item.deposit
          : Math.round((baseAmount * marketConfig.defaultDepositPercent) / 100)
        : 0;

    // Configurable platform commission computed on base transaction amount (NOT on refundable deposit)
    const commissionAmount = Math.round(
      (baseAmount * marketConfig.commissionRatePercent) / 100
    );
    const sellerProceeds = Math.max(0, baseAmount - commissionAmount);
    const totalPayable = baseAmount + depositAmount;

    return {
      baseAmount,
      depositAmount,
      commissionAmount,
      sellerProceeds,
      totalPayable,
    };
  };

  const handleIssueInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeItemModal) return;

    const errors: string[] = [];
    const nameErr = validateRequiredText(buyerName, 'نام متقاضی', 2);
    if (nameErr) errors.push(nameErr);

    const dormErr = validateRequiredText(buyerDorm, 'خوابگاه و شماره اتاق/بلوک', 3);
    if (dormErr) errors.push(dormErr);

    const tgErr = validateTelegramHandle(buyerTelegram, true);
    if (tgErr) errors.push(tgErr);

    if (selectedDealMode === 'rent' && (rentDurationDays < 1 || rentDurationDays > 30)) {
      errors.push('مدت اجاره باید بین ۱ تا ۳۰ روز باشد.');
    }

    if (errors.length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors([]);
    const pricing = computePricing(activeItemModal, selectedDealMode, rentDurationDays);
    const txId = `tx-${Date.now()}`;
    const shortSuffix = String(Date.now()).slice(-4);
    const invoiceNumber = `TY-INV-1405-${shortSuffix}`;

    const newTx: MarketTransaction = {
      id: txId,
      invoiceNumber,
      itemId: activeItemModal.id,
      itemTitle: activeItemModal.title,
      itemCategory: activeItemModal.category,
      dealMode: selectedDealMode,
      rentDays: selectedDealMode === 'rent' ? rentDurationDays : 0,
      buyerName: buyerName.trim(),
      buyerDorm: buyerDorm.trim(),
      buyerTelegram: formatTelegramHandle(buyerTelegram),
      sellerName: activeItemModal.ownerName,
      sellerDorm: activeItemModal.ownerDorm,
      sellerTelegram: activeItemModal.contactTelegram,
      sellerPhone: activeItemModal.contactPhone,
      baseAmount: pricing.baseAmount,
      depositAmount: pricing.depositAmount,
      commissionRatePercent: marketConfig.commissionRatePercent,
      commissionAmount: pricing.commissionAmount,
      sellerProceeds: pricing.sellerProceeds,
      totalPayable: pricing.totalPayable,
      invoiceDateJalali: new Date().toLocaleDateString('fa-IR'),
      createdAtIso: new Date().toISOString(),
      status: 'invoice_issued',
      notes: buyerNotes.trim() || undefined,
    };

    onCreateTransaction(newTx);
    setIssuedTransactionId(txId);
  };

  const activeTransaction = issuedTransactionId
    ? transactions.find((t) => t.id === issuedTransactionId) || null
    : null;

  const getItemStatusBadge = (status: MarketItem['status']) => {
    if (status === 'reserved') {
      return {
        label: 'رزروشده (در انتظار تحویل)',
        className: 'bg-amber-500/90 text-white border-amber-300/40',
      };
    }
    if (status === 'rented') {
      return {
        label: 'اجاره داده‌شده',
        className: 'bg-rose-600/90 text-white border-rose-300/40',
      };
    }
    return {
      label: 'موجود برای درخواست',
      className: 'bg-emerald-600/90 text-white border-emerald-300/40',
    };
  };

  const getTxStatusBadge = (status: MarketTransaction['status']) => {
    if (status === 'simulated_confirmed') {
      return {
        label: 'تاییدشده (شبیه‌سازی امانی)',
        className: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
      };
    }
    if (status === 'cancelled') {
      return {
        label: 'لغوشده',
        className: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
      };
    }
    return {
      label: 'پیش‌فاکتور صادرشده',
      className: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-3">
          {onBack && <BackButton onBack={onBack} previousPageName="داشبورد" />}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="p-2 rounded-xl bg-gradient-to-br from-[#663AF3]/25 to-[#39A7FF]/15 border border-[#663AF3]/30 text-[#65D5FF] shadow-[0_0_15px_rgba(102,58,243,0.3)]">
                <ShoppingBag className="w-5 h-5" />
              </span>
              <h1 className="text-xl sm:text-2xl font-black text-[#F1F3FA]">
                بازارچه و امانت اقلام خوابگاهی
              </h1>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#663AF3]/15 border border-[#663AF3]/30 text-[#65D5FF]">
                امکان مکمل ترم‌یار (شبیه‌سازی دانشگاهی)
              </span>
            </div>
            <p className="text-xs text-[#A6AEC3] mt-1.5">
              ثبت رزرو و صدور پیش‌فاکتور ساختاریافته درون پلتفرم — اطلاعات تماس مستقیم فروشنده تنها پس از ثبت رسمی درخواست آزاد می‌شود.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowCommissionPanel((prev) => !prev)}
            className="btn-secondary-futuristic text-xs px-3 py-2 flex items-center gap-1.5 cursor-pointer font-semibold"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#65D5FF]" />
            <span>کارمزد شبیه‌سازی ({toPersianDigits(marketConfig.commissionRatePercent)}٪)</span>
          </button>

          <button
            type="button"
            onClick={onOpenNeedRequestTab}
            className="btn-secondary-futuristic text-xs px-3.5 py-2 cursor-pointer font-semibold"
          >
            دیوار «کی داره؟»
          </button>

          <button
            type="button"
            onClick={onOpenNewModal}
            className="btn-primary-futuristic text-xs px-4 py-2 flex items-center gap-1.5 cursor-pointer font-bold"
          >
            <Plus className="w-4 h-4" />
            <span>ثبت آگهی کالا</span>
          </button>
        </div>
      </div>

      {/* Commission & Escrow Policy Config Drawer */}
      {showCommissionPanel && (
        <div className="glass-panel p-4 rounded-2xl border border-[#663AF3]/35 space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <div className="font-bold text-[#F1F3FA] flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#65D5FF]" />
              <span>تنظیمات پارامتریک کارمزد و ودیعه بازارچه (شبیه‌سازی فاز ۲)</span>
            </div>
            <button
              type="button"
              onClick={() => setShowCommissionPanel(false)}
              className="text-[#A6AEC3] hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#A6AEC3]">نرخ کارمزد پلتفرم از مبلغ پایه معامله:</span>
                <span className="font-bold text-[#65D5FF] tabular-nums">
                  {toPersianDigits(marketConfig.commissionRatePercent)}٪
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={15}
                step={1}
                value={marketConfig.commissionRatePercent}
                onChange={(e) =>
                  onUpdateMarketConfig({
                    ...marketConfig,
                    commissionRatePercent: Number(e.target.value),
                  })
                }
                className="w-full accent-[#663AF3] cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#A6AEC3]">نرخ ودیعه پیش‌فرض (در نبود ودیعه ثابت):</span>
                <span className="font-bold text-emerald-400 tabular-nums">
                  {toPersianDigits(marketConfig.defaultDepositPercent)}٪
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={60}
                step={5}
                value={marketConfig.defaultDepositPercent}
                onChange={(e) =>
                  onUpdateMarketConfig({
                    ...marketConfig,
                    defaultDepositPercent: Number(e.target.value),
                  })
                }
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>
          </div>
          <p className="text-[11px] text-[#A6AEC3]">
            کارمزد صرفاً از مبلغ واقعی اجاره یا فروش محاسبه می‌شود و مبلغ ودیعه امانی (قابل بازگشت) مشمول کارمزد نمی‌گردد. این تنظیمات بلافاصله در صدور پیش‌فاکتورهای جدید اعمال می‌شوند.
          </p>
        </div>
      )}

      {/* Sub-navigation Tabs: Listings vs Transactions & Invoices */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 p-1 bg-[#11182A]/80 border border-white/[0.08] rounded-xl text-xs">
          <button
            type="button"
            onClick={() => setSubView('listings')}
            className={`px-3.5 py-2 rounded-lg font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
              subView === 'listings'
                ? 'bg-gradient-to-r from-[#663AF3] to-[#39A7FF] text-white shadow-sm'
                : 'text-[#A6AEC3] hover:text-white'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>آگهی‌های بازارچه ({toPersianDigits(items.length)})</span>
          </button>

          <button
            type="button"
            onClick={() => setSubView('transactions')}
            className={`px-3.5 py-2 rounded-lg font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
              subView === 'transactions'
                ? 'bg-gradient-to-r from-[#663AF3] to-[#39A7FF] text-white shadow-sm'
                : 'text-[#A6AEC3] hover:text-white'
            }`}
          >
            <Receipt className="w-3.5 h-3.5" />
            <span>سوابق رزرو و پیش‌فاکتورهای من ({toPersianDigits(transactions.length)})</span>
          </button>
        </div>

        <div className="text-[11px] text-[#A6AEC3] flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-[#39A7FF]" />
          <span>سیاست ضد دور زدن پلتفرم: شماره و تلگرام پس از ثبت درخواست و صدور پیش‌فاکتور آزاد می‌شود.</span>
        </div>
      </div>

      {/* SubView 1: Listings */}
      {subView === 'listings' ? (
        <>
          {/* Filters Bar */}
          <div className="glass-panel p-4 rounded-2xl border border-white/[0.08] shadow-sm space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.06] text-xs">
              <div className="flex items-center gap-1.5 p-1 bg-[#11182A]/80 border border-white/[0.06] rounded-xl">
                <button
                  type="button"
                  onClick={() => setSelectedDealType('all')}
                  className={`px-3 py-1.5 font-medium rounded-lg transition-all cursor-pointer ${
                    selectedDealType === 'all'
                      ? 'bg-gradient-to-r from-[#663AF3] to-[#39A7FF] text-white font-bold shadow-[0_0_15px_rgba(102,58,243,0.4)]'
                      : 'text-[#A6AEC3] hover:text-[#F1F3FA] hover:bg-white/[0.04]'
                  }`}
                >
                  همه آگهی‌ها
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDealType('rent')}
                  className={`px-3 py-1.5 font-medium rounded-lg transition-all cursor-pointer ${
                    selectedDealType === 'rent'
                      ? 'bg-gradient-to-r from-[#663AF3] to-[#39A7FF] text-white font-bold shadow-[0_0_15px_rgba(102,58,243,0.4)]'
                      : 'text-[#A6AEC3] hover:text-[#F1F3FA] hover:bg-white/[0.04]'
                  }`}
                >
                  فقط اجاره روزانه
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDealType('sell')}
                  className={`px-3 py-1.5 font-medium rounded-lg transition-all cursor-pointer ${
                    selectedDealType === 'sell'
                      ? 'bg-gradient-to-r from-[#663AF3] to-[#39A7FF] text-white font-bold shadow-[0_0_15px_rgba(102,58,243,0.4)]'
                      : 'text-[#A6AEC3] hover:text-[#F1F3FA] hover:bg-white/[0.04]'
                  }`}
                >
                  فروش قطعی
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[#A6AEC3]">محدوده خوابگاه:</span>
                <select
                  value={selectedDorm}
                  onChange={(e) => setSelectedDorm(e.target.value)}
                  className="bg-[#11182A]/90 border border-white/[0.08] text-[#F1F3FA] rounded-xl px-3 py-1.5 outline-none cursor-pointer text-xs focus:border-[#663AF3]"
                >
                  <option value="all" className="bg-[#0B1020] text-[#F1F3FA]">همه خوابگاه‌ها</option>
                  <option value="طرشت" className="bg-[#0B1020] text-[#F1F3FA]">خوابگاه‌های طرشت</option>
                  <option value="کوی" className="bg-[#0B1020] text-[#F1F3FA]">کوی دانشگاه</option>
                  <option value="چمران" className="bg-[#0B1020] text-[#F1F3FA]">خوابگاه چمران</option>
                  <option value="هنر" className="bg-[#0B1020] text-[#F1F3FA]">پردیس هنر و معماری</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all cursor-pointer font-medium ${
                    selectedCategory === cat.id
                      ? 'bg-indigo-600 text-white border border-indigo-600 dark:bg-white/[0.12] dark:text-white dark:border-white/[0.2] font-bold shadow-xs'
                      : 'bg-[#11182A]/80 text-[#A6AEC3] hover:text-[#F1F3FA] hover:bg-white/[0.04] border border-white/[0.06]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Items Grid or Empty State */}
          {filteredItems.length === 0 ? (
            <div className="glass-card p-10 text-center rounded-2xl border border-white/[0.08] space-y-3">
              <ShoppingBag className="w-10 h-10 text-[#707B96] mx-auto" />
              <h3 className="font-bold text-sm text-[#F1F3FA]">
                {items.length === 0
                  ? 'هنوز هیچ آگهی‌ای در بازارچه ثبت نشده است'
                  : 'موردی مطابق با این فیلتر یافت نشد'}
              </h3>
              <p className="text-xs text-[#A6AEC3] max-w-md mx-auto">
                می‌توانید فیلترهای دسته‌بندی و خوابگاه را بازنشانی کنید یا اولین آگهی امانت و فروش خوابگاهی را ثبت نمایید.
              </p>
              <div className="flex items-center justify-center gap-2 pt-2">
                {(selectedCategory !== 'all' || selectedDealType !== 'all' || selectedDorm !== 'all') && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="btn-secondary-futuristic text-xs px-4 py-2 flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>پاک‌کردن فیلترها</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onOpenNewModal}
                  className="btn-primary-futuristic text-xs px-4 py-2 flex items-center gap-1.5 cursor-pointer font-bold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>ثبت آگهی جدید</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredItems.map((item) => {
                const statusBadge = getItemStatusBadge(item.status);
                return (
                  <article
                    key={item.id}
                    onClick={() => openItemModal(item)}
                    className="group glass-card-interactive bg-[#0B1020]/75 rounded-2xl border border-white/[0.08] hover:border-[#663AF3]/50 shadow-sm transition-all flex flex-col justify-between overflow-hidden cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] bg-[#11182A] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />

                      <div className="absolute top-2.5 right-2.5 flex flex-col items-start gap-1">
                        <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold bg-white/95 dark:bg-[#0B1020]/85 text-slate-900 dark:text-[#F1F3FA] border border-slate-200 dark:border-white/[0.1] backdrop-blur-md shadow-xs">
                          {item.dealType === 'rent' ? 'اجاره روزانه' : item.dealType === 'sell' ? 'فروشی' : 'اجاره / فروش'}
                        </span>
                        <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border backdrop-blur-md ${statusBadge.className}`}>
                          {statusBadge.label}
                        </span>
                      </div>

                      {onToggleFavorite && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(item.id);
                          }}
                          title={favoriteIds.includes(item.id) ? 'حذف از نشان‌شده‌ها' : 'افزودن به نشان‌شده‌ها'}
                          className={`absolute top-2.5 left-2.5 p-1.5 rounded-full backdrop-blur-md transition-all shadow-xs cursor-pointer ${
                            favoriteIds.includes(item.id)
                              ? 'bg-rose-500 text-white scale-105 shadow-[0_0_12px_rgba(244,63,94,0.4)]'
                              : 'bg-slate-900/70 text-white/90 hover:text-white hover:bg-slate-900 border border-white/20'
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${favoriteIds.includes(item.id) ? 'fill-current' : ''}`} />
                        </button>
                      )}

                      <div className="absolute bottom-2 right-2 left-2 flex items-center justify-between text-[10px] text-slate-900 dark:text-white bg-white/95 dark:bg-[#0B1020]/85 border border-slate-200 dark:border-white/[0.08] backdrop-blur-md px-2.5 py-1 rounded-lg shadow-xs">
                        <div className="flex items-center gap-1 truncate">
                          <MapPin className="w-3 h-3 text-[#39A7FF] shrink-0" />
                          <span className="truncate font-medium">{item.dormLocation}</span>
                        </div>
                        <span className="shrink-0 text-slate-600 dark:text-[#A6AEC3]">{item.condition}</span>
                      </div>
                    </div>

                    <div className="p-3.5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <h3 className="font-bold text-xs sm:text-sm text-[#F1F3FA] line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-[11px] text-[#A6AEC3] mt-1 line-clamp-2">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-white/[0.08] space-y-1">
                        {item.rentPriceDaily && (
                          <div className="flex items-baseline justify-between text-xs">
                            <span className="text-[#A6AEC3] text-[11px]">کرایه روزانه:</span>
                            <span className="font-extrabold text-[#F1F3FA] tabular-nums">
                              {formatToman(item.rentPriceDaily)}
                              <span className="text-[10px] font-normal text-[#707B96]"> / روز</span>
                            </span>
                          </div>
                        )}

                        {item.sellPrice && (
                          <div className="flex items-baseline justify-between text-xs">
                            <span className="text-[#A6AEC3] text-[11px]">قیمت فروش:</span>
                            <span className="font-bold text-[#F1F3FA] tabular-nums">
                              {formatToman(item.sellPrice)}
                            </span>
                          </div>
                        )}

                        {item.deposit && (
                          <div className="text-[10px] text-[#707B96] flex items-center justify-between">
                            <span>ودیعه امانت:</span>
                            <span className="tabular-nums">{formatToman(item.deposit)} یا کارت دانشجویی</span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-[#A6AEC3] pt-1">
                        <span>{item.ownerName}</span>
                        <span className="text-[#65D5FF] font-semibold group-hover:underline">
                          {item.status === 'available' ? 'ثبت درخواست و پیش‌فاکتور ←' : 'مشاهده وضعیت رزرو ←'}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      ) : (
        /* SubView 2: Saved Reservations & Invoices */
        <div className="space-y-4">
          {transactions.length === 0 ? (
            <div className="glass-card p-12 text-center rounded-2xl border border-white/[0.08] space-y-3">
              <Receipt className="w-10 h-10 text-[#707B96] mx-auto" />
              <h3 className="font-bold text-sm text-[#F1F3FA]">
                هنوز پیش‌فاکتور یا رزروی در بازارچه ثبت نکرده‌اید
              </h3>
              <p className="text-xs text-[#A6AEC3] max-w-md mx-auto">
                با انتخاب هر کالا از تب آگهی‌ها و تکمیل فرم درخواست، پیش‌فاکتور ساختاریافته صادر و در این بخش ذخیره می‌شود.
              </p>
              <button
                type="button"
                onClick={() => setSubView('listings')}
                className="btn-primary-futuristic text-xs px-4 py-2 cursor-pointer font-bold"
              >
                بازگشت به آگهی‌های بازارچه
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {transactions.map((tx) => {
                const badge = getTxStatusBadge(tx.status);
                return (
                  <div
                    key={tx.id}
                    className="glass-card p-5 rounded-2xl border border-white/[0.08] space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-white/[0.06]">
                      <div>
                        <div className="font-mono text-[11px] text-[#65D5FF] font-bold">
                          {tx.invoiceNumber}
                        </div>
                        <h3 className="font-bold text-sm text-[#F1F3FA] mt-0.5">
                          {tx.itemTitle}
                        </h3>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${badge.className}`}>
                        {badge.label}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs text-[#A6AEC3]">
                      <div>
                        نوع معامله:{' '}
                        <strong className="text-[#F1F3FA]">
                          {tx.dealMode === 'rent' ? `اجاره (${toPersianDigits(tx.rentDays)} روز)` : 'خرید قطعی'}
                        </strong>
                      </div>
                      <div>
                        تاریخ صدور: <strong className="text-[#F1F3FA]">{tx.invoiceDateJalali}</strong>
                      </div>
                      <div>
                        متقاضی: <strong className="text-[#F1F3FA]">{tx.buyerName}</strong>
                      </div>
                      <div>
                        صاحب کالا: <strong className="text-[#F1F3FA]">{tx.sellerName}</strong>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[#11182A]/80 border border-white/[0.06] space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[#A6AEC3]">مبلغ پایه:</span>
                        <span className="font-bold text-[#F1F3FA] tabular-nums">{formatToman(tx.baseAmount)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#A6AEC3]">کارمزد شبیه‌سازی ({toPersianDigits(tx.commissionRatePercent)}٪ از مبلغ پایه):</span>
                        <span className="text-amber-300 tabular-nums">{formatToman(tx.commissionAmount)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#A6AEC3]">ودیعه امانت (قابل عودت):</span>
                        <span className="text-[#F1F3FA] tabular-nums">{formatToman(tx.depositAmount)}</span>
                      </div>
                      <div className="flex justify-between pt-1 border-t border-white/[0.06] font-extrabold text-[#65D5FF]">
                        <span>مجموع قابل پرداخت (شبیه‌سازی):</span>
                        <span className="tabular-nums">{formatToman(tx.totalPayable)}</span>
                      </div>
                    </div>

                    {tx.status !== 'cancelled' && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="flex items-center gap-2 text-[11px] text-emerald-300 font-mono">
                          {tx.sellerTelegram && <span>تلگرام فروشنده: {tx.sellerTelegram}</span>}
                        </div>
                        <div className="flex items-center gap-2">
                          {tx.status === 'invoice_issued' && (
                            <button
                              type="button"
                              onClick={() => onConfirmTransaction(tx.id)}
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                            >
                              تایید نهایی رزرو (شبیه‌سازی)
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onCancelTransaction(tx.id)}
                            className="px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 text-xs font-semibold cursor-pointer"
                          >
                            لغو رزرو
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Item Details + Step 1 Form + Step 2 Structured Pro Forma Invoice Modal */}
      {activeItemModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className="glass-panel bg-[#0B1020]/95 backdrop-blur-2xl rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto border border-white/[0.12] shadow-2xl p-4 sm:p-6 space-y-4 text-right">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <div className="flex items-center gap-2">
                <Receipt className="w-4 h-4 text-[#65D5FF]" />
                <span className="font-extrabold text-sm text-[#F1F3FA]">
                  {activeTransaction ? `پیش‌فاکتور رسمی شبیه‌سازی‌شده (${activeTransaction.invoiceNumber})` : 'ثبت درخواست و صدور پیش‌فاکتور'}
                </span>
              </div>
              <button
                type="button"
                onClick={closeItemModal}
                className="p-1.5 rounded-lg text-[#707B96] hover:text-[#F1F3FA] hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step 2: Structured Pro Forma Invoice */}
            {activeTransaction ? (
              <div className="space-y-4">
                {/* Academic Simulation Warning Banner */}
                <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-200 text-xs flex items-start gap-2 leading-5">
                  <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong>شبیه‌سازی دانشگاهی — بدون درگاه بانکی واقعی:</strong>{' '}
                    این پیش‌فاکتور جهت مستندسازی منطق واسطه‌گری، کارمزد و امانت‌داری در سامانه ترمیار صادر شده و هیچ تراکنش واقعی شاپرک در مرورگر انجام نمی‌شود.
                  </div>
                </div>

                {/* Pro Forma Invoice Box */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#11182A] border border-white/[0.1] space-y-3 text-xs">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                    <div>
                      <div className="text-[11px] text-[#A6AEC3]">شماره پیش‌فاکتور</div>
                      <div className="font-mono font-black text-sm text-[#65D5FF]">
                        {activeTransaction.invoiceNumber}
                      </div>
                    </div>
                    <div className="text-left">
                      <div className="text-[11px] text-[#A6AEC3]">تاریخ صدور (شمسی)</div>
                      <div className="font-bold text-[#F1F3FA]">{activeTransaction.invoiceDateJalali}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-3 border-b border-white/[0.08]">
                    <div className="space-y-1">
                      <div className="text-[11px] text-[#707B96]">مشخصات متقاضی (خریدار/مستأجر)</div>
                      <div className="font-bold text-[#F1F3FA]">{activeTransaction.buyerName}</div>
                      <div className="text-[#A6AEC3]">{activeTransaction.buyerDorm}</div>
                      <div className="font-mono text-[#65D5FF]">{activeTransaction.buyerTelegram}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-[11px] text-[#707B96]">مشخصات ارائه‌دهنده (فروشنده)</div>
                      <div className="font-bold text-[#F1F3FA]">{activeTransaction.sellerName}</div>
                      <div className="text-[#A6AEC3]">{activeTransaction.sellerDorm}</div>
                      <div className="text-emerald-300 font-semibold">تماس مستقیم پس از صدور آزاد شد</div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-[#A6AEC3]">کالا / خدمت:</span>
                      <span className="font-bold text-[#F1F3FA]">{activeTransaction.itemTitle}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A6AEC3]">نوع و مدت:</span>
                      <span className="font-semibold text-[#F1F3FA]">
                        {activeTransaction.dealMode === 'rent'
                          ? `اجاره روزانه (${toPersianDigits(activeTransaction.rentDays)} روز)`
                          : 'خرید قطعی'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A6AEC3]">مبلغ پایه معامله:</span>
                      <span className="font-bold text-[#F1F3FA] tabular-nums">
                        {formatToman(activeTransaction.baseAmount)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A6AEC3]">
                        کارمزد شبیه‌سازی پلتفرم ({toPersianDigits(activeTransaction.commissionRatePercent)}٪ کسر از سهم فروشنده):
                      </span>
                      <span className="font-semibold text-amber-300 tabular-nums">
                        {formatToman(activeTransaction.commissionAmount)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A6AEC3]">خالص دریافتی فروشنده پس از کسر کارمزد:</span>
                      <span className="font-semibold text-emerald-300 tabular-nums">
                        {formatToman(activeTransaction.sellerProceeds)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A6AEC3]">ودیعه امانت (قابل بازگشت هنگام تحویل سالم):</span>
                      <span className="font-semibold text-[#F1F3FA] tabular-nums">
                        {formatToman(activeTransaction.depositAmount)}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-white/[0.1] text-sm font-black text-[#65D5FF]">
                      <span>جمع کل قابل پرداخت توسط متقاضی:</span>
                      <span className="tabular-nums">{formatToman(activeTransaction.totalPayable)}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons on Invoice */}
                <div className="flex flex-wrap items-center gap-2">
                  {activeTransaction.status === 'invoice_issued' ? (
                    <button
                      type="button"
                      onClick={() => onConfirmTransaction(activeTransaction.id)}
                      className="flex-1 btn-primary-futuristic py-2.5 px-4 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>تایید نهایی رزرو (شبیه‌سازی پرداخت امانی)</span>
                    </button>
                  ) : (
                    <div className="flex-1 p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center justify-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      <span>رزرو نهایی در سامانه ثبت و وضعیت آگهی به‌روزرسانی شد.</span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="btn-secondary-futuristic py-2.5 px-3.5 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>چاپ</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onCancelTransaction(activeTransaction.id);
                      setIssuedTransactionId(null);
                    }}
                    className="py-2.5 px-3.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>لغو رزرو</span>
                  </button>
                </div>

                {/* Secondary Contact Unlocked ONLY AFTER Invoice Registration */}
                <div className="p-3.5 rounded-2xl bg-[#11182A]/80 border border-white/[0.08] space-y-2.5 text-xs">
                  <div className="font-bold text-[#F1F3FA] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>راه‌های هماهنگی تکمیلی برای تحویل در لابی خوابگاه (آزادشده پس از ثبت درخواست)</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-between">
                      <span className="text-[#A6AEC3]">تلگرام هماهنگی:</span>
                      <span className="font-mono text-[#65D5FF] font-bold">
                        {activeTransaction.sellerTelegram || '@termyar_dorm'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowContactPhone((p) => !p)}
                      className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] flex items-center justify-center gap-2 text-[#F1F3FA] font-semibold cursor-pointer"
                    >
                      <Phone className="w-3.5 h-3.5 text-emerald-400" />
                      <span>
                        {showContactPhone
                          ? activeTransaction.sellerPhone || '۰۹۱۲۳۴۵۶۷۸۹'
                          : 'نمایش شماره تماس'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Step 1: Item Overview + Reservation Form */
              <form onSubmit={handleIssueInvoice} className="space-y-4">
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#11182A] border border-white/[0.08]">
                  <img
                    src={activeItemModal.image}
                    alt={activeItemModal.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <h2 className="text-base font-black text-[#F1F3FA]">
                    {activeItemModal.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#A6AEC3] mt-1">
                    <span>{activeItemModal.dormLocation}</span>
                    <span>·</span>
                    <span>وضعیت کالا: {activeItemModal.condition}</span>
                    <span>·</span>
                    <span>صاحب کالا: {activeItemModal.ownerName}</span>
                  </div>
                </div>

                <p className="text-xs text-[#F1F3FA] leading-relaxed bg-[#11182A]/90 p-3 rounded-xl border border-white/[0.08]">
                  {activeItemModal.description}
                </p>

                {/* Privacy anti-bypass notice */}
                <div className="p-3 rounded-xl bg-[#663AF3]/15 border border-[#663AF3]/30 text-xs text-[#C9BAFF] flex items-start gap-2 leading-5">
                  <Lock className="w-4 h-4 text-[#65D5FF] shrink-0 mt-0.5" />
                  <span>
                    برای جلوگیری از دور زدن پلتفرم و ثبت سابقه امانت، آیدی تلگرام و شماره تماس فروشنده پس از تکمیل فرم زیر و صدور پیش‌فاکتور نمایش داده می‌شوند.
                  </span>
                </div>

                {/* Deal Mode Selector if both */}
                {activeItemModal.dealType === 'both' && (
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setSelectedDealMode('rent')}
                      className={`py-2 rounded-xl font-bold border cursor-pointer transition-all ${
                        selectedDealMode === 'rent'
                          ? 'bg-[#663AF3] text-white border-[#663AF3]'
                          : 'bg-[#11182A] text-[#A6AEC3] border-white/[0.08]'
                      }`}
                    >
                      اجاره روزانه ({formatToman(activeItemModal.rentPriceDaily || 0)})
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedDealMode('sell')}
                      className={`py-2 rounded-xl font-bold border cursor-pointer transition-all ${
                        selectedDealMode === 'sell'
                          ? 'bg-[#663AF3] text-white border-[#663AF3]'
                          : 'bg-[#11182A] text-[#A6AEC3] border-white/[0.08]'
                      }`}
                    >
                      خرید قطعی ({formatToman(activeItemModal.sellPrice || 0)})
                    </button>
                  </div>
                )}

                {/* Rent Days & Live Breakdown */}
                {(() => {
                  const pricing = computePricing(activeItemModal, selectedDealMode, rentDurationDays);
                  return (
                    <div className="bg-[#11182A]/85 p-4 rounded-2xl border border-white/[0.08] space-y-2.5 text-xs">
                      {selectedDealMode === 'rent' && (
                        <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
                          <span className="font-bold text-[#F1F3FA]">مدت اجاره:</span>
                          <div className="flex items-center gap-1.5">
                            {[1, 2, 3, 7].map((days) => (
                              <button
                                key={days}
                                type="button"
                                onClick={() => setRentDurationDays(days)}
                                className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
                                  rentDurationDays === days
                                    ? 'bg-[#663AF3] text-white'
                                    : 'bg-white/[0.06] text-[#A6AEC3] hover:text-white'
                                }`}
                              >
                                {toPersianDigits(days)} روز
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex justify-between">
                        <span className="text-[#A6AEC3]">مبلغ پایه:</span>
                        <span className="font-bold text-[#F1F3FA] tabular-nums">{formatToman(pricing.baseAmount)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#A6AEC3]">
                          کارمزد پلتفرم ({toPersianDigits(marketConfig.commissionRatePercent)}٪ از سهم فروشنده):
                        </span>
                        <span className="text-amber-300 tabular-nums">{formatToman(pricing.commissionAmount)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#A6AEC3]">ودیعه امانت (قابل بازگشت):</span>
                        <span className="text-[#F1F3FA] tabular-nums">{formatToman(pricing.depositAmount)}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-white/[0.08] font-black text-[#65D5FF]">
                        <span>مجموع پیش‌فاکتور:</span>
                        <span className="tabular-nums">{formatToman(pricing.totalPayable)}</span>
                      </div>
                    </div>
                  );
                })()}

                {/* Buyer Form */}
                <div className="space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-[#F1F3FA] mb-1">نام متقاضی *</label>
                      <input
                        type="text"
                        value={buyerName}
                        onChange={(e) => setBuyerName(e.target.value)}
                        placeholder="مثلاً: علی محمدی"
                        className="w-full p-2.5 rounded-xl bg-[#11182A] border border-white/[0.1] text-[#F1F3FA] outline-none focus:border-[#663AF3]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#F1F3FA] mb-1">آیدی تلگرام برای هماهنگی *</label>
                      <input
                        type="text"
                        dir="ltr"
                        value={buyerTelegram}
                        onChange={(e) => setBuyerTelegram(e.target.value)}
                        placeholder="@ali_yazd"
                        className="w-full p-2.5 rounded-xl bg-[#11182A] border border-white/[0.1] text-[#F1F3FA] outline-none focus:border-[#663AF3] text-left font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-[#F1F3FA] mb-1">خوابگاه و محل تحویل پیشنهادی *</label>
                    <input
                      type="text"
                      value={buyerDorm}
                      onChange={(e) => setBuyerDorm(e.target.value)}
                      placeholder="مثلاً: خوابگاه پسران - بلوک ۲، تحویل در لابی"
                      className="w-full p-2.5 rounded-xl bg-[#11182A] border border-white/[0.1] text-[#F1F3FA] outline-none focus:border-[#663AF3]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#F1F3FA] mb-1">توضیح تکمیلی (اختیاری)</label>
                    <input
                      type="text"
                      value={buyerNotes}
                      onChange={(e) => setBuyerNotes(e.target.value)}
                      placeholder="زمان پیشنهادی تحویل در لابی..."
                      className="w-full p-2.5 rounded-xl bg-[#11182A] border border-white/[0.1] text-[#F1F3FA] outline-none focus:border-[#663AF3]"
                    />
                  </div>
                </div>

                {formErrors.length > 0 && (
                  <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs space-y-1">
                    {formErrors.map((err, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{err}</span>
                      </div>
                    ))}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full btn-primary-futuristic py-3 px-4 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>ثبت درخواست در پلتفرم و صدور پیش‌فاکتور</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
