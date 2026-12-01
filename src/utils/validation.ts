// Reusable validation helpers for TermYar forms (Persian inline feedback)

export function normalizeDigitsToEn(input: string): string {
  const persian = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const arabic = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  let out = input;
  for (let i = 0; i < 10; i++) {
    out = out.replace(new RegExp(persian[i], 'g'), String(i));
    out = out.replace(new RegExp(arabic[i], 'g'), String(i));
  }
  return out;
}

export function validateRequiredText(
  value: string,
  fieldLabel: string,
  minLength = 2
): string | null {
  const trimmed = value.trim();
  if (!trimmed) {
    return `وارد کردن «${fieldLabel}» الزامی است.`;
  }
  if (trimmed.length < minLength) {
    return `«${fieldLabel}» باید حداقل ${minLength} کاراکتر باشد.`;
  }
  return null;
}

export function validateJalaliDate(value: string): string | null {
  const normalized = normalizeDigitsToEn(value.trim());
  if (!normalized) {
    return 'لطفاً تاریخ را وارد کنید.';
  }
  // Accept YYYY/MM/DD or YYYY-MM-DD (both Jalali 13xx/14xx and legacy ISO 20xx)
  const match = normalized.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/);
  if (!match) {
    return 'فرمت تاریخ معتبر نیست. مثال صحیح: ۱۴۰۴/۰۸/۲۴';
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (month < 1 || month > 12) {
    return 'ماه واردشده باید بین ۰۱ تا ۱۲ باشد.';
  }
  if (day < 1 || day > 31) {
    return 'روز واردشده باید بین ۰۱ تا ۳۱ باشد.';
  }
  // Jalali rules when year is 1300-1499
  if (year >= 1300 && year <= 1499) {
    if (month >= 7 && month <= 11 && day > 30) {
      return 'ماه انتخاب‌شده حداکثر ۳۰ روز دارد.';
    }
    if (month === 12 && day > 30) {
      return 'اسفندماه حداکثر ۳۰ روز دارد.';
    }
    return null;
  }
  // Standard Gregorian year fallback (e.g. 2020-2035)
  if (year >= 2020 && year <= 2035) {
    return null;
  }
  return 'سال تاریخ باید بین ۱۳۰۰ تا ۱۴۹۹ (شمسی) باشد.';
}

export function validateTelegramHandle(value: string, required = false): string | null {
  const trimmed = value.trim();
  if (!trimmed) {
    return required ? 'وارد کردن آیدی تلگرام الزامی است.' : null;
  }
  const normalized = trimmed.startsWith('@') ? trimmed : `@${trimmed}`;
  if (!/^@[a-zA-Z0-9_]{4,31}$/.test(normalized)) {
    return 'فرمت آیدی تلگرام نامعتبر است (مثال معتبر: @student_id با حداقل ۴ کاراکتر انگلیسی).';
  }
  return null;
}

export function formatTelegramHandle(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  return trimmed.startsWith('@') ? trimmed : `@${trimmed}`;
}

export function validateIranPhone(value: string, required = false): string | null {
  const normalized = normalizeDigitsToEn(value.trim()).replace(/[\s-]/g, '');
  if (!normalized) {
    return required ? 'وارد کردن شماره تماس الزامی است.' : null;
  }
  if (!/^09\d{9}$/.test(normalized)) {
    return 'شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود (مثال: ۰۹۱۲۳۴۵۶۷۸۹).';
  }
  return null;
}

export function validatePositiveNumber(
  value: number,
  fieldLabel: string,
  min = 1,
  max = 500_000_000
): string | null {
  if (Number.isNaN(value) || value < min) {
    return `مقدار «${fieldLabel}» باید حداقل ${min.toLocaleString('fa-IR')} باشد.`;
  }
  if (value > max) {
    return `مقدار «${fieldLabel}» بیش از حد مجاز است.`;
  }
  return null;
}

export function validateTimeRange(startTime: string, endTime: string): string | null {
  if (!startTime || !endTime) {
    return 'ساعت شروع و پایان باید مشخص شوند.';
  }
  const [sh, sm] = startTime.split(':').map(Number);
  const [eh, em] = endTime.split(':').map(Number);
  if ([sh, sm, eh, em].some((n) => Number.isNaN(n))) {
    return 'فرمت ساعت معتبر نیست.';
  }
  if (eh * 60 + em <= sh * 60 + sm) {
    return 'ساعت پایان کلاس باید بعد از ساعت شروع باشد.';
  }
  return null;
}
