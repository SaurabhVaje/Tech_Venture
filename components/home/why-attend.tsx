import { Briefcase, Compass, GraduationCap, Handshake, Lightbulb, Rocket, Wrench } from 'lucide-react'
import { benefits } from '@/lib/site-config'
import { Container, SectionHeading } from '@/components/site/primitives'
import { Reveal } from '@/components/site/reveal'

const icons = [Compass, GraduationCap, Handshake, Lightbulb, Briefcase, Rocket, Wrench]

export function WhyAttend() {
  return (
    <section id="why" aria-labelledby="why-title" className="border-t border-border bg-card/40 py-24 lg:py-36">
      <Container className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="Why attend"
              title={<span id="why-title">Leave with more than a certificate.</span>}
              description="Real mentors, real problems and real opportunities — designed for students who want a head start."
            />
          </div>
        </div>
        <ul className="flex flex-col lg:col-span-7">
          {benefits.map((b, i) => {
            const Icon = icons[i]
            return (
              <Reveal
                as="li"
                key={b.title}
                delay={0.04 * i}
                className="group flex gap-6 border-b border-border py-7 first:border-t sm:gap-8"
              >
                <Icon aria-hidden="true" strokeWidth={1.5} className="mt-1 size-6 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-2xl font-bold tracking-tight uppercase [font-stretch:108%]">{b.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{b.body}</p>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
