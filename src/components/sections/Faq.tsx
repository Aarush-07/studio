
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-headline text-3xl font-bold text-center md:text-4xl">{children}</h2>
);

const SectionDescription = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-4 max-w-2xl mx-auto text-center text-lg text-muted-foreground">{children}</p>
);

export default function Faq() {
  const { language } = useLanguage();
  const langContent = content[language];
  
  const faqs = [
    {
      question: langContent.faq1Question,
      answer: langContent.faq1Answer,
    },
    {
      question: langContent.faq2Question,
      answer: langContent.faq2Answer,
    },
    {
      question: langContent.faq3Question,
      answer: langContent.faq3Answer,
    },
    {
      question: langContent.faq4Question,
      answer: langContent.faq4Answer,
    },
    {
      question: langContent.faq5Question,
      answer: langContent.faq5Answer,
    }
  ];

  return (
    <section id="faq" className="w-full">
      <SectionTitle>{langContent.faqTitle}</SectionTitle>
      <SectionDescription>
        {langContent.faqDescription}
      </SectionDescription>
      <div className="mt-12 max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left font-bold">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
