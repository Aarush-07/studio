import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-headline text-3xl font-bold text-center md:text-4xl">{children}</h2>
);

const SectionDescription = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-4 max-w-2xl mx-auto text-center text-lg text-muted-foreground">{children}</p>
);

const faqs = [
  {
    question: "What is the difference between Aadhaar 'linking' and 'seeding'?",
    answer: "Linking is for identity verification (e-KYC). Seeding is a specific process to connect your Aadhaar to one bank account for receiving government benefits (DBT). An account can be linked but not seeded."
  },
  {
    question: "How do I check if my bank account is already Aadhaar-seeded for DBT?",
    answer: "You can check your status on the official UIDAI website. Go to 'My Aadhaar', then 'Check Aadhaar/Bank Linking Status'. This will show which bank account is seeded."
  },
  {
    question: "Can I have multiple Aadhaar-seeded bank accounts?",
    answer: "No, only one bank account can be seeded for DBT at any given time. If you seed a new account, the old one is automatically de-linked for DBT purposes."
  },
  {
    question: "Is there any charge for Aadhaar seeding?",
    answer: "No, banks are not supposed to charge any fee for the Aadhaar seeding service. It is completely free."
  },
  {
    question: "What documents do I need for Aadhaar seeding?",
    answer: "You typically need the Aadhaar Seeding consent form (available at the bank), a self-attested copy of your Aadhaar card, and sometimes your bank passbook."
  }
];

export default function Faq() {
  return (
    <section id="faq" className="w-full">
      <SectionTitle>Frequently Asked Questions</SectionTitle>
      <SectionDescription>
        Have more questions? We've got answers to some of the most common queries from students.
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
