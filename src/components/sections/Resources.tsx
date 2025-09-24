
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, QrCode, ExternalLink, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';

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
                    <Download className="h-6 w-6" />
                    {langContent.awarenessMaterialsTitle}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground mb-4">
                    {langContent.awarenessMaterialsDescription}
                </p>
                <div className="space-y-4">
                    <Button className="w-full" asChild>
                      <Link href="/poster" target="_blank">
                        <Download className="mr-2 h-4 w-4" />
                        {langContent.downloadPosterButton}
                      </Link>
                    </Button>
                     <Button className="w-full" asChild>
                        <Link href="/pamphlet" target="_blank">
                          <Download className="mr-2 h-4 w-4" />
                          {langContent.downloadPamphletButton}
                        </Link>
                    </Button>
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
