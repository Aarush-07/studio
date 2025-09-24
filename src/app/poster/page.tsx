
import { CheckCircle, Info, ShieldCheck, AlertTriangle } from 'lucide-react';
import { content } from '@/lib/language-content';
import { getPosterImage } from '@/app/actions';
import Image from 'next/image';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

// Re-exporting content for client components on this page if any
export { content };

export default async function PosterPage() {
  // Always 'en' on the server for consistency in generation
  const langContent = content['en']; 
  const imageResult = await getPosterImage();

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
          
          <div className="w-full aspect-w-1 aspect-h-1 rounded-lg overflow-hidden shadow-xl">
             {imageResult.success && imageResult.imageUrl ? (
                <Image 
                    src={imageResult.imageUrl}
                    alt="AI-generated poster illustration"
                    fill
                    className="object-cover"
                />
             ) : (
                <div className="w-full h-full flex items-center justify-center bg-muted">
                    <Alert variant="destructive" className="max-w-sm">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertTitle>Image Generation Failed</AlertTitle>
                      <AlertDescription>
                        {imageResult.error || "Sorry, we couldn't generate an image at this time. Please try again later."}
                      </AlertDescription>
                    </Alert>
                </div>
             )}
          </div>
        </main>

        <footer className="text-center mt-10 border-t-2 border-primary pt-6">
          <h3 className="font-headline text-2xl font-semibold">{langContent.posterFooterTitle}</h3>
          <p className="text-muted-foreground mt-2">{langContent.posterFooterSlogan}</p>
          <p className="text-sm mt-4 text-muted-foreground">{langContent.posterFooterInitiative}</p>
        </footer>
      </div>
    </div>
  );
}
