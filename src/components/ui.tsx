// UI primitives in the style of Magic UI / React Bits (MIT): number ticker,
// marquee, animated beam, border beam, shimmer button, spotlight card, highlighter.
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from 'react'
import { cn, money } from '../lib/cn'

/* ---------- Number ticker ---------- */
export function NumberTicker({
  value,
  from = 0,
  decimals = 0,
  prefix = '',
  suffix = '',
  signed = false,
  className,
  stiffness = 80,
  damping = 22,
}: {
  value: number
  from?: number
  decimals?: number
  prefix?: string
  suffix?: string
  signed?: boolean
  className?: string
  stiffness?: number
  damping?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const mv = useMotionValue(from)
  const spring = useSpring(mv, { stiffness, damping })
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const fmt = (v: number) => {
    const r = Math.abs(v) < 0.5 * 10 ** -decimals ? 0 : v
    const sign = r < 0 ? '−' : signed && r > 0 ? '+' : ''
    return sign + prefix + money(Math.abs(r), decimals) + suffix
  }
  useEffect(() => {
    if (inView) mv.set(value)
  }, [inView, value, mv])
  useEffect(
    () =>
      spring.on('change', (v) => {
        if (ref.current) ref.current.textContent = fmt(v)
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [spring, decimals, prefix, suffix, signed],
  )
  return (
    <span ref={ref} className={cn('num inline-block', className)}>
      {fmt(from)}
    </span>
  )
}

/* ---------- Marquee ---------- */
export function Marquee({
  children,
  reverse,
  vertical,
  pauseOnHover,
  repeat = 4,
  className,
  ...rest
}: ComponentPropsWithoutRef<'div'> & {
  reverse?: boolean
  vertical?: boolean
  pauseOnHover?: boolean
  repeat?: number
}) {
  return (
    <div
      {...rest}
      className={cn(
        'group flex overflow-hidden [--duration:40s] [--gap:1rem] [gap:var(--gap)]',
        vertical ? 'flex-col' : 'flex-row',
        className,
      )}
    >
      {Array.from({ length: repeat }).map((_, i) => (
        <div
          key={i}
          aria-hidden={i > 0 || undefined}
          className={cn(
            'flex shrink-0 justify-around [gap:var(--gap)]',
            vertical ? 'animate-marquee-vertical flex-col' : 'animate-marquee flex-row',
            pauseOnHover && 'group-hover:[animation-play-state:paused]',
            reverse && '[animation-direction:reverse]',
          )}
        >
          {children}
        </div>
      ))}
    </div>
  )
}

/* ---------- Animated beam ---------- */
export function AnimatedBeam({
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 4,
  delay = 0,
  pathColor = 'var(--color-pine)',
  pathWidth = 2,
  pathOpacity = 0.14,
  startColor = '#dda13a',
  stopColor = '#2b5541',
}: {
  containerRef: RefObject<HTMLElement | null>
  fromRef: RefObject<HTMLElement | null>
  toRef: RefObject<HTMLElement | null>
  curvature?: number
  reverse?: boolean
  duration?: number
  delay?: number
  pathColor?: string
  pathWidth?: number
  pathOpacity?: number
  startColor?: string
  stopColor?: string
}) {
  const id = 'beam' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const [d, setD] = useState('')
  const [box, setBox] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const update = () => {
      const c = containerRef.current
      const a = fromRef.current
      const b = toRef.current
      if (!c || !a || !b) return
      const cr = c.getBoundingClientRect()
      const ar = a.getBoundingClientRect()
      const br = b.getBoundingClientRect()
      setBox({ w: cr.width, h: cr.height })
      const sx = ar.left - cr.left + ar.width / 2
      const sy = ar.top - cr.top + ar.height / 2
      const ex = br.left - cr.left + br.width / 2
      const ey = br.top - cr.top + br.height / 2
      setD(`M ${sx},${sy} Q ${(sx + ex) / 2},${(sy + ey) / 2 - curvature} ${ex},${ey}`)
    }
    update()
    const ro = new ResizeObserver(update)
    if (containerRef.current) ro.observe(containerRef.current)
    window.addEventListener('resize', update)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [containerRef, fromRef, toRef, curvature])
  const g = reverse ? { x1: ['90%', '-10%'], x2: ['100%', '0%'] } : { x1: ['10%', '110%'], x2: ['0%', '100%'] }
  return (
    <svg
      fill="none"
      width={box.w}
      height={box.h}
      viewBox={`0 0 ${box.w || 1} ${box.h || 1}`}
      className="pointer-events-none absolute left-0 top-0"
    >
      <path d={d} stroke={pathColor} strokeWidth={pathWidth} strokeOpacity={pathOpacity} strokeLinecap="round" strokeDasharray="1 6" />
      <path d={d} stroke={`url(#${id})`} strokeWidth={pathWidth + 0.5} strokeLinecap="round" />
      <defs>
        <motion.linearGradient
          id={id}
          gradientUnits="userSpaceOnUse"
          initial={{ x1: '0%', x2: '0%', y1: '0%', y2: '0%' }}
          animate={{ x1: g.x1, x2: g.x2, y1: ['0%', '0%'], y2: ['0%', '0%'] }}
          transition={{ delay, duration, ease: [0.16, 1, 0.3, 1], repeat: Infinity, repeatDelay: 0.4 }}
        >
          <stop stopColor={startColor} stopOpacity="0" />
          <stop stopColor={startColor} />
          <stop offset="32.5%" stopColor={stopColor} />
          <stop offset="100%" stopColor={stopColor} stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  )
}

/* ---------- Border beam ---------- */
export function BorderBeam({
  size = 120,
  duration = 9,
  from = '#dda13a',
  to = '#2b5541',
  width = 1.5,
  delay = 0,
}: {
  size?: number
  duration?: number
  from?: string
  to?: string
  width?: number
  delay?: number
}) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-[inherit] border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]"
      style={{ borderWidth: width, borderStyle: 'solid', '--duration': duration } as CSSProperties}
    >
      <div
        className="animate-border-beam absolute aspect-square"
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          offsetDistance: '0%',
          animationDelay: `${-delay}s`,
          background: `linear-gradient(to left, ${from}, ${to}, transparent)`,
        }}
      />
    </div>
  )
}

