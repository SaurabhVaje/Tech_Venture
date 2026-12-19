import { Container, Eyebrow } from './primitives'

export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string
  updated: string
  sections: { heading: string; body: string }[]
}) {
  return (
    <article className="pt-32 pb-24 lg:pt-40">
      <Container className="flex max-w-3xl flex-col gap-12">
        <header className="flex flex-col gap-6">
          <Eyebrow>Last updated · {updated}</Eyebrow>
          <h1 className="font-display text-5xl leading-none font-black tracking-tight uppercase [font-stretch:112%] sm:text-6xl">
            {title}
          </h1>
          <p className="text-sm text-muted-foreground">Placeholder text — final policy to be provided by the university.</p>
        </header>
        <div className="flex flex-col gap-10">
          {sections.map((s) => (
            <section key={s.heading} className="flex flex-col gap-3 border-t border-border pt-8">
              <h2 className="font-display text-xl font-bold uppercase">{s.heading}</h2>
              <p className="leading-relaxed text-muted-foreground">{s.body}</p>
            </section>
          ))}
        </div>
      </Container>
    </article>
  )
}
