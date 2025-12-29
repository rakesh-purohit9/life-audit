'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun, Shield, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui';
import { useTheme } from '@/stores/theme';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '#how-it-works', label: 'How it works' },
  { href: '#modules', label: 'What we audit' },
  { href: '#pricing', label: 'Pricing' },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 glass border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-mint to-accent-coral flex items-center justify-center">
              <span className="text-[#0d0d0f] font-bold text-sm">360</span>
            </div>
            <span className="font-semibold text-text-primary">Life Audit</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Privacy Button */}
            <button
              onClick={() => setIsPrivacyOpen(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs text-text-muted hover:text-text-secondary transition-colors"
            >
              <Shield className="w-3.5 h-3.5" />
              Privacy
            </button>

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

            {/* CTA */}
            <Link href="/builder" className="hidden sm:block">
              <Button size="sm">Start your audit</Button>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-text-muted hover:text-text-primary transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface border-t border-border"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block py-2 text-text-secondary hover:text-text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-border">
                <Link href="/builder" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button className="w-full">Start your audit</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Privacy Drawer */}
      <AnimatePresence>
        {isPrivacyOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-50"
              onClick={() => setIsPrivacyOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:max-w-sm bg-surface border-l border-border z-50 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-text-primary">Privacy & Control</h2>
                <button
                  onClick={() => setIsPrivacyOpen(false)}
                  className="p-2 -m-2 text-text-muted hover:text-text-primary transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-6">
                <PrivacyItem
                  icon={<Shield className="w-5 h-5 text-accent-mint" />}
                  title="Your data stays private"
                  description="We never share your personal information with third parties."
                />
                <PrivacyItem
                  icon={<ChevronRight className="w-5 h-5 text-accent-coral" />}
                  title="Skip any section"
                  description="Not comfortable sharing something? Skip it. Your audit adapts."
                />
                <PrivacyItem
                  icon={<X className="w-5 h-5 text-status-risk" />}
                  title="Delete anytime"
                  description="Request complete deletion of your data at any point."
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

function PrivacyItem({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-surface-hover flex items-center justify-center">
        {icon}
      </div>
      <div>
        <h3 className="text-sm font-medium text-text-primary">{title}</h3>
        <p className="text-sm text-text-secondary mt-0.5">{description}</p>
      </div>
    </div>
  );
}
