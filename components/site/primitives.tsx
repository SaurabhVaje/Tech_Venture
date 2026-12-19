import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { EventTone } from '@/lib/site-config'
import { Reveal } from './reveal'

export const toneText: Record<EventTone, string> = {
  blue: 'text-primary',
  violet: 'text-accent',
  cyan: 'text-signal',
}

export const toneBg: Record<EventTone, string> = {
  blue: 'bg-primary',
  violet: 'bg-accent',
  cyan: 'bg-signal',
}

export const toneBorder: Record<EventTone, string> = {
  blue: 'border-primary/40',
  violet: 'border-accent/40',
  cyan: 'border-signal/40',
}

type CtaLinkProps = {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'ghost'
  size?: 'md' | 'lg'
  className?: string
  icon?: boolean
}

export function CtaLink({
  href,
  children,
  variant = 'primary',
  size = 'md',
  className,
  icon = true,
}: CtaLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        size === 'md' ? 'h-11 px-5 text-sm' : 'h-14 px-7 text-base',
        variant === 'primary'
          ? 'bg-primary text-primary-foreground hover:bg-primary/85'
          : 'border border-foreground/15 bg-foreground/[0.03] text-foreground hover:border-foreground/30 hover:bg-foreground/[0.07]',
        className,
      )}
    >
      {children}
      {icon && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </Link>
  )
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn('eyebrow flex items-center gap-3 text-muted-foreground', className)}>
      <span aria-hidden="true" className="h-px w-8 bg-primary" />
      {children}
    </p>
  )
}

type SectionHeadingProps = {
  eyebrow: string
  title: React.ReactNode
  description?: string
  className?: string
}

export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <Reveal className={cn('flex flex-col gap-6', className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display max-w-4xl text-4xl leading-[0.95] font-extrabold tracking-tight text-balance uppercase [font-stretch:110%] sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  )
}

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-7xl px-5 sm:px-8', className)}>{children}</div>
}

export function PcuMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'font-display inline-flex size-9 items-center justify-center rounded-lg border border-foreground/15 bg-foreground/[0.04] text-[0.7rem] font-black tracking-tight',
        className,
      )}
    >
      PCU
    </span>
  )
}
