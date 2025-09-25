
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, QrCode, ExternalLink, Link as LinkIcon, FileText, Sparkles, Loader2, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { generatePosterImage, generatePamphletImage } from '@/app/actions';
import Image from 'next/image';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-headline text-3xl font-bold text-center md:text-4xl">{children}</h2>
);

const SectionDescription = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-4 max-w-2xl mx-auto text-center text-lg text-muted-foreground">{children}</p>
);

const officialLinks = [
    { name: 'National Scholarship Portal', url: 'https://scholarships.gov.in/' },
    { name: 'UIDAI (Aadhaar)', url: 'https://uidai.gov.in/' },
    { name: 'DBT Bharat Mission', url: 'https://dbtbharat.gov.in/' },
    { name: 'NPCI (for Seeding Info)', url: 'https://www.npci.org.in/what-we-do/aadhaar-payments-bridge/product-overview' },
];

function AiImageGeneratorDialog({ 
    triggerButtonText, 
    dialogTitle, 
    dialogDescription,
    promptPlaceholder,
    generateAction,
    fileName,
 }: { 
    triggerButtonText: string;
    dialogTitle: string;
    dialogDescription: string;
    promptPlaceholder: string;
    generateAction: (prompt: string) => Promise<{ success: boolean; imageUrl?: string; error?: string; }>;
    fileName: string;
}) {
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const { toast } = useToast();

    const handleGenerate = async () => {
        if (!prompt) {
            toast({
                variant: 'destructive',
                title: 'Prompt is empty',
                description: 'Please enter a theme or topic.',
            });
            return;
        }
        setIsLoading(true);
        setGeneratedImage(null);
        setError(null);

        const result = await generateAction(prompt);

        if (result.success && result.imageUrl) {
            setGeneratedImage(result.imageUrl);
        } else {
            setError(result.error || 'An unknown error occurred.');
        }
        setIsLoading(false);
    };

    const handleDownload = () => {
        if (generatedImage) {
            const link = document.createElement('a');
            fetch(generatedImage)
                .then(response => response.blob())
                .then(blob => {
                    const url = window.URL.createObjectURL(blob);
                    link.href = url;
                    link.download = `${fileName}.png`;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    window.URL.revokeObjectURL(url);
                })
                .catch(() => {
                    link.href = generatedImage;
                    link.target = '_blank';
                    link.click();
                });
        }
    };

    return (
        <Dialog onOpenChange={() => {
            setPrompt('');
            setGeneratedImage(null);
            setError(null);
            setIsLoading(false);
        }}>
            <DialogTrigger asChild>
                <Button className="w-full">{triggerButtonText}</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-primary" />
                        {dialogTitle}
                    </DialogTitle>
                    <DialogDescription>{dialogDescription}</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                    <Textarea
                        placeholder={promptPlaceholder}
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        rows={3}
                        disabled={isLoading}
                    />
                    <Button onClick={handleGenerate} disabled={isLoading || !prompt} className="w-full">
                        {isLoading ? (
                            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
                        ) : (
                           'Generate Image'
                        )}
                    </Button>
                </div>

                {isLoading && (
                     <div className="mt-4 flex flex-col items-center justify-center h-64 w-full bg-muted rounded-lg">
                        <Loader2 className="h-10 w-10 animate-spin text-primary" />
                        <p className="mt-4 text-muted-foreground">Generating your image, please wait...</p>
                    </div>
                )}
                
                {error && (
                    <Alert variant="destructive" className="mt-4">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Image Generation Failed</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}


                {generatedImage && (
                    <div className="mt-4 space-y-4">
                        <div className="relative aspect-square w-full max-w-md mx-auto rounded-lg overflow-hidden border">
                            <Image src={generatedImage} alt="Generated Poster" fill className="object-contain" />
                        </div>
                        <Button onClick={handleDownload} className="w-full">
                            <Download className="mr-2 h-4 w-4" />
                            Download Image (PNG)
                        </Button>
                    </div>
                )}
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Close</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default function Resources() {
  const [link, setLink] = useState('https://uidai.gov.in/en/my-aadhaar/check-aadhaar-bank-linking-status.html');
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const { language } = useLanguage();
  const langContent = content[language];
  
  const generateQrCode = () => {
    if (link) {
      setQrCodeUrl(`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(link)}`);
    }
  };
  
  useEffect(() => {
     generateQrCode();
  }, [link]);


  return (
    <section id="resources" className="w-full">
      <SectionTitle>{langContent.resourcesTitle}</SectionTitle>
      <SectionDescription>
        {langContent.resourcesDescription}
      </SectionDescription>
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="shadow-md">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-3">
                    <QrCode className="h-6 w-6" />
                    {langContent.qrGeneratorTitle}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground mb-4">
                    {langContent.qrGeneratorDescription}
                </p>
                <div className="flex gap-2">
                    <Input 
                        value={link}
                        onChange={(e) => setLink(e.target.value)}
                        placeholder="Enter URL"
                    />
                    <Button onClick={generateQrCode}>{langContent.qrGeneratorButton}</Button>
                </div>
                {qrCodeUrl && (
                    <div className="mt-6 flex flex-col items-center">
                        <img src={qrCodeUrl} alt="Generated QR Code" className="border-4 border-card-foreground p-1 rounded-lg" />
                         <Button variant="outline" size="sm" asChild className="mt-4">
                           <a href={qrCodeUrl} download="aadhaar-resource-qr.png">
                               <Download className="mr-2 h-4 w-4" />
                               {langContent.qrDownloadButton}
                           </a>
                         </Button>
                    </div>
                )}
            </CardContent>
        </Card>
        <Card className="shadow-md">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-3">
                    <FileText className="h-6 w-6" />
                    {langContent.awarenessMaterialsTitle}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground mb-4">
                    {langContent.awarenessMaterialsDescription}
                </p>
                <div className="space-y-4">
                    <AiImageGeneratorDialog 
                        triggerButtonText={content['en'].downloadPosterButton}
                        dialogTitle="AI Poster Generator"
                        dialogDescription="Describe the theme or message for your educational poster. The AI will generate a 1024x1024 image based on your input."
                        promptPlaceholder="e.g., 'A student happily receiving scholarship money in their bank account through their phone.'"
                        generateAction={generatePosterImage}
                        fileName="aadhaaraware-poster"
                    />
                     <AiImageGeneratorDialog 
                        triggerButtonText={content['en'].downloadPamphletButton}
                        dialogTitle="AI Pamphlet Infographic Generator"
                        dialogDescription="Describe the main topic for your pamphlet infographic. The AI will generate a visual, text-free image."
                        promptPlaceholder="e.g., 'The difference between Aadhaar linking and seeding.'"
                        generateAction={generatePamphletImage}
                        fileName="aadhaaraware-pamphlet"
                    />
                </div>
            </CardContent>
        </Card>
        <Card className="shadow-md">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-3">
                    <LinkIcon className="h-6 w-6" />
                    {langContent.officialLinksTitle}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground mb-4">
                    {langContent.officialLinksDescription}
                </p>
                <div className="space-y-3">
                    {officialLinks.map(item => (
                        <Button key={item.name} variant="outline" className="w-full justify-start" asChild>
                           <a href={item.url} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="mr-2 h-4 w-4" />
                                {item.name}
                           </a>
                        </Button>
                    ))}
                </div>
            </CardContent>
        </Card>
      </div>
    </section>
  );
}
    