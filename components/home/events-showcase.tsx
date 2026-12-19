import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Users } from 'lucide-react'
import { events } from '@/lib/site-config'
import { cn } from '@/lib/utils'
import { Container, SectionHeading, toneBg, toneText } from '@/components/site/primitives'
import { Reveal } from '@/components/site/reveal'

export function EventsShowcase() {
  return (
    <section id="events" aria-labelledby="events-title" className="py-24 lg:py-36">
      <Container className="flex flex-col gap-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Three flagship events"
            title={<span id="events-title">Choose your arena.</span>}
          />
          <Reveal>
            <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
              Each event runs its own registration. Pitch, build, or get hired — or do all three.
            </p>
          </Reveal>
        </div>

        <ul className="grid gap-5 lg:grid-cols-3">
          {events.map((event, i) => (
            <Reveal as="li" key={event.slug} delay={i * 0.1} className={cn(i === 1 && 'lg:translate-y-12')}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-colors duration-500 hover:border-foreground/20">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,var(--card)_2%,transparent_60%)]" />
                  <span className="font-display absolute top-5 left-5 text-sm font-bold tabular-nums text-foreground/90">
                    {event.index}
                  </span>
                  <span className="absolute top-5 right-5 rounded-full border border-foreground/15 bg-background/60 px-3 py-1 text-xs text-foreground backdrop-blur-md">
                    {event.day}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
                  <p className={cn('eyebrow flex items-center gap-2 text-[0.7rem]', toneText[event.tone])}>
                    <span aria-hidden="true" className={cn('size-1.5 rounded-full', toneBg[event.tone])} />
                    {event.category}
                  </p>
                  <div className="flex flex-col gap-2">
                    <p className="text-sm text-muted-foreground">{event.name}</p>
                    <h3 className="font-display text-3xl leading-[1] font-extrabold tracking-tight text-balance uppercase [font-stretch:108%]">
                      {event.heading}
                    </h3>
                  </div>
                  <p className="leading-relaxed text-pretty text-muted-foreground">{event.description}</p>
                  <div className="mt-auto flex items-center justify-between gap-4 border-t border-border pt-5">
                    <span className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Users className="size-3.5" aria-hidden="true" />
                      {event.participation === 'team' ? `Teams up to ${event.maxTeamSize}` : 'Individual'} · Free
                    </span>
                    <Link
                      href={`/events/${event.slug}`}
                      className="flex items-center gap-1.5 text-sm font-medium text-foreground after:absolute after:inset-0 after:content-['']"
                    >
                      {event.cta}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
