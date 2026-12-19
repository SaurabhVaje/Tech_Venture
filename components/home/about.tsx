import Image from 'next/image'
import { aboutStats, audiences, summit } from '@/lib/site-config'
import { Container, Eyebrow } from '@/components/site/primitives'
import { Reveal } from '@/components/site/reveal'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 lg:py-36">
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-10 lg:col-span-7">
          <Reveal>
            <Eyebrow>About the summit</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="about-title"
              className="font-display text-4xl leading-[1] font-extrabold tracking-tight text-balance uppercase [font-stretch:110%] sm:text-5xl lg:text-6xl"
            >
              One campus. Three stages. <span className="text-muted-foreground">Every ambitious mind in the room.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="grid gap-6 text-base leading-relaxed text-muted-foreground sm:grid-cols-2 sm:text-lg">
            <p className="text-pretty">
              {summit.name} is {summit.university}’s flagship platform connecting the people who build the future —
              from first-year students with a bold idea to the investors and recruiters looking for them.
            </p>
            <p className="text-pretty">
              Over three days in {summit.location}, founders pitch, developers build through the night, and
              companies meet the talent they will hire next. Every event is free to join.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul aria-label="Who the summit brings together" className="flex flex-wrap gap-2">
              {audiences.map((a) => (
                <li
                  key={a}
                  className="rounded-full border border-foreground/10 px-4 py-2 text-sm text-foreground/80"
                >
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-5">
          <figure className="flex flex-col gap-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border">
              <Image
                src="/images/about-crowd.png"
                alt="Students and professionals networking inside a dimly lit summit hall"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="text-xs text-muted-foreground">Illustrative imagery · {summit.location}</figcaption>
          </figure>
        </Reveal>
      </Container>

      <Container className="mt-20 lg:mt-28">
        <dl className="grid grid-cols-2 border-t border-border lg:grid-cols-4">
          {aboutStats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.06}
              className="flex flex-col gap-2 border-b border-border py-8 pr-6 lg:border-b-0 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0"
            >
              <dt className="order-2 text-sm text-muted-foreground">{s.label}</dt>
              <dd className="font-display order-1 text-5xl font-black tracking-tight [font-stretch:110%] lg:text-6xl">
                {s.value}
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  )
}
