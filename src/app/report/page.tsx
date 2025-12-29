'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Shirt,
  Apple,
  Droplets,
  Dumbbell,
  CreditCard,
  Clock,
  Home,
  TrendingUp,
  TrendingDown,
  Zap,
  Target,
  AlertTriangle,
  Check,
  ChevronRight,
  Download,
  Share2,
  Beaker,
  ArrowRight,
} from 'lucide-react';
import { AuditNav } from '@/components/layout';
import {
  Button,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  RadarChart,
  BarChart,
  CircularProgress,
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

// Mock data for the report
const mockScores = {
  alignment: 72,
  effort: 45,
  wins: 8,
  leaks: 3,
};

const mockModuleScores: Record<string, number> = {
  wardrobe: 65,
  skincare: 78,
  diet: 58,
  fitness: 82,
  spending: 70,
  subscriptions: 55,
  hobbies: 68,
  home: 75,
};

const mockInsights: Record<string, { working: string[]; holding: string[]; wins: string[]; signature: string }> = {
  wardrobe: {
    working: [
      'Solid foundation of basics in neutral colors',
      'Good variety of casual wear pieces',
      'Well-maintained formal attire',
    ],
    holding: [
      'Missing key transitional pieces for seasons',
      'Color palette lacks cohesion',
      'Several items no longer fit properly',
    ],
    wins: [
      'Add navy chinos for 12 new outfit combinations',
      'Donate 8 items you haven\'t worn in 12+ months',
      'Invest in a quality versatile blazer',
    ],
    signature: 'Your wardrobe has potential for 40% more outfit combinations with just 3 strategic additions.',
  },
  diet: {
    working: [
      'Consistent meal timing throughout the day',
      'Good protein intake at dinner',
      'Regular water consumption',
    ],
    holding: [
      'Afternoon energy dips from carb-heavy lunches',
      'Insufficient fiber intake in mornings',
      'Late-night snacking habits',
    ],
    wins: [
      'Swap afternoon snack for protein + fiber combo',
      'Add leafy greens to breakfast 3x per week',
      'Move dinner 1 hour earlier for better sleep',
    ],
    signature: 'Simple meal timing adjustments could boost your afternoon energy by an estimated 25%.',
  },
  skincare: {
    working: [
      'Consistent morning cleansing routine',
      'SPF usage is excellent',
      'Good hydration products in use',
    ],
    holding: [
      'Active ingredients used in wrong order',
      'Missing evening double-cleanse step',
      'Product layering could be optimized',
    ],
    wins: [
      'Move retinol to PM routine for better absorption',
      'Add niacinamide before moisturizer',
      'Use vitamin C in the morning for photoprotection',
    ],
    signature: 'Reordering your current products could improve efficacy by 30% with no new purchases.',
  },
  spending: {
    working: [
      'Rent/housing costs are within healthy range',
      'Emergency fund is building steadily',
      'Transportation spending is efficient',
    ],
    holding: [
      'Food delivery exceeds dining budget by 40%',
      'Subscription creep adding $127/mo in forgotten services',
      'Impulse purchases spike on weekends',
    ],
    wins: [
      'Cancel 3 unused subscriptions, save $47/month',
      'Set delivery app weekly limit to $40',
      'Implement 48-hour rule for purchases over $50',
    ],
    signature: 'Identified $234/month in potential savings without lifestyle impact.',
  },
};

const priorityQuadrants = [
  {
    id: 'high-low',
    title: 'Quick Wins',
    subtitle: 'High impact, low effort',
    color: 'status-success',
    items: [
      { text: 'Cancel unused subscriptions', module: 'spending' },
      { text: 'Reorder skincare products', module: 'skincare' },
      { text: 'Add navy chinos to wardrobe', module: 'wardrobe' },
    ],
  },
  {
    id: 'high-high',
    title: 'Major Projects',
    subtitle: 'High impact, high effort',
    color: 'accent-coral',
    items: [
      { text: 'Overhaul meal prep routine', module: 'diet' },
      { text: 'Build capsule wardrobe', module: 'wardrobe' },
    ],
  },
  {
    id: 'low-low',
    title: 'Fill-ins',
    subtitle: 'Low impact, low effort',
    color: 'accent-mint',
    items: [
      { text: 'Organize bathroom products', module: 'skincare' },
      { text: 'Update hobby schedule', module: 'hobbies' },
    ],
  },
  {
    id: 'low-high',
    title: 'Consider Later',
    subtitle: 'Low impact, high effort',
    color: 'text-muted',
    items: [
      { text: 'Complete home inventory', module: 'home' },
    ],
  },
];

export default function ReportPage() {
  const { state, setCurrentStep } = useAudit();
  const [activeTab, setActiveTab] = useState<AuditModule>(state.selectedModules[0] || 'wardrobe');

  useEffect(() => {
    setCurrentStep('report');
  }, [setCurrentStep]);

  const radarData = state.selectedModules.map((moduleId) => ({
    label: moduleData[moduleId]?.title || moduleId,
    value: mockModuleScores[moduleId] || 50,
    max: 100,
  }));

  return (
    <>
      <AuditNav />
      <main className="min-h-screen pt-20 pb-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Report Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-text-primary">
                  Your 360 Audit
                </h1>
                <div className="flex items-center gap-3 mt-2">
                  <Badge variant="time">Generated today</Badge>
                  <Badge variant="research">
                    {state.selectedModules.length} modules analyzed
                  </Badge>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
                <Button variant="ghost" size="sm">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Link href="/plan">
                  <Button>
                    View Action Plan
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Top Summary Row */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card variant="metric" className="cursor-pointer hover:border-accent-mint/50">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-text-muted">Alignment Score</p>
                    <p className="text-3xl font-bold text-text-primary mt-1">
                      {mockScores.alignment}%
                    </p>
                    <p className="text-xs text-text-secondary mt-1">
                      How well your life aligns with your goals
                    </p>
                  </div>
                  <CircularProgress
                    value={mockScores.alignment}
                    size={48}
                    strokeWidth={4}
                    showLabel={false}
                  />
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card variant="metric" className="cursor-pointer hover:border-accent-coral/50">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-text-muted">Effort Score</p>
                    <p className="text-3xl font-bold text-text-primary mt-1">
                      {mockScores.effort}
                    </p>
                    <p className="text-xs text-text-secondary mt-1">
                      Low = easy fixes available
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-accent-coral-muted flex items-center justify-center">
                    <TrendingDown className="w-6 h-6 text-accent-coral" />
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card variant="metric" className="cursor-pointer hover:border-status-success/50">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-text-muted">Quick Wins</p>
                    <p className="text-3xl font-bold text-text-primary mt-1">
                      {mockScores.wins}
                    </p>
                    <p className="text-xs text-text-secondary mt-1">
                      High-impact, low-effort actions
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-status-success-muted flex items-center justify-center">
                    <Zap className="w-6 h-6 text-status-success" />
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card variant="metric" className="cursor-pointer hover:border-status-warning/50">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-text-muted">Leaks Found</p>
                    <p className="text-3xl font-bold text-text-primary mt-1">
                      {mockScores.leaks}
                    </p>
                    <p className="text-xs text-text-secondary mt-1">
                      Time or money drains identified
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-status-warning-muted flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-status-warning" />
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Priority Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-8"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-accent-mint" />
                  Priority Map
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  {priorityQuadrants.map((quadrant) => (
                    <div
                      key={quadrant.id}
                      className={cn(
                        'p-4 rounded-xl border',
                        quadrant.id === 'high-low'
                          ? 'border-status-success/30 bg-status-success-muted/30'
                          : 'border-border bg-surface-hover/50'
                      )}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <div
                          className={cn(
                            'w-3 h-3 rounded-full',
                            `bg-${quadrant.color}`
                          )}
                          style={{
                            backgroundColor: `var(--${quadrant.color})`,
                          }}
                        />
                        <h4 className="text-sm font-medium text-text-primary">
                          {quadrant.title}
                        </h4>
                        <span className="text-xs text-text-muted">
                          {quadrant.subtitle}
                        </span>
                      </div>
                      <ul className="space-y-2">
                        {quadrant.items.map((item, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <ChevronRight className="w-3 h-3 text-text-muted" />
                            <span className="text-sm text-text-secondary">
                              {item.text}
                            </span>
                            <Badge variant="default" className="ml-auto text-xs">
                              {moduleData[item.module as AuditModule]?.title}
                            </Badge>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Module Scorecards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Module Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs
                  defaultValue={state.selectedModules[0] || 'wardrobe'}
                  onValueChange={(v) => setActiveTab(v as AuditModule)}
                >
                  <TabsList className="flex-wrap">
                    {state.selectedModules.map((moduleId) => {
                      const module = moduleData[moduleId];
                      return (
                        <TabsTrigger
                          key={moduleId}
                          value={moduleId}
                          icon={<module.icon className="w-4 h-4" />}
                        >
                          {module.title}
                        </TabsTrigger>
                      );
                    })}
                  </TabsList>

                  {state.selectedModules.map((moduleId) => {
                    const insights = mockInsights[moduleId] || mockInsights.wardrobe;
                    const score = mockModuleScores[moduleId] || 50;

                    return (
                      <TabsContent key={moduleId} value={moduleId}>
                        <div className="grid lg:grid-cols-2 gap-6 mt-6">
                          {/* Left: Score & Radar */}
                          <div className="space-y-6">
                            <div className="flex items-center gap-6">
                              <CircularProgress
                                value={score}
                                size={100}
                                strokeWidth={8}
                                variant={
                                  score >= 75
                                    ? 'success'
                                    : score >= 50
                                    ? 'default'
                                    : 'warning'
                                }
                              />
                              <div>
                                <h3 className="text-lg font-semibold text-text-primary">
                                  {moduleData[moduleId]?.title} Score
                                </h3>
                                <p className="text-sm text-text-secondary">
                                  {score >= 75
                                    ? 'Excellent! Minor optimizations possible.'
                                    : score >= 50
                                    ? 'Good foundation with room for improvement.'
                                    : 'Needs attention. Several opportunities found.'}
                                </p>
                              </div>
                            </div>

                            {state.selectedModules.length >= 3 && (
                              <div className="flex justify-center">
                                <RadarChart data={radarData} size={220} />
                              </div>
                            )}
                          </div>

                          {/* Right: Insights */}
                          <div className="space-y-6">
                            {/* What's Working */}
                            <div>
                              <h4 className="flex items-center gap-2 text-sm font-medium text-text-primary mb-3">
                                <Check className="w-4 h-4 text-status-success" />
                                What&apos;s working
                              </h4>
                              <ul className="space-y-2">
                                {insights.working.map((item, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start gap-2 text-sm text-text-secondary"
                                  >
                                    <div className="w-1.5 h-1.5 rounded-full bg-status-success mt-1.5 shrink-0" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* What's Holding Back */}
                            <div>
                              <h4 className="flex items-center gap-2 text-sm font-medium text-text-primary mb-3">
                                <AlertTriangle className="w-4 h-4 text-status-warning" />
                                What&apos;s holding you back
                              </h4>
                              <ul className="space-y-2">
                                {insights.holding.map((item, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start gap-2 text-sm text-text-secondary"
                                  >
                                    <div className="w-1.5 h-1.5 rounded-full bg-status-warning mt-1.5 shrink-0" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Quick Wins */}
                            <div>
                              <h4 className="flex items-center gap-2 text-sm font-medium text-text-primary mb-3">
                                <Zap className="w-4 h-4 text-accent-mint" />
                                Quick wins
                              </h4>
                              <div className="space-y-2">
                                {insights.wins.map((item, i) => (
                                  <Link
                                    key={i}
                                    href="/plan"
                                    className="flex items-center gap-3 p-3 rounded-xl bg-accent-mint-muted/50 border border-accent-mint/20 hover:border-accent-mint/40 transition-colors group"
                                  >
                                    <Zap className="w-4 h-4 text-accent-mint shrink-0" />
                                    <span className="text-sm text-text-primary flex-1">
                                      {item}
                                    </span>
                                    <ChevronRight className="w-4 h-4 text-text-muted group-hover:text-accent-mint transition-colors" />
                                  </Link>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Signature Insight */}
                        <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-accent-mint-muted/30 to-accent-coral-muted/30 border border-accent-mint/20">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-accent-mint-muted flex items-center justify-center shrink-0">
                              <Beaker className="w-5 h-5 text-accent-mint" />
                            </div>
                            <div>
                              <Badge variant="research" className="mb-2">
                                Signature Insight
                              </Badge>
                              <p className="text-text-primary">{insights.signature}</p>
                            </div>
                          </div>
                        </div>
                      </TabsContent>
                    );
                  })}
                </Tabs>
              </CardContent>
            </Card>
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-8 text-center"
          >
            <Link href="/plan">
              <Button size="lg">
                View Your Action Plan
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </main>
    </>
  );
}
