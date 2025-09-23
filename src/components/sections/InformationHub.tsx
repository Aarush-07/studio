
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle } from "lucide-react";
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-headline text-3xl font-bold text-center md:text-4xl">{children}</h2>
);

const SectionDescription = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-4 max-w-2xl mx-auto text-center text-lg text-muted-foreground">{children}</p>
);

const Feature = ({ icon, text, isSupported }: { icon: React.ElementType, text: string, isSupported: boolean }) => (
  <li className="flex items-start gap-3">
    {isSupported ? (
      <CheckCircle className="h-5 w-5 mt-1 text-green-500 flex-shrink-0" />
    ) : (
      <XCircle className="h-5 w-5 mt-1 text-red-500 flex-shrink-0" />
    )}
    <span>{text}</span>
  </li>
);

export default function InformationHub() {
  const { language } = useLanguage();
  const langContent = content[language];

  return (
    <section id="info-hub" className="w-full">
      <SectionTitle>{langContent.infoHubTitle}</SectionTitle>
      <SectionDescription>
        {langContent.infoHubDescription}
      </SectionDescription>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-3 text-2xl">
              <XCircle className="h-8 w-8 text-red-500" />
              {langContent.linkedAccountTitle}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              {langContent.linkedAccountDescription}
            </p>
            <ul className="space-y-3">
              <Feature icon={CheckCircle} text={langContent.linkedFeature1} isSupported={true} />
              <Feature icon={XCircle} text={langContent.linkedFeature2} isSupported={false} />
              <Feature icon={XCircle} text={langContent.linkedFeature3} isSupported={false} />
            </ul>
          </CardContent>
        </Card>
        <Card className="border-2 border-primary shadow-2xl shadow-primary/20">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-3 text-2xl text-primary">
              <CheckCircle className="h-8 w-8" />
              {langContent.seededAccountTitle}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              {langContent.seededAccountDescription}
            </p>
            <ul className="space-y-3">
              <Feature icon={CheckCircle} text={langContent.seededFeature1} isSupported={true} />
              <Feature icon={CheckCircle} text={langContent.seededFeature2} isSupported={true} />
              <Feature icon={CheckCircle} text={langContent.seededFeature3} isSupported={true} />
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
