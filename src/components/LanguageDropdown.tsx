import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../data/shared';
import { Language } from '../types';

interface LanguageDropdownProps {
  language: Language;
  onChange: (lang: Language) => void;
  ariaLabel: string;
  variant?: 'light' | 'dark';
  direction?: 'down' | 'up';
}

export function LanguageDropdown({
  language,
  onChange,
  ariaLabel,
  variant = 'light',
  direction = 'down',
}: LanguageDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) || LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const isDark = variant === 'dark';

  return (
    <div ref={containerRef} className="relative inline-block shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`inline-flex items-center gap-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          isDark
            ? 'px-3 py-2 bg-slate-900 border border-slate-700 text-slate-100 hover:border-slate-500'
            : 'px-2.5 py-2 min-h-[40px] md:min-h-0 text-slate-700 hover:text-[#0B1221] hover:bg-slate-100 border border-slate-200/80'
        }`}
      >
        <Globe
          className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}
          aria-hidden="true"
        />
        <span>{isDark ? currentOption.nativeName : currentOption.shortLabel}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
            isOpen ? 'rotate-180' : ''
          } ${isDark ? 'text-slate-400' : 'text-slate-400'}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className={`absolute right-0 z-50 w-44 rounded-lg border shadow-lg py-1.5 ${
            direction === 'up' ? 'bottom-full mb-2' : 'top-full mt-2'
          } ${
            isDark
              ? 'bg-[#0F172A] border-slate-700 text-slate-200'
              : 'bg-white border-slate-200 text-[#0B1221]'
          }`}
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const isSelected = option.code === language;
            return (
              <button
                key={option.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(option.code);
                  setIsOpen(false);
                }}
                className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                  isDark
                    ? isSelected
                      ? 'bg-slate-800 text-white font-semibold'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                    : isSelected
                      ? 'bg-slate-100 text-[#0B1221] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#0B1221]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`font-mono text-[11px] w-5 ${
                      isSelected
                        ? isDark
                          ? 'text-sky-400'
                          : 'text-[#1D4ED8]'
                        : isDark
                          ? 'text-slate-500'
                          : 'text-slate-400'
                    }`}
                  >
                    {option.shortLabel}
                  </span>
                  <span>{option.nativeName}</span>
                </span>
                {isSelected && (
                  <Check
                    className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-sky-400' : 'text-[#1D4ED8]'}`}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
