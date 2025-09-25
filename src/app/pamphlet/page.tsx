
'use client';

import { Check, HelpCircle, Landmark, Link as LinkIcon, QrCode, X, AlertCircle, Download, Loader2 } from 'lucide-react';
import { content } from '@/lib/language-content';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { generatePamphletImage } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

type PamphletData = {
    imageUrl?: string;
    error?: string;
};

export default function PamphletPage() {
  const langContent = content['en'];
  const siteUrl = 'https://aadhaaraware.com'; // Replace with actual site URL in production
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(siteUrl)}`;

  const [pamphletData, setPamphletData] = useState<PamphletData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchImage() {
        setIsLoading(true);
        const result = await generatePamphletImage();
        if (result.success) {
            setPamphletData({ imageUrl: result.imageUrl });
        } else {
            setPamphletData({ error: result.error });
        }
        setIsLoading(false);
    }
    fetchImage();
  }, []);

  const handleDownload = () => {
    if (pamphletData?.imageUrl) {
        const link = document.createElement('a');
        link.href = pamphletData.imageUrl;
        fetch(pamphletData.imageUrl)
            .then(response => response.blob())
            .then(blob => {
                const url = window.URL.createObjectURL(blob);
                link.href = url;
                link.download = 'aadhaaraware-pamphlet-image.png';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);
            })
            .catch(() => {
                link.target = '_blank';
                link.click();
            });
    }
  };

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

        <div className="bg-card p-6 shadow-xl rounded-lg flex flex-col items-center justify-between">
            <div className="w-full aspect-square relative">
            {isLoading && <Skeleton className="h-full w-full" />}
            {!isLoading && pamphletData?.error && (
                <Alert variant="destructive" className="h-full flex flex-col justify-center items-center">
                    <AlertCircle className="h-6 w-6" />
                    <AlertTitle className="mt-4">Image Generation Failed</AlertTitle>
                    <AlertDescription>{pamphletData.error}</AlertDescription>
                </Alert>
            )}
            {!isLoading && pamphletData?.imageUrl && (
                <>
                 <Image 
                    src={pamphletData.imageUrl}
                    alt="AI generated pamphlet infographic"
                    fill
                    className="object-contain"
                />
                </>
            )}
            </div>
            {pamphletData?.imageUrl && (
                <Button onClick={handleDownload} className="w-full mt-4">
                    <Download className="mr-2 h-4 w-4" />
                    Download Image
                </Button>
            )}
             <div className="text-center mt-6">
                <h3 className="font-bold flex items-center gap-2 justify-center"><QrCode className="text-primary h-5 w-5"/>{langContent.qrCodeTitle}</h3>
                <p className="text-xs text-muted-foreground mb-2">{langContent.qrCodeDesc}</p>
                <div className="flex justify-center">
                    <img src={qrCodeUrl} alt="QR Code to website" className="p-1 border rounded-md" />
                </div>
            </div>
             <footer className="text-center text-xs text-muted-foreground mt-6 pt-4 border-t w-full">
                <p>{langContent.pamphletFooterSlogan}</p>
                <p className="font-bold mt-2">AadhaarAware</p>
            </footer>
        </div>
      </div>
    </div>
  );
}

    