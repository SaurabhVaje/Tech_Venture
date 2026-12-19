'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Info, Plus, Trash2 } from 'lucide-react'
import type { SummitEvent } from '@/lib/site-config'
import { cn } from '@/lib/utils'

/** Flip to true once the registration API is connected. */
const REGISTRATION_OPEN = false

const inputClass =
  'h-12 w-full rounded-xl border border-input bg-foreground/[0.02] px-4 text-base text-foreground placeholder:text-muted-foreground/60 transition-colors focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30'

function Field({
  label,
  name,
  type = 'text',
  required = true,
  placeholder,
  autoComplete,
  className,
}: {
  label: string
  name: string
  type?: string
  required?: boolean
  placeholder?: string
  autoComplete?: string
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={name} className="text-sm text-foreground/90">
        {label}
        {!required && <span className="text-muted-foreground"> (optional)</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={inputClass}
      />
    </div>
  )
}

function FieldGroup({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-6 border-t border-border pt-8">
      <legend className="sr-only">{title}</legend>
      <div className="flex flex-col gap-1">
        <p aria-hidden="true" className="font-display text-xl font-bold tracking-tight uppercase">
          {title}
        </p>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      {children}
    </fieldset>
  )
}

function MemberFields({ index, isLead }: { index: number; isLead: boolean }) {
  const p = `member-${index}`
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <Field label="Full name" name={`${p}-name`} autoComplete={isLead ? 'name' : 'off'} />
      <Field label="Email" name={`${p}-email`} type="email" autoComplete={isLead ? 'email' : 'off'} />
      <Field label="Phone" name={`${p}-phone`} type="tel" autoComplete={isLead ? 'tel' : 'off'} placeholder="+91" />
      <Field label="Course & year" name={`${p}-course`} placeholder="e.g. B.Tech CSE, 3rd year" />
    </div>
  )
}

export function RegistrationForm({ event }: { event: SummitEvent }) {
  const isTeam = event.participation === 'team'
  const [memberIds, setMemberIds] = useState<number[]>(() =>
    Array.from({ length: Math.max(1, event.minTeamSize) }, (_, i) => i),
  )
  const [nextId, setNextId] = useState(memberIds.length)

  const canAdd = memberIds.length < event.maxTeamSize
  const canRemove = memberIds.length > Math.max(1, event.minTeamSize)

  return (
    <form
      aria-labelledby="form-title"
      noValidate={!REGISTRATION_OPEN}
      onSubmit={(e) => {
        if (!REGISTRATION_OPEN) e.preventDefault()
      }}
      className="flex flex-col gap-10"
    >
      <div role="status" className="flex gap-4 rounded-2xl border border-primary/30 bg-primary/[0.06] p-5">
        <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
        <div className="flex flex-col gap-1">
          <p className="font-medium">Registrations open soon</p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            This is a preview of the {event.name} registration form. Submissions will be enabled once the registration
            portal goes live — no details are collected yet.
          </p>
        </div>
      </div>

      {isTeam ? (
        <>
          <FieldGroup title="Team" description={`Teams of ${event.minTeamSize}–${event.maxTeamSize} members. The team leader registers on behalf of the team.`}>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Team name" name="team-name" />
              <Field label="Institution" name="institution" autoComplete="organization" />
              <Field label="City" name="city" autoComplete="address-level2" />
              {event.slug === 'pitch-fest' ? (
                <Field label="Startup / idea name" name="startup-name" />
              ) : (
                <Field label="GitHub or portfolio link" name="portfolio" type="url" required={false} placeholder="https://" />
              )}
            </div>
            {event.slug === 'pitch-fest' && (
              <div className="flex flex-col gap-2">
                <label htmlFor="idea-summary" className="text-sm text-foreground/90">
                  Idea summary
                </label>
                <textarea
                  id="idea-summary"
                  name="idea-summary"
                  required
                  rows={4}
                  maxLength={600}
                  placeholder="What problem are you solving, and for whom? (max 600 characters)"
                  className={cn(inputClass, 'h-auto py-3 leading-relaxed')}
                />
              </div>
            )}
          </FieldGroup>

          <FieldGroup title="Members" description={`${memberIds.length} of ${event.maxTeamSize} members added.`}>
            <ol className="flex flex-col gap-8">
              <AnimatePresence initial={false}>
                {memberIds.map((id, i) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex flex-col gap-5 overflow-hidden"
                  >
                    <div className="flex items-center justify-between">
                      <p className="eyebrow text-[0.7rem] text-muted-foreground">
                        {i === 0 ? 'Team leader' : `Member ${String(i + 1).padStart(2, '0')}`}
                      </p>
                      {i > 0 && canRemove && (
                        <button
                          type="button"
                          onClick={() => setMemberIds((ids) => ids.filter((x) => x !== id))}
                          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="size-3.5" aria-hidden="true" />
                          Remove
                        </button>
                      )}
                    </div>
                    <MemberFields index={id} isLead={i === 0} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ol>
            {canAdd && (
              <button
                type="button"
                onClick={() => {
                  setMemberIds((ids) => [...ids, nextId])
                  setNextId((n) => n + 1)
                }}
                className="flex h-12 items-center justify-center gap-2 rounded-xl border border-dashed border-foreground/20 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                <Plus className="size-4" aria-hidden="true" />
                Add team member
              </button>
            )}
          </FieldGroup>
        </>
      ) : (
        <>
          <FieldGroup title="Personal details">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" name="name" autoComplete="name" />
              <Field label="Email" name="email" type="email" autoComplete="email" />
              <Field label="Phone" name="phone" type="tel" autoComplete="tel" placeholder="+91" />
              <Field label="City" name="city" autoComplete="address-level2" />
            </div>
          </FieldGroup>
          <FieldGroup title="Academic details">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Institution" name="institution" autoComplete="organization" />
              <Field label="Degree & specialisation" name="degree" placeholder="e.g. MBA, Marketing" />
              <Field label="Graduation year" name="grad-year" type="number" placeholder="2027" />
              <div className="flex flex-col gap-2">
                <label htmlFor="looking-for" className="text-sm text-foreground/90">
                  Looking for
                </label>
                <select id="looking-for" name="looking-for" required defaultValue="" className={cn(inputClass, 'appearance-none')}>
                  <option value="" disabled>
                    Select an option
                  </option>
                  <option value="internship">Internship</option>
                  <option value="full-time">Full-time role</option>
                  <option value="both">Both</option>
                </select>
              </div>
              <Field label="LinkedIn or portfolio" name="portfolio" type="url" required={false} placeholder="https://" className="sm:col-span-2" />
            </div>
          </FieldGroup>
        </>
      )}

      <div className="flex flex-col gap-6 border-t border-border pt-8">
        <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
          <input type="checkbox" name="consent" required className="mt-1 size-4 accent-[var(--primary)]" />
          <span>
            I confirm the details are accurate and agree to the{' '}
            <a href="/terms" className="text-foreground underline underline-offset-4">
              terms
            </a>{' '}
            and{' '}
            <a href="/privacy" className="text-foreground underline underline-offset-4">
              privacy policy
            </a>
            .
          </span>
        </label>
        <button
          type="submit"
          disabled={!REGISTRATION_OPEN}
          className="inline-flex h-14 items-center justify-center rounded-full bg-primary px-8 font-medium text-primary-foreground transition-colors hover:bg-primary/85 disabled:cursor-not-allowed disabled:bg-foreground/10 disabled:text-muted-foreground sm:w-fit"
        >
          {REGISTRATION_OPEN ? 'Submit registration' : 'Registrations open soon'}
        </button>
      </div>
    </form>
  )
}
