'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import {
  Shirt,
  Apple,
  Droplets,
  Dumbbell,
  CreditCard,
  Clock,
  Home,
  Zap,
  Filter,
  Calendar,
  ShoppingBag,
  CheckCircle2,
  Circle,
  ChevronRight,
  ChevronDown,
  GripVertical,
  ExternalLink,
  Phone,
  Crown,
  Sparkles,
  X,
} from 'lucide-react';
import { AuditNav } from '@/components/layout';
import {
  Button,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Toggle,
  Drawer,
  Progress,
} from '@/components/ui';
import { useAudit, AuditModule } from '@/stores/audit';
import { cn } from '@/lib/utils';

const moduleData: Record<AuditModule, { title: string; icon: typeof Shirt }> = {
  wardrobe: { title: 'Wardrobe', icon: Shirt },
  skincare: { title: 'Skincare', icon: Droplets },
  diet: { title: 'Diet', icon: Apple },
  fitness: { title: 'Fitness', icon: Dumbbell },
  spending: { title: 'Spending', icon: CreditCard },
  subscriptions: { title: 'Subscriptions', icon: CreditCard },
  hobbies: { title: 'Hobbies', icon: Clock },
  home: { title: 'Home', icon: Home },
};

interface ActionItem {
  id: string;
  title: string;
  description: string;
  module: AuditModule;
  effort: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high';
  timeEstimate: string;
  week: number;
  completed: boolean;
  steps?: string[];
  alternatives?: string[];
  shoppingItems?: { name: string; price: string }[];
}

const mockActions: ActionItem[] = [
  {
    id: '1',
    title: 'Cancel unused subscriptions',
    description: 'Review and cancel 3 subscriptions you haven\'t used in 3+ months',
    module: 'spending',
    effort: 'low',
    impact: 'high',
    timeEstimate: '15 min',
    week: 1,
    completed: false,
    steps: [
      'Log into your bank statement',
      'Identify recurring charges',
      'Cancel Netflix, Spotify Premium (switch to free), and unused gym membership',
      'Set calendar reminder to review in 3 months',
    ],
    alternatives: ['Pause subscriptions instead of canceling', 'Downgrade to lower tiers'],
  },
  {
    id: '2',
    title: 'Reorder skincare routine',
    description: 'Optimize your product layering for maximum efficacy',
    module: 'skincare',
    effort: 'low',
    impact: 'medium',
    timeEstimate: '10 min',
    week: 1,
    completed: false,
    steps: [
      'Move retinol to PM routine only',
      'Apply vitamin C in the morning before SPF',
      'Wait 1 minute between active ingredients',
      'Add niacinamide before moisturizer',
    ],
  },
  {
    id: '3',
    title: 'Add navy chinos to wardrobe',
    description: 'Strategic addition that creates 12 new outfit combinations',
    module: 'wardrobe',
    effort: 'medium',
    impact: 'high',
    timeEstimate: '1 hour',
    week: 1,
    completed: false,
    shoppingItems: [
      { name: 'Navy chinos (slim fit)', price: '$49-89' },
      { name: 'Brown leather belt (optional)', price: '$35-50' },
    ],
    alternatives: ['Khaki as alternative neutral', 'Dark gray for more formal looks'],
  },
  {
    id: '4',
    title: 'Prep protein-fiber afternoon snacks',
    description: 'Replace carb-heavy snacks to eliminate energy dips',
    module: 'diet',
    effort: 'medium',
    impact: 'high',
    timeEstimate: '30 min/week',
    week: 2,
    completed: false,
    steps: [
      'Buy Greek yogurt, nuts, and berries',
      'Prep portion containers on Sunday',
      'Replace chips/cookies with prepared snacks',
      'Track energy levels for 1 week',
    ],
    shoppingItems: [
      { name: 'Greek yogurt (plain)', price: '$6' },
      { name: 'Mixed nuts (unsalted)', price: '$8' },
      { name: 'Fresh berries', price: '$5' },
    ],
  },
  {
    id: '5',
    title: 'Donate unworn clothing items',
    description: 'Clear 8 items that haven\'t been worn in 12+ months',
    module: 'wardrobe',
    effort: 'medium',
    impact: 'medium',
    timeEstimate: '45 min',
    week: 2,
    completed: false,
    steps: [
      'Pull items flagged in audit',
      'Try on to confirm fit issues',
      'Bag items for donation',
      'Drop off at local donation center',
    ],
  },
  {
    id: '6',
    title: 'Set up delivery app spending limit',
    description: 'Implement $40/week cap on food delivery apps',
    module: 'spending',
    effort: 'low',
    impact: 'medium',
    timeEstimate: '5 min',
    week: 2,
    completed: false,
    steps: [
      'Open DoorDash/UberEats settings',
      'Set weekly spending limit to $40',
      'Enable notifications when approaching limit',
    ],
  },
  {
    id: '7',
    title: 'Add morning leafy greens',
    description: 'Incorporate leafy greens into breakfast 3x per week',
    module: 'diet',
    effort: 'low',
    impact: 'medium',
    timeEstimate: '10 min/day',
    week: 3,
    completed: false,
    shoppingItems: [
      { name: 'Baby spinach', price: '$4' },
      { name: 'Eggs (for green omelette)', price: '$5' },
    ],
  },
  {
    id: '8',
    title: 'Evening double cleanse routine',
    description: 'Add oil cleanser step before regular cleanser',
    module: 'skincare',
    effort: 'low',
    impact: 'medium',
    timeEstimate: '5 min/day',
    week: 3,
    completed: false,
    shoppingItems: [
      { name: 'Oil cleanser (DHC or similar)', price: '$28' },
    ],
  },
];

