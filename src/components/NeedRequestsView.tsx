import React, { useState } from 'react';
import {
  Megaphone,
  Plus,
  MapPin,
  Clock,
  Coins,
  MessageSquare,
  CheckCircle,
  X,
  Send,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import { NeedRequest, NeedResponse, UserProfile } from '../types';
import { toPersianDigits } from '../utils/persian';
import {
  formatTelegramHandle,
  validateRequiredText,
  validateTelegramHandle,
} from '../utils/validation';
import { BackButton } from './BackButton';

interface NeedRequestsViewProps {
  requests: NeedRequest[];
  responses: NeedResponse[];
  user: UserProfile;
  onOpenNewNeedModal: () => void;
  onRespondToNeed: (
    requestId: string,
    payload: Omit<NeedResponse, 'id' | 'needId' | 'createdAtJalali' | 'status'>
  ) => void;
  onToggleNeedStatus: (requestId: string) => void;
  onBack?: () => void;
}

export const NeedRequestsView: React.FC<NeedRequestsViewProps> = ({
  requests,
  responses,
  user,
  onOpenNewNeedModal,
  onRespondToNeed,
  onToggleNeedStatus,
  onBack,
}) => {
  const [selectedDorm, setSelectedDorm] = useState('all');
  const [activeRespondModal, setActiveRespondModal] = useState<NeedRequest | null>(null);
  const [responderName, setResponderName] = useState(user.name || '');
  const [responderDorm, setResponderDorm] = useState(user.dormitory || '');
  const [responderTelegram, setResponderTelegram] = useState('');
  const [responseOffer, setResponseOffer] = useState('');
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [responseSuccess, setResponseSuccess] = useState(false);

  const filteredRequests = requests.filter((r) => {
    if (selectedDorm !== 'all' && !r.campusDorm.includes(selectedDorm)) return false;
    return true;
  });

  const openRespondModal = (req: NeedRequest) => {
    setActiveRespondModal(req);
    setResponderName(user.name || '');
    setResponderDorm(user.dormitory || '');
    setResponderTelegram('');
    setResponseOffer('');
    setFormErrors([]);
    setResponseSuccess(false);
  };

  const handleSendResponse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeRespondModal) return;

    const errors: string[] = [];
    const nameErr = validateRequiredText(responderName, 'نام پاسخ‌دهنده', 2);
    if (nameErr) errors.push(nameErr);

    const dormErr = validateRequiredText(responderDorm, 'خوابگاه / بلوک تحویل', 2);
    if (dormErr) errors.push(dormErr);

    const tgErr = validateTelegramHandle(responderTelegram, true);
    if (tgErr) errors.push(tgErr);

    const msgErr = validateRequiredText(responseOffer, 'توضیحات شرایط امانت یا تحویل', 8);
    if (msgErr) errors.push(msgErr);

    if (errors.length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors([]);
    onRespondToNeed(activeRespondModal.id, {
      responderName: responderName.trim(),
      responderDorm: responderDorm.trim(),
      responderTelegram: formatTelegramHandle(responderTelegram),
      offerMessage: responseOffer.trim(),
    });
    setResponseSuccess(true);
    setResponseOffer('');
    setTimeout(() => {
      setResponseSuccess(false);
      setActiveRespondModal(null);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          {onBack && <BackButton onBack={onBack} previousPageName="بازارچه" />}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                دیوار نیازمندی‌های فوری خوابگاه («کی داره؟»)
              </h1>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                امانت و هماهنگی درون‌دانشگاهی
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              اعلام نیازهای سریع دانشجویان برای شب امتحان، ژوژمان یا وسایل پخت‌وپز خوابگاهی با ثبت و ذخیره پاسخ‌ها در سامانه
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenNewNeedModal}
          className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>ثبت نیاز فوری («کی داره؟»)</span>
        </button>
      </div>

      {/* Dorm filter */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs">
        <span className="font-medium text-slate-700 dark:text-slate-300">
          فیلتر موقعیت خوابگاه:
        </span>
        <select
          value={selectedDorm}
          onChange={(e) => setSelectedDorm(e.target.value)}
          className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
        >
          <option value="all">همه خوابگاه‌ها</option>
          <option value="طرشت">خوابگاه‌های طرشت</option>
          <option value="کوی">کوی دانشگاه</option>
          <option value="چمران">خوابگاه چمران</option>
          <option value="فاطمیه">خوابگاه فاطمیه</option>
        </select>
      </div>

      {/* Empty State or List */}
      {filteredRequests.length === 0 ? (
        <div className="p-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-3">
          <Megaphone className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">
            {requests.length === 0
              ? 'هنوز هیچ درخواست نیازی ثبت نشده است'
              : 'درخواستی مطابق با این محدوده خوابگاهی یافت نشد'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            می‌توانید فیلتر خوابگاه را به حالت همه تغییر دهید یا درخواست جدیدی در دیوار «کی داره؟» ثبت کنید.
          </p>
          <div className="flex items-center justify-center gap-2 pt-1">
            {selectedDorm !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedDorm('all')}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>نمایش همه خوابگاه‌ها</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenNewNeedModal}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white dark:bg-white dark:text-slate-900 flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>ثبت نیاز فوری</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredRequests.map((req) => {
            const reqResponses = responses.filter((r) => r.needId === req.id);
            const totalResponses = Math.max(req.responsesCount, reqResponses.length);
            return (
              <article
                key={req.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-snug">
                      {req.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onToggleNeedStatus(req.id)}
                      title="تغییر وضعیت درخواست"
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border shrink-0 cursor-pointer transition-colors ${
                        req.status === 'fulfilled'
                          ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30'
                          : 'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-500/30'
                      }`}
                    >
                      {req.status === 'fulfilled' ? 'تکمیل‌شده' : 'فوری • باز'}
                    </button>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{req.campusDorm}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>زمان: {req.timeNeeded}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200 font-semibold bg-slate-50 dark:bg-slate-800/60 p-2 rounded-lg border border-slate-200/60 dark:border-slate-700/60">
                      <Coins className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span>پیشنهاد: {req.budgetOffer}</span>
                    </div>
                  </div>

                  {/* Persisted Responses Preview */}
                  {reqResponses.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <div className="text-[11px] font-bold text-slate-600 dark:text-slate-400">
                        پاسخ‌های ثبت‌شده ({toPersianDigits(reqResponses.length)}):
                      </div>
                      {reqResponses.slice(0, 2).map((resp) => (
                        <div
                          key={resp.id}
                          className="p-2.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-800/40 text-[11px] space-y-1"
                        >
                          <div className="flex items-center justify-between font-bold text-slate-800 dark:text-slate-200">
                            <span>{resp.responderName} ({resp.responderDorm})</span>
                            <span className="font-mono text-indigo-600 dark:text-indigo-400">
                              {resp.responderTelegram}
                            </span>
                          </div>
                          <p className="text-slate-600 dark:text-slate-300 leading-5">
                            {resp.offerMessage}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{req.studentName}</span>
                    <span className="mr-1">({req.studentMajor})</span>
                    <span className="block text-[10px] text-slate-400 mt-0.5">{req.createdAt}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => openRespondModal(req)}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>من دارم ({toPersianDigits(totalResponses)})</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Respond Modal */}
      {activeRespondModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-800 shadow-2xl p-4 sm:p-6 space-y-4 text-right">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                ثبت پاسخ برای {activeRespondModal.studentName}
              </span>
              <button
                type="button"
                onClick={() => setActiveRespondModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs space-y-1">
              <strong className="block text-slate-900 dark:text-white">{activeRespondModal.title}</strong>
              <span className="text-slate-500 block">موقعیت: {activeRespondModal.campusDorm}</span>
              <span className="text-slate-700 dark:text-slate-300 font-semibold block">پیشنهاد: {activeRespondModal.budgetOffer}</span>
            </div>

            {responseSuccess ? (
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 text-emerald-800 dark:text-emerald-200 rounded-2xl text-center text-xs font-bold flex items-center justify-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>پاسخ شما با موفقیت ثبت و در سابقه درخواست ذخیره شد.</span>
              </div>
            ) : (
              <form onSubmit={handleSendResponse} className="space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">نام شما *</label>
                    <input
                      type="text"
                      value={responderName}
                      onChange={(e) => setResponderName(e.target.value)}
                      placeholder="نام دانشجو"
                      className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">آیدی تلگرام *</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={responderTelegram}
                      onChange={(e) => setResponderTelegram(e.target.value)}
                      placeholder="@your_id"
                      className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500 font-mono text-left"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">خوابگاه / بلوک تحویل *</label>
                  <input
                    type="text"
                    value={responderDorm}
                    onChange={(e) => setResponderDorm(e.target.value)}
                    placeholder="مثلاً: بلوک ۲ - لابی خوابگاه"
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    پیام شما و شرایط امانت / اجاره *
                  </label>
                  <textarea
                    rows={3}
                    value={responseOffer}
                    onChange={(e) => setResponseOffer(e.target.value)}
                    placeholder="سلام، من در بلوک ۲ اتاق ۲۰۱ هستم. ماشین حسابم با باتری نو آماده است. ساعت ۱۸ لابی تحویلت میدم."
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500"
                  />
                </div>

                {formErrors.length > 0 && (
                  <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/40 text-rose-700 dark:text-rose-300 space-y-1">
                    {formErrors.map((err, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{err}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveRespondModal(null)}
                    className="px-4 py-2 text-xs font-semibold rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    انصراف
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-bold rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 text-white flex items-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>ثبت پاسخ</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
