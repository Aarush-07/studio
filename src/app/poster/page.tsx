
import { CheckCircle, Info, ShieldCheck } from 'lucide-react';

export default function PosterPage() {
  return (
    <div className="bg-background text-foreground p-8 font-sans">
      <div className="max-w-4xl mx-auto border-4 border-primary p-8 bg-card shadow-2xl">
        <header className="text-center mb-8">
          <h1 className="font-headline text-5xl font-bold text-primary">Secure Your Scholarship!</h1>
          <p className="text-2xl mt-2 text-muted-foreground">Is Your Bank Account DBT-Ready?</p>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h2 className="font-headline text-3xl font-bold border-b-2 border-primary pb-2">Why It Matters</h2>
            <div className="flex items-start gap-4">
              <ShieldCheck className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold">Timely Financial Aid</h3>
                <p className="text-muted-foreground">An Aadhaar-seeded, DBT-enabled account ensures your scholarship money reaches you directly, without delays.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Info className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold">Linked vs. Seeded</h3>
                <p className="text-muted-foreground">Just linking Aadhaar isn't enough! 'Seeding' is what enables Direct Benefit Transfer (DBT).</p>
              </div>
            </div>
          </div>
          <div className="bg-accent p-6 rounded-lg">
            <h2 className="font-headline text-3xl font-bold mb-4">4 Simple Steps</h2>
            <ol className="list-decimal list-inside space-y-4 text-lg">
              <li>Visit your bank branch.</li>
              <li>Fill out the 'Aadhaar Seeding and DBT Consent Form'.</li>
              <li>Submit it with a copy of your Aadhaar.</li>
              <li>Check status online at UIDAI's website after a few days.</li>
            </ol>
          </div>
        </main>

        <footer className="text-center mt-10 border-t-2 border-primary pt-6">
          <h3 className="font-headline text-2xl font-semibold">Don't Miss Out!</h3>
          <p className="text-muted-foreground mt-2">Take action today to ensure your financial aid is secure. Visit your bank now!</p>
          <p className="text-sm mt-4 text-muted-foreground">An initiative by AadhaarAware</p>
        </footer>
      </div>
    </div>
  );
}
