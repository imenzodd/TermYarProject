import React, { useId } from 'react';

interface ThemeToggleButtonProps {
  darkMode: boolean;
  onToggle: () => void;
  lang?: 'en' | 'fa';
  variant?: 'navbar' | 'dossier' | 'settings';
  className?: string;
}

/**
 * Morphing Sun <-> Moon Theme Toggle Button
 * - Settings: Speed = Normal (450ms), Feel = Gentle (cubic-bezier(0.22, 1, 0.36, 1))
 * - Single continuous SVG where sun rays shrink into center while an eclipse circle
 *   slides across the sun to cut it into a crescent moon (no icon swapping).
 * - Synchronized with page color transition and respects prefers-reduced-motion.
 */
export const ThemeToggleButton: React.FC<ThemeToggleButtonProps> = ({
  darkMode,
  onToggle,
  lang = 'fa',
  variant = 'navbar',
  className = '',
}) => {
  const rawId = useId();
  const maskId = `ty-theme-mask-${rawId.replace(/:/g, '')}`;
  const isFa = lang === 'fa';

  // Action-oriented label stating what pressing the button will do
  const actionLabel = darkMode
    ? isFa
      ? 'تغییر به تم روشن'
      : 'Switch to light mode'
    : isFa
    ? 'تغییر به تم تیره'
    : 'Switch to dark mode';

  const shortLabel = darkMode
    ? isFa
      ? 'تم روشن'
      : 'Light mode'
    : isFa
    ? 'تم تیره'
    : 'Dark mode';

  const variantClasses =
    variant === 'settings'
      ? 'h-10 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-[#0B1020] dark:hover:bg-[#151D33] text-slate-800 dark:text-[#F1F3FA] border border-slate-200 dark:border-white/[0.1] shadow-xs'
      : variant === 'dossier'
      ? 'px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/60'
      : 'h-9 px-2.5 rounded-xl text-xs font-medium bg-slate-50 hover:bg-slate-100 dark:bg-[#11182A]/70 dark:hover:bg-white/[0.08] text-slate-700 dark:text-[#A6AEC3] hover:text-slate-900 dark:hover:text-[#F1F3FA] border border-slate-200/90 dark:border-white/[0.08]';

  const iconSizeClass = variant === 'settings' ? 'w-[18px] h-[18px]' : 'w-4 h-4';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={actionLabel}
      aria-pressed={darkMode}
      title={actionLabel}
      data-theme-state={darkMode ? 'dark' : 'light'}
      className={`inline-flex items-center justify-center gap-2 cursor-pointer shrink-0 whitespace-nowrap select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#663AF3]/60 ${variantClasses} ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={`ty-theme-icon ${iconSizeClass} shrink-0 overflow-visible ${
          darkMode
            ? 'ty-theme-icon--moon text-indigo-300'
            : 'ty-theme-icon--sun text-amber-500'
        }`}
      >
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
            <rect x="-4" y="-4" width="32" height="32" fill="white" />
            <circle
              cx="12"
              cy="12"
              r="6.8"
              fill="black"
              className="ty-theme-cutout"
            />
          </mask>
        </defs>

        {/* Sun Rays: shrink smoothly into the center when becoming the moon */}
        <g className="ty-theme-rays" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
          <line x1="12" y1="1.9" x2="12" y2="4.2" />
          <line x1="12" y1="19.8" x2="12" y2="22.1" />
          <line x1="1.9" y1="12" x2="4.2" y2="12" />
          <line x1="19.8" y1="12" x2="22.1" y2="12" />
          <line x1="4.86" y1="4.86" x2="6.48" y2="6.48" />
          <line x1="17.52" y1="17.52" x2="19.14" y2="19.14" />
          <line x1="19.14" y1="4.86" x2="17.52" y2="6.48" />
          <line x1="6.48" y1="17.52" x2="4.86" y2="19.14" />
        </g>

        {/* Central Sun Core masked by the sliding eclipse circle */}
        <g mask={`url(#${maskId})`}>
          <circle
            cx="12"
            cy="12"
            r="7.6"
            fill="currentColor"
            className="ty-theme-core"
          />
        </g>
      </svg>

      {variant === 'settings' ? (
        <span className="text-xs font-bold">{actionLabel}</span>
      ) : (
        <span className="hidden sm:inline text-[11px]">{shortLabel}</span>
      )}
    </button>
  );
};
