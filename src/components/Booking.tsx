import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState, type ReactNode } from 'react'
import { z } from 'zod'
import { company, formats, topicsBooking } from '../lib/data'
import { cn } from '../lib/cn'
import { BorderBeam, Eyebrow, Highlight, Tick } from './ui'

type Topic = (typeof topicsBooking)[number]['id']
type Format = (typeof formats)[number]['id']

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  email: z.email('Please enter a valid email'),
  phone: z
    .string()
    .trim()
    .refine((v) => v === '' || /^[\d\s()+-]{10,}$/.test(v), 'Please enter a full phone number'),
  who: z.string().min(1, 'Please pick one'),
  notes: z.string().max(500, 'Please keep it under 500 characters'),
})

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const hash = (s: string) => {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return (h >>> 0) / 4294967296
}
const TIMES = ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30']
const label12 = (t: string) => {
  const [h, m] = t.split(':').map(Number)
  return `${h > 12 ? h - 12 : h}:${String(m).padStart(2, '0')} ${h >= 12 ? 'pm' : 'am'}`
}
const endOf = (t: string) => {
  const [h, m] = t.split(':').map(Number)
  const e = h * 60 + m + 30
  return `${Math.floor(e / 60)}:${String(e % 60).padStart(2, '0')}`
}
const isOpen = (d: Date) => {
  const wd = d.getDay()
  if (wd === 0) return false
  if (wd === 6) return [1, 2, 3].includes(d.getMonth())
  return true
}
const slotsFor = (day: string) => TIMES.filter((t) => hash(day + t) > 0.42)

function useDays() {
  return useMemo(() => {
    const now = new Date()
    now.setHours(0, 0, 0, 0)
    const start = new Date(now)
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7)) // Monday
    return Array.from({ length: 28 }).map((_, i) => {
      const d = new Date(start)
      d.setDate(start.getDate() + i)
      const past = d <= now
      return { d, key: iso(d), open: !past && isOpen(d) && slotsFor(iso(d)).length > 0, past }
    })
  }, [])
}

function StepHead({ n, title, done, active, onEdit, summary }: { n: number; title: string; done: boolean; active: boolean; onEdit: () => void; summary?: string }) {
  return (
    <button
      onClick={onEdit}
      disabled={!done || active}
      className={cn('flex w-full items-center gap-4 py-4 text-left', done && !active && 'cursor-pointer')}
    >
      <span
        className={cn(
          'num grid h-8 w-8 shrink-0 place-items-center rounded-full border text-[12px] transition-colors',
          active ? 'border-pine bg-pine text-paper' : done ? 'border-pine/40 bg-card text-pine' : 'border-pine/20 text-muted',
        )}
      >
        {done && !active ? <Tick on className="h-4 w-4" /> : n}
      </span>
      <span className="flex-1">
        <span className={cn('block font-serif text-[25px] leading-none', active || done ? 'text-pine' : 'text-muted')}>{title}</span>
        {summary && !active && <span className="mt-1 block text-[13px] text-muted">{summary}</span>}
      </span>
      {done && !active && <span className="text-[12.5px] text-pine underline decoration-tallow underline-offset-4">Change</span>}
    </button>
  )
}

