import { HeroSection } from '@/components/homepage/hero'
import { AboutSection } from '@/components/homepage/about-section'
import { ServicesSection } from '@/components/homepage/services-section'
import { ClientLogosCarousel } from '@/components/homepage/client-logos'
import { CompanyLogosCarousel } from '@/components/homepage/company-logos'
import { TestimonialsSection } from '@/components/homepage/testimonials'
import { PricingSection } from '@/components/homepage/pricing'
import { ContactFormSection } from '@/components/homepage/contact-form'
import { CTASection } from '@/components/homepage/cta-section'
import { FAQSection } from '@/components/homepage/faq'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ClientLogosCarousel />
      <AboutSection />
      <ServicesSection />
      <CompanyLogosCarousel />
      <TestimonialsSection />
      <PricingSection />
      <ContactFormSection />
      <CTASection />
      <FAQSection />
    </main>
  )
}
