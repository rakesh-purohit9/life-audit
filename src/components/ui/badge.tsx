'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import {
  Beaker,
  Zap,
  Target,
  Feather,
  Clock,
  TrendingUp,
  Shield,
  Sparkles,
} from 'lucide-react';

type BadgeVariant =
  | 'research'
  | 'quickWin'
  | 'highImpact'
  | 'lowEffort'
  | 'time'
  | 'premium'
  | 'trust'
  | 'default';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  showIcon?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  research: 'bg-status-info-muted text-status-info border-status-info/20',
  quickWin: 'bg-status-success-muted text-status-success border-status-success/20',
  highImpact: 'bg-accent-coral-muted text-accent-coral border-accent-coral/20',
  lowEffort: 'bg-accent-mint-muted text-accent-mint border-accent-mint/20',
  time: 'bg-surface text-text-secondary border-border',
  premium: 'bg-accent-gold-muted text-accent-gold border-accent-gold/20',
  trust: 'bg-surface text-text-secondary border-border',
  default: 'bg-surface text-text-secondary border-border',
};

const variantIcons: Record<BadgeVariant, React.ReactNode> = {
  research: <Beaker className="w-3 h-3" />,
  quickWin: <Zap className="w-3 h-3" />,
  highImpact: <Target className="w-3 h-3" />,
  lowEffort: <Feather className="w-3 h-3" />,
  time: <Clock className="w-3 h-3" />,
  premium: <Sparkles className="w-3 h-3" />,
  trust: <Shield className="w-3 h-3" />,
  default: <TrendingUp className="w-3 h-3" />,
};

export function Badge({
  variant = 'default',
  children,
  className,
  showIcon = true,
}: BadgeProps) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full border',
        variantStyles[variant],
        className
      )}
    >
      {showIcon && variantIcons[variant]}
      {children}
    </motion.span>
  );
}
