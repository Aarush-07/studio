

import type {Metadata} from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';
import { LanguageProvider } from '@/hooks/use-language';
import { AccessibilityProvider } from '@/hooks/use-accessibility';

export const metadata: Metadata = {
  title: 'AadhaarAware',
  description: 'Enhancing student awareness on Aadhaar-seeded bank accounts for DBT.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning={true}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&family=Space+Grotesk:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <AccessibilityProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </AccessibilityProvider>
        <Toaster />
      </body>
    </html>
  );
}