const filters = [
  { id: 'all', label: 'All' },
  { id: 'budget', label: 'Budget-friendly' },
  { id: 'quick', label: 'Quick wins' },
  { id: 'high-impact', label: 'High impact' },
  { id: 'this-week', label: 'This week' },
];

export default function PlanPage() {
  const { state, setCurrentStep } = useAudit();
  const [actions, setActions] = useState(mockActions);
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedAction, setSelectedAction] = useState<ActionItem | null>(null);
  const [showShoppingList, setShowShoppingList] = useState(false);

  useEffect(() => {
    setCurrentStep('plan');
  }, [setCurrentStep]);

  const toggleComplete = (id: string) => {
    setActions((prev) =>
      prev.map((a) => (a.id === id ? { ...a, completed: !a.completed } : a))
    );
  };

  const filteredActions = actions.filter((action) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'budget') return !action.shoppingItems?.length;
    if (activeFilter === 'quick') return action.effort === 'low';
    if (activeFilter === 'high-impact') return action.impact === 'high';
    if (activeFilter === 'this-week') return action.week === 1;
    return true;
  });

  const weeks = [1, 2, 3];
  const completedCount = actions.filter((a) => a.completed).length;
  const totalCount = actions.length;

  const allShoppingItems = actions
    .filter((a) => a.shoppingItems?.length)
    .flatMap((a) =>
      a.shoppingItems!.map((item) => ({
        ...item,
        module: a.module,
        actionTitle: a.title,
      }))
    );

  return (
    <>
      <AuditNav />
      <main className="min-h-screen pt-20 pb-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            {/* Left Panel - Navigation */}
            <div className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-24 space-y-6">
                {/* Plan Health */}
                <Card className="p-4">
                  <h3 className="text-sm font-medium text-text-primary mb-3">
                    Plan Health
                  </h3>
                  <div className="flex items-center gap-3 mb-3">
                    <Progress
                      value={(completedCount / totalCount) * 100}
                      variant="gradient"
                      className="flex-1"
                    />
                    <span className="text-sm text-text-muted">
                      {completedCount}/{totalCount}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary">
                    {completedCount === 0
                      ? 'Start with a quick win to build momentum!'
                      : completedCount < totalCount / 2
                      ? 'Great progress! Keep going.'
                      : 'Almost there! Finish strong.'}
                  </p>
                </Card>

                {/* Sections */}
                <div>
                  <h3 className="text-sm font-medium text-text-muted mb-3 px-3">
                    Sections
                  </h3>
                  <nav className="space-y-1">
                    <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-sm text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors">
                      <Zap className="w-4 h-4 text-accent-mint" />
                      Quick Wins
                    </button>
                    {state.selectedModules.map((moduleId) => {
                      const module = moduleData[moduleId];
                      return (
                        <button
                          key={moduleId}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-sm text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors"
                        >
                          <module.icon className="w-4 h-4" />
                          {module.title}
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Filters */}
                <div>
                  <h3 className="text-sm font-medium text-text-muted mb-3 px-3">
                    Filters
                  </h3>
                  <div className="space-y-1">
                    {filters.map((filter) => (
                      <button
                        key={filter.id}
                        onClick={() => setActiveFilter(filter.id)}
                        className={cn(
                          'w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-sm transition-colors',
                          activeFilter === filter.id
                            ? 'bg-accent-mint-muted text-accent-mint'
                            : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'
                        )}
                      >
                        <Filter className="w-4 h-4" />
                        {filter.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Shopping List Button */}
                <Button
                  variant="secondary"
                  className="w-full"
                  onClick={() => setShowShoppingList(true)}
                >
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Shopping List ({allShoppingItems.length})
                </Button>
              </div>
            </div>

            {/* Center Panel - Timeline */}
            <div className="flex-1 min-w-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                <h1 className="text-3xl font-bold text-text-primary">
                  Your Action Plan
                </h1>
                <p className="mt-2 text-text-secondary">
                  {totalCount} actions across {weeks.length} weeks. Start with quick
                  wins to build momentum.
                </p>
              </motion.div>

              {/* Mobile Filters */}
              <div className="lg:hidden flex items-center gap-2 mb-6 overflow-x-auto pb-2">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={cn(
                      'px-3 py-1.5 rounded-lg text-sm whitespace-nowrap transition-colors',
                      activeFilter === filter.id
                        ? 'bg-accent-mint text-[#0d0d0f]'
                        : 'bg-surface border border-border text-text-secondary'
                    )}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              {/* Week Sections */}
              {weeks.map((week) => {
                const weekActions = filteredActions.filter((a) => a.week === week);
                if (weekActions.length === 0) return null;

                return (
                  <motion.div
                    key={week}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: week * 0.1 }}
                    className="mb-8"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center border border-border">
                        <Calendar className="w-5 h-5 text-text-muted" />
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold text-text-primary">
                          Week {week}
                        </h2>
                        <p className="text-sm text-text-muted">
                          {weekActions.length} actions
                        </p>
                      </div>
                    </div>

                    <Reorder.Group
                      axis="y"
                      values={weekActions}
                      onReorder={() => {}}
                      className="space-y-3"
                    >
                      <AnimatePresence>
                        {weekActions.map((action) => (
                          <Reorder.Item
                            key={action.id}
                            value={action}
                            className="cursor-grab active:cursor-grabbing"
                          >
                            <Card
                              className={cn(
                                'transition-all',
                                action.completed && 'opacity-60'
                              )}
                            >
                              <div className="flex items-start gap-4">
                                <div className="flex flex-col items-center gap-2">
                                  <button
                                    onClick={() => toggleComplete(action.id)}
                                    className="transition-colors"
                                  >
                                    {action.completed ? (
                                      <CheckCircle2 className="w-6 h-6 text-status-success" />
                                    ) : (
                                      <Circle className="w-6 h-6 text-text-muted hover:text-accent-mint" />
                                    )}
                                  </button>
                                  <GripVertical className="w-4 h-4 text-text-muted" />
                                </div>
                                <div
                                  className="flex-1 min-w-0 cursor-pointer"
                                  onClick={() => setSelectedAction(action)}
                                >
                                  <div className="flex items-start justify-between gap-4">
                                    <div>
                                      <h3
                                        className={cn(
                                          'font-medium text-text-primary',
                                          action.completed && 'line-through'
                                        )}
                                      >
                                        {action.title}
                                      </h3>
                                      <p className="mt-1 text-sm text-text-secondary">
                                        {action.description}
                                      </p>
                                      <div className="mt-3 flex flex-wrap items-center gap-2">
                                        <Badge variant="default">
                                          {moduleData[action.module]?.title}
                                        </Badge>
                                        <Badge variant="time">
                                          {action.timeEstimate}
                                        </Badge>
                                        {action.effort === 'low' && (
                                          <Badge variant="lowEffort">
                                            Easy
                                          </Badge>
                                        )}
                                        {action.impact === 'high' && (
                                          <Badge variant="highImpact">
                                            High impact
                                          </Badge>
                                        )}
                                      </div>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-text-muted shrink-0" />
                                  </div>
                                </div>
                              </div>
                            </Card>
                          </Reorder.Item>
                        ))}
                      </AnimatePresence>
                    </Reorder.Group>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Premium Upgrade Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12"
          >
            <Card className="p-0 overflow-hidden">
              <div className="bg-gradient-to-r from-accent-gold-muted to-accent-coral-muted p-8">
                <div className="flex flex-col lg:flex-row items-center gap-8">
                  <div className="flex-1 text-center lg:text-left">
                    <Badge variant="premium" className="mb-4">
                      <Crown className="w-3 h-3 mr-1" />
                      Premium
                    </Badge>
                    <h2 className="text-2xl font-bold text-text-primary">
                      Get a human review of your plan
                    </h2>
                    <p className="mt-2 text-text-secondary max-w-xl">
                      Book a 30-minute call with a life optimization expert to
                      review your audit results and fine-tune your action plan.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-4">
                      <Button className="gap-2">
                        <Phone className="w-4 h-4" />
                        Book a review call
                      </Button>
                      <Button variant="secondary">
                        View pricing
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { title: 'Basic', price: 'Free', features: ['Self-service', 'Email support'] },
                      { title: 'Pro', price: '$29', features: ['1 review call', 'Priority support'], popular: true },
                      { title: 'Premium', price: '$99', features: ['Unlimited calls', 'Dedicated coach'] },
                    ].map((plan) => (
                      <div
                        key={plan.title}
                        className={cn(
                          'p-4 rounded-xl text-center',
                          plan.popular
                            ? 'bg-accent-mint text-[#0d0d0f] ring-2 ring-accent-mint shadow-[var(--shadow-glow-mint)]'
                            : 'bg-surface border border-border'
                        )}
                      >
                        <h4 className="font-medium">{plan.title}</h4>
                        <p className="text-2xl font-bold mt-1">{plan.price}</p>
                        <ul className="mt-3 space-y-1 text-xs opacity-80">
                          {plan.features.map((f) => (
                            <li key={f}>{f}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </main>

      {/* Action Detail Drawer */}
      <Drawer
        isOpen={!!selectedAction}
        onClose={() => setSelectedAction(null)}
        title={selectedAction?.title}
        description={selectedAction?.description}
      >
        {selectedAction && (
          <div className="space-y-6">
            {/* Why Recommended */}
            <div>
              <h4 className="text-sm font-medium text-text-primary mb-2">
                Why this is recommended
              </h4>
              <p className="text-sm text-text-secondary">
                Based on your {moduleData[selectedAction.module]?.title.toLowerCase()}{' '}
                audit, this action has{' '}
                {selectedAction.impact === 'high' ? 'high' : 'moderate'} potential
                impact with{' '}
                {selectedAction.effort === 'low'
                  ? 'minimal'
                  : selectedAction.effort === 'medium'
                  ? 'reasonable'
                  : 'significant'}{' '}
                effort required.
              </p>
            </div>

            {/* Steps */}
            {selectedAction.steps && (
              <div>
                <h4 className="text-sm font-medium text-text-primary mb-3">
                  Steps to complete
                </h4>
                <ul className="space-y-2">
                  {selectedAction.steps.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 p-3 rounded-lg bg-surface-hover"
                    >
                      <div className="w-6 h-6 rounded-full bg-accent-mint-muted flex items-center justify-center text-xs font-medium text-accent-mint shrink-0">
                        {i + 1}
                      </div>
                      <span className="text-sm text-text-secondary">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Shopping Items */}
            {selectedAction.shoppingItems && (
              <div>
                <h4 className="text-sm font-medium text-text-primary mb-3">
                  What you&apos;ll need
                </h4>
                <ul className="space-y-2">
                  {selectedAction.shoppingItems.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center justify-between p-3 rounded-lg bg-surface-hover"
                    >
                      <span className="text-sm text-text-primary">{item.name}</span>
                      <span className="text-sm text-text-muted">{item.price}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant="secondary"
                  className="w-full mt-3"
                  onClick={() => {
                    setSelectedAction(null);
                    setShowShoppingList(true);
                  }}
                >
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Add to shopping list
                </Button>
              </div>
            )}

            {/* Alternatives */}
            {selectedAction.alternatives && (
              <div>
                <h4 className="text-sm font-medium text-text-primary mb-3">
                  Alternatives
                </h4>
                <ul className="space-y-2">
                  {selectedAction.alternatives.map((alt, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm text-text-secondary"
                    >
                      <ChevronRight className="w-4 h-4 text-text-muted" />
                      {alt}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Schedule Control */}
            <div>
              <h4 className="text-sm font-medium text-text-primary mb-3">
                Schedule
              </h4>
              <Button variant="secondary" className="w-full">
                <Calendar className="w-4 h-4 mr-2" />
                Add to calendar
              </Button>
            </div>

            {/* Complete Button */}
            <Button
              className="w-full"
              onClick={() => {
                toggleComplete(selectedAction.id);
                setSelectedAction(null);
              }}
            >
              {selectedAction.completed ? (
                <>
                  <Circle className="w-4 h-4 mr-2" />
                  Mark as incomplete
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Mark as complete
                </>
              )}
            </Button>
          </div>
        )}
      </Drawer>

      {/* Shopping List Drawer */}
      <Drawer
        isOpen={showShoppingList}
        onClose={() => setShowShoppingList(false)}
        title="Shopping List"
        description={`${allShoppingItems.length} items from your action plan`}
      >
        <div className="space-y-6">
          {/* Toggle */}
          <Toggle
            checked={false}
            onChange={() => {}}
            label="Only essentials"
            description="Hide optional items"
          />

          {/* Grouped by Module */}
          {state.selectedModules
            .filter((m) => allShoppingItems.some((i) => i.module === m))
            .map((moduleId) => {
              const moduleItems = allShoppingItems.filter((i) => i.module === moduleId);
              const module = moduleData[moduleId];

              return (
                <div key={moduleId}>
                  <div className="flex items-center gap-2 mb-3">
                    <module.icon className="w-4 h-4 text-text-muted" />
                    <h4 className="text-sm font-medium text-text-primary">
                      {module.title}
                    </h4>
                  </div>
                  <ul className="space-y-2">
                    {moduleItems.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center justify-between p-3 rounded-lg bg-surface-hover"
                      >
                        <div>
                          <span className="text-sm text-text-primary">
                            {item.name}
                          </span>
                          <span className="text-xs text-text-muted block">
                            {item.actionTitle}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-text-primary">
                          {item.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}

          {/* Total */}
          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Estimated total</span>
              <span className="text-lg font-semibold text-text-primary">
                $100-180
              </span>
            </div>
          </div>

          <Button className="w-full">
            <ExternalLink className="w-4 h-4 mr-2" />
            Share shopping list
          </Button>
        </div>
      </Drawer>
    </>
  );
}
