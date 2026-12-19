'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { CalendarDays, MapPin } from 'lucide-react'
import { events, summit } from '@/lib/site-config'
import { Container, CtaLink, toneBg } from '@/components/site/primitives'
import { Countdown } from './countdown'

const headline = ['The', 'future', 'is', 'built', 'by', 'those', 'who']
const ease = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      ref={ref}
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-dvh flex-col overflow-hidden pt-24 lg:pt-28"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black_10%,transparent_70%)]" />
        <motion.div style={{ y: imageY }} className="absolute inset-y-0 right-0 w-full lg:w-[78%]">
          <motion.div
            className="relative h-full w-full"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.8, ease }}
          >
            <motion.div
              className="relative h-full w-full"
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Image
                src="/images/hero-forms.png"
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 78vw, 100vw"
                className="object-cover object-[70%_center] opacity-60 lg:opacity-90"
              />
            </motion.div>
          </motion.div>
        </motion.div>
        <svg className="absolute top-1/2 right-[8%] hidden h-[110vh] w-[110vh] -translate-y-1/2 lg:block" viewBox="0 0 100 100">
          <motion.circle
            cx="50"
            cy="50"
            r="48"
            fill="none"
            stroke="var(--primary)"
            strokeOpacity="0.25"
            strokeWidth="0.08"
            strokeDasharray="0.6 1.4"
            style={{ originX: '50px', originY: '50px' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
          />
          <motion.circle
            cx="50"
            cy="50"
            r="38"
            fill="none"
            stroke="var(--accent)"
            strokeOpacity="0.2"
            strokeWidth="0.06"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease }}
          />
        </svg>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--background)_0%,color-mix(in_oklab,var(--background)_85%,transparent)_35%,transparent_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-[linear-gradient(to_top,var(--background),transparent)]" />
      </div>

      <motion.div style={{ opacity: contentOpacity }} className="flex flex-1 flex-col">
        <Container className="flex flex-1 flex-col justify-center gap-10 py-12">
          <motion.ul
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="flex flex-wrap items-center gap-2"
            aria-label="Event details"
          >
            <li className="eyebrow rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-[0.7rem] text-foreground">
              {summit.durationDays}-Day Summit
            </li>
            <li className="flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.03] px-3.5 py-1.5 text-xs text-muted-foreground">
              <MapPin className="size-3.5" aria-hidden="true" />
              {summit.location}
            </li>
            <li className="flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.03] px-3.5 py-1.5 text-xs text-muted-foreground">
              <CalendarDays className="size-3.5" aria-hidden="true" />
              {summit.dateLabel}
            </li>
          </motion.ul>

          <h1
            id="hero-title"
            className="font-display max-w-5xl text-[clamp(3rem,9.5vw,9rem)] leading-[0.86] font-black tracking-[-0.035em] uppercase [font-stretch:112%]"
          >
            <span className="sr-only">The future is built by those who dare.</span>
            <span aria-hidden="true" className="flex flex-wrap gap-x-[0.22em]">
              {headline.map((word, i) => (
                <span key={i} className="overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="inline-block"
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.06, ease }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
              <span className="overflow-hidden pb-[0.06em]">
                <motion.span
                  className="text-gradient inline-block"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.3 + headline.length * 0.06, ease }}
                >
                  dare.
                </motion.span>
              </span>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.95, ease }}
            className="flex max-w-xl flex-col gap-8"
          >
            <p className="text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              Three days of innovation, entrepreneurship, technology and career opportunities. One platform bringing
              ambitious minds and industry leaders together.
            </p>
            <div className="flex flex-wrap gap-3">
              <CtaLink href="/register" size="lg">
                Register Now
              </CtaLink>
              <CtaLink href="/#events" size="lg" variant="ghost" icon={false}>
                Explore Events
              </CtaLink>
            </div>
          </motion.div>
        </Container>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="border-t border-border bg-background/40 backdrop-blur-md"
        >
          <Container className="flex flex-col gap-6 py-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-3">
              <p className="eyebrow text-[0.65rem] text-muted-foreground">Countdown · tentative date</p>
              <Countdown target={summit.startDate} />
            </div>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-8">
              {events.map((e) => (
                <li key={e.slug}>
                  <a href={`/events/${e.slug}`} className="group flex items-center gap-3">
                    <span aria-hidden="true" className={`size-1.5 rounded-full ${toneBg[e.tone]}`} />
                    <span className="text-sm text-foreground/80 transition-colors group-hover:text-foreground">
                      {e.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </motion.div>
      </motion.div>
    </section>
  )
}
