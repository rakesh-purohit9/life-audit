'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Moon, Sun, Save, Play } from 'lucide-react';
import { Button, Stepper } from '@/components/ui';
import { useTheme } from '@/stores/theme';
import { useAudit } from '@/stores/audit';
import { cn } from '@/lib/utils';

const steps = [
  { id: 'builder', label: 'Builder' },
  { id: 'intake', label: 'Intake' },
  { id: 'report', label: 'Report' },
  { id: 'plan', label: 'Plan' },
];

export function AuditNav() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { state, getTotalCompleteness } = useAudit();
  const [isSaving, setIsSaving] = useState(false);

  const currentStep = pathname.replace('/', '') || 'builder';
  const completeness = getTotalCompleteness();

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate save
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 glass border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Back to Home */}
          <Link
            href="/"
            className="flex items-center gap-2 text-text-muted hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline text-sm">Exit</span>
          </Link>

          {/* Stepper */}
          <Stepper steps={steps} currentStep={currentStep} className="hidden sm:flex" />

          {/* Mobile Step Indicator */}
          <div className="sm:hidden flex items-center gap-2">
            <span className="text-sm text-text-secondary capitalize">{currentStep}</span>
            <span className="text-xs text-text-muted">
              {steps.findIndex((s) => s.id === currentStep) + 1}/{steps.length}
            </span>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-text-muted hover:text-text-primary transition-colors rounded-lg hover:bg-surface"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* Save Draft */}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSave}
              isLoading={isSaving}
              className="hidden sm:flex"
            >
              <Save className="w-4 h-4" />
              Save draft
            </Button>

            {/* Resume Button - shows when there's progress */}
            {completeness > 0 && currentStep === 'builder' && (
              <Link href="/intake">
                <Button size="sm" className="gap-2">
                  <Play className="w-4 h-4" />
                  Resume
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      {(currentStep === 'intake' || currentStep === 'builder') && state.selectedModules.length > 0 && (
        <div className="h-1 bg-surface-hover">
          <motion.div
            className="h-full bg-gradient-to-r from-accent-mint to-accent-coral"
            initial={{ width: 0 }}
            animate={{ width: `${completeness}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      )}
    </header>
  );
}
