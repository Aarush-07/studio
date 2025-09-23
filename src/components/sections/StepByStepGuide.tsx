
'use client';

import { Card } from "@/components/ui/card";
import { Building, FileText, PartyPopper, Send } from "lucide-react";
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-headline text-3xl font-bold text-center md:text-4xl">{children}</h2>
);

const SectionDescription = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-4 max-w-2xl mx-auto text-center text-lg text-muted-foreground">{children}</p>
);

export default function StepByStepGuide() {
  const { language } = useLanguage();
  const langContent = content[language];

  const steps = [
    {
      icon: Building,
      title: langContent.step1Title,
      description: langContent.step1Description,
    },
    {
      icon: FileText,
      title: langContent.step2Title,
      description: langContent.step2Description,
    },
    {
      icon: Send,
      title: langContent.step3Title,
      description: langContent.step3Description,
    },
    {
      icon: PartyPopper,
      title: langContent.step4Title,
      description: langContent.step4Description,
    },
  ];

  return (
    <section id="guide" className="w-full">
      <SectionTitle>{langContent.guideTitle}</SectionTitle>
      <SectionDescription>
        {langContent.guideDescription}
      </SectionDescription>
      <div className="relative mt-12">
        <div
          className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-border md:block"
          aria-hidden="true"
        />
        <div className="space-y-8 md:space-y-0 md:grid md:grid-cols-1">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`relative md:flex items-center ${
                index % 2 === 0 ? "md:justify-start" : "md:justify-end"
              }`}
            >
              <div
                className={`w-full md:w-[45%] ${
                  index % 2 === 0 ? "md:pr-8" : "md:pl-8"
                }`}
              >
                <Card className="p-6 shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <step.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-headline text-xl font-bold">
                        Step {index + 1}: {step.title}
                      </h3>
                      <p className="mt-1 text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
              <div className="absolute left-1/2 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-background bg-primary md:block"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
