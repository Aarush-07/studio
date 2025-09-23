
'use client';

import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';

export default function Footer() {
  const { language } = useLanguage();
  const langContent = content[language];

  return (
    <footer className="border-t">
      <div className="container py-8 text-center text-sm text-muted-foreground">
        <p className="max-w-3xl mx-auto">
          {langContent.footerDisclaimer}
        </p>
        <Link
          href="https://dbtbharat.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center font-semibold text-primary hover:underline"
        >
          {langContent.footerDbtLink}
          <ExternalLink className="ml-2 h-4 w-4" />
        </Link>
        <p className="mt-4">
          {langContent.footerCopyright}
        </p>
      </div>
    </footer>
  );
}
