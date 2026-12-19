import Link from 'next/link'
import { getEvent, schedule } from '@/lib/site-config'
import { cn } from '@/lib/utils'
import { Container, SectionHeading, toneBg } from '@/components/site/primitives'
import { Reveal } from '@/components/site/reveal'

export function Timeline() {
  return (
    <section id="schedule" aria-labelledby="schedule-title" className="relative border-y border-border bg-card/40 py-24 lg:py-36">
      <Container className="flex flex-col gap-16">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="The three-day experience" title={<span id="schedule-title">Ignite. Build. Launch.</span>} />
          <Reveal>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Provisional schedule. Final timings, venues and sessions will be published closer to the summit.
            </p>
          </Reveal>
        </div>

        <ol className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border lg:grid-cols-3">
          {schedule.map((day, i) => (
            <Reveal as="li" key={day.day} delay={i * 0.1} className="flex flex-col gap-8 bg-background p-6 sm:p-8 lg:p-10">
              <div className="flex items-baseline justify-between gap-4">
                <span className="eyebrow text-muted-foreground">{day.day}</span>
                <span className="text-xs text-muted-foreground">{day.date}</span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-display text-5xl font-black tracking-tight uppercase [font-stretch:112%] lg:text-6xl">
                  {day.title}
                </h3>
                <p className="leading-relaxed text-muted-foreground">{day.summary}</p>
              </div>
              <ul className="flex flex-col border-t border-border">
                {day.items.map((item) => {
                  const event = item.event ? getEvent(item.event) : undefined
                  return (
                    <li key={item.time + item.title} className="flex gap-5 border-b border-border py-4 last:border-b-0">
                      <span className="w-12 shrink-0 text-sm tabular-nums text-muted-foreground">{item.time}</span>
                      <span className="flex flex-1 items-start gap-2.5 text-sm leading-relaxed">
                        <span
                          aria-hidden="true"
                          className={cn('mt-2 size-1.5 shrink-0 rounded-full', event ? toneBg[event.tone] : 'bg-foreground/25')}
                        />
                        {event ? (
                          <Link href={`/events/${event.slug}`} className="underline-offset-4 hover:underline">
                            {item.title}
                          </Link>
                        ) : (
                          item.title
                        )}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}
