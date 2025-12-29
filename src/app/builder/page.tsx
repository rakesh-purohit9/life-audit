'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import {
  Shirt,
  Apple,
  Droplets,
  Dumbbell,
  CreditCard,
  Clock,
  Home,
  Palette,
  Heart,
  Wallet,
  Sparkles,
  Check,
  X,
  ArrowRight,
  Info,
  Zap,
  Target,
} from 'lucide-react';
import { AuditNav } from '@/components/layout';
import { Button, Badge, Card, Toggle, Slider } from '@/components/ui';
import { useAudit, AuditModule, AuditDepth, OutputPreference } from '@/stores/audit';
import { cn } from '@/lib/utils';

const categories = [
  {
    id: 'appearance',
    label: 'Appearance',
    icon: Palette,
    modules: ['wardrobe', 'skincare'],
  },
  {
    id: 'health',
    label: 'Health',
    icon: Heart,
    modules: ['diet', 'fitness'],
  },
  {
    id: 'money',
    label: 'Money',
    icon: Wallet,
    modules: ['spending', 'subscriptions'],
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    icon: Sparkles,
    modules: ['hobbies', 'home'],
  },
];

const moduleData: Record<
  AuditModule,
  {
    title: string;
    description: string;
    icon: typeof Shirt;
    timeEstimate: string;
    impact: 'high' | 'medium' | 'low';
  }
> = {
  wardrobe: {
    title: 'Wardrobe',
    description: 'Closet coherence, outfit coverage, missing basics',
    icon: Shirt,
    timeEstimate: '10-15 min',
    impact: 'high',
  },
  skincare: {
    title: 'Skincare',
    description: 'Routine efficiency, product conflicts, AM/PM optimization',
    icon: Droplets,
    timeEstimate: '5-10 min',
    impact: 'medium',
  },
  diet: {
    title: 'Diet',
    description: 'Nutritional balance, meal patterns, quick wins',
    icon: Apple,
    timeEstimate: '10-15 min',
    impact: 'high',
  },
  fitness: {
    title: 'Fitness & Recovery',
    description: 'Training balance, recovery tracking, injury prevention',
    icon: Dumbbell,
    timeEstimate: '5-10 min',
    impact: 'high',
  },
  spending: {
    title: 'Spending',
    description: 'Budget alignment, category analysis, leak detection',
    icon: CreditCard,
    timeEstimate: '10-15 min',
    impact: 'high',
  },
  subscriptions: {
    title: 'Subscriptions',
    description: 'Subscription audit, duplicate detection, value assessment',
    icon: CreditCard,
    timeEstimate: '5-10 min',
    impact: 'medium',
  },
  hobbies: {
    title: 'Hobbies & Time',
    description: 'Time allocation, energy mapping, passion projects',
    icon: Clock,
    timeEstimate: '5-10 min',
    impact: 'medium',
  },
  home: {
    title: 'Home Essentials',
    description: 'Household inventory, replacement schedules, essentials gaps',
    icon: Home,
    timeEstimate: '10-15 min',
    impact: 'low',
  },
};

const depthLabels: Record<AuditDepth, string> = {
  quick: 'Quick',
  standard: 'Standard',
  deep: 'Deep',
};

const preferenceOptions: { id: OutputPreference; label: string; description: string }[] = [
  { id: 'science', label: 'More science', description: 'Research citations and data-driven insights' },
  { id: 'minimalism', label: 'More minimalism', description: 'Focus on essentials, declutter recommendations' },
  { id: 'budget', label: 'More budget-friendly', description: 'Cost-effective alternatives prioritized' },
  { id: 'luxury', label: 'More luxury', description: 'Premium recommendations when relevant' },
];

