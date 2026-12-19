import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { events, getEvent } from '@/lib/site-config'
import { cn } from '@/lib/utils'
import { Container, toneBg, toneText } from '@/components/site/primitives'
import { RegistrationForm } from '@/components/register/registration-form'

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const event = getEvent(slug)
  return event ? { title: `Register · ${event.name}` } : {}
}

export default async function EventRegisterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const event = getEvent(slug)
  if (!event) notFound()

  return (
    <section aria-labelledby="form-title" className="pt-28 pb-24 lg:pt-36 lg:pb-32">
      <Container className="grid gap-12 lg:grid-cols-12">
        <aside className="flex flex-col gap-6 lg:col-span-4">
          <div className="flex flex-col gap-6 lg:sticky lg:top-32">
            <Link href={`/events/${event.slug}`} className="flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to {event.name}
            </Link>
            <p className={cn('eyebrow flex items-center gap-2', toneText[event.tone])}>
              <span aria-hidden="true" className={cn('size-1.5 rounded-full', toneBg[event.tone])} />
              {event.category}
            </p>
            <h1 id="form-title" className="font-display text-5xl leading-[0.9] font-black tracking-tight uppercase [font-stretch:112%] lg:text-6xl">
              Register for {event.name}
            </h1>
            <dl className="flex flex-col border-t border-border text-sm">
              {[
                ['Registration', event.participation === 'team' ? `Team · ${event.minTeamSize}–${event.maxTeamSize} members` : 'Individual'],
                ['When', event.day],
                ['Duration', event.duration],
                ['Fee', event.fee],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-border py-3">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
        <div className="lg:col-span-8">
          <RegistrationForm event={event} />
        </div>
      </Container>
    </section>
  )
}
