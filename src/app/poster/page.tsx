
'use client';
import { ArrowLeft, CheckCircle, FileText, Landmark, Link as LinkIcon, QrCode } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';
import AppIcon from '@/app/icon';

const QrCodeSection = () => {
    const { language } = useLanguage();
    const langContent = content[language];
    const pageUrl = typeof window !== 'undefined' ? window.location.origin : '';
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(pageUrl)}`;

    return (
        <div className="text-center bg-white p-4 rounded-lg text-black">
            <QrCode className="mx-auto h-16 w-16" />
            <h3 className="font-bold mt-2">{langContent.qrCodeTitle}</h3>
            <p className="text-sm text-gray-600 mb-2">{langContent.qrCodeDesc}</p>
            {pageUrl && <img src={qrCodeUrl} alt="QR Code for website" className="mx-auto border-4 border-gray-800 p-1 rounded-lg" />}
        </div>
    );
};

export default function PosterPage() {
    const { language } = useLanguage();
    const langContent = content[language];
    
    const steps = [
        { icon: Landmark, text: langContent.posterStep1 },
        { icon: FileText, text: langContent.posterStep2 },
        { icon: CheckCircle, text: langContent.posterStep3 },
        { icon: LinkIcon, text: langContent.posterStep4 },
    ];

    return (
        <div className="min-h-screen bg-gray-100 p-4 sm:p-8 flex items-center justify-center break-words">
            <div className="max-w-2xl w-full">
                <Button variant="outline" asChild className="mb-4 bg-white">
                    <Link href="/">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Home
                    </Link>
                </Button>
                <Card className="w-full bg-primary text-primary-foreground shadow-2xl overflow-hidden border-4 border-white">
                    <header className="text-center p-6 bg-primary/80">
                        <h1 className="font-headline text-4xl font-bold">{langContent.posterTitle}</h1>
                        <p className="text-xl mt-1">{langContent.posterSubtitle}</p>
                    </header>
                    <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-6">
                            <div>
                                <h2 className="font-headline text-2xl font-bold border-b-2 pb-2 mb-3">{langContent.posterWhyMattersTitle}</h2>
                                <div className="space-y-4">
                                    <div>
                                        <h3 className="font-bold">{langContent.posterBenefit1Title}</h3>
                                        <p className="text-primary-foreground/80 text-sm">{langContent.posterBenefit1Desc}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-bold">{langContent.posterBenefit2Title}</h3>
                                        <p className="text-primary-foreground/80 text-sm">{langContent.posterBenefit2Desc}</p>
                                    </div>
                                </div>
                            </div>
                             <div>
                                <h2 className="font-headline text-2xl font-bold border-b-2 pb-2 mb-3">{langContent.posterStepsTitle}</h2>
                                <ol className="space-y-3">
                                    {steps.map((step, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary-foreground text-primary flex items-center justify-center font-bold text-sm">{index + 1}</div>
                                            <span className="text-sm">{step.text}</span>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </div>

                        <div className="flex items-center justify-center">
                            <QrCodeSection />
                        </div>
                    </CardContent>
                    <footer className="text-center p-4 bg-primary/80">
                        <p className="font-bold text-lg">{langContent.posterFooterSlogan}</p>
                        <div className="flex items-center justify-center gap-2 mt-2 text-xs">
                           <AppIcon className="h-4 w-4" />
                           <span>{langContent.posterFooterInitiative}</span>
                        </div>
                    </footer>
                </Card>
            </div>
        </div>
    );
}

