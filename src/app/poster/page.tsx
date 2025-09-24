
import { CheckCircle, Info, QrCode, ShieldCheck } from 'lucide-react';
import { content } from '@/lib/language-content';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

// Re-exporting content for client components on this page if any
export { content };

export default async function PosterPage() {
  const langContent = content['en']; 
  const posterImage = PlaceHolderImages.find(p => p.id === 'poster-image');
  const siteUrl = 'https://aadhaaraware.com'; // Replace with actual site URL in production
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(siteUrl)}`;

  return (
    <div className="bg-background text-foreground p-8 font-sans">
      <div className="max-w-4xl mx-auto border-4 border-primary p-8 bg-card shadow-2xl">
        <header className="text-center mb-8">
          <h1 className="font-headline text-5xl font-bold text-primary">{langContent.posterTitle}</h1>
          <p className="text-2xl mt-2 text-muted-foreground">{langContent.posterSubtitle}</p>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h2 className="font-headline text-3xl font-bold border-b-2 border-primary pb-2">{langContent.posterWhyMattersTitle}</h2>
            <div className="flex items-start gap-4">
              <ShieldCheck className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold">{langContent.posterBenefit1Title}</h3>
                <p className="text-muted-foreground">{langContent.posterBenefit1Desc}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Info className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold">{langContent.posterBenefit2Title}</h3>
                <p className="text-muted-foreground">{langContent.posterBenefit2Desc}</p>
              </div>
            </div>
             <div className="bg-accent p-6 rounded-lg">
                <h2 className="font-headline text-3xl font-bold mb-4">{langContent.posterStepsTitle}</h2>
                <ol className="list-decimal list-inside space-y-4 text-lg">
                  <li>{langContent.posterStep1}</li>
                  <li>{langContent.posterStep2}</li>
                  <li>{langContent.posterStep3}</li>
                  <li>{langContent.posterStep4}</li>
                </ol>
            </div>
          </div>
          
          <div className="w-full aspect-w-1 aspect-h-1 rounded-lg overflow-hidden shadow-xl flex items-center justify-center">
             {posterImage && (
                <Image 
                    src={posterImage.imageUrl}
                    alt={posterImage.description}
                    data-ai-hint={posterImage.imageHint}
                    fill
                    className="object-cover"
                />
             )}
          </div>
        </main>

        <footer className="text-center mt-10 border-t-2 border-primary pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
            <div className="md:col-span-2 text-center md:text-left">
              <h3 className="font-headline text-2xl font-semibold">{langContent.posterFooterTitle}</h3>
              <p className="text-muted-foreground mt-2">{langContent.posterFooterSlogan}</p>
              <p className="text-sm mt-4 text-muted-foreground">{langContent.posterFooterInitiative}</p>
            </div>
            <div className="flex flex-col items-center">
               <img src={qrCodeUrl} alt="QR Code to website" className="p-1 border rounded-md" />
               <p className="text-xs text-muted-foreground mt-2">{langContent.qrCodeTitle}</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
