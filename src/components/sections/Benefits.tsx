import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Landmark, ShieldCheck, Layers } from "lucide-react";

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-headline text-3xl font-bold text-center md:text-4xl">{children}</h2>
);

const SectionDescription = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-4 max-w-2xl mx-auto text-center text-lg text-muted-foreground">{children}</p>
);

const benefits = [
  {
    icon: Clock,
    title: "Timely Scholarships",
    description: "Eliminate delays. Funds are transferred directly to your seeded account as soon as they are disbursed, ensuring you get your financial aid on time."
  },
  {
    icon: ShieldCheck,
    title: "Secure & Transparent",
    description: "Aadhaar-based transfers are highly secure, reducing the risk of fraud. You get an SMS notification for every transaction, ensuring full transparency."
  },
  {
    icon: Landmark,
    title: "Access to All Schemes",
    description: "A single DBT-enabled account makes you eligible for benefits from over 300 government schemes without needing separate applications or accounts."
  },
  {
    icon: Layers,
    title: "Simplified Process",
    description: "Once seeded, you don't need to provide bank details repeatedly. This simplifies future applications and reduces paperwork."
  }
];

export default function Benefits() {
  return (
    <section id="benefits" className="w-full">
      <SectionTitle>Why It Matters</SectionTitle>
      <SectionDescription>
        Having a DBT-enabled Aadhaar-seeded bank account is more than a requirement; it's your gateway to hassle-free financial support.
      </SectionDescription>
      <div className="mt-12 max-w-3xl mx-auto">
        <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-lg shadow-xl">
          <iframe 
            className="w-full h-full"
            src="https://www.youtube.com/embed/FcIAI3clCTs" 
            title="YouTube video player" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerPolicy="strict-origin-when-cross-origin" 
            allowFullScreen>
          </iframe>
        </div>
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