function Panel({ show, children }: { show: boolean; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {show && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
          <div className="pb-6 pl-12">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const icsFor = (date: string, time: string, topic: string, fmt: string) => {
  const [h, m] = time.split(':').map(Number)
  const ds = date.replace(/-/g, '')
  const t1 = `${String(h).padStart(2, '0')}${String(m).padStart(2, '0')}00`
  const em = h * 60 + m + 30
  const t2 = `${String(Math.floor(em / 60)).padStart(2, '0')}${String(em % 60).padStart(2, '0')}00`
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Tallow and Pine//Consultation//EN',
    'BEGIN:VEVENT',
    `UID:${ds}${t1}-tp@tallowpine`,
    `DTSTART;TZID=America/Toronto:${ds}T${t1}`,
    `DTEND;TZID=America/Toronto:${ds}T${t2}`,
    `SUMMARY:Free consultation, Tallow & Pine Accounting`,
    `DESCRIPTION:${topic} (${fmt}). Questions? Call ${company.phone}.`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}

export default function Booking() {
  const days = useDays()
  const [step, setStep] = useState(0)
  const [topic, setTopic] = useState<Topic | null>(null)
  const [format, setFormat] = useState<Format | null>(null)
  const [day, setDay] = useState<string | null>(null)
  const [time, setTime] = useState<string | null>(null)
  const [form, setForm] = useState({ name: '', email: '', phone: '', who: '', notes: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [ref, setRef] = useState<string | null>(null)

  const topicObj = topicsBooking.find((t) => t.id === topic)
  const formatObj = formats.find((f) => f.id === format)
  const dayObj = day ? new Date(day + 'T12:00:00') : null
  const dayLabel = dayObj?.toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric' })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const r = schema.safeParse(form)
    if (!r.success) {
      const errs: Record<string, string> = {}
      r.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message))
      setErrors(errs)
      return
    }
    setErrors({})
    setRef('TP-' + Math.floor(1000 + hash(form.email + day + time) * 9000))
  }

  const reset = () => {
    setStep(0)
    setTopic(null)
    setFormat(null)
    setDay(null)
    setTime(null)
    setForm({ name: '', email: '', phone: '', who: '', notes: '' })
    setRef(null)
  }

  const download = () => {
    if (!day || !time) return
    const blob = new Blob([icsFor(day, time, topicObj?.label ?? '', formatObj?.label ?? '')], { type: 'text/calendar' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'tallow-pine-consultation.ics'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
  }

  const field = (k: keyof typeof form, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="block">
      <span className="text-[12.5px] text-muted">{label}</span>
      <input
        {...props}
        value={form[k]}
        onChange={(e) => setForm({ ...form, [k]: e.target.value })}
        aria-invalid={!!errors[k]}
        className={cn('mt-1 w-full rounded-lg border bg-white px-3 py-2.5 text-[15px] outline-none transition-colors focus:border-pine', errors[k] ? 'border-margin' : 'border-pine/20')}
      />
      {errors[k] && <span className="mt-1 block text-[12px] text-margin">{errors[k]}</span>}
    </label>
  )

  return (
    <section id="book" className="ruled relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1240px] sm:pl-12">
        <Eyebrow n="06">Book a consultation</Eyebrow>
        <h2 className="mt-5 max-w-[760px] font-serif text-[clamp(2.6rem,5vw,4.4rem)] leading-[1] text-pine">
          Thirty minutes, <Highlight>on us.</Highlight>
        </h2>
        <p className="mt-5 max-w-[520px] text-[16px] leading-relaxed text-ink/70">
          Tell us what is going on, pick a time, and you will leave the call with a plan and a fixed fee in writing. No obligation either way.
        </p>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div className="rounded-2xl border border-pine/15 bg-card/95 px-5 py-2 shadow-[0_30px_60px_-40px_rgba(29,58,43,.6)] sm:px-7">
            {ref ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-10 text-center">
                <motion.div
                  initial={{ scale: 2, opacity: 0, rotate: 0 }}
                  animate={{ scale: 1, opacity: 1, rotate: -8 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 15 }}
                  className="num mx-auto inline-block rounded-md border-[3px] border-double border-pine-2 px-5 py-2 text-[22px] font-semibold uppercase tracking-[0.2em] text-pine-2"
                >
                  Booked
                </motion.div>
                <h3 className="mt-8 font-serif text-[36px] leading-none text-pine">See you {dayObj?.toLocaleDateString('en-CA', { weekday: 'long' })}, {form.name.split(' ')[0]}.</h3>
                <p className="mx-auto mt-3 max-w-[420px] text-[15px] text-ink/70">
                  A confirmation is on its way to {form.email}. {format === 'video' ? 'The video link will come by text an hour before.' : format === 'phone' ? 'We will call you at the time below.' : 'Ring the buzzer marked T&P on arrival.'}
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button onClick={download} className="rounded-full bg-pine px-5 py-3 text-[14px] text-paper hover:bg-pine-2">
                    Add to calendar
                  </button>
                  <button onClick={reset} className="rounded-full border border-pine/25 px-5 py-3 text-[14px] text-pine hover:bg-white">
                    Book another time
                  </button>
                </div>
              </motion.div>
            ) : (
              <>
                <div className="border-b border-rule">
                  <StepHead n={1} title="What is it about?" active={step === 0} done={!!topic} onEdit={() => setStep(0)} summary={topicObj?.label} />
                  <Panel show={step === 0}>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {topicsBooking.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => {
                            setTopic(t.id)
                            setStep(1)
                          }}
                          className={cn(
                            'rounded-xl border p-3.5 text-left transition-all hover:-translate-y-0.5',
                            topic === t.id ? 'border-pine bg-pine text-paper' : 'border-pine/15 bg-white hover:border-pine/40',
                          )}
                        >
                          <span className="block text-[14.5px] font-medium">{t.label}</span>
                          <span className={cn('block text-[12.5px]', topic === t.id ? 'text-paper/70' : 'text-muted')}>{t.note}</span>
                        </button>
                      ))}
                    </div>
                  </Panel>
                </div>

                <div className="border-b border-rule">
                  <StepHead n={2} title="How should we meet?" active={step === 1} done={!!format} onEdit={() => setStep(1)} summary={formatObj?.label} />
                  <Panel show={step === 1}>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {formats.map((f) => (
                        <button
                          key={f.id}
                          onClick={() => {
                            setFormat(f.id)
                            setStep(2)
                          }}
                          className={cn(
                            'rounded-xl border p-3.5 text-left transition-all hover:-translate-y-0.5',
                            format === f.id ? 'border-pine bg-pine text-paper' : 'border-pine/15 bg-white hover:border-pine/40',
                          )}
                        >
                          <span className="block text-[14.5px] font-medium">{f.label}</span>
                          <span className={cn('block text-[12.5px]', format === f.id ? 'text-paper/70' : 'text-muted')}>{f.note}</span>
                        </button>
                      ))}
                    </div>
                  </Panel>
                </div>

                <div className="border-b border-rule">
                  <StepHead n={3} title="Pick a time" active={step === 2} done={!!time} onEdit={() => setStep(2)} summary={time && dayLabel ? `${dayLabel}, ${label12(time)}` : undefined} />
                  <Panel show={step === 2}>
                    <div className="grid grid-cols-7 gap-1 text-center">
                      {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                        <span key={i} className="num pb-1 text-[11px] text-muted">
                          {d}
                        </span>
                      ))}
                      {days.map((x) => (
                        <button
                          key={x.key}
                          disabled={!x.open}
                          onClick={() => {
                            setDay(x.key)
                            setTime(null)
                          }}
                          className={cn(
                            'relative aspect-square rounded-lg text-[13.5px] transition-colors sm:aspect-[1.2]',
                            day === x.key ? 'bg-pine text-paper' : x.open ? 'border border-pine/15 bg-white text-ink hover:border-pine' : 'text-ink/25',
                          )}
                        >
                          <span className="num">{x.d.getDate()}</span>
                          {x.d.getDate() === 1 && (
                            <span className="num absolute left-1 top-0.5 text-[8.5px] uppercase text-muted">{x.d.toLocaleDateString('en-CA', { month: 'short' })}</span>
                          )}
                          {x.open && day !== x.key && <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-tallow" />}
                        </button>
                      ))}
                    </div>
                    <AnimatePresence mode="wait">
                      {day && (
                        <motion.div key={day} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-5">
                          <p className="text-[13px] text-muted">{dayLabel} · Toronto time</p>
                          <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
                            {slotsFor(day).map((t) => (
                              <button
                                key={t}
                                onClick={() => {
                                  setTime(t)
                                  setStep(3)
                                }}
                                className={cn(
                                  'num rounded-lg border py-2 text-[13px] transition-colors',
                                  time === t ? 'border-pine bg-pine text-paper' : 'border-pine/15 bg-white hover:border-pine',
                                )}
                              >
                                {label12(t)}
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Panel>
                </div>

                <div>
                  <StepHead n={4} title="Your details" active={step === 3} done={false} onEdit={() => setStep(3)} />
                  <Panel show={step === 3}>
                    <form onSubmit={submit} noValidate className="grid gap-3 sm:grid-cols-2">
                      {field('name', 'Full name', { autoComplete: 'name' })}
                      {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
                      {field('phone', 'Phone (optional)', { type: 'tel', autoComplete: 'tel' })}
                      <label className="block">
                        <span className="text-[12.5px] text-muted">You are</span>
                        <select
                          value={form.who}
                          onChange={(e) => setForm({ ...form, who: e.target.value })}
                          className={cn('mt-1 w-full rounded-lg border bg-white px-3 py-[11px] text-[15px] outline-none focus:border-pine', errors.who ? 'border-margin' : 'border-pine/20')}
                        >
                          <option value="">Choose one</option>
                          <option>An individual or family</option>
                          <option>Self-employed</option>
                          <option>An incorporated business</option>
                          <option>Not sure yet</option>
                        </select>
                        {errors.who && <span className="mt-1 block text-[12px] text-margin">{errors.who}</span>}
                      </label>
                      <label className="block sm:col-span-2">
                        <span className="text-[12.5px] text-muted">Anything we should know first? (optional)</span>
                        <textarea
                          value={form.notes}
                          onChange={(e) => setForm({ ...form, notes: e.target.value })}
                          rows={3}
                          className="ruled-faint mt-1 w-full resize-none rounded-lg border border-pine/20 bg-white px-3 py-2 text-[15px] leading-[34px] outline-none focus:border-pine"
                        />
                        {errors.notes && <span className="mt-1 block text-[12px] text-margin">{errors.notes}</span>}
                      </label>
                      <button type="submit" className="rounded-full bg-pine py-3.5 text-[15px] font-medium text-paper hover:bg-pine-2 sm:col-span-2">
                        Confirm my free call
                      </button>
                    </form>
                  </Panel>
                </div>
              </>
            )}
          </div>

          {/* appointment card */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="paper-shadow relative overflow-hidden rounded-2xl border border-pine/15 bg-card">
              <BorderBeam size={150} duration={10} />
              <div className="flex items-center justify-between bg-pine px-5 py-3 text-paper">
                <span className="num text-[11px] uppercase tracking-[0.2em] text-tallow-2">Appointment slip</span>
                <span className="num text-[11px] text-paper/60">{ref ?? 'TP-····'}</span>
              </div>
              <dl className="ruled-faint px-5 pb-2 pt-2 text-[14px]">
                {[
                  ['Topic', topicObj?.label],
                  ['Meeting', formatObj ? `${formatObj.label}${format === 'office' ? `, ${company.area}` : ''}` : undefined],
                  ['Date', dayLabel],
                  ['Time', time ? `${label12(time)} to ${label12(endOf(time))}` : undefined],
                  ['Length', '30 minutes'],
                  ['Fee', 'Free'],
                ].map(([k, v]) => (
                  <div key={k} className="flex h-[34px] items-end pb-1.5">
                    <dt className="text-muted">{k}</dt>
                    <span className="dot-leader" />
                    <dd className={cn('max-w-[62%] truncate text-right', v ? 'text-ink' : 'font-hand text-[18px] text-muted/70')}>{v ?? 'to be picked'}</dd>
                  </div>
                ))}
              </dl>
              <div className="border-t border-dashed border-pine/25 px-5 py-4">
                <p className="text-[13px] leading-relaxed text-ink/65">
                  Prefer to talk now? Call <a href={company.phoneHref} className="num text-pine underline decoration-tallow underline-offset-2">{company.phone}</a>, {company.hours.toLowerCase()}.
                </p>
              </div>
              <span aria-hidden className="absolute -left-3 top-[52px] h-6 w-6 rounded-full border border-pine/15 bg-paper" />
              <span aria-hidden className="absolute -right-3 top-[52px] h-6 w-6 rounded-full border border-pine/15 bg-paper" />
            </div>
            <ul className="mt-6 space-y-2 pl-1 text-[13.5px] text-ink/70">
              {['You speak to an accountant, not a salesperson', 'Fixed fee in writing after the call', 'Reschedule any time from the confirmation email'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Tick on className="h-4 w-4" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
