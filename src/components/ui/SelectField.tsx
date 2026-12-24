import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface SelectOption<T extends string> {
  value: T;
  label: string;
}

interface SelectFieldProps<T extends string> {
  id?: string;
  value: T;
  onChange: (value: T) => void;
  options: SelectOption<T>[];
  placeholder?: string;
  className?: string;
}

/**
 * Custom accessible dropdown replacing native browser <select> blue popups.
 */
export function SelectField<T extends string>({
  id,
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  className = '',
}: SelectFieldProps<T>) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      0,
      options.findIndex((o) => o.value === value),
    ),
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const handleToggle = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        setActiveIndex(
          Math.max(
            0,
            options.findIndex((o) => o.value === value),
          ),
        );
      }
      return next;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % options.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + options.length) % options.length);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const chosen = options[activeIndex];
      if (chosen) {
        onChange(chosen.value);
      }
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className={`w-full px-3.5 py-2.5 rounded-xl border bg-canvas/70 text-sm text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
          open
            ? 'border-bond ring-2 ring-bond/30 bg-surface'
            : 'border-ink-10 hover:border-ink/25 focus:outline-none focus:ring-2 focus:ring-bond/40 focus:border-bond'
        }`}
      >
        <span className={selected ? 'text-ink truncate' : 'text-ink-60/70 truncate'}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-ink-60 shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180 text-bond' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          id={listId}
          role="listbox"
          className="absolute left-0 right-0 mt-1.5 z-50 bg-surface border border-ink-15 rounded-xl py-1.5 max-h-60 overflow-y-auto shadow-[0_12px_28px_-10px_rgba(10,31,19,0.22)]"
        >
          {options.map((option, idx) => {
            const isSelected = option.value === value;
            const isActive = idx === activeIndex;
            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={`mx-1.5 px-3 py-2 rounded-lg text-[13.5px] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-bond-10 text-bond font-semibold'
                    : isActive
                      ? 'bg-canvas text-ink'
                      : 'text-ink-80 hover:bg-canvas'
                }`}
              >
                <span className="truncate">{option.label}</span>
                {isSelected && <Check className="w-4 h-4 text-bond shrink-0" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
