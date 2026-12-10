import { ClipboardCheck, CreditCard, Store } from 'lucide-react'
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
      <figure className="lit-panel relative mx-auto grid max-w-[1090px] overflow-hidden rounded-[1.3rem] border border-white/10 md:grid-cols-[0.8fr_1.2fr]">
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
  return (
    <section className={`${container} ${sectionSpace}`} id="guide">
      <Reveal className="mb-10"><SectionHeading title="How to use" accent="digital services" /></Reveal>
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
    <section className={`${container} py-12 text-center sm:py-17`} id="partners">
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
        <p className="mx-auto mt-10 max-w-[48ch] text-pretty text-lg leading-7 text-mythri-gray">Customer testimonials are pending permission and verification.</p>
      </div>
    </section>
  )
}

export function ReachSection() {
  return (
    <section className={`${container} py-13 sm:py-19`} id="metrics">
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
        <Reveal className="mb-11"><SectionHeading title="Banking that fits into" accent="everyday life" description="Digital banking makes it possible to check an account, send money, or pay a bill through a digital channel or with help at a local service point." /></Reveal>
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
