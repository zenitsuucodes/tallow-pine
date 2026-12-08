import Lenis from 'lenis'
import { lazy, Suspense, useEffect } from 'react'

const Shoebox = lazy(() => import('./components/Shoebox'))
import Header from './components/Header'
import Hero from './components/Hero'
import Services, { FormsStrip } from './components/Services'
import Flow from './components/Flow'
import Resources from './components/Resources'
import Booking from './components/Booking'
import { Faq, Fees, Footer } from './components/Rest'

export default function App() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -80 } })
    let raf = 0
    const loop = (t: number) => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FormsStrip />
        <Services />
        <Flow />
        <Suspense fallback={<section id="shoebox" className="h-[330vh] bg-[#e6dcc0]" />}>
          <Shoebox />
        </Suspense>
        <Fees />
        <Resources />
        <Booking />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
