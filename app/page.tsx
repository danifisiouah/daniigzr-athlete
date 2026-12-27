import { HeroSection } from '@/components/sections/HeroSection';
import { ProblemSection } from '@/components/sections/ProblemSection';
import { AudienceSection } from '@/components/sections/AudienceSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { EvaluationSection } from '@/components/sections/EvaluationSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ComparisonSection } from '@/components/sections/ComparisonSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { PricingSection } from '@/components/sections/PricingSection';
import { ApplicationSection } from '@/components/sections/ApplicationSection';
import { FinalCTA } from '@/components/sections/FinalCTA';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <AudienceSection />
      <ProcessSection />
      <EvaluationSection />
      <ServicesSection />
      <ComparisonSection />
      <AboutSection />
      <TestimonialsSection />
      <FAQSection />
      <PricingSection />
      <ApplicationSection />
      <FinalCTA />
    </>
  );
}
