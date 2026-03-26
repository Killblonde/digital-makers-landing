import Hero from "@/components/Hero";
import DirectionsSection from "@/components/DirectionsSection";
import ForWhoSection from "@/components/ForWhoSection";
import WhyUsSection from "@/components/WhyUsSection";
import AuthorSection from "@/components/AuthorSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <DirectionsSection />
      <ForWhoSection />
      <WhyUsSection />
      <AuthorSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <CTASection
        title="Начни создавать — не когда-нибудь, а сейчас"
        subtitle="Присоединяйся к Digital Makers и получи доступ ко всем курсам, инструментам и поддержке"
        buttonText="Вступить в клуб →"
      />
    </>
  );
}