export default function BuilderPage() {
  const router = useRouter();
  const {
    state,
    selectModule,
    deselectModule,
    setDepth,
    togglePreference,
    setCurrentStep,
  } = useAudit();
  const [activeCategory, setActiveCategory] = useState('appearance');
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    setCurrentStep('builder');
  }, [setCurrentStep]);

  useEffect(() => {
    setShowWarning(state.selectedModules.length > 5);
  }, [state.selectedModules.length]);

  const handleModuleToggle = (moduleId: AuditModule) => {
    if (state.selectedModules.includes(moduleId)) {
      deselectModule(moduleId);
    } else {
      selectModule(moduleId);
    }
  };

  const handleContinue = () => {
    if (state.selectedModules.length >= 2) {
      router.push('/intake');
    }
  };

  const depthValue = state.depth === 'quick' ? 0 : state.depth === 'standard' ? 50 : 100;
  const handleDepthChange = (value: number) => {
    if (value <= 25) setDepth('quick');
    else if (value <= 75) setDepth('standard');
    else setDepth('deep');
  };

  return (
    <>
      <AuditNav />
      <main className="min-h-screen pt-20 pb-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Module Selection */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                <h1 className="text-3xl font-bold text-text-primary">
                  Build your audit
                </h1>
                <p className="mt-2 text-text-secondary">
                  Select the areas of your life you want to optimize. Pick at least 2
                  modules to get started.
                </p>
              </motion.div>

              {/* Category Tabs */}
              <div className="flex flex-wrap gap-2 mb-6">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all',
                      activeCategory === category.id
                        ? 'bg-accent-mint text-[#0d0d0f]'
                        : 'bg-surface border border-border text-text-secondary hover:text-text-primary'
                    )}
                  >
                    <category.icon className="w-4 h-4" />
                    {category.label}
                  </button>
                ))}
              </div>

              {/* Module Cards */}
              <LayoutGroup>
                <motion.div layout className="grid sm:grid-cols-2 gap-4">
                  <AnimatePresence mode="popLayout">
                    {categories
                      .find((c) => c.id === activeCategory)
                      ?.modules.map((moduleId) => {
                        const module = moduleData[moduleId as AuditModule];
                        const isSelected = state.selectedModules.includes(
                          moduleId as AuditModule
                        );

                        return (
                          <motion.div
                            key={moduleId}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.2 }}
                          >
                            <Card
                              hoverable
                              selected={isSelected}
                              className="cursor-pointer"
                              onClick={() =>
                                handleModuleToggle(moduleId as AuditModule)
                              }
                            >
                              <div className="flex items-start gap-4">
                                <div
                                  className={cn(
                                    'w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors',
                                    isSelected
                                      ? 'bg-accent-mint text-[#0d0d0f]'
                                      : 'bg-surface-hover text-text-muted'
                                  )}
                                >
                                  <module.icon className="w-6 h-6" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2">
                                    <h3 className="font-semibold text-text-primary">
                                      {module.title}
                                    </h3>
                                    {isSelected && (
                                      <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="w-5 h-5 rounded-full bg-accent-mint flex items-center justify-center"
                                      >
                                        <Check className="w-3 h-3 text-[#0d0d0f]" />
                                      </motion.div>
                                    )}
                                  </div>
                                  <p className="mt-1 text-sm text-text-secondary">
                                    {module.description}
                                  </p>
                                  <div className="mt-3 flex items-center gap-3">
                                    <Badge variant="time">{module.timeEstimate}</Badge>
                                    <Badge
                                      variant={
                                        module.impact === 'high'
                                          ? 'highImpact'
                                          : module.impact === 'medium'
                                          ? 'quickWin'
                                          : 'default'
                                      }
                                    >
                                      {module.impact} impact
                                    </Badge>
                                  </div>
                                </div>
                              </div>
                            </Card>
                          </motion.div>
                        );
                      })}
                  </AnimatePresence>
                </motion.div>
              </LayoutGroup>

              {/* Warning Banner */}
              <AnimatePresence>
                {showWarning && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 p-4 rounded-xl bg-status-warning-muted border border-status-warning/30"
                  >
                    <div className="flex items-start gap-3">
                      <Info className="w-5 h-5 text-status-warning shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-status-warning">
                          That&apos;s a lot of modules!
                        </p>
                        <p className="text-sm text-text-secondary mt-1">
                          For the best experience, we recommend starting with 3-4
                          modules. You can always add more later.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Column - Summary Panel */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-6 rounded-2xl bg-surface border border-border"
                >
                  <h2 className="text-lg font-semibold text-text-primary mb-4">
                    Your Audit Brief
                  </h2>

                  {/* Selected Modules */}
                  <div className="mb-6">
                    <label className="text-sm text-text-muted mb-3 block">
                      Selected modules
                    </label>
                    <div className="flex flex-wrap gap-2">
                      <AnimatePresence>
                        {state.selectedModules.length === 0 ? (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="w-full py-8 text-center"
                          >
                            <div className="w-12 h-12 mx-auto rounded-xl bg-surface-hover flex items-center justify-center mb-3">
                              <Target className="w-6 h-6 text-text-muted" />
                            </div>
                            <p className="text-sm text-text-muted">
                              Pick 2+ modules to start
                            </p>
                          </motion.div>
                        ) : (
                          state.selectedModules.map((moduleId) => {
                            const module = moduleData[moduleId];
                            return (
                              <motion.button
                                key={moduleId}
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent-mint-muted text-accent-mint text-sm"
                                onClick={() => deselectModule(moduleId)}
                              >
                                <module.icon className="w-3.5 h-3.5" />
                                {module.title}
                                <X className="w-3.5 h-3.5 opacity-60 hover:opacity-100" />
                              </motion.button>
                            );
                          })
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Depth Slider */}
                  <div className="mb-6">
                    <Slider
                      value={depthValue}
                      onChange={handleDepthChange}
                      min={0}
                      max={100}
                      label="Audit depth"
                      showValue={false}
                      marks={[
                        { value: 0, label: 'Quick' },
                        { value: 50, label: 'Standard' },
                        { value: 100, label: 'Deep' },
                      ]}
                    />
                    <p className="mt-4 text-xs text-text-muted">
                      {state.depth === 'quick' &&
                        'Fast overview with top-level insights'}
                      {state.depth === 'standard' &&
                        'Balanced analysis with actionable recommendations'}
                      {state.depth === 'deep' &&
                        'Comprehensive deep-dive with detailed breakdowns'}
                    </p>
                  </div>

                  {/* Output Preferences */}
                  <div className="mb-6">
                    <label className="text-sm text-text-muted mb-3 block">
                      Output preferences
                    </label>
                    <div className="space-y-3">
                      {preferenceOptions.map((pref) => (
                        <Toggle
                          key={pref.id}
                          checked={state.preferences.includes(pref.id)}
                          onChange={() => togglePreference(pref.id)}
                          label={pref.label}
                          description={pref.description}
                        />
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <Button
                    className="w-full"
                    size="lg"
                    disabled={state.selectedModules.length < 2}
                    onClick={handleContinue}
                  >
                    Continue to uploads
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                  {state.selectedModules.length < 2 && (
                    <p className="mt-2 text-xs text-text-muted text-center">
                      Select at least 2 modules to continue
                    </p>
                  )}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
