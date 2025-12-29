'use client';

import { forwardRef, HTMLAttributes } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

type CardVariant = 'default' | 'insight' | 'upload' | 'recommendation' | 'metric';

interface CardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  variant?: CardVariant;
  children: React.ReactNode;
  hoverable?: boolean;
  selected?: boolean;
  glow?: boolean;
}

const variantStyles: Record<CardVariant, string> = {
  default: 'bg-surface border-border',
  insight: 'bg-gradient-to-br from-surface to-background-alt border-border',
  upload: 'bg-surface border-border border-dashed hover:border-accent-mint/50',
  recommendation: 'bg-surface border-accent-mint/20 hover:border-accent-mint/40',
  metric: 'bg-gradient-to-br from-surface to-background border-border',
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = 'default',
      children,
      hoverable = false,
      selected = false,
      glow = false,
      ...props
    },
    ref
  ) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          'relative rounded-2xl border p-6 transition-all duration-200',
          variantStyles[variant],
          hoverable && 'cursor-pointer hover:shadow-[var(--shadow-md)]',
          selected && 'border-accent-mint ring-1 ring-accent-mint/20',
          glow && 'card-glow',
          className
        )}
        whileHover={hoverable ? { y: -2, scale: 1.01 } : undefined}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = 'Card';

export function CardHeader({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('flex flex-col space-y-1.5', className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn('text-lg font-semibold text-text-primary', className)}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('text-sm text-text-secondary', className)} {...props}>
      {children}
    </p>
  );
}

export function CardContent({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('pt-4', className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('flex items-center pt-4', className)} {...props}>
      {children}
    </div>
  );
}
