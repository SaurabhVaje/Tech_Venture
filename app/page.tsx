import { Hero } from '@/components/home/hero'
import { About } from '@/components/home/about'
import { EventsShowcase } from '@/components/home/events-showcase'
import { Timeline } from '@/components/home/timeline'
import { Speakers } from '@/components/home/speakers'
import { Companies } from '@/components/home/companies'
import { WhyAttend } from '@/components/home/why-attend'
import { FaqSection } from '@/components/home/faq-section'
import { FinalCta } from '@/components/home/final-cta'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <EventsShowcase />
      <Timeline />
      <Speakers />
      <Companies />
      <WhyAttend />
      <FaqSection />
      <FinalCta />
    </>
  )
}
