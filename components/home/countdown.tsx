'use client'

import { useEffect, useState } from 'react'

function diff(target: number, now: number) {
  const total = Math.max(0, target - now)
  return {
    days: Math.floor(total / 86_400_000),
    hours: Math.floor((total / 3_600_000) % 24),
    minutes: Math.floor((total / 60_000) % 60),
    seconds: Math.floor((total / 1000) % 60),
  }
}

export function Countdown({ target }: { target: string }) {
  const targetMs = new Date(target).getTime()
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const parts = now === null ? null : diff(targetMs, now)
  const units = [
    { label: 'Days', value: parts?.days },
    { label: 'Hours', value: parts?.hours },
    { label: 'Min', value: parts?.minutes },
    { label: 'Sec', value: parts?.seconds },
  ]

  return (
    <div role="timer" aria-label="Countdown to the summit (tentative date)" className="flex items-end gap-4 sm:gap-6">
      {units.map((u) => (
        <div key={u.label} className="flex flex-col gap-1">
          <span className="font-display text-3xl font-bold tabular-nums tracking-tight sm:text-4xl">
            {u.value === undefined ? '--' : String(u.value).padStart(2, '0')}
          </span>
          <span className="eyebrow text-[0.65rem] text-muted-foreground">{u.label}</span>
        </div>
      ))}
    </div>
  )
}
