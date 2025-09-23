
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-headline text-3xl font-bold text-center md:text-4xl">{children}</h2>
);

const SectionDescription = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-4 max-w-2xl mx-auto text-center text-lg text-muted-foreground">{children}</p>
);

export default function QuizCta() {
  const { language } = useLanguage();
  const langContent = content[language];

  return (
    <section id="quiz-cta" className="w-full">
        <SectionTitle>{langContent.quizCtaTitle}</SectionTitle>
        <SectionDescription>
            {langContent.quizCtaDescription}
        </SectionDescription>
        <div className="mt-12 max-w-4xl mx-auto">
            <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="p-8 text-center">
                    <h3 className="font-headline text-2xl font-bold">{langContent.quizCtaCardTitle}</h3>
                    <p className="mt-2 text-muted-foreground">
                        {langContent.quizCtaCardDescription}
                    </p>
                    <Button asChild className="mt-6">
                        <Link href="/quiz">
                            {langContent.quizCtaButton}
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </Card>
        </div>
    </section>
  );
}
