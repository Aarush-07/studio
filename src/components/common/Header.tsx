import Link from 'next/link';
import AppIcon from '@/app/icon';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const NavLinks = ({ className }: { className?: string }) => (
  <nav className={className}>
    <Link href="/" className="text-sm font-medium hover:underline underline-offset-4">
      Home
    </Link>
    <Link href="/quiz" className="text-sm font-medium hover:underline underline-offset-4">
      Quiz
    </Link>
    <Link href="#resources" className="text-sm font-medium hover:underline underline-offset-4">
      Resources
    </Link>
    <Link href="#faq" className="text-sm font-medium hover:underline underline-offset-4">
      FAQ
    </Link>
  </nav>
);

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <AppIcon className="h-6 w-6" />
          <span className="font-headline text-lg font-bold sm:inline-block">
            AadhaarAware
          </span>
        </Link>
        <div className="flex flex-1 items-center justify-end">
           <NavLinks className="hidden md:flex items-center space-x-6" />
           <Sheet>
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
                <NavLinks className="flex flex-col items-start space-y-4" />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
