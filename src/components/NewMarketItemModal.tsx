import React, { useState } from 'react';
import { X, ShoppingBag, AlertCircle } from 'lucide-react';
import { DealType, MarketCategory, MarketItem } from '../types';
import {
  formatTelegramHandle,
  validatePositiveNumber,
  validateRequiredText,
  validateTelegramHandle,
} from '../utils/validation';
import dormPotImg from '../assets/images/dorm_pot_1793347360476.jpg';
import calcCasioImg from '../assets/images/calc_casio_1793347361000.jpg';
import draftingBoardImg from '../assets/images/drafting_board_1793347361688.jpg';
import electricKettleImg from '../assets/images/electric_kettle_1793347361481.jpg';

interface NewMarketItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddItem: (item: MarketItem) => void;
  userDorm: string;
  userName: string;
}

const SAMPLE_IMAGES = [
  { label: 'قابلمه گرانیتی', url: dormPotImg },
  { label: 'ماشین حساب کاسیو', url: calcCasioImg },
  { label: 'تخته شاسی معماری', url: draftingBoardImg },
  { label: 'کتری برقی خوابگاهی', url: electricKettleImg },
];

export const NewMarketItemModal: React.FC<NewMarketItemModalProps> = ({
  isOpen,
  onClose,
  onAddItem,
  userDorm,
  userName,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<MarketCategory>('dorm_essentials');
  const [dealType, setDealType] = useState<DealType>('rent');
  const [rentPriceDaily, setRentPriceDaily] = useState<number>(25000);
  const [sellPrice, setSellPrice] = useState<number>(300000);
  const [deposit, setDeposit] = useState<number>(150000);
  const [dormLocation, setDormLocation] = useState(userDorm || '');
  const [condition, setCondition] = useState<'در حد نو' | 'تمیز و سالم' | 'کارکرده'>('تمیز و سالم');
  const [description, setDescription] = useState('');
  const [selectedImage, setSelectedImage] = useState(dormPotImg);
  const [telegram, setTelegram] = useState('@amir_student');
  const [errors, setErrors] = useState<string[]>([]);

  if (!isOpen) return null;

  const resetForm = () => {
    setTitle('');
    setCategory('dorm_essentials');
    setDealType('rent');
    setRentPriceDaily(25000);
    setSellPrice(300000);
    setDeposit(150000);
    setDormLocation(userDorm || '');
    setCondition('تمیز و سالم');
    setDescription('');
    setSelectedImage(dormPotImg);
    setTelegram('@amir_student');
    setErrors([]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors: string[] = [];
    const titleErr = validateRequiredText(title, 'عنوان وسیله یا کالا', 3);
    if (titleErr) nextErrors.push(titleErr);

    const dormErr = validateRequiredText(dormLocation, 'محل تحویل در خوابگاه', 3);
    if (dormErr) nextErrors.push(dormErr);

    if (dealType !== 'sell') {
      const rentErr = validatePositiveNumber(Number(rentPriceDaily), 'کرایه روزانه (تومان)', 1000);
      if (rentErr) nextErrors.push(rentErr);

      const depositNum = Number(deposit);
      if (Number.isNaN(depositNum) || depositNum < 0) {
        nextErrors.push('مبلغ ودیعه نمی‌تواند منفی باشد.');
      }
    }

    if (dealType !== 'rent') {
      const sellErr = validatePositiveNumber(Number(sellPrice), 'قیمت فروش قطعی (تومان)', 1000);
      if (sellErr) nextErrors.push(sellErr);
    }

    if (dealType === 'both' && Number(deposit) > Number(sellPrice)) {
      nextErrors.push('مبلغ ودیعه امانت نباید بیشتر از قیمت فروش قطعی کالا باشد.');
    }

    const tgErr = validateTelegramHandle(telegram, true);
    if (tgErr) nextErrors.push(tgErr);

    if (nextErrors.length > 0) {
      setErrors(nextErrors);
      return;
    }

    const newItem: MarketItem = {
      id: `m_${Date.now()}`,
      title: title.trim(),
      category,
      dealType,
      rentPriceDaily: dealType !== 'sell' ? Number(rentPriceDaily) : undefined,
      sellPrice: dealType !== 'rent' ? Number(sellPrice) : undefined,
      deposit: dealType !== 'sell' ? Number(deposit) : undefined,
      dormLocation: dormLocation.trim(),
      condition,
      description: description.trim() || 'وسایل سالم و آماده تحویل در لابی خوابگاه.',
      image: selectedImage,
      ownerName: userName,
      ownerDorm: userDorm || dormLocation.trim(),
      ownerMajor: 'دانشجو',
      contactTelegram: formatTelegramHandle(telegram),
      status: 'available',
      createdAt: 'هم‌اکنون',
      views: 1,
    };

    onAddItem(newItem);
    resetForm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="glass-panel bg-[#0B1020]/95 backdrop-blur-2xl rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto border border-white/[0.12] shadow-2xl p-4 sm:p-6 space-y-4 text-right">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-[#663AF3]/20 border border-[#663AF3]/35 text-[#65D5FF]">
              <ShoppingBag className="w-4 h-4" />
            </span>
            <h2 className="font-black text-sm sm:text-base text-[#F1F3FA]">
              ثبت آگهی کالا (اجاره موقت یا فروش در خوابگاه)
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setErrors([]);
              onClose();
            }}
            className="p-1.5 rounded-lg text-[#707B96] hover:text-[#F1F3FA] hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4 text-xs">
          {/* Title */}
          <div>
            <label className="block font-bold text-[#A6AEC3] mb-1.5">
              عنوان وسیله یا کالا *
            </label>
            <input
              type="text"
              placeholder="مثلاً: قابلمه تفال نچسب ۲۴ سانت / ماشین حساب کاسیو ۹۹۱"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-[#11182A]/90 border border-white/[0.08] text-[#F1F3FA] placeholder-[#707B96] outline-none focus:border-[#663AF3] focus:ring-1 focus:ring-[#663AF3] transition-all"
            />
          </div>

          {/* Deal Type & Category */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[#A6AEC3] mb-1.5">
                نوع معامله:
              </label>
              <select
                value={dealType}
                onChange={(e) => setDealType(e.target.value as DealType)}
                className="w-full p-2.5 rounded-xl bg-[#11182A]/90 border border-white/[0.08] text-[#F1F3FA] outline-none focus:border-[#663AF3] cursor-pointer"
              >
                <option value="rent" className="bg-[#0B1020]">فقط اجاره روزانه</option>
                <option value="sell" className="bg-[#0B1020]">فقط فروش قطعی</option>
                <option value="both" className="bg-[#0B1020]">هم اجاره و هم فروش</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-[#A6AEC3] mb-1.5">
                دسته‌بندی:
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as MarketCategory)}
                className="w-full p-2.5 rounded-xl bg-[#11182A]/90 border border-white/[0.08] text-[#F1F3FA] outline-none focus:border-[#663AF3] cursor-pointer"
              >
                <option value="dorm_essentials" className="bg-[#0B1020]">لوازم خوابگاه (قابلمه، اتو، کتری...)</option>
                <option value="engineering_tools" className="bg-[#0B1020]">ابزار مهندسی و معماری</option>
                <option value="books_notes" className="bg-[#0B1020]">کتاب و جزوه</option>
                <option value="electronics" className="bg-[#0B1020]">دیجیتال و کابل</option>
                <option value="lab_medical" className="bg-[#0B1020]">پزشکی و آزمایشگاه</option>
              </select>
            </div>
          </div>

          {/* Pricing Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-[#11182A]/80 rounded-2xl border border-white/[0.08]">
            {dealType !== 'sell' && (
              <div>
                <label className="block font-bold text-[#65D5FF] mb-1">
                  کرایه روزانه (تومان) *
                </label>
                <input
                  type="number"
                  step="5000"
                  min="1000"
                  value={rentPriceDaily}
                  onChange={(e) => setRentPriceDaily(Number(e.target.value))}
                  className="w-full p-2 rounded-xl bg-[#0B1020] border border-white/[0.08] text-[#F1F3FA] outline-none focus:border-[#663AF3]"
                />
              </div>
            )}

            {dealType !== 'sell' && (
              <div>
                <label className="block font-bold text-[#65D5FF] mb-1">
                  مبلغ ودیعه امانت (تومان):
                </label>
                <input
                  type="number"
                  step="10000"
                  min="0"
                  value={deposit}
                  onChange={(e) => setDeposit(Number(e.target.value))}
                  className="w-full p-2 rounded-xl bg-[#0B1020] border border-white/[0.08] text-[#F1F3FA] outline-none focus:border-[#663AF3]"
                />
              </div>
            )}

            {dealType !== 'rent' && (
              <div className="sm:col-span-2">
                <label className="block font-bold text-emerald-400 mb-1">
                  قیمت فروش قطعی (تومان) *
                </label>
                <input
                  type="number"
                  step="10000"
                  min="1000"
                  value={sellPrice}
                  onChange={(e) => setSellPrice(Number(e.target.value))}
                  className="w-full p-2 rounded-xl bg-[#0B1020] border border-white/[0.08] text-[#F1F3FA] outline-none focus:border-emerald-500"
                />
              </div>
            )}
          </div>

          {/* Dorm Location & Condition */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[#A6AEC3] mb-1.5">
                محل تحویل در خوابگاه *
              </label>
              <input
                type="text"
                placeholder="خوابگاه طرشت ۲ - بلوک ۱"
                value={dormLocation}
                onChange={(e) => setDormLocation(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-[#11182A]/90 border border-white/[0.08] text-[#F1F3FA] placeholder-[#707B96] outline-none focus:border-[#663AF3]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#A6AEC3] mb-1.5">
                وضعیت سلامت کالا:
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as 'در حد نو' | 'تمیز و سالم' | 'کارکرده')}
                className="w-full p-2.5 rounded-xl bg-[#11182A]/90 border border-white/[0.08] text-[#F1F3FA] outline-none focus:border-[#663AF3] cursor-pointer"
              >
                <option value="در حد نو" className="bg-[#0B1020]">در حد نو</option>
                <option value="تمیز و سالم" className="bg-[#0B1020]">تمیز و سالم</option>
                <option value="کارکرده" className="bg-[#0B1020]">کارکرده</option>
              </select>
            </div>
          </div>

          {/* Image Selection */}
          <div>
            <label className="block font-bold text-[#A6AEC3] mb-1.5">
              انتخاب عکس کالای مشابه:
            </label>
            <div className="grid grid-cols-4 gap-2">
              {SAMPLE_IMAGES.map((img) => (
                <button
                  type="button"
                  key={img.label}
                  onClick={() => setSelectedImage(img.url)}
                  className={`p-1.5 rounded-xl border cursor-pointer text-center space-y-1 transition-all ${
                    selectedImage === img.url
                      ? 'border-[#39A7FF] bg-[#663AF3]/20 ring-2 ring-[#39A7FF]/50 shadow-[0_0_15px_rgba(57,167,255,0.3)]'
                      : 'border-white/[0.08] bg-[#11182A]/60 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.label}
                    className="w-full aspect-[4/3] object-cover rounded-lg"
                  />
                  <span className="block text-[10px] font-medium text-[#A6AEC3] truncate">
                    {img.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block font-bold text-[#A6AEC3] mb-1.5">
              توضیحات و شرایط هماهنگی:
            </label>
            <textarea
              rows={2}
              placeholder="مثلاً: سالم با باتری نو، تست دم در خوابگاه، تخفیف برای اجاره هفتگی..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-[#11182A]/90 border border-white/[0.08] text-[#F1F3FA] placeholder-[#707B96] outline-none focus:border-[#663AF3] transition-all"
            />
          </div>

          {/* Telegram ID */}
          <div>
            <label className="block font-bold text-[#A6AEC3] mb-1.5">
              آیدی تلگرام جهت هماهنگی پس از ثبت درخواست *
            </label>
            <input
              type="text"
              dir="ltr"
              placeholder="@your_id"
              value={telegram}
              onChange={(e) => setTelegram(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-[#11182A]/90 border border-white/[0.08] text-[#65D5FF] placeholder-[#707B96] outline-none focus:border-[#663AF3] text-left font-mono"
            />
          </div>

          {errors.length > 0 && (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-300 space-y-1">
              {errors.map((err, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{err}</span>
                </div>
              ))}
            </div>
          )}

          {/* Submit */}
          <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/[0.08]">
            <button
              type="button"
              onClick={() => {
                setErrors([]);
                onClose();
              }}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-[#A6AEC3] hover:text-[#F1F3FA] hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              انصراف
            </button>
            <button
              type="submit"
              className="btn-primary-futuristic text-xs px-5 py-2.5 font-bold cursor-pointer"
            >
              انتشار فوری آگهی
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
