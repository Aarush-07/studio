import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-headline text-3xl font-bold text-center md:text-4xl">{children}</h2>
);

const SectionDescription = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-4 max-w-2xl mx-auto text-center text-lg text-muted-foreground">{children}</p>
);

export default function QuizCta() {
  const quizImage = PlaceHolderImages.find(p => p.id === 'quiz-cta');

  return (
    <section id="quiz-cta" className="w-full">
        <SectionTitle>Test Your Knowledge</SectionTitle>
        <SectionDescription>
            Think you know all about Aadhaar seeding and DBT? Take our quick, gamified quiz to find out and solidify your understanding.
        </SectionDescription>
        <div className="mt-12 max-w-4xl mx-auto">
            <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="grid md:grid-cols-2 items-center">
                    <div className="p-8">
                        <h3 className="font-headline text-2xl font-bold">Are You AadhaarAware?</h3>
                        <p className="mt-2 text-muted-foreground">
                            Take our fun 5-question quiz to check how well you understand the process. It's a great way to learn!
                        </p>
                        <Button asChild className="mt-6">
                            <Link href="/quiz">
                                Start Quiz
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                    {quizImage && (
                        <div className="relative h-64 md:h-full">
                            <Image
                                src={quizImage.imageUrl}
                                alt={quizImage.description}
                                data-ai-hint={quizImage.imageHint}
                                fill
                                className="object-cover"
                            />
                        </div>
                    )}
                </div>
            </Card>
        </div>
    </section>
  );
}
