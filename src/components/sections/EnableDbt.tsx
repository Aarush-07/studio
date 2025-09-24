
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';

export default function EnableDbt() {
    const { language } = useLanguage();
    const langContent = content[language];
  
    return (
    <section id="enable-dbt" className="w-full">
         <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-center md:text-left">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold">{langContent.enableDbtTitle}</h2>
                    <p className="mt-2 text-lg text-primary-foreground/80 max-w-2xl">{langContent.enableDbtDescription}</p>
                </div>
                <Button size="lg" variant="secondary" asChild className="flex-shrink-0">
                    <a href="https://dbtbharat.gov.in/" target="_blank" rel="noopener noreferrer">
                        {langContent.footerDbtLink}
                        <ExternalLink className="ml-2 h-5 w-5" />
                    </a>
                </Button>
            </CardContent>
         </Card>
    </section>
  );
}
