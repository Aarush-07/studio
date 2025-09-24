
'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';
import { Sparkles } from 'lucide-react';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  const { language } = useLanguage();
  const langContent = content[language];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = e.currentTarget.href.split('#')[1];
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-[60vh] min-h-[400px] w-full text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover"
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center p-4">
        <h1 className="font-headline text-4xl font-bold md:text-6xl">
          {langContent.heroTitle}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-200 md:text-xl">
          {langContent.heroSubtitle}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button size="lg" asChild>
            <a href="#info-hub" onClick={handleScroll}>{langContent.learnButton}</a>
          </Button>
           <Button size="lg" variant="secondary" asChild>
            <a href="/#scholarship-checker" onClick={handleScroll}>
                <Sparkles className="mr-2 h-4 w-4" />
                {langContent.checkEligibilityButton}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
