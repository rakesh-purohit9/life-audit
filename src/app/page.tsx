'use client';

import { useState } from 'react';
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
  Camera,
  List,
  Receipt,
  CalendarDays,
  ArrowRight,
  Check,
  Star,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Header, Footer } from '@/components/layout';
import { Button, Badge, Card, Modal } from '@/components/ui';
import { cn } from '@/lib/utils';

const modules = [
  {
    id: 'wardrobe',
    title: 'Wardrobe',
    description: 'Closet coherence, outfit coverage, missing basics',
    icon: Shirt,
    color: 'accent-coral',
    inputs: [Camera, List],
    outputPreview: '"Add navy chinos for 12 new outfit combos"',
  },
  {
    id: 'diet',
    title: 'Diet',
    description: 'Nutritional balance, meal patterns, quick wins',
    icon: Apple,
    color: 'status-success',
    inputs: [Camera, List],
    outputPreview: '"Swap afternoon snack for 20% more energy"',
  },
  {
    id: 'skincare',
    title: 'Skincare',
    description: 'Routine efficiency, product conflicts, AM/PM optimization',
    icon: Droplets,
    color: 'status-info',
    inputs: [Camera, CalendarDays],
    outputPreview: '"Move retinol to PM for better results"',
  },
  {
    id: 'fitness',
    title: 'Fitness & Recovery',
    description: 'Training balance, recovery tracking, injury prevention',
    icon: Dumbbell,
    color: 'accent-mint',
    inputs: [CalendarDays, List],
    outputPreview: '"Add 1 rest day for 15% strength gains"',
  },
  {
    id: 'spending',
    title: 'Spending & Subscriptions',
    description: 'Budget alignment, subscription audit, leak detection',
    icon: CreditCard,
    color: 'accent-gold',
    inputs: [Receipt, List],
    outputPreview: '"Cancel 3 unused subscriptions, save $47/mo"',
  },
  {
    id: 'hobbies',
    title: 'Hobbies & Time',
    description: 'Time allocation, energy mapping, passion projects',
    icon: Clock,
    color: 'accent-coral',
    inputs: [CalendarDays, List],
    outputPreview: '"Shift creative work to 7-9am peak window"',
  },
  {
    id: 'home',
    title: 'Home Essentials',
    description: 'Household inventory, replacement schedules, essentials gaps',
    icon: Home,
    color: 'text-secondary',
    inputs: [Camera, List],
    outputPreview: '"Replace HVAC filter, overdue by 3 months"',
  },
];

const testimonials = [
  {
    quote: "Finally, a service that treats life optimization with the rigor it deserves. The wardrobe audit alone saved me hours of decision fatigue.",
    author: "Sarah M.",
    role: "Product Designer",
    rating: 5,
  },
  {
    quote: "I was skeptical about the diet analysis, but the insights were genuinely research-backed. Cut my grocery spending by 30% while eating better.",
    author: "Michael K.",
    role: "Software Engineer",
    rating: 5,
  },
  {
    quote: "The spending audit found $200/month in subscriptions I'd forgotten about. Paid for itself immediately.",
    author: "Jessica L.",
    role: "Marketing Director",
    rating: 5,
  },
];

const stepsData = [
  {
    number: 1,
    title: 'Build your audit',
    description: 'Choose which areas of your life you want analyzed. Skip anything you prefer to keep private.',
    preview: 'builder',
  },
  {
    number: 2,
    title: 'Upload in one hub',
    description: 'Photos, lists, receipts, routines. Everything in one organized place with guided prompts.',
    preview: 'intake',
  },
  {
    number: 3,
    title: 'Get your report & plan',
    description: 'Prioritized insights, quick wins, and a week-by-week action plan tailored to your goals.',
    preview: 'report',
  },
];

