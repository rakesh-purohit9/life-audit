import type { Metadata } from 'next';
import { ThemeProvider } from '@/stores/theme';
import { AuditProvider } from '@/stores/audit';
import { ToastProvider } from '@/components/ui';
import './globals.css';

export const metadata: Metadata = {
  title: '360 Life Audit | Premium Life Optimization Service',
  description:
    'A premium, research-backed service to audit and optimize every aspect of your life. Wardrobe, diet, skincare, spending, hobbies, and more.',
  keywords: [
    'life audit',
    'personal optimization',
    'lifestyle coaching',
    'wardrobe audit',
    'budget planning',
    'habit tracking',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased font-sans">
        <ThemeProvider>
          <AuditProvider>
            <ToastProvider>{children}</ToastProvider>
          </AuditProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
