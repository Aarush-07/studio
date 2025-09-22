import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle } from "lucide-react";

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
  return (
    <section id="info-hub" className="w-full">
      <SectionTitle>Aadhaar Linked vs. Aadhaar Seeded (DBT-Enabled)</SectionTitle>
      <SectionDescription>
        It's crucial to understand the difference. While both are important, only one ensures you receive scholarship funds directly and on time.
      </SectionDescription>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-3 text-2xl">
              <XCircle className="h-8 w-8 text-red-500" />
              Aadhaar-Linked Account
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Your Aadhaar number is linked for identity verification (e-KYC) purposes only. It doesn't mean your account can receive government benefits.
            </p>
            <ul className="space-y-3">
              <Feature icon={CheckCircle} text="Used for E-KYC and identity proof." isSupported={true} />
              <Feature icon={XCircle} text="Cannot receive Direct Benefit Transfer (DBT) payments." isSupported={false} />
              <Feature icon={XCircle} text="Scholarship funds will be blocked or fail." isSupported={false} />
            </ul>
          </CardContent>
        </Card>
        <Card className="border-2 border-primary shadow-2xl shadow-primary/20">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-3 text-2xl text-primary">
              <CheckCircle className="h-8 w-8" />
              DBT-Enabled Aadhaar-Seeded Account
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Your Aadhaar is mapped to this specific bank account through NPCI, making it the destination for all government subsidies and benefits.
            </p>
            <ul className="space-y-3">
              <Feature icon={CheckCircle} text="The designated account for all DBT payments." isSupported={true} />
              <Feature icon={CheckCircle} text="Ensures timely receipt of scholarship funds." isSupported={true} />
              <Feature icon={CheckCircle} text="This is MANDATORY for all scholarship schemes." isSupported={true} />
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
