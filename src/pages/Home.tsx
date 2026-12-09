import Header from '../components/Header'
import HeroSection from '../sections/hero/HeroSection'
import ServicesSection from '../sections/services/ServicesSection'
import WhyChooseUsSection from '../sections/why-choose-us/WhyChooseUsSection'

function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyChooseUsSection />
      </main>
    </>
  )
}

export default Home
