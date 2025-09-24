
import { CheckCircle, Info, QrCode, ShieldCheck } from 'lucide-react';
import { content } from '@/lib/language-content';

// Re-exporting content for client components on this page if any
export { content };

export default async function PosterPage() {
  const langContent = content['en']; 
  const siteUrl = 'https://aadhaaraware.com'; // Replace with actual site URL in production
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(siteUrl)}`;

  return (
    <div className="bg-background text-foreground p-8 font-sans">
      <div className="max-w-3xl mx-auto border-4 border-primary p-8 bg-card shadow-2xl">
        <header className="text-center mb-8">
          <h1 className="font-headline text-5xl font-bold text-primary">{langContent.posterTitle}</h1>
          <p className="text-2xl mt-2 text-muted-foreground">{langContent.posterSubtitle}</p>
        </header>

        <main className="grid grid-cols-1 gap-8 items-center">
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
        </main>

        <footer className="text-center mt-10 border-t-2 border-primary pt-6">
          <div className="flex flex-col items-center gap-4">
            <div className="text-center">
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
