import { motion } from 'framer-motion'
import { forwardRef, useRef, type ReactNode } from 'react'
import { cn } from '../lib/cn'
import { AnimatedBeam, Eyebrow } from './ui'

const I = {
  bank: <path d="M3 9.5 12 4l9 5.5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18" />,
  receipt: <path d="M6 3h12v18l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4L6 21zM9 8h6M9 11.5h6M9 15h3.5" />,
  sales: <path d="M4 7h16l-1.5 10h-13zM8 7V5a4 4 0 0 1 8 0v2M9 12h6" />,
  pay: <path d="M3 6h18v12H3zM3 10h18M7 15h3" />,
  mail: <path d="M3 6h18v12H3zM3 7l9 6 9-6" />,
  report: <path d="M5 3h10l4 4v14H5zM8 17v-4M12 17v-7M16 17v-2" />,
  filed: <path d="M4 7h6l2 2h8v10H4zM9 14l2 2 4-4" />,
  forecast: <path d="M3 18 9 12l4 3 8-8M15 7h6v6" />,
  box: <path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" />,
}

const Node = forwardRef<HTMLDivElement, { icon: ReactNode; label: string; sub?: string; side: 'l' | 'r'; className?: string }>(
  ({ icon, label, sub, side, className }, ref) => (
    <div className={cn('flex items-center gap-3', side === 'r' && 'flex-row-reverse text-right', className)}>
      <div
        ref={ref}
        className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-pine/15 bg-card shadow-[0_6px_16px_-8px_rgba(29,58,43,.45)]"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#1d3a2b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {icon}
        </svg>
      </div>
      <div className="hidden sm:block">
        <p className="text-[14px] font-medium text-pine">{label}</p>
        {sub && <p className="text-[12px] text-muted">{sub}</p>}
      </div>
    </div>
  ),
)

const steps = [
  ['Free call', '30 minutes to understand where things stand. You leave with a fixed fee in writing.'],
  ['Secure upload', 'Connect your bank feeds and snap receipts from your phone. No more shoebox.'],
  ['Monthly close', 'We match every line and close the books by the 15th, with one page that explains the month.'],
  ['Filed, on time', 'Returns, slips and HST filed before the deadline, with a reminder of what is next.'],
]

export default function Flow() {
  const box = useRef<HTMLDivElement>(null)
  const hub = useRef<HTMLDivElement>(null)
  const ins = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)]
  const outs = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)]
  const left = [
    ['bank', 'Bank and card feeds', 'Read-only connection'],
    ['receipt', 'Receipt photos', 'Snapped on your phone'],
    ['sales', 'Sales and invoices', 'From your till or invoicing'],
    ['pay', 'Payroll records', 'Hours and pay runs'],
    ['mail', 'CRA mail', 'Forwarded to us'],
  ] as const
  const right = [
    ['report', 'Monthly close report', 'One page, plain English'],
    ['filed', 'Filed returns', 'T1, T2, HST, slips'],
    ['forecast', 'Cash-flow forecast', 'Next 90 days'],
  ] as const

  return (
    <section id="flow" className="relative overflow-hidden bg-pine px-5 py-24 text-paper sm:px-8 sm:py-32">
      <div aria-hidden className="absolute inset-0 opacity-[.5] [background-image:radial-gradient(rgba(243,213,143,.16)_1px,transparent_1.4px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
      <div className="relative mx-auto max-w-[1240px]">
        <Eyebrow n="02" light>
          How it works
        </Eyebrow>
        <h2 className="mt-5 max-w-[820px] font-serif text-[clamp(2.6rem,5vw,4.4rem)] leading-[1]">
          Your paperwork comes in messy. <span className="italic text-tallow-2">It leaves in order.</span>
        </h2>

        <div ref={box} className="relative mt-16 grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-3xl border border-paper/10 bg-[#183225] p-6 sm:p-10">
          <div className="flex flex-col gap-6 [&_p]:!text-paper [&_p+p]:!text-paper/55">
            {left.map(([k, l, s], i) => (
              <Node key={k} ref={ins[i]} icon={I[k]} label={l} sub={s} side="l" />
            ))}
          </div>
          <div className="flex justify-center">
            <motion.div
              ref={hub}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="relative z-10 grid h-28 w-28 place-items-center rounded-full border border-tallow/40 bg-paper text-center text-pine shadow-[0_0_0_10px_rgba(221,161,58,.08),0_0_60px_rgba(221,161,58,.35)] sm:h-36 sm:w-36"
            >
              <div>
                <svg viewBox="0 0 40 44" className="mx-auto h-9 w-8 sm:h-11 sm:w-10" fill="none">
                  <path d="M20 2.5c2.4 3 2.5 5.4 0 7.2-2.5-1.8-2.4-4.2 0-7.2z" fill="#dda13a" />
                  <g stroke="#1d3a2b" strokeWidth="3.2" strokeLinecap="round">
                    <path d="M16 15h8M12.5 22h15M9 29h22M5.5 36h29" />
                  </g>
                  <path d="M20 37.5v5" stroke="#dda13a" strokeWidth="3.2" strokeLinecap="round" />
                </svg>
                <p className="num mt-1 text-[9px] uppercase tracking-[0.2em] text-muted sm:text-[10px]">Your ledger</p>
              </div>
              <span className="absolute inset-0 animate-ping rounded-full border border-tallow/30 [animation-duration:3s]" />
            </motion.div>
          </div>
          <div className="flex flex-col gap-10 [&_p]:!text-paper [&_p+p]:!text-paper/55">
            {right.map(([k, l, s], i) => (
              <Node key={k} ref={outs[i]} icon={I[k]} label={l} sub={s} side="r" />
            ))}
          </div>
          {ins.map((r, i) => (
            <AnimatedBeam key={'i' + i} containerRef={box} fromRef={r} toRef={hub} curvature={(i - 2) * -26} duration={3.6} delay={i * 0.35} pathColor="#f3d58f" pathOpacity={0.25} />
          ))}
          {outs.map((r, i) => (
            <AnimatedBeam key={'o' + i} containerRef={box} fromRef={hub} toRef={r} curvature={(i - 1) * 30} duration={3.6} delay={1.6 + i * 0.3} pathColor="#f3d58f" pathOpacity={0.25} startColor="#f3d58f" stopColor="#dda13a" />
          ))}
        </div>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-paper/10 bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <motion.li
              key={t}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative bg-pine p-6"
            >
              <span className="num text-[12px] text-tallow-2">Step {i + 1}</span>
              <h3 className="mt-3 font-serif text-[27px] leading-none">{t}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-paper/65">{d}</p>
              {i < 3 && <span aria-hidden className="num absolute right-5 top-6 hidden text-[18px] text-paper/25 lg:block">&rarr;</span>}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
