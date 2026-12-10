import CompanySection from '../sections/overview/CompanySection'
import ContactSection from '../sections/overview/ContactSection'
import HeroSection from '../sections/hero/HeroSection'
import ServicesSection from '../sections/services/ServicesSection'
import WhyChooseUsSection from '../sections/why-choose-us/WhyChooseUsSection'
import { AboutSection, AppSection, CustomerVoicesSection, GuideSection, JourneySection, PartnersSection, ReachSection } from '../sections/overview/OverviewSections'
import { BlogSection, FAQSection } from '../sections/resources/ResourcesSections'

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <JourneySection />
      <AppSection />
      <PartnersSection />
      <WhyChooseUsSection />
      <GuideSection />
      <CustomerVoicesSection />
      <BlogSection />
      <FAQSection />
      <ReachSection />
      <AboutSection />
      <CompanySection />
      <ContactSection />
    </>
  )
}


