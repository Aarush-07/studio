
'use client';

import { ArrowLeft, CheckCircle, FileText, Landmark } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';

const QrCodeSection = () => {
    const { language } = useLanguage();
    const langContent = content[language];
    const pageUrl = typeof window !== 'undefined' ? window.location.origin : '';
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(pageUrl)}`;

    return (
        <div className="text-center p-4 bg-muted rounded-lg">
            <h3 className="font-bold">{langContent.qrCodeTitle}</h3>
            <p className="text-sm text-muted-foreground mb-2">{langContent.qrCodeDesc}</p>
            {pageUrl && <img src={qrCodeUrl} alt="QR Code for website" className="mx-auto border-4 border-card-foreground p-1 rounded-lg" />}
        </div>
    );
};

export default function PamphletPage() {
    const { language } = useLanguage();
    const langContent = content[language];

    return (
        <div className="min-h-screen bg-background text-foreground break-words">
            <div className="container mx-auto px-4 py-8 max-w-4xl">
                <Button variant="outline" asChild className="mb-6">
                    <Link href="/">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Home
                    </Link>
                </Button>

                <Card className="shadow-lg border-2 border-primary/20">
                    <CardHeader className="bg-primary text-primary-foreground text-center p-4">
                        <CardTitle className="font-headline text-2xl font-bold">{langContent.pamphletTitle}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2 space-y-6">
                            <div>
                                <h3 className="font-bold text-lg text-primary mb-2">{langContent.pamphletLinkedVsSeededTitle}</h3>
                                <div className="space-y-4">
                                    <div>
                                        <h4 className="font-semibold">{langContent.pamphletJustLinkedTitle}</h4>
                                        <p className="text-sm text-muted-foreground">{langContent.pamphletJustLinkedDesc}</p>
                                    </div>
                                    <div className="p-3 rounded-md bg-green-50 border border-green-200">
                                        <h4 className="font-semibold text-green-800">{langContent.pamphletSeededTitle}</h4>
                                        <p className="text-sm text-green-700">{langContent.pamphletSeededDesc}</p>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-primary mb-2">{langContent.pamphletHowToSeedTitle}</h3>
                                <ul className="space-y-2 text-sm">
                                    <li className="flex items-start gap-2"><Landmark className="h-4 w-4 mt-1 text-primary flex-shrink-0" /><span>{langContent.pamphletStep1}</span></li>
                                    <li className="flex items-start gap-2"><FileText className="h-4 w-4 mt-1 text-primary flex-shrink-0" /><span>{langContent.pamphletStep2}</span></li>
                                    <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 mt-1 text-primary flex-shrink-0" /><span>{langContent.pamphletStep3}</span></li>
                                    <li className="flex items-start gap-2"><span className="font-bold text-primary ml-6">{langContent.pamphletStep4}</span></li>
                                </ul>
                            </div>
                        </div>
                        <div className="space-y-6">
                            <div className="p-4 bg-accent/50 rounded-lg">
                                <h3 className="font-bold text-lg text-primary mb-2">{langContent.pamphletCheckStatusTitle}</h3>
                                <p className="text-sm">{langContent.pamphletCheckStatusDesc}</p>
                                <Button size="sm" asChild className="mt-2 w-full">
                                    <a href="https://uidai.gov.in/en/my-aadhaar/check-aadhaar-bank-linking-status.html" target="_blank" rel="noopener noreferrer">
                                        UIDAI Website
                                    </a>
                                </Button>
                            </div>
                            <QrCodeSection />
                        </div>
                    </CardContent>
                    <div className="bg-primary text-primary-foreground text-center p-3">
                        <p className="font-bold">{langContent.pamphletFooterSlogan}</p>
                    </div>
                </Card>

            </div>
        </div>
    );
}
