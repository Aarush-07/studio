
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';
import Link from 'next/link';

export default function ScholarshipChecker() {
  const { language } = useLanguage();
  const langContent = content[language];
  const [isLoading, setIsLoading] = useState(false);

  return (
    <section id="scholarship-checker-cta" className="w-full">
      <Card className="shadow-lg border-primary/20 border-2 bg-accent/20">
        <CardHeader className="items-center text-center">
          <CardTitle className="font-headline text-3xl font-bold md:text-4xl flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-primary" />
            {langContent.scholarshipCheckerTitle}
          </CardTitle>
          <CardDescription className="max-w-2xl mx-auto text-lg">
            {langContent.scholarshipCheckerDescription}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Button size="lg" asChild disabled={isLoading} onClick={() => setIsLoading(true)}>
            <Link href="/scholarship-checker">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Please wait...
                </>
              ) : (
                <>
                  Start Checker
                  <ArrowRight className="ml-2 h-5 w-5" />
                </>
              )}
            </Link>
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
