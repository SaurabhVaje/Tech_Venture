import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { events } from '@/lib/site-config'
import { cn } from '@/lib/utils'
import { Container, Eyebrow, toneBg, toneText } from '@/components/site/primitives'
import { Reveal } from '@/components/site/reveal'

export const metadata: Metadata = {
  title: 'Register',
  description: 'Choose an event to register for at PCU Innovation Summit. Registration is free.',
}

export default function RegisterPage() {
  return (
    <section aria-labelledby="register-title" className="pt-32 pb-24 lg:pt-40 lg:pb-32">
      <Container className="flex flex-col gap-14">
        <Reveal className="flex flex-col gap-6">
          <Eyebrow>Registration · Free for all events</Eyebrow>
          <h1
            id="register-title"
            className="font-display max-w-4xl text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.9] font-black tracking-tight text-balance uppercase [font-stretch:112%]"
          >
            Pick your event.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            Each event has an independent registration. You can register for more than one — just complete each form
            separately.
          </p>
        </Reveal>

        <ul className="flex flex-col border-t border-border">
          {events.map((e, i) => (
            <Reveal as="li" key={e.slug} delay={i * 0.06} className="border-b border-border">
              <Link
                href={`/register/${e.slug}`}
                className="group grid items-center gap-4 py-8 sm:grid-cols-12 sm:gap-6"
              >
                <span className="font-display text-sm font-bold tabular-nums text-muted-foreground sm:col-span-1">{e.index}</span>
                <span className="flex flex-col gap-2 sm:col-span-6">
                  <span className={cn('eyebrow flex items-center gap-2 text-[0.65rem]', toneText[e.tone])}>
                    <span aria-hidden="true" className={cn('size-1.5 rounded-full', toneBg[e.tone])} />
                    {e.category}
                  </span>
                  <span className="font-display text-3xl font-extrabold tracking-tight uppercase transition-colors [font-stretch:110%] sm:text-4xl lg:text-5xl">
                    {e.name}
                  </span>
                </span>
                <span className="text-sm text-muted-foreground sm:col-span-4">
                  {e.participation === 'team' ? `Team registration · up to ${e.maxTeamSize} members` : 'Individual registration'}
                  <br />
                  {e.day} · {e.duration}
                </span>
                <span className="flex size-12 items-center justify-center rounded-full border border-foreground/15 transition-colors group-hover:border-primary group-hover:bg-primary sm:col-span-1 sm:justify-self-end">
                  <ArrowUpRight aria-hidden="true" className="size-5" />
                  <span className="sr-only">Register for {e.name}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
