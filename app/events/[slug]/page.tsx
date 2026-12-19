import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { events, getEvent, summit } from '@/lib/site-config'
import { cn } from '@/lib/utils'
import { Container, CtaLink, Eyebrow, toneBg, toneText } from '@/components/site/primitives'
import { Reveal } from '@/components/site/reveal'
import { FaqList } from '@/components/home/faq'

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const event = getEvent(slug)
  if (!event) return {}
  return {
    title: event.name,
    description: `${event.heading} ${event.description}`,
    openGraph: { images: [event.image] },
  }
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const event = getEvent(slug)
  if (!event) notFound()

  const facts = [
    { label: 'When', value: event.day },
    { label: 'Duration', value: event.duration },
    {
      label: 'Participation',
      value:
        event.participation === 'team'
          ? `Teams of ${event.minTeamSize === event.maxTeamSize ? event.maxTeamSize : `${event.minTeamSize}–${event.maxTeamSize}`}`
          : 'Individual',
    },
    { label: 'Fee', value: event.fee },
  ]

  const eventFaqs = [
    {
      q: 'How do I register?',
      a: `Use the Register button on this page. ${event.participation === 'team' ? 'The team leader registers the whole team, including up to ' + event.maxTeamSize + ' members.' : 'Each participant registers individually.'}`,
    },
    { q: 'Is there a fee?', a: 'No. Registration is completely free.' },
    { q: 'Will I get a certificate?', a: 'Yes, all verified participants receive a digital participation certificate.' },
  ]

  const others = events.filter((e) => e.slug !== event.slug)

  return (
    <>
      <section aria-labelledby="event-title" className="relative isolate overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image src={event.image} alt="" fill priority sizes="100vw" className="object-cover opacity-35" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--background)_8%,color-mix(in_oklab,var(--background)_70%,transparent)_60%,var(--background)_100%)]" />
        </div>
        <Container className="flex flex-col gap-10">
          <Link href="/#events" className="flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" aria-hidden="true" />
            All events
          </Link>
          <Reveal className="flex flex-col gap-6">
            <p className={cn('eyebrow flex items-center gap-2', toneText[event.tone])}>
              <span aria-hidden="true" className={cn('size-1.5 rounded-full', toneBg[event.tone])} />
              {event.index} · {event.category}
            </p>
            <p className="text-lg text-muted-foreground">{event.name}</p>
            <h1
              id="event-title"
              className="font-display max-w-5xl text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.88] font-black tracking-[-0.03em] text-balance uppercase [font-stretch:112%]"
            >
              {event.heading}
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">{event.description}</p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap gap-3">
            <CtaLink href={`/register/${event.slug}`} size="lg">
              Register for {event.name}
            </CtaLink>
            <CtaLink href="#details" size="lg" variant="ghost" icon={false}>
              Read the details
            </CtaLink>
          </Reveal>
          <Reveal delay={0.15}>
            <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-background/60 backdrop-blur-md md:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col gap-1.5 border-border p-5 not-last:border-r max-md:nth-[2]:border-r-0 max-md:nth-[-n+2]:border-b">
                  <dt className="eyebrow text-[0.65rem] text-muted-foreground">{f.label}</dt>
                  <dd className="font-display text-xl font-bold tracking-tight">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      <section id="details" aria-labelledby="overview-title" className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="flex flex-col gap-6 lg:col-span-5">
            <Eyebrow>Overview</Eyebrow>
            <h2 id="overview-title" className="font-display text-4xl leading-none font-extrabold tracking-tight uppercase [font-stretch:110%] sm:text-5xl">
              What to expect
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="flex flex-col gap-6 text-lg leading-relaxed text-muted-foreground lg:col-span-7">
            {event.overview.map((p) => (
              <p key={p} className="text-pretty">
                {p}
              </p>
            ))}
          </Reveal>
        </Container>

        <Container className="mt-16">
          <ul className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {event.highlights.map((h, i) => (
              <Reveal as="li" key={h.title} delay={i * 0.05} className="flex flex-col gap-3 bg-background p-6 sm:p-8">
                <span aria-hidden="true" className={cn('h-0.5 w-8', toneBg[event.tone])} />
                <h3 className="font-display text-xl font-bold tracking-tight uppercase">{h.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{h.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {event.themes && (
        <section aria-labelledby="themes-title" className="border-t border-border py-20 lg:py-28">
          <Container className="flex flex-col gap-10">
            <Reveal className="flex flex-col gap-6">
              <Eyebrow>Themes & problem statements</Eyebrow>
              <h2 id="themes-title" className="font-display text-4xl leading-none font-extrabold tracking-tight uppercase [font-stretch:110%] sm:text-5xl">
                Tracks
              </h2>
            </Reveal>
            {event.themes.length > 0 ? (
              <ul className="grid gap-5 md:grid-cols-3">
                {event.themes.map((t) => (
                  <li key={t.title} className="rounded-2xl border border-border bg-card p-6">
                    <h3 className="font-display text-xl font-bold uppercase">{t.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <Reveal className="flex flex-col gap-3 rounded-3xl border border-dashed border-accent/40 bg-accent/5 p-8 sm:p-12">
                <p className="font-display text-3xl font-black tracking-tight uppercase [font-stretch:110%] sm:text-4xl">
                  Announced soon.
                </p>
                <p className="max-w-xl leading-relaxed text-muted-foreground">
                  The hackathon theme and problem statements will be revealed closer to the event. Registered teams will be
                  notified first.
                </p>
              </Reveal>
            )}
          </Container>
        </section>
      )}

      <section aria-labelledby="format-title" className="border-t border-border bg-card/40 py-20 lg:py-28">
        <Container className="grid gap-16 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <Reveal className="flex flex-col gap-6">
              <Eyebrow>How it works</Eyebrow>
              <h2 id="format-title" className="font-display text-4xl leading-none font-extrabold tracking-tight uppercase [font-stretch:110%] sm:text-5xl">
                Format
              </h2>
            </Reveal>
            <ol className="flex flex-col border-t border-border">
              {event.format.map((step, i) => (
                <Reveal as="li" key={step.title} delay={i * 0.05} className="flex gap-6 border-b border-border py-6">
                  <span className={cn('font-display text-sm font-bold tabular-nums', toneText[event.tone])}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-medium">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="flex flex-col gap-12">
            <Reveal className="flex flex-col gap-5">
              <h2 className="eyebrow text-muted-foreground">Who can participate</h2>
              <ul className="flex flex-col gap-3">
                {event.eligibility.map((e) => (
                  <li key={e} className="flex gap-3 leading-relaxed">
                    <span aria-hidden="true" className={cn('mt-2.5 size-1.5 shrink-0 rounded-full', toneBg[event.tone])} />
                    {e}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.05} className="flex flex-col gap-5">
              <h2 className="eyebrow text-muted-foreground">Guidelines</h2>
              <ul className="flex flex-col gap-3 text-muted-foreground">
                {event.rules.map((r) => (
                  <li key={r} className="flex gap-3 leading-relaxed">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-foreground/25" />
                    {r}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <section aria-labelledby="event-faq-title" className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="flex flex-col gap-6 lg:col-span-5">
            <Eyebrow>FAQ</Eyebrow>
            <h2 id="event-faq-title" className="font-display text-4xl leading-none font-extrabold tracking-tight uppercase [font-stretch:110%] sm:text-5xl">
              Good to know
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="lg:col-span-7">
            <FaqList items={eventFaqs} />
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="event-cta-title" className="border-t border-border py-20 lg:py-28">
        <Container className="flex flex-col gap-14">
          <Reveal className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
            <h2 id="event-cta-title" className="font-display max-w-3xl text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.9] font-black tracking-tight text-balance uppercase [font-stretch:112%]">
              Ready? <span className={toneText[event.tone]}>Claim your spot.</span>
            </h2>
            <CtaLink href={`/register/${event.slug}`} size="lg">
              Register — it’s free
            </CtaLink>
          </Reveal>
          <div className="flex flex-col gap-5">
            <p className="eyebrow text-muted-foreground">More at {summit.shortName}</p>
            <ul className="grid gap-4 md:grid-cols-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/events/${o.slug}`}
                    className="group flex items-center justify-between gap-6 rounded-2xl border border-border p-6 transition-colors hover:border-foreground/25"
                  >
                    <span className="flex flex-col gap-1">
                      <span className={cn('eyebrow text-[0.65rem]', toneText[o.tone])}>{o.category}</span>
                      <span className="font-display text-2xl font-bold uppercase">{o.name}</span>
                    </span>
                    <span className="text-sm text-muted-foreground group-hover:text-foreground">{o.day}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  )
}
