
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileCheck, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';
import { handleScrollTo } from '../common/Header';

export default function DocumentAssistant() {
  const { language } = useLanguage();
  const langContent = content[language];

  return (
    <section id="document-assistant-cta" className="w-full">
      <Card className="shadow-lg bg-accent/20">
        <CardHeader className="items-center text-center">
            <CardTitle className="font-headline text-3xl font-bold md:text-4xl flex items-center gap-3">
                <FileCheck className="h-8 w-8 text-primary" />
                {langContent.docAssistantTitle}
            </CardTitle>
            <CardDescription className="max-w-2xl mx-auto text-lg">
                {langContent.docAssistantDescription}
            </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Button size="lg" asChild>
            <a href="/#document-assistant" onClick={handleScrollTo}>
              {langContent.docAssistantGenerateButton}
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
