import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { articles, checklist, topics, type Article, type Topic } from '../lib/data'
import { cn, money } from '../lib/cn'
import { Eyebrow, Highlight, NumberTicker, SpotlightCard } from './ui'

const deadlines: [string, string, string][] = [
  ['2026-12-15', 'Q4 instalment', 'If the CRA asked you to pay instalments'],
  ['2027-02-28', 'T4 and T5 slips', 'Last day of February for employers and payers'],
  ['2027-03-01', 'RRSP deadline', 'Last day to contribute for your 2026 return'],
  ['2027-03-15', 'Q1 instalment', 'First 2027 instalment payment'],
  ['2027-04-30', 'Personal returns', 'Filing and payment deadline for most people'],
  ['2027-06-15', 'Self-employed returns', 'Return due; balance was still due April 30'],
  ['2027-09-15', 'Q3 instalment', 'Third 2027 instalment payment'],
]

const fmtDate = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' })

function Countdown() {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const upcoming = deadlines
    .map(([d, t, n]) => ({ d, t, n, days: Math.round((new Date(d + 'T00:00:00').getTime() - today.getTime()) / 86400000) }))
    .filter((x) => x.days >= 0)
  const next = upcoming[0]
  return (
    <SpotlightCard className="relative overflow-hidden rounded-2xl border border-pine/15 bg-pine p-6 text-paper" color="rgba(243,213,143,.14)">
      <p className="num text-[10.5px] uppercase tracking-[0.18em] text-tallow-2">Next deadline</p>
      {next ? (
        <>
          <div className="mt-3 flex items-end gap-3">
            <NumberTicker value={next.days} className="font-serif text-[76px] leading-[0.8] text-paper" />
            <span className="pb-1 text-[15px] text-paper/70">{next.days === 1 ? 'day' : 'days'} until</span>
          </div>
          <p className="mt-3 font-serif text-[26px] leading-none">{next.t}</p>
          <p className="mt-1 text-[13px] text-paper/60">
            {fmtDate(next.d)} · {next.n}
          </p>
        </>
      ) : (
        <p className="mt-3 text-paper/70">Call us for this year&rsquo;s dates.</p>
      )}
      <ul className="mt-5 space-y-0 border-t border-paper/15">
        {upcoming.slice(1, 5).map((x) => (
          <li key={x.d + x.t} className="flex items-center justify-between border-b border-paper/10 py-2 text-[13px]">
            <span>{x.t}</span>
            <span className="num text-paper/55">{fmtDate(x.d)}</span>
          </li>
        ))}
      </ul>
    </SpotlightCard>
  )
}

function HstCalc() {
  const [amt, setAmt] = useState('1250')
  const [mode, setMode] = useState<'add' | 'out'>('add')
  const n = parseFloat(amt.replace(/[^0-9.]/g, '')) || 0
  const before = mode === 'add' ? n : n / 1.13
  const tax = before * 0.13
  const after = before + tax
  return (
    <SpotlightCard className="rounded-2xl border border-pine/15 bg-card p-6">
      <p className="num text-[10.5px] uppercase tracking-[0.18em] text-muted">Ontario HST calculator · 13%</p>
      <div className="mt-4 flex rounded-full border border-pine/15 bg-paper p-1 text-[13px]">
        {(
          [
            ['add', 'Add HST'],
            ['out', 'Take HST out'],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            onClick={() => setMode(k)}
            className={cn('flex-1 rounded-full py-1.5 transition-colors', mode === k ? 'bg-pine text-paper' : 'text-pine hover:bg-pine/5')}
          >
            {l}
          </button>
        ))}
      </div>
      <label className="mt-4 block">
        <span className="text-[12.5px] text-muted">{mode === 'add' ? 'Price before tax' : 'Price including tax'}</span>
        <div className="mt-1 flex items-center rounded-lg border border-pine/20 bg-white px-3 focus-within:border-pine">
          <span className="num text-muted">$</span>
          <input
            inputMode="decimal"
            value={amt}
            onChange={(e) => setAmt(e.target.value)}
            className="num w-full bg-transparent px-2 py-2.5 text-[18px] outline-none"
            aria-label="Amount"
          />
        </div>
      </label>
      <dl className="mt-4 space-y-1.5 text-[14px]">
        {[
          ['Before tax', before],
          ['HST', tax],
        ].map(([l, v]) => (
          <div key={l as string} className="flex">
            <dt className="text-ink/70">{l}</dt>
            <span className="dot-leader" />
            <dd className="num">{money(v as number)}</dd>
          </div>
        ))}
        <div className="flex border-t-2 border-double border-ink/60 pt-1.5 font-medium text-pine">
          <dt>Total</dt>
          <span className="dot-leader" />
          <dd className="num">{money(after)}</dd>
        </div>
      </dl>
    </SpotlightCard>
  )
}

