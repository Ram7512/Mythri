import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, ClipboardCheck, CreditCard, Landmark, Store, WalletCards, Wifi } from 'lucide-react'
import { m, useReducedMotion } from 'framer-motion'
import appImage from '../../assets/visual-mobile-banking.jpg'
import merchantImage from '../../assets/visual-merchant-terminal.jpg'
import reachImage from '../../assets/reach-banking-banner.jpg'
import reachWideImage from '../../assets/reach-banking-wide.jpg'
import transferImage from '../../assets/visual-domestic-transfer.jpg'
import { ActionLink, Reveal, SectionHeading } from '../../components/SectionLayout'
import { container, surfaceCard, sectionSpace } from '../../components/sectionStyles'
import '../../css/GuideSection.css'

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

export function JourneySection() {
  return (
    <section className="ambient-indigo" id="journey">
      <div className={`${container} ${sectionSpace}`}>
        <Reveal className="mb-11"><SectionHeading title="Our journey toward" accent="local access" description="Neighborhood merchants and digital tools help make essential financial services easier to reach." /></Reveal>
        <ol className="grid gap-5 md:grid-cols-3">
          {milestones.map(([title, copy], index) => (
            <li className="group rounded-[1.3rem] border border-white/9 bg-[#121520]/80 p-6 sm:p-8" key={title}>
              <span className="mb-5 inline-flex rounded-full border border-[#364d86] bg-[#152344] px-4 py-1.5 text-sm font-semibold text-mythri-link">0{index + 1}</span>
              <h3 className="text-xl font-medium tracking-tight">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-mythri-gray">{copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function AppSection() {
  return (
    <section className={`${container} ${sectionSpace}`} id="app">
      <Reveal className="mb-11"><SectionHeading title="Explore a simpler" accent="digital experience" description="See how a single digital experience can organize bill payments, transfers, and other essentials for individuals and businesses." /></Reveal>
      <figure className="lit-panel relative mx-auto grid max-w-[1090px] overflow-hidden rounded-[1.3rem] border border-transparent md:grid-cols-[0.8fr_1.2fr]">
        <div className="self-center p-6 sm:p-9">
          <p className="text-sm font-medium text-mythri-link">Illustrative app concept</p>
          <h3 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">Everyday finance in one place</h3>
          <p className="mt-3 mb-6 text-sm leading-6 text-mythri-gray">Browse services by need and keep payment details and references together.</p>
          <ActionLink href="#guide">See how it works</ActionLink>
        </div>
        <img alt="Abstract banking interface with layered mobile screens" className="aspect-[16/10] h-full max-h-[400px] w-full object-cover" loading="lazy" src={appImage} />
      </figure>
    </section>
  )
}

export function GuideSection() {
  const viewport = useRef<HTMLDivElement>(null)
  const [centeredCard, setCenteredCard] = useState<number>()
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const frame = viewport.current
    if (!frame || reducedMotion) return

    const cards = Array.from(frame.querySelectorAll('li'))
    let timer: number | undefined
    let lastCentered: number | undefined

    function updateCenter() {
      if (!frame) return
      const bounds = frame.getBoundingClientRect()
      const center = bounds.left + bounds.width / 2
      let closest = 0
      let shortestDistance = Infinity

      cards.forEach((card, index) => {
        const cardBounds = card.getBoundingClientRect()
        const distance = Math.abs(cardBounds.left + cardBounds.width / 2 - center)
        if (distance < shortestDistance) {
          closest = index
          shortestDistance = distance
        }
      })

      if (closest !== lastCentered) {
        lastCentered = closest
        setCenteredCard(closest)
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer)
      if (entry.isIntersecting) {
        updateCenter()
        timer = window.setInterval(updateCenter, 50)
      }
    })
    observer.observe(frame)

    return () => {
      observer.disconnect()
      window.clearInterval(timer)
    }
  }, [reducedMotion])

  return (
    <section className={`${container} ${sectionSpace}`} id="guide">
      <Reveal className="mb-10"><SectionHeading title="How to use" accent="digital services" /></Reveal>
      <div className="overflow-hidden" ref={viewport}>
        <div className="flex w-max motion-safe:animate-[guide-card-loop_30s_linear_infinite] md:w-[200%] motion-reduce:w-full">
          {[false, true].map((duplicate) => (
            <ol
              aria-hidden={duplicate || undefined}
              className={`grid shrink-0 grid-cols-[repeat(3,min(76vw,19rem))] gap-4 pr-4 md:w-1/2 md:grid-cols-3 motion-reduce:w-full motion-reduce:grid-cols-1 motion-reduce:pr-0 motion-reduce:md:grid-cols-3 ${duplicate ? 'motion-reduce:hidden' : ''}`}
              key={String(duplicate)}
            >
              {guideSteps.map(({ title, body, icon: Icon }, index) => (
                <li className={`${surfaceCard} p-6 transition-colors duration-300 motion-reduce:transition-none sm:p-8 ${!reducedMotion && centeredCard === index + (duplicate ? guideSteps.length : 0) ? 'border-mythri-blue!' : 'border-mythri-gold/60!'}`} key={title}>
                  <span className="mb-5 grid size-12 place-items-center rounded-full bg-mythri-blue/45 text-mythri-link"><Icon aria-hidden="true" className="size-5" /></span>
                  <h3 className="text-xl font-medium tracking-tight">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-mythri-gray">{body}</p>
                </li>
              ))}
            </ol>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ReachSection() {
  return (
    <section className={`${container} py-13 sm:py-19`} id="metrics">
      <div className="relative isolate flex items-center overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#101624]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-20 w-[76%] overflow-hidden md:w-[64%]">
          <img alt="" className="absolute inset-0 size-full scale-125 object-cover object-right opacity-60 blur-2xl" loading="lazy" src={reachWideImage} />
          <picture>
            <source media="(min-width: 768px)" srcSet={reachWideImage} />
            <img alt="" className="absolute inset-y-0 right-0 h-full w-auto max-w-full object-contain object-right [mask-image:linear-gradient(to_right,transparent,#000_18%)]" loading="lazy" src={reachImage} />
          </picture>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,#101624_24%,#101624f2_40%,#101624a6_64%,#1016241a_100%)] md:bg-[linear-gradient(90deg,#101624_36%,#101624e8_43%,#10162470_57%,#10162400_79%)]" />
        <div className="w-[76%] py-7 pl-5 sm:w-[66%] sm:py-10 sm:pl-9 md:w-[52%] lg:pl-13">
          <SectionHeading title="Reach and" accent="impact" align="left" description="Merchant reach, transaction figures, and reporting periods are pending verification." />
        </div>
      </div>
    </section>
  )
}

function AssistedBankingVisual() {
  return (
    <div aria-hidden="true" className="group/art relative isolate h-56 overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#090f1e] sm:h-68">
      <img alt="" className="absolute inset-0 size-full object-cover object-[50%_56%] opacity-90 transition-transform duration-700 motion-safe:group-hover/art:scale-105 motion-reduce:transition-none" loading="lazy" src={merchantImage} />
      <div className="absolute inset-0 bg-linear-to-t from-[#080d19] via-transparent to-black/25" />
      <div className="absolute top-4 left-4 grid size-10 place-items-center rounded-xl border border-mythri-link/30 bg-[#0a1326]/90 text-mythri-link sm:top-5 sm:left-5">
        <Store className="size-5" />
      </div>
      <div className="absolute right-4 bottom-4 flex items-center gap-3 sm:right-6 sm:bottom-5">
        <div className="relative grid size-9 place-items-center text-mythri-link">
          <m.span
            className="absolute inset-0 rounded-full border border-mythri-link/55"
            variants={{ hidden: { opacity: 0, scale: 0.65 }, visible: { opacity: [0, 0.85, 0], scale: [0.65, 1, 1.65], transition: { duration: 1.05, delay: 0.45, repeat: 1 } } }}
          />
          <Wifi className="size-5 rotate-90" />
        </div>
        <m.div variants={{ hidden: { x: 25, y: 9, opacity: 0 }, visible: { x: 0, y: 0, opacity: 1, transition: { duration: 0.75, delay: 0.2, ease: 'easeOut' } } }}>
          <div className="flex h-15 w-24 -rotate-6 flex-col justify-between rounded-xl border border-mythri-link/45 bg-linear-to-br from-[#203f66] to-[#111a2e] p-2.5 text-mythri-link shadow-[0_8px_24px_#0009] transition-transform duration-500 motion-safe:group-hover/art:-translate-x-2 motion-safe:group-hover/art:-translate-y-1 motion-safe:group-hover/art:rotate-0 motion-reduce:transition-none sm:h-17 sm:w-28">
            <CreditCard className="size-4" />
            <span className="h-1 w-9 rounded-full bg-mythri-link/40" />
          </div>
        </m.div>
      </div>
    </div>
  )
}

function DigitalTransactionsVisual() {
  return (
    <div aria-hidden="true" className="group/art relative isolate grid h-56 items-center overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#090f1e] px-3 sm:h-68 sm:px-6">
      <img alt="" className="absolute inset-0 -z-20 size-full object-cover opacity-35" loading="lazy" src={transferImage} />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,#13274666,transparent_64%),linear-gradient(0deg,#080d19,transparent)]" />
      <div className="mx-auto flex w-full max-w-96 items-center justify-center">
        <div className="grid w-[34%] shrink-0 gap-3 rounded-xl border border-mythri-link/35 bg-[#101b30] p-2.5 shadow-[0_10px_30px_#0008] transition-transform duration-500 motion-safe:group-hover/art:-translate-y-1.5 motion-reduce:transition-none sm:p-3.5">
          <WalletCards className="size-5 text-mythri-link sm:size-6" />
          <div className="grid gap-1.5"><span className="h-1 w-3/4 rounded-full bg-mythri-link/45" /><span className="h-1 w-1/2 rounded-full bg-white/15" /></div>
        </div>
        <div className="relative h-px min-w-9 flex-1 bg-linear-to-r from-mythri-link/60 to-mythri-gold/60">
          <ArrowRight className="absolute left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#12223d] text-mythri-link" />
          <m.span
            className="absolute top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-mythri-gold shadow-[0_0_14px_#f0aa2f] motion-reduce:hidden"
            variants={{ hidden: { left: '0%', opacity: 0 }, visible: { left: ['0%', '100%'], opacity: [0, 1, 1, 0], transition: { duration: 1.2, delay: 0.4, ease: 'easeInOut' } } }}
          />
        </div>
        <div className="relative grid w-[34%] shrink-0 gap-3 rounded-xl border border-mythri-gold/35 bg-[#151d2b] p-2.5 shadow-[0_10px_30px_#0008] transition-transform duration-500 motion-safe:group-hover/art:translate-y-1.5 motion-reduce:transition-none sm:p-3.5">
          <Landmark className="size-5 text-mythri-gold sm:size-6" />
          <div className="grid gap-1.5"><span className="h-1 w-2/3 rounded-full bg-mythri-gold/45" /><span className="h-1 w-1/2 rounded-full bg-white/15" /></div>
          <m.span
            className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full border border-mythri-gold/60 bg-[#232016] text-mythri-gold transition-shadow group-hover/art:shadow-[0_0_16px_#f0aa2f50]"
            variants={{ hidden: { opacity: 0, scale: 0.7 }, visible: { opacity: 1, scale: [0.7, 1.1, 1], transition: { duration: 0.3, delay: 1.45 } } }}
          >
            <Check className="size-3.5" />
          </m.span>
        </div>
      </div>
    </div>
  )
}

const bankingCards = [
  {
    title: 'Assisted banking',
    description: 'Explore how a local service point can help with a banking or payment task.',
    Visual: AssistedBankingVisual,
  },
  {
    title: 'Digital transactions',
    description: 'Get familiar with payments, transfers, and checking transaction references.',
    Visual: DigitalTransactionsVisual,
  },
]

export function AboutSection() {
  const reducedMotion = useReducedMotion()
  const [selectedCard, setSelectedCard] = useState<string>()

  return (
    <section id="about">
      <div className={`${container} ${sectionSpace}`}>
        <Reveal className="mb-9 sm:mb-12"><SectionHeading title="Banking that fits into" accent="everyday life" description="Digital banking makes it possible to check an account, send money, or pay a bill through a digital channel or with help at a local service point." /></Reveal>
        <div className="mx-auto grid max-w-[1080px] gap-5 md:grid-cols-2 md:gap-7">
          {bankingCards.map(({ title, description, Visual }, index) => (
            <m.div
              className="min-w-0"
              initial={reducedMotion ? false : 'hidden'}
              key={title}
              variants={{
                hidden: { opacity: 0.35, y: 22 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.58, delay: index * 0.12, ease: 'easeOut', delayChildren: index * 0.12 } },
              }}
              viewport={{ once: true, amount: 0.25 }}
              whileInView={reducedMotion ? undefined : 'visible'}
            >
              <article
                aria-pressed={selectedCard === title}
                className={`h-full cursor-pointer rounded-[1.65rem] border bg-linear-to-br from-[#151e30] via-[#101624] to-[#0b0e16] p-3 shadow-[0_16px_40px_-24px_#000] transition-[border-color,box-shadow,translate] duration-300 hover:shadow-[0_24px_48px_-24px_#005eb975] motion-safe:hover:-translate-y-1 motion-reduce:transition-none sm:p-4 ${selectedCard === title ? 'border-mythri-gold/60' : 'border-white/10'}`}
                onClick={() => setSelectedCard(title)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setSelectedCard(title)
                  }
                }}
                role="button"
                tabIndex={0}
              >
                <Visual />
                <div className="px-3 pt-5 pb-4 sm:px-5 sm:pt-6 sm:pb-5">
                  <h3 className="text-2xl leading-tight font-medium tracking-tight sm:text-[1.7rem]">{title}</h3>
                  <p className="mt-2 max-w-[43ch] text-sm leading-6 text-mythri-gray sm:text-base sm:leading-7">{description}</p>
                </div>
              </article>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  )
}