/* ---------- Shimmer button ---------- */
export function ShimmerButton({
  children,
  className,
  as = 'a',
  ...rest
}: ComponentPropsWithoutRef<'a'> & { as?: 'a' | 'button' } & ComponentPropsWithoutRef<'button'>) {
  const Tag = as as 'a'
  return (
    <Tag
      {...(rest as ComponentPropsWithoutRef<'a'>)}
      className={cn(
        'group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-pine px-6 py-3.5 text-[15px] font-medium text-paper',
        'shadow-[inset_0_1px_0_rgba(255,255,255,.18),0_10px_24px_-10px_rgba(29,58,43,.8)] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0',
        className,
      )}
    >
      <span aria-hidden className="absolute inset-0 overflow-hidden rounded-[inherit]">
        <span className="animate-shimmer absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-tallow-2/45 to-transparent" />
      </span>
      <span aria-hidden className="absolute inset-[1.5px] rounded-[inherit] border border-white/10" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </Tag>
  )
}

/* ---------- Spotlight card (Magic UI "MagicCard") ---------- */
export function SpotlightCard({
  children,
  className,
  color = 'rgba(221,161,58,.22)',
  ...rest
}: ComponentPropsWithoutRef<'div'> & { color?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={ref}
      {...rest}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect()
        ref.current!.style.setProperty('--mx', `${e.clientX - r.left}px`)
        ref.current!.style.setProperty('--my', `${e.clientY - r.top}px`)
      }}
      className={cn('group/spot relative', className)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{ background: `radial-gradient(260px circle at var(--mx) var(--my), ${color}, transparent 70%)` }}
      />
      {children}
    </div>
  )
}

/* ---------- Highlighter ---------- */
export function Highlight({ children, color = 'var(--color-tallow-2)', delay = 0.2 }: { children: ReactNode; color?: string; delay?: number }) {
  return (
    <motion.span
      className="relative whitespace-nowrap"
      style={{
        backgroundImage: `linear-gradient(100deg, transparent 0.5%, ${color} 2%, ${color} 97%, transparent 99%)`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: '0 82%',
        boxDecorationBreak: 'clone',
      }}
      initial={{ backgroundSize: '0% 42%' }}
      whileInView={{ backgroundSize: '100% 42%' }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.9, delay, ease: [0.65, 0, 0.35, 1] }}
    >
      {children}
    </motion.span>
  )
}

/* ---------- Section eyebrow ---------- */
export function Eyebrow({ n, children, light }: { n: string; children: ReactNode; light?: boolean }) {
  return (
    <p className={cn('num flex items-center gap-3 text-[12px] uppercase tracking-[0.16em]', light ? 'text-tallow-2' : 'text-pine-2')}>
      <span className={cn('rounded-sm border px-1.5 py-0.5', light ? 'border-tallow-2/40' : 'border-pine/25')}>{n}</span>
      {children}
    </p>
  )
}

/* ---------- Pen check mark ---------- */
export function Tick({ on, className, color = 'var(--color-pine-2)' }: { on: boolean; className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn('h-5 w-5', className)} fill="none">
      <motion.path
        d="M4 12.5 L9.5 18 L20 5.5"
        stroke={color}
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      />
    </svg>
  )
}
