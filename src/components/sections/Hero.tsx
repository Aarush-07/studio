import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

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
          Secure Your Scholarship
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-200 md:text-xl">
          Understand the key to timely financial aid: a DBT-enabled, Aadhaar-seeded bank account.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button size="lg" asChild>
            <a href="#info-hub">Learn the Difference</a>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <a href="/quiz">Take the Quiz</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
