'use client';

import { ApplicationProvider } from './_components/application-context';
import ApplicationModal from './_components/application-modal';
import JSWHeader from './_components/jsw-header';
import HeroSection from './_components/hero-section';
import AboutSection from './_components/about-section';
import PathwaysSection from './_components/pathways-section';
import LearningModelSection from './_components/learning-model-section';
import ApplySection from './_components/apply-section';
import FAQSection from './_components/faq-section';
import JSWFooter from './_components/jsw-footer';

export default function JSWPage() {
  return (
    <ApplicationProvider>
      <div className='bg-[#0D0D0D] min-h-screen'>
        <JSWHeader />
        <main>
          <HeroSection />
          <AboutSection />
          <PathwaysSection />
          <LearningModelSection />
          <ApplySection />
          <FAQSection />
        </main>
        <JSWFooter />
        <ApplicationModal />
      </div>
    </ApplicationProvider>
  );
}
