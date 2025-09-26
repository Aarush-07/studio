
'use client';

import AiAssistant from '@/components/sections/AiAssistant';
import Benefits from '@/components/sections/Benefits';
import Faq from '@/components/sections/Faq';
import Hero from '@/components/sections/Hero';
import InformationHub from '@/components/sections/InformationHub';
import StepByStepGuide from '@/components/sections/StepByStepGuide';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Resources from '@/components/sections/Resources';
import ScholarshipChecker from '@/components/sections/ScholarshipChecker';
import EnableDbt from '@/components/sections/EnableDbt';
import DocumentAssistant from '@/components/sections/DocumentAssistant';
import ClientOnly from '@/components/common/ClientOnly';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <ClientOnly>
        <Header />
      </ClientOnly>
      <main className="flex-1">
        <Hero />
        <ClientOnly>
          <div className="container mx-auto space-y-28 py-24 md:space-y-36">
            <InformationHub />
            <Benefits />
            <StepByStepGuide />
            <EnableDbt />
            <ScholarshipChecker />
            <DocumentAssistant />
            <Faq />
            <Resources />
            <AiAssistant />
          </div>
        </ClientOnly>
      </main>
      <ClientOnly>
        <Footer />
      </ClientOnly>
    </div>
  );
}
