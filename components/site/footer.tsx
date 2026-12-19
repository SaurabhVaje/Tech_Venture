import Link from 'next/link'
import { footerLinks, summit } from '@/lib/site-config'
import { Container, PcuMark } from './primitives'

export function Footer() {
  const year = 2027
  return (
    <footer className="border-t border-border">
      <Container className="grid gap-12 py-16 md:grid-cols-12">
        <div className="flex flex-col gap-5 md:col-span-5">
          <div className="flex items-center gap-3">
            <PcuMark className="size-11" />
            <div className="flex flex-col">
              <span className="font-display text-base font-bold uppercase [font-stretch:115%]">{summit.name}</span>
              <span className="text-sm text-muted-foreground">{summit.university}</span>
            </div>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {summit.tagline} A three-day flagship summit for students, founders, builders and recruiters in{' '}
            {summit.location}.
          </p>
        </div>

        <div className="flex flex-col gap-4 md:col-span-2">
          <h2 className="eyebrow text-muted-foreground">Explore</h2>
          <ul className="flex flex-col gap-2.5 text-sm">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-foreground/80 transition-colors hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4 md:col-span-3">
          <h2 className="eyebrow text-muted-foreground">Contact</h2>
          <address className="flex flex-col gap-2.5 text-sm not-italic text-foreground/80">
            <a href={`mailto:${summit.contact.email}`} className="hover:text-foreground">
              {summit.contact.email}
            </a>
            <a href={`tel:${summit.contact.phone.replace(/\s/g, '')}`} className="hover:text-foreground">
              {summit.contact.phone}
            </a>
            <span className="leading-relaxed text-muted-foreground">{summit.contact.address}</span>
          </address>
        </div>

        <div className="flex flex-col gap-4 md:col-span-2">
          <h2 className="eyebrow text-muted-foreground">Follow</h2>
          <ul className="flex flex-col gap-2.5 text-sm">
            {summit.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/80 transition-colors hover:text-foreground"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col gap-4 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {summit.university}. All rights reserved.
        </p>
        <ul className="flex gap-6">
          <li>
            <Link href="/privacy" className="hover:text-foreground">
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link href="/terms" className="hover:text-foreground">
              Terms &amp; Conditions
            </Link>
          </li>
        </ul>
      </Container>
    </footer>
  )
}
