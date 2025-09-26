
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Landmark, ShieldCheck, Layers, Youtube } from "lucide-react";
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';
import { Button } from "../ui/button";

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-headline text-3xl font-bold text-center md:text-4xl">{children}</h2>
);

const SectionDescription = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-4 max-w-2xl mx-auto text-center text-lg text-muted-foreground">{children}</p>
);

export default function Benefits() {
  const { language } = useLanguage();
  const langContent = content[language];

  const benefits = [
    {
      icon: Clock,
      title: langContent.benefit1Title,
      description: langContent.benefit1Description
    },
    {
      icon: ShieldCheck,
      title: langContent.benefit2Title,
      description: langContent.benefit2Description
    },
    {
      icon: Landmark,
      title: langContent.benefit3Title,
      description: langContent.benefit3Description
    },
    {
      icon: Layers,
      title: langContent.benefit4Title,
      description: langContent.benefit4Description
    }
  ];

  return (
    <section id="benefits" className="w-full">
      <SectionTitle>{langContent.benefitsTitle}</SectionTitle>
      <SectionDescription>
        {langContent.benefitsDescription}
      </SectionDescription>
      <div className="mt-8 text-center">
        <Button size="lg" asChild>
          <a href="https://youtu.be/FcIAI3clCTs" target="_blank" rel="noopener noreferrer">
            <Youtube className="mr-2 h-5 w-5" />
            Watch Video on YouTube
          </a>
        </Button>
      </div>
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit, index) => (
          <Card key={index} className="text-center shadow-md hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="items-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <benefit.icon className="h-6 w-6" />
              </div>
              <CardTitle className="font-headline pt-2">{benefit.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{benefit.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
