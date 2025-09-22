
import { Check, HelpCircle, Landmark, Link as LinkIcon, X } from 'lucide-react';

export default function PamphletPage() {
  return (
    <div className="p-6 bg-background font-sans text-foreground">
      <div className="max-w-lg mx-auto bg-card p-6 shadow-xl rounded-lg">
        <header className="text-center mb-4">
          <h1 className="font-headline text-3xl font-bold text-primary">Aadhaar & Scholarships: What Students MUST Know</h1>
        </header>

        <section className="mb-6">
          <h2 className="font-bold text-xl mb-2 flex items-center gap-2"><LinkIcon className="text-primary"/>Aadhaar Linked vs. Seeded</h2>
          <div className="bg-red-50 border-l-4 border-red-500 p-3 mb-3">
            <p className="font-bold flex items-center gap-2"><X className="h-5 w-5"/>Just Linked:</p>
            <p className="text-sm">For KYC/ID proof only. <span className="font-bold">Cannot</span> receive DBT payments.</p>
          </div>
          <div className="bg-green-50 border-l-4 border-green-500 p-3">
            <p className="font-bold flex items-center gap-2"><Check className="h-5 w-5"/>Seeded (DBT-Enabled):</p>
            <p className="text-sm">Specially mapped to receive all government benefits. <span className="font-bold">This is mandatory.</span></p>
          </div>
        </section>

        <section className="mb-6">
          <h2 className="font-bold text-xl mb-2 flex items-center gap-2"><Landmark className="text-primary"/>How to Seed Your Account</h2>
          <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
            <li>Go to your bank branch.</li>
            <li>Ask for the "Aadhaar Seeding Consent Form".</li>
            <li>Fill and submit it with a copy of your Aadhaar card.</li>
            <li>It's a <span className="font-bold">FREE</span> service!</li>
          </ol>
        </section>

        <section>
          <h2 className="font-bold text-xl mb-2 flex items-center gap-2"><HelpCircle className="text-primary"/>Check Your Status</h2>
           <p className="text-muted-foreground">Visit the UIDAI website: <br/> <span className="font-mono text-xs break-words">uidai.gov.in/en/my-aadhaar/check-aadhaar-bank-linking-status.html</span></p>
        </section>

        <footer className="text-center text-xs text-muted-foreground mt-6 pt-4 border-t">
          <p>Don't let a simple step block your scholarship. Act now!</p>
          <p className="font-bold mt-2">AadhaarAware</p>
        </footer>
      </div>
    </div>
  );
}
