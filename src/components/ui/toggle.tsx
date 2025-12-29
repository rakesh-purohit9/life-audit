'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  className?: string;
}

export function Toggle({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  className,
}: ToggleProps) {
  return (
    <label
      className={cn(
        'flex items-start gap-3 cursor-pointer',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
    >
      <button
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={cn(
          'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors',
          checked ? 'bg-accent-mint' : 'bg-surface-hover border border-border'
        )}
      >
        <motion.span
          className={cn(
            'inline-block h-5 w-5 rounded-full shadow-sm',
            checked ? 'bg-[#0d0d0f]' : 'bg-text-muted'
          )}
          animate={{ x: checked ? 22 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </button>
      {(label || description) && (
        <div className="flex flex-col">
          {label && <span className="text-sm font-medium text-text-primary">{label}</span>}
          {description && <span className="text-xs text-text-muted">{description}</span>}
        </div>
      )}
    </label>
  );
}

interface TriToggleProps {
  value: 'left' | 'center' | 'right';
  onChange: (value: 'left' | 'center' | 'right') => void;
  labels: [string, string, string];
  className?: string;
}

export function TriToggle({ value, onChange, labels, className }: TriToggleProps) {
  const positions = { left: 0, center: 1, right: 2 };
  const currentIndex = positions[value];

  return (
    <div
      className={cn(
        'inline-flex items-center p-1 bg-surface rounded-xl border border-border',
        className
      )}
    >
      {(['left', 'center', 'right'] as const).map((pos, index) => (
        <button
          key={pos}
          onClick={() => onChange(pos)}
          className={cn(
            'relative px-4 py-2 text-sm font-medium rounded-lg transition-colors',
            value === pos ? 'text-text-primary' : 'text-text-muted hover:text-text-secondary'
          )}
        >
          {value === pos && (
            <motion.div
              layoutId="triToggle"
              className="absolute inset-0 bg-background-alt rounded-lg"
              transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
            />
          )}
          <span className="relative z-10">{labels[index]}</span>
        </button>
      ))}
    </div>
  );
}
