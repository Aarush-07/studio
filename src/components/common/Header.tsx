
'use client';

import * as React from 'react';
import Link from 'next/link';
import AppIcon from '@/app/icon';
import { Button } from '@/components/ui/button';
import { Menu, Globe } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';
import AccessibilityControls from './AccessibilityControls';

export const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, onLinkClick?: () => void) => {
  const href = e.currentTarget.getAttribute('href');
  if (href && href.startsWith('/#')) {
    e.preventDefault();
    const targetId = href.substring(2);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const headerOffset = 80; // height of sticky header + a little margin
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }
  onLinkClick?.();
};


const NavLinks = ({ className, onLinkClick }: { className?: string; onLinkClick?: () => void }) => {
  const { language } = useLanguage();

  return (
    <nav className={className}>
      <Link href="/" onClick={(e) => handleScrollTo(e, onLinkClick)} className="text-sm font-medium hover:underline underline-offset-4">
        {content[language].home}
      </Link>
      <Link href="/#resources" onClick={(e) => handleScrollTo(e, onLinkClick)} className="text-sm font-medium hover:underline underline-offset-4">
        {content[language].resources}
      </Link>
      <Link href="/#faq" onClick={(e) => handleScrollTo(e, onLinkClick)} className="text-sm font-medium hover:underline underline-offset-4">
        {content[language].faq}
      </Link>
    </nav>
  );
};

const LanguageSwitcher = () => {
  const { setLanguage } = useLanguage();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Globe className="h-5 w-5" />
          <span className="sr-only">Change language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setLanguage('en')}>English</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLanguage('hi')}>हिन्दी (Hindi)</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLanguage('ta')}>தமிழ் (Tamil)</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLanguage('ml')}>മലയാളം (Malayalam)</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default function Header() {
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <AppIcon className="h-6 w-6" />
          <span className="font-headline text-lg font-bold sm:inline-block">
            AadhaarAware
          </span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <NavLinks className="hidden md:flex items-center space-x-6" />
          <AccessibilityControls />
          <LanguageSwitcher />
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="p-4">
                <Link href="/" className="mr-6 flex items-center space-x-2 mb-6">
                  <AppIcon className="h-6 w-6" />
                  <span className="font-headline text-lg font-bold">
                    AadhaarAware
                  </span>
                </Link>
                <NavLinks className="flex flex-col items-start space-y-4" onLinkClick={() => setIsSheetOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
