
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

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <div className="container mx-auto space-y-20 px-4 py-16 md:space-y-28 md:py-24">
          <InformationHub />
          <Benefits />
          <StepByStepGuide />
          <EnableDbt />
          <ScholarshipChecker />
          <Faq />
          <Resources />
          <AiAssistant />
        </div>
      </main>
      <Footer />
    </div>
  );
}
