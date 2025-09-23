import Link from 'next/link';
import { ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-8 text-center text-sm text-muted-foreground">
        <p className="max-w-3xl mx-auto">
          This is an informational tool created to raise awareness. For official
          procedures and information, please consult your bank, educational
          institution, and official government websites.
        </p>
        <Link
          href="https://dbtbharat.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center font-semibold text-primary hover:underline"
        >
          Visit Official DBT Bharat Portal
          <ExternalLink className="ml-2 h-4 w-4" />
        </Link>
        <p className="mt-4">
          © {new Date().getFullYear()} AadhaarAware. All rights reserved.
        </p>
      </div>
    </footer>
  );
}