export default function HomePage() {
  const [selectedModule, setSelectedModule] = useState<typeof modules[0] | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 hero-gradient overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-30" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left: Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight">
                  The complete audit of{' '}
                  <span className="text-gradient">your life</span>
                </h1>
                <p className="mt-6 text-lg text-text-secondary max-w-xl">
                  Upload what you already have. Get a plan you can act on. Wardrobe,
                  diet, skincare, spending, hobbies, and more — all in one premium,
                  research-backed service.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/builder">
                    <Button size="lg">
                      Start your audit
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                  <Button variant="secondary" size="lg">
                    View sample report
                  </Button>
                </div>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Badge variant="trust" showIcon>Private by default</Badge>
                  <Badge variant="research" showIcon>Research-backed suggestions</Badge>
                  <Badge variant="time" showIcon>Takes 15 minutes to start</Badge>
                </div>
              </motion.div>

              {/* Right: Animated Dashboard Mock */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                <div className="relative">
                  {/* Floating Cards Stack */}
                  <div className="space-y-4">
                    {modules.slice(0, 5).map((module, index) => (
                      <motion.div
                        key={module.id}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className={cn(
                          'relative p-4 rounded-xl bg-surface border border-border shadow-[var(--shadow-md)]',
                          index === 0 && 'ml-0',
                          index === 1 && 'ml-8',
                          index === 2 && 'ml-4',
                          index === 3 && 'ml-12',
                          index === 4 && 'ml-2'
                        )}
                        style={{
                          transform: `rotate(${(index - 2) * 1.5}deg)`,
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center bg-accent-mint-muted"
                          >
                            <module.icon className="w-5 h-5 text-accent-mint" />
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-text-primary">
                              {module.title}
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              <div className="h-1.5 flex-1 bg-surface-hover rounded-full overflow-hidden">
                                <motion.div
                                  className="h-full bg-accent-mint rounded-full"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${60 + index * 8}%` }}
                                  transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                                />
                              </div>
                              <span className="text-xs text-text-muted">
                                {60 + index * 8}%
                              </span>
                            </div>
                          </div>
                          <Badge variant="quickWin" className="text-xs">
                            Next action
                          </Badge>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What Gets Audited Section */}
        <section id="modules" className="py-20 lg:py-28 bg-background-alt">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
                What gets audited
              </h2>
              <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
                Choose the modules that matter to you. Each audit is customized to your
                priorities and comfort level.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {modules.map((module, index) => (
                <motion.div
                  key={module.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card
                    hoverable
                    glow
                    className="h-full cursor-pointer"
                    onClick={() => setSelectedModule(module)}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-accent-mint-muted">
                        <module.icon className="w-6 h-6 text-accent-mint" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-text-primary">
                          {module.title}
                        </h3>
                        <p className="mt-1 text-sm text-text-secondary">
                          {module.description}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-border">
                      <div className="flex items-center gap-2 text-xs text-text-muted">
                        <span>Inputs:</span>
                        {module.inputs.map((Input, i) => (
                          <Input key={i} className="w-3.5 h-3.5" />
                        ))}
                      </div>
                      <p className="mt-2 text-xs text-accent-mint italic">
                        {module.outputPreview}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
                How it works
              </h2>
              <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
                Three simple steps to a fully audited, optimized life.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Steps */}
              <div className="space-y-6">
                {stepsData.map((step, index) => (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={cn(
                      'p-6 rounded-2xl border transition-all cursor-pointer',
                      activeStep === index
                        ? 'bg-surface border-accent-mint shadow-[var(--shadow-glow-mint)]'
                        : 'bg-transparent border-border hover:border-border/80'
                    )}
                    onClick={() => setActiveStep(index)}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={cn(
                          'w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0',
                          activeStep === index
                            ? 'bg-accent-mint text-[#0d0d0f]'
                            : 'bg-surface-hover text-text-muted'
                        )}
                      >
                        {step.number}
                      </div>
                      <div>
                        <h3 className="font-semibold text-text-primary">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm text-text-secondary">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Preview */}
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative h-80 lg:h-96 rounded-2xl bg-surface border border-border overflow-hidden"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-accent-mint-muted flex items-center justify-center mb-4">
                      {activeStep === 0 && <List className="w-8 h-8 text-accent-mint" />}
                      {activeStep === 1 && <Camera className="w-8 h-8 text-accent-mint" />}
                      {activeStep === 2 && <Check className="w-8 h-8 text-accent-mint" />}
                    </div>
                    <p className="text-text-secondary">
                      {stepsData[activeStep].title} preview
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Social Proof Section */}
        <section className="py-20 lg:py-28 bg-background-alt">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
                Trusted by optimizers
              </h2>
              <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
                Join thousands who have transformed their daily routines with
                data-driven insights.
              </p>
            </motion.div>

            {/* Testimonial Carousel */}
            <div className="relative max-w-3xl mx-auto">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-8 rounded-2xl bg-surface border border-border"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonials[activeTestimonial].rating }).map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-accent-gold text-accent-gold"
                      />
                    )
                  )}
                </div>
                <blockquote className="text-lg text-text-primary">
                  &ldquo;{testimonials[activeTestimonial].quote}&rdquo;
                </blockquote>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent-mint-muted flex items-center justify-center">
                    <span className="text-accent-mint font-semibold">
                      {testimonials[activeTestimonial].author[0]}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-text-primary">
                      {testimonials[activeTestimonial].author}
                    </div>
                    <div className="text-sm text-text-muted">
                      {testimonials[activeTestimonial].role}
                    </div>
                  </div>
                  <Badge variant="trust" className="ml-auto">
                    Verified
                  </Badge>
                </div>
              </motion.div>

              {/* Carousel Controls */}
              <div className="flex justify-center gap-2 mt-6">
                <button
                  onClick={() =>
                    setActiveTestimonial(
                      (prev) => (prev - 1 + testimonials.length) % testimonials.length
                    )
                  }
                  className="p-2 rounded-lg bg-surface border border-border text-text-muted hover:text-text-primary transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={cn(
                      'w-2 h-2 rounded-full transition-colors',
                      activeTestimonial === index
                        ? 'bg-accent-mint'
                        : 'bg-surface-hover'
                    )}
                  />
                ))}
                <button
                  onClick={() =>
                    setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
                  }
                  className="p-2 rounded-lg bg-surface border border-border text-text-muted hover:text-text-primary transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* As Seen In */}
            <div className="mt-16 text-center">
              <p className="text-sm text-text-muted mb-6">As featured in</p>
              <div className="flex flex-wrap justify-center gap-8 opacity-50">
                {['TechCrunch', 'Forbes', 'Wired', 'Fast Company', 'Inc.'].map(
                  (name) => (
                    <span
                      key={name}
                      className="text-lg font-semibold text-text-secondary"
                    >
                      {name}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
                Ready to optimize your life?
              </h2>
              <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
                Start with a free assessment. No credit card required. Your data stays
                private.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link href="/builder">
                  <Button size="lg">
                    Start your audit
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Button variant="secondary" size="lg">
                  Book a demo
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />

      {/* Module Detail Modal */}
      <Modal
        isOpen={!!selectedModule}
        onClose={() => setSelectedModule(null)}
        title={selectedModule?.title}
        description={selectedModule?.description}
      >
        {selectedModule && (
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-medium text-text-primary mb-3">
                What you upload
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedModule.inputs.map((Input, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-hover"
                  >
                    <Input className="w-4 h-4 text-text-muted" />
                    <span className="text-sm text-text-secondary">
                      {Input === Camera && 'Photos'}
                      {Input === List && 'Lists'}
                      {Input === Receipt && 'Receipts'}
                      {Input === CalendarDays && 'Routines'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-text-primary mb-3">
                What you receive
              </h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-text-secondary">
                  <Check className="w-4 h-4 text-accent-mint" />
                  Detailed analysis report
                </li>
                <li className="flex items-center gap-2 text-sm text-text-secondary">
                  <Check className="w-4 h-4 text-accent-mint" />
                  Prioritized recommendations
                </li>
                <li className="flex items-center gap-2 text-sm text-text-secondary">
                  <Check className="w-4 h-4 text-accent-mint" />
                  Week-by-week action plan
                </li>
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-accent-mint-muted border border-accent-mint/20">
              <p className="text-sm text-accent-mint font-medium">
                Example insight:
              </p>
              <p className="mt-1 text-sm text-text-secondary italic">
                {selectedModule.outputPreview}
              </p>
            </div>
            <Link href="/builder" className="block">
              <Button className="w-full">Add to your audit</Button>
            </Link>
          </div>
        )}
      </Modal>
    </>
  );
}
