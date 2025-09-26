
'use client';

import * as React from 'react';
import Link from 'next/link';
import AppIcon from '@/app/icon';
import { Button } from '@/components/ui/button';
import { Menu, Globe, LogOut } from 'lucide-react';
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
import { useRouter } from 'next/navigation';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


export const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, onLinkClick?: () => void) => {
  const href = e.currentTarget.getAttribute('href');
  if (href && href.startsWith('/home#')) {
    e.preventDefault();
    const targetId = href.substring(6);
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
      <Link href="/home" onClick={(e) => handleScrollTo(e, onLinkClick)} className="text-sm font-medium hover:underline underline-offset-4">
        {content[language].home}
      </Link>
      <Link href="/home#resources" onClick={(e) => handleScrollTo(e, onLinkClick)} className="text-sm font-medium hover:underline underline-offset-4">
        {content[language].resources}
      </Link>
      <Link href="/home#faq" onClick={(e) => handleScrollTo(e, onLinkClick)} className="text-sm font-medium hover:underline underline-offset-4">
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

const LogoutButton = () => {
    const router = useRouter();
    const handleLogout = () => {
        router.push('/');
    }
    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="ghost" size="icon">
                    <LogOut className="h-5 w-5" />
                    <span className="sr-only">Logout</span>
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                <AlertDialogTitle>Are you sure you want to log out?</AlertDialogTitle>
                <AlertDialogDescription>
                    You will be returned to the login page.
                </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleLogout}>Logout</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}

export default function Header() {
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/home" className="mr-6 flex items-center space-x-2">
          <AppIcon className="h-6 w-6" />
          <span className="font-headline text-lg font-bold sm:inline-block">
            AadhaarAware
          </span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <NavLinks className="hidden md:flex items-center space-x-6" />
          <AccessibilityControls />
          <LanguageSwitcher />
          <LogoutButton />
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="p-4">
                <Link href="/home" className="mr-6 flex items-center space-x-2 mb-6">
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
