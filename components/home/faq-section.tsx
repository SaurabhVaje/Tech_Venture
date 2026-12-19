import { faqs, summit } from '@/lib/site-config'
import { Container, SectionHeading } from '@/components/site/primitives'
import { Reveal } from '@/components/site/reveal'
import { FaqList } from './faq'

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-24 lg:py-36">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <SectionHeading eyebrow="FAQ" title={<span id="faq-title">Questions, answered.</span>} />
          <Reveal>
            <p className="max-w-sm leading-relaxed text-muted-foreground">
              Can’t find what you need? Write to{' '}
              <a href={`mailto:${summit.contact.email}`} className="text-foreground underline underline-offset-4">
                {summit.contact.email}
              </a>
              .
            </p>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-7">
          <FaqList items={faqs} />
        </Reveal>
      </Container>
    </section>
  )
}
