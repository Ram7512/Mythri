import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import '../../css/Services.css'
import { serviceGroups } from '../../data/services'
import type { ServiceGroupKey } from '../../types/services'

const groupKeys: ServiceGroupKey[] = ['primeCustomer', 'businesses']

function ServicesSection() {
  const [activeGroup, setActiveGroup] =
    useState<ServiceGroupKey>('primeCustomer')
  const reducedMotion = Boolean(useReducedMotion())
  const group = serviceGroups[activeGroup]

  const renderCards = (duplicate = false) => (
    <div
      aria-hidden={duplicate || undefined}
      className="service-marquee-group"
      key={`${activeGroup}-${duplicate ? 'duplicate' : 'primary'}`}
    >
      {group.services.map((service, index) => {
        const ServiceIcon = service.icon
        const entryDirection = index % 4
        const entryOffset =
          entryDirection === 0
            ? { x: -40, y: 0 }
            : entryDirection === 1
              ? { x: 40, y: 0 }
              : entryDirection === 2
                ? { x: 0, y: 32 }
                : { x: 0, y: -32 }

        return (
          <motion.article
            className="service-card group relative flex h-full min-h-[340px] w-[280px] shrink-0 flex-col overflow-hidden rounded-[24px] border p-5 sm:min-h-[360px] sm:w-[300px] sm:p-6"
            initial={
              reducedMotion
                ? false
                : { opacity: 0, ...entryOffset, scale: 0.98 }
            }
            whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.18 }}
            whileHover={
              reducedMotion
                ? undefined
                : {
                    y: -5,
                    scale: 1.01,
                    transition: { duration: 0.2, delay: 0 },
                  }
            }
            whileTap={reducedMotion ? undefined : { scale: 0.985 }}
            transition={{
              duration: reducedMotion ? 0 : 0.42,
              delay: reducedMotion ? 0 : Math.min(index * 0.055, 0.33),
              ease: [0.22, 1, 0.36, 1],
            }}
            key={service.id}
          >
            <div className="mb-7 flex items-center justify-between">
              <span className="service-icon-wrap grid size-[58px] place-items-center rounded-[18px]">
                <ServiceIcon
                  aria-hidden="true"
                  className="size-[25px]"
                  strokeWidth={1.75}
                />
              </span>
              <span className="service-card-index text-xs font-semibold tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="max-w-[270px] text-2xl leading-snug font-bold tracking-[-0.025em] text-mythri-deep">
              {service.title}
            </h3>
            <p className="mt-4 text-base leading-7 text-mythri-gray">
              {service.summary}
            </p>
            <span
              aria-hidden="true"
              className="service-card-line mt-auto block h-[3px] w-10 rounded-full pt-5 transition-all duration-300 group-hover:w-16"
            />
          </motion.article>
        )
      })}
    </div>
  )

  return (
    <section
      aria-labelledby="services-heading"
      className="services-section relative isolate overflow-hidden"
      id="services"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mb-9 flex flex-col gap-7 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[680px]">
            <motion.p
              className="services-eyebrow mb-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em]"
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.45 }}
            >
              <span className="size-2 rounded-full bg-mythri-gold" />
              SERVICES FOR EVERYDAY NEEDS
            </motion.p>
            <motion.h2
              className="text-4xl leading-tight font-bold tracking-[-0.045em] text-mythri-deep sm:text-5xl"
              id="services-heading"
              initial={reducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.55, delay: reducedMotion ? 0 : 0.08 }}
            >
              Our Services
            </motion.h2>
            <motion.p
              className="mt-4 max-w-[620px] text-base leading-7 text-mythri-gray sm:text-lg"
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.55, delay: reducedMotion ? 0 : 0.16 }}
            >
              Explore digital services for individuals and local businesses,
              from everyday payments to travel, finance, and more.
            </motion.p>
          </div>

          <div
            aria-label="Choose a service audience"
            className="services-tabs inline-flex w-fit rounded-2xl p-1.5"
            role="tablist"
          >
            {groupKeys.map((key) => (
              <button
                aria-controls={`service-panel-${key}`}
                aria-selected={activeGroup === key}
                className={`services-tab rounded-xl px-4 py-3 text-sm font-bold transition sm:px-5 ${
                  activeGroup === key ? 'is-selected' : ''
                }`}
                id={`service-tab-${key}`}
                key={key}
                onClick={() => setActiveGroup(key)}
                role="tab"
                type="button"
              >
                {activeGroup === key && (
                  <motion.span
                    className="service-tab-indicator"
                    layoutId="service-tab-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">
                  {serviceGroups[key].label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div
          aria-labelledby={`service-tab-${activeGroup}`}
          className="services-panel"
          id={`service-panel-${activeGroup}`}
          role="tabpanel"
          tabIndex={0}
        >
          <div
            aria-label={`${group.label} services scrolling automatically`}
            className={`services-marquee ${reducedMotion ? 'is-static' : ''}`}
            role="region"
            tabIndex={0}
          >
            <div className="services-marquee-track" aria-live="off">
              {renderCards()}
              {renderCards(true)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
