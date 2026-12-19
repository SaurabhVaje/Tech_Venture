import { Container, CtaLink } from '@/components/site/primitives'
import { Reveal } from '@/components/site/reveal'

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-title" className="relative isolate overflow-hidden border-t border-border py-28 lg:py-44">
      <div
        aria-hidden="true"
        className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[radial-gradient(ellipse_at_bottom,color-mix(in_oklab,var(--primary)_22%,transparent)_0%,transparent_65%)]"
      />
      <Container className="flex flex-col items-center gap-12 text-center">
        <Reveal>
          <h2
            id="final-cta-title"
            className="font-display text-[clamp(2.75rem,8.5vw,8rem)] leading-[0.88] font-black tracking-[-0.03em] text-balance uppercase [font-stretch:112%]"
          >
            Your next big idea <span className="text-gradient">starts here.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-wrap justify-center gap-3">
          <CtaLink href="/register" size="lg">
            Register for an Event
          </CtaLink>
          <CtaLink href="/#about" size="lg" variant="ghost" icon={false}>
            Explore the Summit
          </CtaLink>
        </Reveal>
      </Container>
    </section>
  )
}
