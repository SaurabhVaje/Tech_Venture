import Image from 'next/image'
import { companies, summit } from '@/lib/site-config'
import { Container, SectionHeading } from '@/components/site/primitives'
import { Reveal } from '@/components/site/reveal'

export function Companies() {
  return (
    <section id="sponsors" aria-labelledby="sponsors-title" className="border-t border-border py-24 lg:py-36">
      <Container className="flex flex-col gap-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Participating companies & sponsors"
            title={<span id="sponsors-title">Partners who are hiring and backing builders.</span>}
          />
          <Reveal>
            <a
              href={`mailto:${summit.contact.email}?subject=Partnership%20enquiry`}
              className="text-sm text-foreground underline decoration-primary underline-offset-8 hover:decoration-2"
            >
              Become a partner
            </a>
          </Reveal>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {companies.map((c, i) => (
            <Reveal as="li" key={i} delay={(i % 4) * 0.05} className="flex flex-col gap-8 bg-background p-6 sm:p-8">
              <div className="flex h-12 items-center">
                {c.logo ? (
                  <Image src={c.logo} alt={`${c.name} logo`} width={140} height={48} className="h-10 w-auto object-contain" />
                ) : (
                  <span
                    aria-hidden="true"
                    className="font-display flex h-12 w-28 items-center justify-center rounded-lg border border-dashed border-foreground/20 text-[0.65rem] font-semibold tracking-[0.2em] text-muted-foreground uppercase"
                  >
                    Logo
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <p className="eyebrow text-[0.65rem] text-primary">{c.tier}</p>
                <h3 className="text-base font-medium">
                  {c.name} <span className="text-muted-foreground">· {c.sector}</span>
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{c.description}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
