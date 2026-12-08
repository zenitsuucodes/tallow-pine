import { motion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import { forms, services, type Service } from '../lib/data'
import { cn } from '../lib/cn'
import { Eyebrow, Highlight, Marquee, NumberTicker } from './ui'

/* ---------- forms strip ---------- */
export function FormsStrip() {
  const half = Math.ceil(forms.length / 2)
  const Item = ({ c, d }: { c: string; d: string }) => (
    <div className="flex items-center gap-3 rounded-md border border-pine/15 bg-card px-3 py-2 shadow-[0_1px_0_rgba(255,255,255,.8)_inset]">
      <span className="num rounded-[3px] bg-pine px-1.5 py-0.5 text-[12px] font-semibold text-paper">{c}</span>
      <span className="whitespace-nowrap text-[13.5px] text-ink/75">{d}</span>
    </div>
  )
  return (
    <section aria-label="Forms we file" className="relative border-y border-pine/15 bg-paper-2/70 py-5">
      <p className="num mx-auto mb-3 max-w-[1240px] px-6 text-[11px] uppercase tracking-[0.2em] text-muted sm:px-8">Forms we file every week</p>
      <div className="relative [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <Marquee pauseOnHover className="[--duration:46s]">
          {forms.slice(0, half).map(([c, d]) => (
            <Item key={c} c={c} d={d} />
          ))}
        </Marquee>
        <Marquee pauseOnHover reverse className="mt-3 [--duration:52s]">
          {forms.slice(half).map(([c, d]) => (
            <Item key={c} c={c} d={d} />
          ))}
        </Marquee>
      </div>
    </section>
  )
}

/* ---------- illustrations ---------- */
const feed = [
  ['Client payment', 3200, 0],
  ['Hydro bill', -142.6, 1],
  ['Fuel, 41 L', -68.9, 2],
  ['Printer paper', -24.5, 3],
  ['Client payment', 1150, 0],
  ['Phone plan', -65, 1],
  ['Parking', -18, 2],
  ['Desk chair', -289, 3],
  ['Courier', -31.4, 3],
  ['Insurance', -97, 1],
] as const
const drawers = ['Revenue', 'Utilities', 'Vehicle', 'Office']

function BooksArt() {
  const [counts, setCounts] = useState([12, 7, 9, 14])
  useEffect(() => {
    const t = setInterval(() => {
      setCounts((c) => {
        const n = [...c]
        n[Math.floor(Math.random() * 4)] += 1
        return n
      })
    }, 1300)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="absolute inset-x-0 top-0 bottom-[220px] flex gap-3 p-4 pb-0 sm:gap-4 sm:p-6 md:bottom-[150px]">
      <div className="relative h-full min-h-[300px] w-[56%] overflow-hidden sm:w-[52%] rounded-xl border border-pine/10 bg-paper/70 [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_80%,transparent)]">
        <p className="num absolute left-3 top-2 z-10 text-[10px] uppercase tracking-[0.18em] text-muted">Bank feed</p>
        <Marquee vertical repeat={3} className="h-full px-3 py-6 [--duration:22s] [--gap:.5rem]">
          {feed.map(([t, a, k], i) => (
            <div key={i} className="flex items-center justify-between gap-2 whitespace-nowrap rounded-md border border-pine/10 bg-card px-2.5 py-2 text-[11px] sm:text-[12px]">
              <span className="flex min-w-0 items-center gap-2 truncate">
                <span className={cn('h-2 w-2 rounded-full', ['bg-pine-3', 'bg-tallow', 'bg-margin/70', 'bg-pine'][k])} />
                {t}
              </span>
              <span className={cn('num', a < 0 ? 'text-margin' : 'text-pine')}>{a < 0 ? `(${(-a).toFixed(2)})` : a.toFixed(2)}</span>
            </div>
          ))}
        </Marquee>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-2.5 pt-1">
        {drawers.map((d, i) => (
          <div key={d} className="relative overflow-hidden rounded-lg border border-pine/15 bg-card px-3 py-2.5 shadow-[0_3px_0_rgba(29,58,43,.07)]">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-medium text-pine">{d}</span>
              <motion.span key={counts[i]} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="num text-muted">
                {counts[i]}
              </motion.span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-pine/[.08]">
              <motion.div
                className={cn('h-full rounded-full', ['bg-pine-3', 'bg-tallow', 'bg-margin/70', 'bg-pine'][i])}
                animate={{ width: `${Math.min(100, counts[i] * 3.6)}%` }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              />
            </div>
            <span aria-hidden className="absolute bottom-0 left-1/2 h-1 w-8 -translate-x-1/2 rounded-t bg-pine/15" />
          </div>
        ))}
        <div className="mt-1 flex items-center gap-2 rounded-lg border border-dashed border-pine/25 px-3 py-2 text-[11.5px] text-pine-2">
          <svg viewBox="0 0 16 16" className="h-4 w-4">
            <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          December closed on the 15th
        </div>
      </div>
    </div>
  )
}

function T1Art() {
  const lines = [
    ['10100', 'Employment income', '64,200.00'],
    ['20800', 'RRSP deduction', '(6,000.00)'],
    ['33099', 'Medical expenses', '1,240.00'],
  ]
  return (
    <div className="absolute inset-x-5 top-5 rotate-[-2deg] rounded-lg border border-pine/15 bg-card p-3 shadow-md transition-transform duration-500 group-hover:rotate-0">
      <p className="num border-b border-rule pb-1.5 text-[10px] uppercase tracking-[0.16em] text-muted">T1 · Income tax and benefit return</p>
      {lines.map(([n, l, v], i) => (
        <motion.div
          key={n}
          initial={{ opacity: 0, x: -6 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 * i }}
          className="grid grid-cols-[42px_1fr_auto] gap-1 border-b border-rule/60 py-1.5 text-[11px]"
        >
          <span className="num text-pine-3">{n}</span>
          <span className="truncate">{l}</span>
          <span className="num">{v}</span>
        </motion.div>
      ))}
      <div className="mt-1.5 grid grid-cols-[42px_1fr_auto] items-center gap-1 rounded bg-tallow-2/60 px-1 py-1.5 text-[11.5px] font-medium">
        <span className="num">48400</span>
        <span>Refund</span>
        <NumberTicker value={1486} decimals={2} />
      </div>
    </div>
  )
}

const fan = [
  '-translate-x-[18px] -rotate-[7deg] group-hover:-translate-x-[46px] group-hover:-rotate-[13deg]',
  'group-hover:-translate-y-2',
  'translate-x-[18px] rotate-[7deg] group-hover:translate-x-[46px] group-hover:rotate-[12deg]',
]

function T2Art() {
  const pages = ['Schedule 125', 'Schedule 100', 'Financial statements']
  return (
    <div className="absolute inset-x-0 top-6 flex justify-center">
      {pages.map((p, i) => (
        <div
          key={p}
          className={cn('absolute w-[58%] origin-bottom rounded-md border border-pine/15 bg-card p-2.5 shadow-md transition-transform duration-500', fan[i])}
          style={{ zIndex: i }}
        >
          <p className="num text-[9.5px] uppercase tracking-[0.14em] text-muted">{p}</p>
          <div className="mt-2 space-y-1.5">
            {[90, 70, 82, 55, 76].map((w, k) => (
              <div key={k} className="flex items-center gap-1.5">
                <span className="h-1 rounded-full bg-pine/15" style={{ width: `${w - 20}%` }} />
                <span className="ml-auto h-1 w-5 rounded-full bg-pine/25" />
              </div>
            ))}
          </div>
          {i === 2 && (
            <div className="mt-2 flex justify-end">
              <span className="num rounded-sm border border-pine/30 px-1 text-[9px] text-pine">GIFI ✓</span>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

function PayrollArt() {
  const [k, setK] = useState(3)
  useEffect(() => {
    const t = setInterval(() => setK((x) => (x + 1) % 26), 900)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="absolute inset-x-5 top-5">
      <div className="rounded-lg border border-pine/15 bg-card p-3 text-[11px] shadow-md">
        <div className="flex justify-between border-b border-rule pb-1.5">
          <span className="num text-[10px] uppercase tracking-[0.16em] text-muted">Pay stub · period {k + 1}</span>
        </div>
        {[
          ['Gross pay', '2,884.62'],
          ['CPP', '(163.62)'],
          ['EI', '(47.02)'],
          ['Income tax', '(430.18)'],
        ].map(([a, b]) => (
          <div key={a} className="flex justify-between border-b border-rule/50 py-1">
            <span>{a}</span>
            <span className="num">{b}</span>
          </div>
        ))}
        <div className="flex justify-between pt-1.5 font-medium text-pine">
          <span>Net pay</span>
          <span className="num">2,243.80</span>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-13 gap-1" style={{ gridTemplateColumns: 'repeat(13, 1fr)' }}>
        {Array.from({ length: 26 }).map((_, i) => (
          <span key={i} className={cn('h-2.5 rounded-[2px] transition-colors duration-300', i < k ? 'bg-pine-3' : i === k ? 'bg-tallow' : 'bg-pine/10')} />
        ))}
      </div>
    </div>
  )
}

function HstArt() {
  const [q, setQ] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setQ((x) => (x + 1) % 5), 1400)
    return () => clearInterval(t)
  }, [])
  const R = 44
  const C = 2 * Math.PI * R
  return (
    <div className="absolute inset-x-0 top-5 flex items-center justify-center gap-4">
      <svg viewBox="0 0 120 120" className="h-[120px] w-[120px] -rotate-90">
        <circle cx="60" cy="60" r={R} fill="none" stroke="rgba(29,58,43,.08)" strokeWidth="14" />
        {[0, 1, 2, 3].map((i) => (
          <motion.circle
            key={i}
            cx="60"
            cy="60"
            r={R}
            fill="none"
            stroke={i % 2 ? '#4a7c62' : '#dda13a'}
            strokeWidth="14"
            strokeDasharray={`${C / 4 - 3} ${C}`}
            strokeDashoffset={-(C / 4) * i}
            initial={false}
            animate={{ opacity: i < q ? 1 : 0.0 }}
            transition={{ duration: 0.4 }}
          />
        ))}
        <text x="60" y="-55" transform="rotate(90)" textAnchor="middle" className="num fill-pine text-[14px] font-semibold">
          {q === 0 ? '—' : `Q${q}`}
        </text>
        <text x="60" y="-40" transform="rotate(90)" textAnchor="middle" className="fill-muted text-[9px]">
          {q === 0 ? 'new year' : 'filed'}
        </text>
      </svg>
      <div className="num space-y-1 text-[10.5px]">
        <p className="flex justify-between gap-3"><span className="text-muted">Collected</span> 6,240</p>
        <p className="flex justify-between gap-3"><span className="text-muted">ITCs</span> (2,115)</p>
        <p className="flex justify-between gap-3 border-t border-ink/40 pt-1 font-semibold text-pine"><span>Remit</span> 4,125</p>
      </div>
    </div>
  )
}

function CraArt() {
  return (
    <div className="absolute inset-0 flex items-start justify-center gap-8 px-6 pt-6 sm:justify-start sm:pl-10">
      <div className="relative h-[150px] w-[210px] shrink-0">
        {/* letter */}
        <div className="absolute inset-x-4 top-6 h-[118px] rounded-sm border border-pine/10 bg-white p-3 shadow transition-transform duration-500 group-hover:-translate-y-8">
          <p className="num text-[8.5px] uppercase tracking-[0.12em] text-muted">Request for information</p>
          <div className="mt-2 space-y-1.5">
            {[100, 86, 94, 70].map((w, i) => (
              <span key={i} className={cn('block h-1 rounded-full', i === 2 ? 'bg-tallow/80' : 'bg-pine/15')} style={{ width: `${w}%` }} />
            ))}
          </div>
          <p className="mt-2 text-[9px] text-ink/70">
            Reply by <span className="rounded-sm bg-tallow-2 px-0.5 font-medium">March 12</span>
          </p>
        </div>
        {/* envelope */}
        <svg viewBox="0 0 210 110" className="absolute bottom-0 left-0 w-full drop-shadow-md">
          <path d="M0 10h210v100H0z" fill="#e9dfc4" />
          <path d="M0 10l105 62L210 10v100H0z" fill="#efe6cf" />
          <path d="M0 110l84-52M210 110l-84-52" stroke="#d3c59f" strokeWidth="1.5" />
          <rect x="150" y="80" width="44" height="22" rx="2" fill="none" stroke="#cf5a4c" strokeWidth="1.5" strokeDasharray="3 2" />
        </svg>
        <motion.div
          initial={{ scale: 1.8, opacity: 0, rotate: 0 }}
          whileInView={{ scale: 1, opacity: 0.9, rotate: -14 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ type: 'spring', stiffness: 380, damping: 15, delay: 0.5 }}
          className="num absolute -right-6 bottom-6 rounded border-2 border-margin px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-margin"
        >
          Replied
        </motion.div>
      </div>
      <ol className="hidden space-y-2 pt-2 text-[12px] text-ink/75 md:block">
        {['We read it with you', 'We gather what they asked for', 'We reply and follow up'].map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            <span className="num grid h-5 w-5 place-items-center rounded-full bg-pine text-[10px] text-paper">{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  )
}

function AdviceArt() {
  return (
    <div className="absolute inset-x-6 top-5">
      <svg viewBox="0 0 300 130" className="h-[170px] w-full">
        {[20, 50, 80, 110].map((y) => (
          <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="rgba(29,58,43,.08)" />
        ))}
        <motion.path
          d="M10 112 C 80 96, 150 72, 290 30"
          fill="none"
          stroke="#cf5a4c"
          strokeWidth="2.5"
          strokeDasharray="5 4"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
        />
        <motion.path
          d="M10 120 C 90 104, 150 70, 290 14"
          fill="none"
          stroke="#1d3a2b"
          strokeWidth="2.8"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.2 }}
        />
        <motion.g initial={{ opacity: 0, scale: 0.4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.4 }} style={{ transformOrigin: '150px 72px' }}>
          <circle cx="150" cy="72" r="5" fill="#dda13a" stroke="#fbf8ef" strokeWidth="2" />
          <circle cx="150" cy="72" r="11" fill="none" stroke="#dda13a" strokeOpacity=".4" />
        </motion.g>
      </svg>
      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted">
        <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 bg-pine" />Incorporated</span>
        <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 border-t-2 border-dashed border-margin" />Sole proprietor</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-tallow" />Where it starts to pay</span>
      </div>
    </div>
  )
}

const art: Record<string, () => ReactNode> = {
  books: BooksArt,
  t1: T1Art,
  t2: T2Art,
  payroll: PayrollArt,
  hst: HstArt,
  cra: CraArt,
  advice: AdviceArt,
}

const layout: Record<string, string> = {
  books: 'md:col-span-2 md:row-span-2 min-h-[560px] md:min-h-0',
  t1: 'min-h-[400px]',
  t2: 'min-h-[400px]',
  payroll: 'min-h-[400px]',
  hst: 'min-h-[400px]',
  cra: 'md:col-span-2 min-h-[360px]',
  advice: 'md:col-span-2 min-h-[360px]',
}

function BentoCard({ s, i }: { s: Service; i: number }) {
  const Art = art[s.id]
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (i % 4) * 0.06 }}
      className={cn(
        'group relative flex flex-col justify-end overflow-hidden rounded-2xl border border-pine/12 bg-card',
        'shadow-[0_1px_0_rgba(255,255,255,.9)_inset,0_20px_40px_-30px_rgba(29,58,43,.5)]',
        layout[s.id],
      )}
    >
      <div className="grid-paper absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />
      <div className="pointer-events-none absolute inset-0 transition-transform duration-500 group-hover:scale-[1.02]">
        <Art />
      </div>
      <div className="relative z-10 bg-gradient-to-t from-card via-card/95 to-card/0 px-5 pb-5 pt-14 sm:px-6">
        <div className="transition-transform duration-300 md:group-hover:-translate-y-9">
          <p className="num text-[10.5px] uppercase tracking-[0.18em] text-pine-3">0{i + 1}</p>
          <h3 className="mt-1 font-serif text-[30px] leading-[1.05] text-pine">{s.name}</h3>
          <p className="mt-2 max-w-[440px] text-[14.5px] leading-relaxed text-ink/70">{s.blurb}</p>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 md:absolute md:inset-x-6 md:bottom-5 md:mt-0 md:translate-y-8 md:opacity-0 md:transition-all md:duration-300 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <span className="num text-[13px] text-pine">{s.from}</span>
          <a href="#book" className="pointer-events-auto flex items-center gap-1 text-[13.5px] font-medium text-pine underline decoration-tallow decoration-2 underline-offset-4">
            Book a call
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Services() {
  return (
    <section id="services" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow n="01">Services</Eyebrow>
            <h2 className="mt-5 max-w-[780px] font-serif text-[clamp(2.6rem,5vw,4.4rem)] leading-[1] text-pine">
              Seven things we look after, <Highlight>each at a fixed fee.</Highlight>
            </h2>
          </div>
          <p className="max-w-[360px] text-[15.5px] leading-relaxed text-ink/70">
            Pick one or hand us the lot. Every engagement starts with a written fee, so April never comes with a surprise invoice.
          </p>
        </div>
        <div className="mt-14 grid auto-rows-[minmax(360px,auto)] gap-4 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <BentoCard key={s.id} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
