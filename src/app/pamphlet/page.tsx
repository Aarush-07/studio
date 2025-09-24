
import { Check, HelpCircle, Landmark, Link as LinkIcon, X, AlertTriangle } from 'lucide-react';
import { content } from '@/lib/language-content';
import { getPamphletImage } from '@/app/actions';
import Image from 'next/image';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default async function PamphletPage() {
  const langContent = content['en'];
  const imageResult = await getPamphletImage();

  return (
    <div className="p-6 bg-background font-sans text-foreground">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        <div className="bg-card p-6 shadow-xl rounded-lg">
            <header className="text-center mb-4">
            <h1 className="font-headline text-3xl font-bold text-primary">{langContent.pamphletTitle}</h1>
            </header>

            <section className="mb-6">
            <h2 className="font-bold text-xl mb-2 flex items-center gap-2"><LinkIcon className="text-primary"/>{langContent.pamphletLinkedVsSeededTitle}</h2>
            <div className="bg-red-50 border-l-4 border-red-500 p-3 mb-3">
                <p className="font-bold flex items-center gap-2"><X className="h-5 w-5"/>{langContent.pamphletJustLinkedTitle}</p>
                <p className="text-sm">{langContent.pamphletJustLinkedDesc}</p>
            </div>
            <div className="bg-green-50 border-l-4 border-green-500 p-3">
                <p className="font-bold flex items-center gap-2"><Check className="h-5 w-5"/>{langContent.pamphletSeededTitle}</p>
                <p className="text-sm">{langContent.pamphletSeededDesc}</p>
            </div>
            </section>

            <section className="mb-6">
            <h2 className="font-bold text-xl mb-2 flex items-center gap-2"><Landmark className="text-primary"/>{langContent.pamphletHowToSeedTitle}</h2>
            <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                <li>{langContent.pamphletStep1}</li>
                <li>{langContent.pamphletStep2}</li>
                <li>{langContent.pamphletStep3}</li>
                <li>{langContent.pamphletStep4}</li>
            </ol>
            </section>

            <section>
            <h2 className="font-bold text-xl mb-2 flex items-center gap-2"><HelpCircle className="text-primary"/>{langContent.pamphletCheckStatusTitle}</h2>
            <p className="text-muted-foreground">{langContent.pamphletCheckStatusDesc} <br/> <span className="font-mono text-xs break-words">uidai.gov.in</span></p>
            </section>
        </div>

        <div className="bg-card p-6 shadow-xl rounded-lg flex flex-col items-center justify-center">
            {imageResult.success && imageResult.imageUrl ? (
                <div className="w-full aspect-square relative">
                    <Image 
                        src={imageResult.imageUrl}
                        alt="AI-generated pamphlet illustration"
                        fill
                        className="object-contain"
                    />
                </div>
            ) : (
                <div className="w-full h-full flex items-center justify-center bg-muted rounded-lg">
                    <Alert variant="destructive" className="max-w-sm">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertTitle>Image Generation Failed</AlertTitle>
                      <AlertDescription>
                        {imageResult.error || "Sorry, we couldn't generate an image at this time. Please try again later."}
                      </AlertDescription>
                    </Alert>
                </div>
            )}
             <footer className="text-center text-xs text-muted-foreground mt-6 pt-4 border-t w-full">
                <p>{langContent.pamphletFooterSlogan}</p>
                <p className="font-bold mt-2">AadhaarAware</p>
            </footer>
        </div>
      </div>
    </div>
  );
}
