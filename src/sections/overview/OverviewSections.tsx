import { ClipboardCheck, CreditCard, Store } from 'lucide-react'
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import { useRef } from 'react'
import appImage from '../../assets/visual-mobile-banking.jpg'
import merchantImage from '../../assets/visual-merchant-terminal.jpg'
import transferImage from '../../assets/visual-domestic-transfer.jpg'
import { ActionLink, Reveal, SectionHeading } from '../../components/SectionLayout'
import { container, surfaceCard, sectionSpace } from '../../components/sectionStyles'

const milestones = [
  ['Local access', 'Neighborhood service points can reduce the distance people need to travel for everyday financial tasks.'],
  ['Assisted banking', 'Merchant-operated devices can help customers access supported cash and account services.'],
  ['Everyday services', 'Digital channels can bring payments, travel, insurance, and finance into one place.'],
]

const guideSteps = [
  { title: 'Find a service', body: 'Browse the categories for individuals or businesses and check which option fits your needs.', icon: Store },
  { title: 'Review the details', body: 'Confirm the provider, information required, fees, and any limits before going ahead.', icon: CreditCard },
  { title: 'Keep the reference', body: 'Save the receipt or reference and use it to check the status or follow up with the provider.', icon: ClipboardCheck },
]

function JourneyCard({ title, copy, index, progress }: {
  title: string
  copy: string
  index: number
  progress: MotionValue<number>
}) {
  const reducedMotion = useReducedMotion()
  const relativePosition = (value: number) => ((index - value * 2 + 4.5) % 3) - 1.5
  const distance = useTransform(progress, (value) => Math.abs(relativePosition(value)))
  const activeAmount = useTransform(distance, (value) => Math.max(0, 1 - value))
  const x = useTransform(progress, (value) => `${relativePosition(value) * 76}%`)
  const y = useTransform(activeAmount, (value) => (1 - value) * 16)
  const scale = useTransform(activeAmount, (value) => 0.9 + value * 0.18)
  const opacity = useTransform(distance, (value) => {
    const sideVisibility = Math.max(0, Math.min(1, (1.5 - value) / 0.5))
    const active = Math.max(0, 1 - value)
    return sideVisibility * (0.28 + active * 0.72)
  })
  const contentOpacity = useTransform(progress, (value) => Number(Math.round(value * 2) === index))
  const borderColor = useTransform(progress, (value) =>
    Math.round(value * 2) % 3 === index ? '#f0aa2f' : '#75bfff66',
  )
  const zIndex = useTransform(distance, (value) => Math.round(10 - value))

  return (
    <m.li
      aria-label={`Journey milestone ${index + 1}: ${title}`}
      className="journey-card-motion absolute left-1/2 top-1/2 h-[270px] w-[min(90vw,420px)] -translate-x-1/2 -translate-y-1/2 sm:h-[250px]"
      style={{
        x,
        y: reducedMotion ? 0 : y,
        scale: reducedMotion ? 1 : scale,
        opacity,
        zIndex,
      }}
    >
      <m.div className="journey-atm-card h-full w-full overflow-hidden rounded-[1.4rem] border-2 border-[#75bfff66] p-5 text-left shadow-[0_24px_70px_#0009] sm:p-6" style={{ borderColor }}>
        <m.div className="flex h-full flex-col" style={{ opacity: contentOpacity }}>
          <div className="flex items-start justify-between gap-3">
            <span aria-hidden="true" className="journey-card-chip"><span /></span>
            <span className="text-right text-[0.6rem] font-semibold tracking-[0.18em] text-white/55">MYTHRI<br />DIGITAL ACCESS</span>
          </div>
          <div className="mt-4">
            <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-mythri-link">0{index + 1} / OUR JOURNEY</p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">{title}</h3>
            <p className="mt-2 text-sm leading-5 text-white/70">{copy}</p>
          </div>
          <div className="mt-auto flex items-center justify-between pt-3">
            <span className="text-[0.6rem] font-medium tracking-[0.2em] text-white/45">MYTHRI • ACCESS FOR ALL</span>
            <span aria-hidden="true" className="flex -space-x-2">
              <span className="size-5 rounded-full bg-mythri-gold/90" />
              <span className="size-5 rounded-full border border-white/35 bg-mythri-blue/90" />
            </span>
          </div>
        </m.div>
      </m.div>
    </m.li>
  )
}

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section className="ambient-indigo journey-story min-h-[300svh]" id="journey" ref={sectionRef}>
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div className={`${container} journey-sticky-content w-full py-8`}>
          <Reveal className="journey-section-heading mb-6 sm:mb-8"><SectionHeading title="Our journey toward" accent="local access" description="Neighborhood merchants and digital tools help make essential financial services easier to reach." /></Reveal>
          <ol aria-label="Our journey milestones" className="journey-card-stage relative mx-auto h-[270px] max-w-[1080px] list-none sm:h-[300px]">
            {milestones.map(([title, copy], index) => (
              <JourneyCard copy={copy} index={index} key={title} progress={scrollYProgress} title={title} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function AppSection() {
  const reducedMotion = useReducedMotion()

  return (
    <section className={`${container} ${sectionSpace}`} id="app">
      <Reveal className="mb-8"><SectionHeading title="Explore a simpler" accent="digital experience" description="See how a single digital experience can organize bill payments, transfers, and other essentials for individuals and businesses." /></Reveal>
      <m.figure
        className="lit-panel relative mx-auto grid max-w-[1090px] overflow-hidden rounded-[1.3rem] border border-[#f0aa2f70] md:grid-cols-[0.8fr_1.2fr]"
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.3 }}
        whileHover={reducedMotion ? undefined : { y: -4, borderColor: '#f0aa2f' }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <div className="self-center p-6 sm:p-9">
          <p className="text-sm font-medium text-mythri-link">Illustrative app concept</p>
          <h3 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">Everyday finance in one place</h3>
          <p className="mt-3 mb-6 text-sm leading-6 text-mythri-gray">Browse services by need and keep payment details and references together.</p>
          <ActionLink href="#guide">See how it works</ActionLink>
        </div>
        <img alt="Abstract banking interface with layered mobile screens" className="aspect-[16/10] h-full max-h-[400px] w-full object-cover" loading="lazy" src={appImage} />
      </m.figure>
    </section>
  )
}

export function GuideSection() {
  return (
    <section className={`${container} ${sectionSpace}`} id="guide">
      <Reveal className="mb-8"><SectionHeading title="How to use" accent="digital services" /></Reveal>
      <ol className="grid gap-4 md:grid-cols-3">
        {guideSteps.map(({ title, body, icon: Icon }) => (
          <li className={`${surfaceCard} p-6 sm:p-8`} key={title}>
            <span className="mb-5 grid size-12 place-items-center rounded-full bg-mythri-blue/45 text-mythri-link"><Icon aria-hidden="true" className="size-5" /></span>
            <h3 className="text-xl font-medium tracking-tight">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-mythri-gray">{body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function PartnersSection() {
  return (
    <section className={`${container} py-10 text-center sm:py-12`} id="partners">
      <h2 className="mx-auto flex max-w-lg items-center justify-center gap-4 text-base font-medium before:h-px before:flex-1 before:bg-white/18 after:h-px after:flex-1 after:bg-white/18">Our partners</h2>
      <p className="mt-5 text-sm text-mythri-gray">Partner names and logos are pending confirmation.</p>
    </section>
  )
}

export function CustomerVoicesSection() {
  return (
    <section className="ambient-indigo" id="testimonials">
      <div className={`${container} ${sectionSpace} text-center`}>
        <Reveal><SectionHeading title="Voices from the" accent="communities we serve" /></Reveal>
        <p className="mx-auto mt-6 max-w-[48ch] text-pretty text-lg leading-7 text-mythri-gray">Customer testimonials are pending permission and verification.</p>
      </div>
    </section>
  )
}

export function ReachSection() {
  return (
    <section className={`${container} py-10 sm:py-12`} id="metrics">
      <div className="lit-panel rounded-[1.3rem] border border-white/9 p-7 sm:p-10">
        <SectionHeading title="Reach and" accent="impact" align="left" description="Merchant reach, transaction figures, and reporting periods are pending verification." />
      </div>
    </section>
  )
}

export function AboutSection() {
  return (
    <section id="about">
      <div className={`${container} ${sectionSpace}`}>
        <Reveal className="mb-8"><SectionHeading title="Banking that fits into" accent="everyday life" description="Digital banking makes it possible to check an account, send money, or pay a bill through a digital channel or with help at a local service point." /></Reveal>
        <div className="mx-auto grid max-w-[1080px] gap-5 md:grid-cols-2">
          <div className={`${surfaceCard} overflow-hidden`}>
            <img alt="" className="aspect-[2.2] w-full object-cover" loading="lazy" src={merchantImage} />
            <div className="p-6"><h3 className="text-xl font-medium">Assisted banking</h3><p className="mt-2 text-sm leading-6 text-mythri-gray">Explore how a local service point can help with a banking or payment task.</p></div>
          </div>
          <div className={`${surfaceCard} overflow-hidden`}>
            <img alt="" className="aspect-[2.2] w-full object-cover" loading="lazy" src={transferImage} />
            <div className="p-6"><h3 className="text-xl font-medium">Digital transactions</h3><p className="mt-2 text-sm leading-6 text-mythri-gray">Get familiar with payments, transfers, and checking transaction references.</p></div>
          </div>
        </div>
      </div>
    </section>
  )
}