function Checklist() {
  const [done, setDone] = useState<number[]>([])
  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem('tp-checklist') || '[]'))
    } catch {
      /* ignore */
    }
  }, [])
  const toggle = (i: number) => {
    const n = done.includes(i) ? done.filter((x) => x !== i) : [...done, i]
    setDone(n)
    localStorage.setItem('tp-checklist', JSON.stringify(n))
  }
  return (
    <SpotlightCard className="rounded-2xl border border-pine/15 bg-card p-6">
      <div className="flex items-baseline justify-between">
        <p className="num text-[10.5px] uppercase tracking-[0.18em] text-muted">Tax-season checklist</p>
        <p className="num text-[12px] text-pine">
          {done.length}/{checklist.length}
        </p>
      </div>
      <ul className="mt-3">
        {checklist.map((c, i) => {
          const on = done.includes(i)
          return (
            <li key={c}>
              <button onClick={() => toggle(i)} className="flex w-full items-center gap-2.5 py-[5px] text-left text-[13.5px]">
                <span className={cn('grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[4px] border transition-colors', on ? 'border-pine bg-pine' : 'border-pine/30 bg-white')}>
                  {on && (
                    <svg viewBox="0 0 16 16" className="h-3 w-3">
                      <path d="M3 8.5l3 3 7-7" fill="none" stroke="#f4eedf" strokeWidth="2.2" strokeLinecap="round" />
                    </svg>
                  )}
                </span>
                <span className={cn('transition-colors', on ? 'text-muted line-through decoration-margin/70' : 'text-ink/85')}>{c}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </SpotlightCard>
  )
}

const topicColor: Record<Topic, string> = {
  Deadlines: '#cf5a4c',
  'Self-employed': '#dda13a',
  'Small business': '#4a7c62',
  Households: '#8a6bb0',
  CRA: '#2b5541',
}

function Folder({ a, i, onOpen }: { a: Article; i: number; onOpen: () => void }) {
  return (
    <motion.button
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, delay: i * 0.03 }}
      onClick={onOpen}
      className="group relative block pt-5 text-left [perspective:900px]"
    >
      {/* tab */}
      <span
        className="absolute left-5 top-0 h-6 w-[46%] rounded-t-lg border border-b-0 border-pine/15 px-3 pt-1 text-[10.5px] font-medium uppercase tracking-[0.12em]"
        style={{ background: `color-mix(in oklab, ${topicColor[a.topic]} 22%, #fbf8ef)`, color: '#17201b' }}
      >
        <span className="num">{a.topic}</span>
      </span>
      {/* paper peeking */}
      <span aria-hidden className="absolute inset-x-6 top-4 h-10 rounded-t-md border border-pine/10 bg-white transition-transform duration-500 group-hover:-translate-y-3" />
      <span
        className="relative block h-full origin-bottom rounded-xl rounded-tl-none border border-pine/15 p-5 shadow-[0_14px_30px_-22px_rgba(29,58,43,.6)] transition-transform duration-500 group-hover:[transform:rotateX(-9deg)]"
        style={{ background: `linear-gradient(180deg, color-mix(in oklab, ${topicColor[a.topic]} 22%, #fbf8ef), #fbf8ef 60%)` }}
      >
        <span className="num text-[11px] text-muted">{a.minutes} min read</span>
        <span className="mt-2 block font-serif text-[25px] leading-[1.08] text-pine">{a.title}</span>
        <span className="mt-2 block text-[13.5px] leading-relaxed text-ink/65">{a.summary}</span>
        <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium text-pine">
          Read
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </span>
      </span>
    </motion.button>
  )
}

function Drawer({ a, onClose }: { a: Article | null; onClose: () => void }) {
  useEffect(() => {
    if (!a) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [a, onClose])
  return (
    <AnimatePresence>
      {a && (
        <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button aria-label="Close" onClick={onClose} className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]" />
          <motion.article
            role="dialog"
            aria-modal
            aria-label={a.title}
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 32 }}
            className="ruled absolute right-0 top-0 h-full w-full max-w-[600px] overflow-y-auto border-l border-pine/15 shadow-2xl"
            style={{ ['--m' as string]: '44px' }}
          >
            <div className="pl-16 pr-7 pt-6 pb-16 sm:pl-20 sm:pr-10">
              <div className="flex items-center justify-between">
                <span className="num rounded-sm px-2 py-0.5 text-[11px] uppercase tracking-[0.14em]" style={{ background: `color-mix(in oklab, ${topicColor[a.topic]} 25%, transparent)` }}>
                  {a.topic}
                </span>
                <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full border border-pine/20 bg-card text-pine hover:bg-white" aria-label="Close article">
                  &times;
                </button>
              </div>
              <h3 className="mt-8 font-serif text-[40px] leading-[1.02] text-pine">{a.title}</h3>
              <p className="num mt-3 text-[12px] text-muted">{a.minutes} min read · Updated December 2026</p>
              <div className="mt-8 space-y-[17px] text-[16px] leading-[34px] text-ink/85">
                {a.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="mt-10 rounded-xl border border-pine/15 bg-card p-5">
                <p className="font-serif text-[22px] text-pine">Want us to look at your situation?</p>
                <p className="mt-1 text-[14px] text-ink/70">The first 30 minutes are free.</p>
                <a href="#book" onClick={onClose} className="mt-4 inline-block rounded-full bg-pine px-5 py-2.5 text-[14px] text-paper">
                  Book a free call
                </a>
              </div>
              <p className="mt-6 text-[12px] leading-relaxed text-muted">General information only, current as of the date above. Your situation may differ, so talk to us before acting on it.</p>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function Resources() {
  const [topic, setTopic] = useState<Topic | 'All'>('All')
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<Article | null>(null)
  const list = useMemo(
    () =>
      articles.filter(
        (a) =>
          (topic === 'All' || a.topic === topic) &&
          (q.trim() === '' || (a.title + ' ' + a.summary + ' ' + a.body.join(' ')).toLowerCase().includes(q.toLowerCase())),
      ),
    [topic, q],
  )
  return (
    <section id="resources" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow n="05">Resources</Eyebrow>
            <h2 className="mt-5 max-w-[760px] font-serif text-[clamp(2.6rem,5vw,4.4rem)] leading-[1] text-pine">
              Straight answers, <Highlight>written down.</Highlight>
            </h2>
          </div>
          <p className="max-w-[380px] text-[15.5px] leading-relaxed text-ink/70">
            Free tools and short guides we wrote for the questions clients ask most. No email address needed.
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          <Countdown />
          <HstCalc />
          <Checklist />
        </div>

        <div className="mt-16 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
            {(['All', ...topics] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTopic(t)}
                className={cn(
                  'shrink-0 rounded-full border px-4 py-2 text-[13.5px] transition-colors',
                  topic === t ? 'border-pine bg-pine text-paper' : 'border-pine/20 bg-card text-pine hover:border-pine/50',
                )}
              >
                {t}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 rounded-full border border-pine/20 bg-card px-4 py-2 focus-within:border-pine md:w-[280px]">
            <svg viewBox="0 0 20 20" className="h-4 w-4 text-muted" fill="none">
              <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.6" />
              <path d="M13.5 13.5 17 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the guides" className="w-full bg-transparent text-[14px] outline-none placeholder:text-muted" />
          </label>
        </div>

        <motion.div layout className="mt-8 grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((a, i) => (
              <Folder key={a.id} a={a} i={i} onOpen={() => setOpen(a)} />
            ))}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && (
          <p className="mt-10 text-center font-hand text-[24px] text-muted">Nothing on that yet. Ask us on the free call.</p>
        )}
      </div>
      <Drawer a={open} onClose={() => setOpen(null)} />
    </section>
  )
}
