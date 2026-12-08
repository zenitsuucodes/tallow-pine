import { AnimatePresence, motion, useInView } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { company, profiles, type Row } from '../lib/data'
import { cn, money } from '../lib/cn'
import { Highlight, NumberTicker, ShimmerButton, Tick } from './ui'

const notes: Record<string, string> = {
  freelancer: 'Laptop goes to CCA, not straight to expenses!',
  cafe: 'Source deductions due by the 15th, every month',
  household: 'Rental: claim only the suite’s share',
}

const stamps: Record<string, string> = {
  freelancer: 'Reconciled',
  cafe: 'Reconciled',
  household: 'Ready to file',
}

function rnd(i: number, s: number) {
  const x = Math.sin(i * 91.7 + s * 13.3) * 43758.5453
  return x - Math.floor(x)
}

const amt = (n: number) => (n < 0 ? `(${money(-n)})` : money(n))

function LedgerRow({ r, i, matched, seed }: { r: Row; i: number; matched: boolean; seed: number }) {
  const rot = (rnd(i, seed) - 0.5) * 3.2
  const dx = (rnd(i + 7, seed) - 0.5) * 14
  return (
    <motion.li
      initial={false}
      animate={{ rotate: matched ? 0 : rot, x: matched ? 0 : dx, opacity: matched ? 1 : 0.62 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="group relative grid h-[38px] grid-cols-[22px_52px_1fr_auto] items-center gap-2 border-b border-rule/70 pr-3 text-[13.5px] sm:grid-cols-[26px_52px_1fr_112px_80px_80px] sm:pr-4"
    >
      <span className="flex justify-center">
        <Tick on={matched} className="h-4 w-4" />
      </span>
      <span className="num text-[12px] text-muted">{r.d}</span>
      <span className="relative min-w-0">
        <AnimatePresence mode="wait" initial={false}>
          {matched ? (
            <motion.span
              key="typed"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="block truncate text-ink"
            >
              {r.t}
              <span className="ml-2 inline-block rounded-sm bg-pine/[.08] px-1.5 py-px text-[10.5px] text-pine-2 sm:hidden">{r.cat}</span>
            </motion.span>
          ) : (
            <motion.span key="hand" exit={{ opacity: 0, y: -4 }} className="block truncate font-hand text-[19px] leading-none text-ink/80">
              {r.t.toLowerCase()}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span className="hidden sm:block">
        {matched ? (
          <motion.span
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-block whitespace-nowrap rounded-[4px] border border-pine/15 bg-pine/[.07] px-1.5 py-0.5 text-[11px] text-pine-2"
          >
            {r.cat}
          </motion.span>
        ) : (
          <span className="font-hand text-[22px] leading-none text-margin">?</span>
        )}
      </span>
      <span className={cn('num text-right text-[12.5px] sm:hidden', r.amt < 0 ? 'text-margin/90' : 'text-ink')}>{amt(r.amt)}</span>
      <span className="num hidden text-right text-[12.5px] text-ink sm:block">{r.amt > 0 ? money(r.amt) : ''}</span>
      <span className="num hidden text-right text-[12.5px] text-margin/90 sm:block">{r.amt < 0 ? `(${money(-r.amt)})` : ''}</span>
    </motion.li>
  )
}

function Ledger() {
  const [pi, setPi] = useState(0)
  const [run, setRun] = useState(0)
  const [step, setStep] = useState(0)
  const p = profiles[pi]
  const rows = p.rows
  const box = useRef<HTMLDivElement>(null)
  const seen = useInView(box, { once: true, amount: 0.35 })

  useEffect(() => {
    setStep(0)
    if (!seen) return
    let i = 0
    let t: ReturnType<typeof setTimeout>
    const tick = () => {
      i += 1
      setStep(i)
      if (i < rows.length) t = setTimeout(tick, 520)
    }
    t = setTimeout(tick, 1100)
    return () => clearTimeout(t)
  }, [pi, run, rows.length, seen])

  const done = step >= rows.length
  const { unmatched, tin, tout } = useMemo(() => {
    let unmatched = 0
    let tin = 0
    let tout = 0
    rows.forEach((r, i) => {
      if (i >= step) unmatched += Math.abs(r.amt)
      else if (r.amt > 0) tin += r.amt
      else tout += -r.amt
    })
    return { unmatched, tin, tout }
  }, [rows, step])

  return (
    <div ref={box} className="relative">
      {/* coffee ring */}
      <svg aria-hidden viewBox="0 0 200 200" className="absolute -right-10 -top-14 h-44 w-44 opacity-[.22]">
        <circle cx="100" cy="100" r="74" fill="none" stroke="#8a5a2b" strokeWidth="7" strokeDasharray="300 18 90 12" />
        <circle cx="100" cy="100" r="66" fill="none" stroke="#8a5a2b" strokeWidth="1.5" opacity=".6" />
      </svg>

      {/* folder tabs */}
      <div className="relative z-10 flex gap-1 pl-4" role="tablist" aria-label="Sample ledgers">
        {profiles.map((pr, i) => (
          <button
            key={pr.id}
            role="tab"
            aria-selected={i === pi}
            onClick={() => (i === pi ? setRun((r) => r + 1) : setPi(i))}
            className={cn(
              'relative -mb-px rounded-t-lg border border-b-0 px-3.5 pb-2 pt-2 text-[12.5px] font-medium transition-colors sm:px-4',
              i === pi ? 'border-pine/15 bg-card text-pine' : 'border-pine/10 bg-paper-2/80 text-muted hover:text-pine',
            )}
          >
            {pr.label}
          </button>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, rotate: 1.5 }}
        animate={{ opacity: 1, y: 0, rotate: 0.4 }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        className="paper-shadow relative rounded-b-xl rounded-tr-xl border border-pine/15 bg-card"
      >
        {/* paper clip */}
        <svg aria-hidden viewBox="0 0 30 80" className="absolute -top-7 left-[46%] z-20 h-20 w-8 drop-shadow-[1px_2px_1px_rgba(0,0,0,.2)]">
          <path d="M9 70V16a7 7 0 0 1 14 0v48a4 4 0 0 1-8 0V22" fill="none" stroke="#8d969a" strokeWidth="2.6" strokeLinecap="round" />
        </svg>

        <div className="flex items-start justify-between gap-3 border-b-2 border-pine/80 px-4 pb-3 pt-4 sm:px-5">
          <div>
            <p className="num text-[10.5px] uppercase tracking-[0.2em] text-muted">General ledger</p>
            <p className="mt-1 font-serif text-[24px] leading-none text-pine">{p.month}</p>
            <p className="mt-1 text-[12px] text-muted">{p.who}</p>
          </div>
          <div className="text-right">
            <p className="num text-[10.5px] uppercase tracking-[0.2em] text-muted">Unmatched</p>
            <NumberTicker
              key={pi + '-' + run}
              value={unmatched}
              from={rows.reduce((s, r) => s + Math.abs(r.amt), 0)}
              decimals={2}
              prefix="$"
              stiffness={70}
              className={cn('mt-1 text-[22px] font-medium transition-colors duration-500', done ? 'text-pine' : 'text-margin')}
            />
            <p className="num mt-0.5 text-[11px] text-muted">
              {Math.min(step, rows.length)}/{rows.length} lines matched
            </p>
          </div>
        </div>

        <div className="num hidden grid-cols-[26px_52px_1fr_112px_80px_80px] gap-2 border-b border-rule px-0 pr-4 pt-2 pb-1.5 text-[10.5px] uppercase tracking-[0.14em] text-muted sm:grid">
          <span />
          <span>Date</span>
          <span>Description</span>
          <span>Category</span>
          <span className="text-right">In</span>
          <span className="text-right">Out</span>
        </div>

        <ul key={pi + '-' + run} className="relative">
          {/* red margin line */}
          <span aria-hidden className="absolute bottom-0 left-[24px] top-0 w-px bg-margin/50 sm:left-[28px]" />
          {rows.map((r, i) => (
            <LedgerRow key={i} r={r} i={i} matched={i < step} seed={pi + run} />
          ))}
        </ul>

        <div className="grid grid-cols-[1fr_auto] items-end gap-2 px-4 pb-5 pt-3 sm:grid-cols-[1fr_80px_80px] sm:pr-4">
          <span className="font-serif text-[19px] italic text-pine">Totals</span>
          <div className="relative hidden text-right sm:block">
            <NumberTicker key={'in' + pi + run} value={tin} decimals={2} className="text-[13px] font-medium" />
          </div>
          <div className="relative text-right">
            <span className="sm:hidden">
              <NumberTicker key={'net' + pi + run} value={tin - tout} decimals={2} signed className="text-[13px] font-medium" />
            </span>
            <span className="hidden sm:inline">
              <NumberTicker key={'out' + pi + run} value={tout} decimals={2} className="text-[13px] font-medium text-margin" />
            </span>
          </div>
          {/* double rule */}
          <div className="col-span-full flex justify-end">
            <div className="w-full max-w-[200px] space-y-[3px]">
              <motion.div className="h-[1.5px] origin-right bg-ink" initial={false} animate={{ scaleX: done ? 1 : 0 }} transition={{ duration: 0.5 }} />
              <motion.div className="h-[1.5px] origin-right bg-ink" initial={false} animate={{ scaleX: done ? 1 : 0 }} transition={{ duration: 0.5, delay: 0.15 }} />
            </div>
          </div>
        </div>

        <AnimatePresence>
          {done && (
            <motion.div
              key={'stamp' + pi + run}
              initial={{ scale: 2.4, opacity: 0, rotate: -4 }}
              animate={{ scale: 1, opacity: 0.92, rotate: -11 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 16, delay: 0.55 }}
              className="pointer-events-none absolute bottom-14 left-[12%] rounded-md border-[3px] border-double border-pine-2 px-4 py-1.5 font-mono text-[18px] font-semibold uppercase tracking-[0.18em] text-pine-2 mix-blend-multiply sm:left-[32%] sm:text-[22px]"
              style={{ maskImage: 'radial-gradient(circle at 30% 40%, #000 55%, rgba(0,0,0,.65) 75%, #000 100%)' }}
            >
              {stamps[p.id]}
              <span className="block text-center text-[9px] tracking-[0.3em] opacity-80">T&amp;P · {p.month.split(' ').pop()}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* sticky note */}
      <AnimatePresence mode="wait">
        <motion.div
          key={p.id}
          initial={{ opacity: 0, rotate: -12, y: 12 }}
          animate={{ opacity: 1, rotate: -5, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ delay: 0.3 }}
          className="absolute -bottom-14 -left-3 z-20 w-[168px] bg-sticky p-3 pb-4 shadow-[0_12px_20px_-10px_rgba(60,45,0,.45)] sm:-left-10"
        >
          <span aria-hidden className="absolute -top-2.5 left-1/2 h-5 w-14 -translate-x-1/2 rotate-2 bg-white/50" />
          <p className="font-hand text-[19px] leading-[1.05] text-ink/85">{notes[p.id]}</p>
        </motion.div>
      </AnimatePresence>

      {/* pencil */}
      <svg aria-hidden viewBox="0 0 260 24" className="absolute -bottom-8 right-0 z-20 w-[210px] rotate-[-8deg] drop-shadow-[2px_5px_3px_rgba(0,0,0,.18)] sm:-right-8">
        <path d="M30 4h196v16H30z" fill="#dda13a" />
        <path d="M30 4h196v5H30z" fill="#f0c066" />
        <path d="M226 4h20v16h-20z" fill="#c9c3b3" />
        <path d="M246 4h10a4 4 0 0 1 0 16h-10z" fill="#e48a83" />
        <path d="M30 4 6 12l24 8z" fill="#e8d1a8" />
        <path d="M6 12l8-2.7v5.4z" fill="#2a2a2a" />
        <path d="M226 4v16M231 4v16M241 4v16" stroke="#9d9686" strokeWidth="1.2" />
      </svg>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="ruled relative overflow-hidden pb-28 pt-28 sm:pt-32">
      {/* line numbers in the margin */}
      <div aria-hidden className="num pointer-events-none absolute left-0 top-0 hidden w-[56px] text-right text-[10px] text-margin/55 sm:block">
        {Array.from({ length: 34 }).map((_, i) => (
          <div key={i} className="flex h-[34px] items-end justify-end pb-1 pr-2">
            {String(i + 1).padStart(2, '0')}
          </div>
        ))}
      </div>

      <div className="relative mx-auto grid max-w-[1240px] gap-16 px-6 sm:pl-24 sm:pr-8 lg:grid-cols-[0.97fr_1.03fr] lg:gap-12 xl:pl-28">
        <div className="pt-4 lg:pt-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="num flex items-center gap-2 text-[12px] uppercase tracking-[0.18em] text-pine-2"
          >
            <span className="h-2 w-2 rounded-full bg-tallow shadow-[0_0_0_4px_rgba(221,161,58,.22)]" />
            Bookkeeping &amp; tax · {company.area}
          </motion.p>
          <h1 className="mt-6 font-serif text-[clamp(3.2rem,6.6vw,6.2rem)] leading-[0.94] tracking-[-0.015em] text-pine">
            {['Every line,', 'accounted'].map((w, i) => (
              <motion.span
                key={w}
                className="block whitespace-nowrap"
                initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.1 + i * 0.12, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {w}
                {i === 1 && (
                  <>
                    {' '}
                    <span className="italic text-tallow">for.</span>
                  </>
                )}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-7 max-w-[470px] text-[17.5px] leading-[1.6] text-ink/75"
          >
            Bookkeeping, tax returns and plain-English advice for Toronto freelancers, small businesses and families.{' '}
            <Highlight delay={1}>Bring the shoebox.</Highlight> We will bring the balance.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <ShimmerButton href="#book">
              Book a free 30-minute call
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </ShimmerButton>
            <a href="#services" className="rounded-full border border-pine/20 bg-card/60 px-5 py-3.5 text-[15px] text-pine transition-colors hover:bg-card">
              See what we do
            </a>
          </motion.div>
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 grid max-w-[480px] grid-cols-3 border-t-2 border-pine/80"
          >
            {[
              [30, ' min', 'free first call'],
              [15, 'th', 'books closed monthly'],
              [1, ' day', 'to hear back'],
            ].map(([n, s, l]) => (
              <div key={l as string} className="border-r border-rule py-3 pr-3 last:border-0 [&:not(:first-child)]:pl-4">
                <dt className="sr-only">{l}</dt>
                <dd>
                  <NumberTicker value={n as number} suffix={s as string} className="text-[24px] font-medium text-pine" />
                  <span className="block text-[12.5px] text-muted">{l}</span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="relative pb-10 lg:pt-6">
          <p className="mb-3 pl-4 font-hand text-[20px] text-muted">
            a sample month, balancing itself <span className="inline-block translate-y-1 text-[26px]">&#8628;</span>
          </p>
          <Ledger />
        </div>
      </div>
    </section>
  )
}
