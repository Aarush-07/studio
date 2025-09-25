
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, QrCode, ExternalLink, Link as LinkIcon, FileText, Image as ImageIcon, Loader2, AlertCircle, Wand2 } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '../ui/skeleton';
import { generatePosterImage, generatePamphletImage } from '@/app/actions';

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

const imageGenFormSchema = z.object({
  prompt: z.string().min(10, { message: 'Please provide a more detailed description (at least 10 characters).' }),
});

const ImageGeneratorDialog = ({
  triggerButtonText,
  dialogTitle,
  dialogDescription,
  formLabel,
  formPlaceholder,
  generatorFunction,
}: {
  triggerButtonText: string;
  dialogTitle: string;
  dialogDescription: string;
  formLabel: string;
  formPlaceholder: string;
  generatorFunction: (prompt: string) => Promise<{ success: boolean; imageUrl?: string; error?: string }>;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { language } = useLanguage();
  const langContent = content[language];

  const form = useForm<z.infer<typeof imageGenFormSchema>>({
    resolver: zodResolver(imageGenFormSchema),
    defaultValues: { prompt: '' },
  });

  const onSubmit = async (values: z.infer<typeof imageGenFormSchema>) => {
    setIsLoading(true);
    setGeneratedImage(null);
    setError(null);

    const result = await generatorFunction(values.prompt);

    setIsLoading(false);
    if (result.success && result.imageUrl) {
      setGeneratedImage(result.imageUrl);
    } else {
      setError(result.error || 'An unexpected error occurred.');
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      // Reset state when closing
      form.reset();
      setGeneratedImage(null);
      setError(null);
      setIsLoading(false);
    }
    setIsOpen(open);
  };
  
  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `${dialogTitle.toLowerCase().replace(/ /g, '_')}_${new Date().getTime()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="w-full">{triggerButtonText}</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2"><Wand2 className="h-5 w-5" />{dialogTitle}</DialogTitle>
          <DialogDescription>{dialogDescription}</DialogDescription>
        </DialogHeader>
        
        {!generatedImage && !isLoading && (
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                control={form.control}
                name="prompt"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>{formLabel}</FormLabel>
                    <FormControl>
                        <Input placeholder={formPlaceholder} {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                    <Wand2 className="mr-2 h-4 w-4" />
                    Generate
                </Button>
            </form>
            </Form>
        )}

        {isLoading && (
            <div className="space-y-4 flex flex-col items-center justify-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-muted-foreground">Generating your image... this may take a moment.</p>
                <Skeleton className="h-48 w-full" />
            </div>
        )}

        {error && (
            <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Image Generation Failed</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        {generatedImage && (
            <div className="space-y-4">
                <div className="rounded-lg overflow-hidden border">
                    <img src={generatedImage} alt="Generated content" className="w-full h-auto" />
                </div>
                <div className="flex gap-2">
                    <Button onClick={handleDownload} className="w-full">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                    </Button>
                     <DialogClose asChild>
                        <Button variant="outline">Close</Button>
                    </DialogClose>
                </div>
            </div>
        )}
      </DialogContent>
    </Dialog>
  );
};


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
                    <ImageIcon className="h-6 w-6" />
                    {langContent.awarenessMaterialsTitle}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground mb-4">
                    {langContent.awarenessMaterialsDescription}
                </p>
                <div className="space-y-4">
                      <ImageGeneratorDialog
                        triggerButtonText={langContent.downloadPosterButton}
                        dialogTitle="AI Poster Generator"
                        dialogDescription="Describe the theme or message for your poster, and our AI will create it for you."
                        formLabel="Poster Theme"
                        formPlaceholder="e.g., 'The importance of education for girls'"
                        generatorFunction={generatePosterImage}
                      />
                      <ImageGeneratorDialog
                        triggerButtonText={langContent.downloadPamphletButton}
                        dialogTitle="AI Pamphlet Infographic Generator"
                        dialogDescription="Describe the topic for your infographic. The AI will generate a visual-only infographic."
                        formLabel="Infographic Topic"
                        formPlaceholder="e.g., 'Steps to apply for a scholarship'"
                        generatorFunction={generatePamphletImage}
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
    
