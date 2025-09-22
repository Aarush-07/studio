import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <section className="relative h-[50vh] min-h-[300px] w-full text-white">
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
        <Button className="mt-8" size="lg" asChild>
          <a href="#info-hub">Learn the Difference</a>
        </Button>
      </div>
    </section>
  );
}
