import Hero from '@/components/sections/Hero'
import Services from '@/components/sections/Services'
import PricingPackages from '@/components/sections/PricingPackages'
import CostCalculator from '@/components/sections/CostCalculator'
import Portfolio from '@/components/sections/Portfolio'
import Counters from '@/components/sections/Counters'
import BriefWizard from '@/components/sections/BriefWizard'
import About from '@/components/sections/About'
import Testimonials from '@/components/sections/Testimonials'
import BookingCalendar from '@/components/sections/BookingCalendar'
import VibeDiary from '@/components/sections/VibeDiary'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <PricingPackages />
      <CostCalculator />
      <Portfolio />
      <Counters />
      <BriefWizard />
      <About />
      <Testimonials />
      <BookingCalendar />
      <VibeDiary />
    </>
  )
}
