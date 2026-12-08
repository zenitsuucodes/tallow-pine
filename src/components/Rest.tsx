import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { company, faqs, plans } from '../lib/data'
import { cn } from '../lib/cn'
import { Logo } from './Header'
import { BorderBeam, Eyebrow, Highlight } from './ui'

export function Fees() {
  return (
    <section id="fees" className="relative bg-paper-2/60 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow n="04">Fees</Eyebrow>
            <h2 className="mt-5 max-w-[760px] font-serif text-[clamp(2.6rem,5vw,4.4rem)] leading-[1] text-pine">
              Priced like a ledger: <Highlight>every line shown.</Highlight>
            </h2>
          </div>
          <p className="max-w-[360px] text-[15.5px] leading-relaxed text-ink/70">
            Starting points for the most common setups. Your exact fee is confirmed in writing after the free call. HST extra.
          </p>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {plans.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 24, rotate: i === 1 ? 0 : i === 0 ? -1 : 1 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={cn(
                'relative flex flex-col overflow-hidden rounded-2xl border bg-card',
                p.featured ? 'border-pine/30 shadow-[0_30px_60px_-30px_rgba(29,58,43,.6)] lg:-translate-y-4' : 'border-pine/15',
              )}
            >
              {p.featured && <BorderBeam size={180} duration={8} width={2} />}
              <div className={cn('relative px-6 pb-5 pt-6', p.featured && 'bg-pine text-paper')}>
                {p.featured && (
                  <span className="num absolute right-5 top-5 rounded-full bg-tallow px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink">
                    Most booked
                  </span>
                )}
                <h3 className={cn('font-serif text-[32px] leading-none', p.featured ? 'text-paper' : 'text-pine')}>{p.name}</h3>
                <p className={cn('mt-1 text-[13.5px]', p.featured ? 'text-paper/65' : 'text-muted')}>{p.who}</p>
                <p className="mt-6 flex items-baseline gap-2">
                  <span className="text-[13px] opacity-70">from</span>
                  <span className="font-serif text-[58px] leading-none">{p.price}</span>
                  <span className="text-[14px] opacity-70">{p.unit}</span>
                </p>
              </div>
              <ul className="ruled-faint flex-1 px-6 pt-1">
                {p.lines.map(([l, v]) => (
                  <li key={l} className="flex h-[34px] items-end pb-1.5 text-[14px]">
                    <span className="text-ink/80">{l}</span>
                    <span className="dot-leader" />
                    <span className={cn('num text-[13px]', v === 'incl.' ? 'text-pine-3' : 'text-ink')}>{v}</span>
                  </li>
                ))}
              </ul>
              <div className="px-6 pb-6 pt-5">
                <a
                  href="#book"
                  className={cn(
                    'block rounded-full py-3 text-center text-[14.5px] font-medium transition-colors',
                    p.featured ? 'bg-pine text-paper hover:bg-pine-2' : 'border border-pine/25 text-pine hover:bg-white',
                  )}
                >
                  Start with a free call
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="relative bg-paper-2/60 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow n="07">Questions</Eyebrow>
          <h2 className="mt-5 font-serif text-[clamp(2.6rem,5vw,4.2rem)] leading-[1] text-pine">
            Before you <Highlight>call.</Highlight>
          </h2>
          <p className="mt-5 max-w-[360px] text-[15.5px] leading-relaxed text-ink/70">
            Still unsure? Call {company.phone}. A person picks up, {company.hours.toLowerCase()}.
          </p>
        </div>
        <ul className="border-t-2 border-pine/80">
          {faqs.map((f, i) => (
            <li key={f.q} className="border-b border-rule">
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center gap-4 py-5 text-left">
                <span className="num w-7 text-[12px] text-margin">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1 font-serif text-[24px] leading-tight text-pine">{f.q}</span>
                <span className={cn('grid h-8 w-8 shrink-0 place-items-center rounded-full border border-pine/20 text-pine transition-transform duration-300', open === i && 'rotate-45 bg-pine text-paper')}>+</span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                    <p className="max-w-[620px] pb-6 pl-11 text-[15.5px] leading-relaxed text-ink/75">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-pine px-5 pb-8 pt-20 text-paper sm:px-8">
      <div aria-hidden className="absolute inset-0 opacity-[.08] [background-image:repeating-linear-gradient(to_bottom,transparent_0_33px,#f3d58f_33px_34px)]" />
      <div className="relative mx-auto max-w-[1240px]">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="num text-[11px] uppercase tracking-[0.2em] text-tallow-2">Closing balance</p>
            <p className="mt-4 font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.9]">
              Nothing <span className="italic text-tallow">owing.</span>
            </p>
            <div className="mt-4 max-w-[420px] space-y-[4px]">
              <div className="h-[2px] bg-paper/70" />
              <div className="h-[2px] bg-paper/70" />
            </div>
            <a href="#book" className="mt-10 inline-flex items-center gap-2 rounded-full bg-tallow px-6 py-3.5 text-[15px] font-medium text-ink transition-transform hover:-translate-y-0.5">
              Book a free 30-minute call
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </a>
          </div>
          <div className="grid grid-cols-2 gap-8 text-[14px]">
            <div>
              <p className="num text-[11px] uppercase tracking-[0.18em] text-paper/45">Visit or call</p>
              <ul className="mt-4 space-y-2 text-paper/80">
                <li>{company.area}</li>
                <li>
                  <a href={company.phoneHref} className="num hover:text-tallow-2">
                    {company.phone}
                  </a>
                </li>
                <li>{company.hours}</li>
                <li className="text-paper/55">{company.seasonHours}</li>
              </ul>
            </div>
            <div>
              <p className="num text-[11px] uppercase tracking-[0.18em] text-paper/45">On this page</p>
              <ul className="mt-4 space-y-2 text-paper/80">
                {[
                  ['Services', '#services'],
                  ['How it works', '#flow'],
                  ['The shoebox', '#shoebox'],
                  ['Fees', '#fees'],
                  ['Resources', '#resources'],
                  ['Book', '#book'],
                ].map(([l, h]) => (
                  <li key={h}>
                    <a href={h} className="hover:text-tallow-2">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-20 flex flex-col gap-4 border-t border-paper/15 pt-6 text-[12.5px] text-paper/50 md:flex-row md:items-center md:justify-between">
          <Logo light />
          <p>Guides on this site are general information, not advice for your situation.</p>
          <p className="num">© 2026 {company.name}</p>
        </div>
      </div>
    </footer>
  )
}
