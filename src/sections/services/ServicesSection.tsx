import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Reveal, SectionHeading } from '../../components/SectionLayout'
import { container, surfaceCard, sectionSpace, textLink } from '../../components/sectionStyles'
import billArt from '../../assets/visual-bill-payments.jpg'
import educationArt from '../../assets/visual-education-payments.jpg'
import financeArt from '../../assets/visual-business-finance.jpg'
import localArt from '../../assets/visual-merchant-terminal.jpg'
import transferArt from '../../assets/visual-domestic-transfer.jpg'
import aadhaarArt from '../../assets/visual-aadhaar-banking.jpg'
import { serviceGroups } from '../../data/services'
import { serviceTopics, topicId } from '../../data/navigation'
import type { ServiceGroupKey } from '../../types/services'

const groups: ServiceGroupKey[] = ['primeCustomer', 'businesses']
const artwork: Record<string, string> = {
  'prime-utility-bills': billArt,
  'prime-education-fees': educationArt,
  'prime-loans': financeArt,
  'business-dmt': transferArt,
  'business-micro-atm': localArt,
  'business-aeps': aadhaarArt,
}

function linkedAudience(): ServiceGroupKey | undefined {
  const hash = window.location.hash
  if (hash.startsWith('#service-business-')) return 'businesses'
  if (hash.startsWith('#service-prime-')) return 'primeCustomer'
}

export default function ServicesSection() {
  const [active, setActive] = useState<ServiceGroupKey>(() => linkedAudience() ?? 'primeCustomer')
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    function switchAudience() {
      const group = linkedAudience()
      if (group) setActive(group)
    }

    window.addEventListener('hashchange', switchAudience)
    return () => window.removeEventListener('hashchange', switchAudience)
  }, [])

  useEffect(() => {
    if (linkedAudience() !== active) return
    const target = document.getElementById(window.location.hash.slice(1))
    const disclosure = target?.closest('details')
    if (disclosure) disclosure.open = true
    target?.scrollIntoView({ behavior: 'instant' })
  }, [active])

  return (
    <section id="services" className="ambient-navy">
      <div className={`${container} ${sectionSpace}`}>
        <Reveal className="mb-10 flex flex-col items-center gap-7 sm:mb-13">
          <SectionHeading title="Everyday services for" accent="digital finance" description="Explore payment, banking, travel, insurance, and finance categories for individuals and local businesses." />
          <div aria-label="Service audience" role="tablist" className="inline-flex rounded-full border border-white/12 bg-[#10131c] p-1">
            {groups.map((key, index) => (
              <button
                aria-controls={`services-${key}`}
                aria-selected={active === key}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:px-5 ${active === key ? 'bg-mythri-blue text-white' : 'text-mythri-gray hover:text-white'}`}
                id={`tab-${key}`}
                key={key}
                onClick={() => setActive(key)}
                onKeyDown={(event) => {
                  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
                  event.preventDefault()
                  const next = event.key === 'Home' ? 0 : event.key === 'End' ? groups.length - 1 : 1 - index
                  setActive(groups[next])
                  tabs.current[next]?.focus()
                }}
                ref={(node) => { tabs.current[index] = node }}
                role="tab"
                tabIndex={active === key ? 0 : -1}
                type="button"
              >
                {serviceGroups[key].label}
              </button>
            ))}
          </div>
        </Reveal>

        {groups.map((key) => {
          const cards = [...serviceGroups[key].services].sort((a, b) => Number(Boolean(artwork[b.id])) - Number(Boolean(artwork[a.id])))
          return (
            <div aria-labelledby={`tab-${key}`} hidden={active !== key} id={`services-${key}`} key={key} role="tabpanel" tabIndex={0}>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
                {cards.map(({ id, title, summary, icon: Icon }, index) => (
                  <details className={`${surfaceCard} group p-5 transition-colors hover:border-mythri-blue/65 target:border-mythri-gold/60 sm:p-6 ${index === 3 || index === 4 ? 'lg:col-span-3' : 'lg:col-span-2'}`} id={`service-${id}`} key={id}>
                    <summary className="cursor-pointer list-none rounded-lg [&::-webkit-details-marker]:hidden">
                      {artwork[id] ? (
                        <img alt="" className="mb-6 aspect-[1.75] w-full rounded-xl border border-white/9 object-cover" loading="lazy" src={artwork[id]} />
                      ) : (
                        <span className="mb-5 grid size-11 place-items-center rounded-full bg-mythri-blue/35 text-mythri-link"><Icon aria-hidden="true" className="size-5" /></span>
                      )}
                      <h3 className="text-[1.4rem] leading-tight font-medium sm:text-2xl">{title}</h3>
                      <p className="mt-2 mb-5 text-[0.95rem] leading-6 text-mythri-gray">{summary}</p>
                      <span className={`text-sm ${textLink}`}>Service details <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none" /></span>
                    </summary>
                    <ul className="mt-5 grid gap-2 border-t border-white/10 pt-4 text-sm text-mythri-gray">
                      {serviceTopics[id]?.map((topic) => (
                        <li className="rounded-lg bg-white/5 px-3 py-2 target:bg-mythri-blue/30 target:text-white" id={`service-${id}--${topicId(topic)}`} key={topic}>{topic}</li>
                      ))}
                    </ul>
                    <p className="mt-4 text-xs leading-5 text-mythri-gray">Service availability, fees, and enrollment details require confirmation.</p>
                  </details>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}



