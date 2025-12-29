'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface Step {
  id: string;
  label: string;
}

interface StepperProps {
  steps: Step[];
  currentStep: string;
  className?: string;
}

export function Stepper({ steps, currentStep, className }: StepperProps) {
  const currentIndex = steps.findIndex((step) => step.id === currentStep);

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {steps.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = step.id === currentStep;

        return (
          <div key={step.id} className="flex items-center">
            <div className="flex items-center gap-2">
              <motion.div
                className={cn(
                  'relative flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-colors',
                  isCompleted && 'bg-accent-mint text-[#0d0d0f]',
                  isCurrent && 'bg-accent-mint/20 text-accent-mint border-2 border-accent-mint',
                  !isCompleted && !isCurrent && 'bg-surface text-text-muted border border-border'
                )}
                initial={false}
                animate={{
                  scale: isCurrent ? 1.1 : 1,
                }}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <span>{index + 1}</span>
                )}
                {isCurrent && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-accent-mint/20"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.div>
              <span
                className={cn(
                  'hidden sm:block text-sm transition-colors',
                  isCurrent && 'text-text-primary font-medium',
                  isCompleted && 'text-accent-mint',
                  !isCompleted && !isCurrent && 'text-text-muted'
                )}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className="w-8 sm:w-12 h-px mx-2 relative overflow-hidden">
                <div className="absolute inset-0 bg-border" />
                <motion.div
                  className="absolute inset-y-0 left-0 bg-accent-mint"
                  initial={{ width: '0%' }}
                  animate={{
                    width: index < currentIndex ? '100%' : '0%',
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function StepperVertical({ steps, currentStep, className }: StepperProps) {
  const currentIndex = steps.findIndex((step) => step.id === currentStep);

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {steps.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = step.id === currentStep;

        return (
          <div key={step.id} className="flex items-start gap-3">
            <div className="flex flex-col items-center">
              <motion.div
                className={cn(
                  'flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-colors',
                  isCompleted && 'bg-accent-mint text-[#0d0d0f]',
                  isCurrent && 'bg-accent-mint/20 text-accent-mint border-2 border-accent-mint',
                  !isCompleted && !isCurrent && 'bg-surface text-text-muted border border-border'
                )}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <span>{index + 1}</span>
                )}
              </motion.div>
              {index < steps.length - 1 && (
                <div className="w-px h-8 mt-2 relative overflow-hidden">
                  <div className="absolute inset-0 bg-border" />
                  <motion.div
                    className="absolute inset-x-0 top-0 bg-accent-mint"
                    initial={{ height: '0%' }}
                    animate={{
                      height: index < currentIndex ? '100%' : '0%',
                    }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              )}
            </div>
            <div className="pt-1">
              <span
                className={cn(
                  'text-sm transition-colors',
                  isCurrent && 'text-text-primary font-medium',
                  isCompleted && 'text-accent-mint',
                  !isCompleted && !isCurrent && 'text-text-muted'
                )}
              >
                {step.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
