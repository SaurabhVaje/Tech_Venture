import Image from 'next/image'
import { UserRound } from 'lucide-react'
import { speakers } from '@/lib/site-config'
import { Container, SectionHeading } from '@/components/site/primitives'
import { Reveal } from '@/components/site/reveal'

export function Speakers() {
  return (
    <section id="speakers" aria-labelledby="speakers-title" className="py-24 lg:py-36">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="Speakers & mentors"
          title={<span id="speakers-title">The people in the room.</span>}
          description="Founders, investors, engineers and recruiters who will mentor, judge and speak across the summit. Line-up announcements coming soon."
        />

        <ul className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {speakers.map((s, i) => (
            <Reveal as="li" key={i} delay={(i % 4) * 0.06}>
              <article className="group flex flex-col gap-4">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border bg-card">
                  {s.image ? (
                    <Image src={s.image} alt={s.name ?? s.category} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                  ) : (
                    <div className="flex h-full flex-col justify-between p-5">
                      <span className="eyebrow text-[0.65rem] text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                      <UserRound aria-hidden="true" strokeWidth={1} className="size-16 self-center text-foreground/15 transition-colors duration-500 group-hover:text-primary/50" />
                      <span className="text-xs text-muted-foreground">To be announced</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-base font-bold tracking-tight uppercase [font-stretch:108%]">
                    {s.name ?? s.category}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {s.organisation ? `${s.role} · ${s.organisation}` : s.role}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
