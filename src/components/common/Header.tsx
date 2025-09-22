import Link from 'next/link';
import AppIcon from '@/app/icon';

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
      </div>
    </header>
  );
}
