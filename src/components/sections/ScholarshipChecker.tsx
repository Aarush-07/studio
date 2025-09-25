
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';
import { handleScrollTo } from '@/components/common/Header';

export default function ScholarshipChecker() {
  const { language } = useLanguage();
  const langContent = content[language];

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
          <Button size="lg" asChild>
            <a href="/#scholarship-checker" onClick={handleScrollTo}>
              Start Checker
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
