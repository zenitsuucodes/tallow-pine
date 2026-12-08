import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { company } from '../lib/data'
import { cn } from '../lib/cn'

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  const ink = light ? '#f4eedf' : '#1d3a2b'
  return (
    <a href="#top" className={cn('group flex items-center gap-2.5', className)} aria-label={`${company.name}, home`}>
      <svg viewBox="0 0 40 44" className="h-9 w-8" fill="none">
        <path d="M20 2.5c2.4 3 2.5 5.4 0 7.2-2.5-1.8-2.4-4.2 0-7.2z" fill="#dda13a" className="origin-[20px_10px] transition-transform duration-500 group-hover:scale-y-125" />
        <g stroke={ink} strokeWidth="3.2" strokeLinecap="round">
          <path d="M16 15h8" />
          <path d="M12.5 22h15" />
          <path d="M9 29h22" />
          <path d="M5.5 36h29" />
        </g>
        <path d="M20 37.5v5" stroke="#dda13a" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
      <span className="leading-none">
        <span className={cn('block font-serif text-[23px] tracking-tight', light ? 'text-paper' : 'text-pine')}>
          Tallow <span className="italic text-tallow">&amp;</span> Pine
        </span>
        <span className={cn('num mt-0.5 block text-[9.5px] uppercase tracking-[0.32em]', light ? 'text-paper/60' : 'text-muted')}>
          Accounting
        </span>
      </span>
    </a>
  )
}

const nav = [
  ['Services', '#services'],
  ['How it works', '#flow'],
  ['Fees', '#fees'],
  ['Resources', '#resources'],
  ['FAQ', '#faq'],
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          'mx-auto mt-3 flex max-w-[1240px] items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-5',
          scrolled ? 'mx-3 border border-pine/10 bg-card/80 shadow-[0_10px_30px_-18px_rgba(29,58,43,.45)] backdrop-blur-md xl:mx-auto' : 'border border-transparent',
        )}
      >
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map(([l, h]) => (
            <a key={h} href={h} className="relative rounded-full px-3.5 py-2 text-[14.5px] text-ink/75 transition-colors hover:bg-pine/[.06] hover:text-pine">
              {l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={company.phoneHref} className="num hidden text-[13px] text-muted hover:text-pine md:block">
            {company.phone}
          </a>
          <a
            href="#book"
            className="hidden rounded-full bg-pine px-4 py-2.5 text-[14px] font-medium text-paper shadow-[inset_0_1px_0_rgba(255,255,255,.15)] transition-colors hover:bg-pine-2 sm:block"
          >
            Book a free call
          </a>
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-pine/15 bg-card/70 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Menu"
          >
            <span className="relative block h-3 w-4">
              <span className={cn('absolute left-0 h-[1.6px] w-4 bg-pine transition-all', open ? 'top-1.5 rotate-45' : 'top-0')} />
              <span className={cn('absolute left-0 top-1.5 h-[1.6px] w-4 bg-pine transition-opacity', open && 'opacity-0')} />
              <span className={cn('absolute left-0 h-[1.6px] w-4 bg-pine transition-all', open ? 'top-1.5 -rotate-45' : 'top-3')} />
            </span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="ruled paper-shadow mx-3 mt-2 overflow-hidden rounded-2xl border border-pine/10 lg:hidden"
          >
            {[...nav, ['Book a free call', '#book']].map(([l, h], i) => (
              <a
                key={h}
                href={h}
                onClick={() => setOpen(false)}
                className="flex h-[34px] items-end justify-between pb-1 pl-8 pr-5 font-serif text-[22px] text-pine first:mt-[34px] last:mb-[34px]"
              >
                {l}
                <span className="num pb-1 text-[11px] text-muted">0{i + 1}</span>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
