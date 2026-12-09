import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import '../../css/WhyChooseUs.css'
import { whyChooseUsContent } from '../../data/whyChooseUs'

const cardOffsets = [
  { x: -34, y: 0 },
  { x: 0, y: 28 },
  { x: 34, y: 0 },
  { x: 0, y: -28 },
]

function WhyChooseUsSection() {
  const [expandedSolution, setExpandedSolution] = useState('merchant-tech')
  const reducedMotion = Boolean(useReducedMotion())

  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="why-choose-section relative"
      id="why-choose-us"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <header className="why-choose-header mx-auto max-w-[760px] text-center">
          <motion.h2
            className="text-4xl leading-tight font-bold tracking-[-0.045em] text-mythri-deep sm:text-5xl"
            id="why-choose-us-heading"
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5 }}
          >
            Why Choose Us
          </motion.h2>
          <p className="mt-5 text-base leading-7 text-mythri-gray sm:text-lg">
            {whyChooseUsContent.intro}
          </p>
        </header>

        <div className="mt-14 sm:mt-16">
          <h3 className="mb-6 text-2xl font-bold tracking-tight text-mythri-deep sm:text-3xl">
            {whyChooseUsContent.problemsHeading}
          </h3>
          <div className="why-problem-stack">
            {whyChooseUsContent.problems.map((problem, index) => {
              const offset = cardOffsets[index % cardOffsets.length]

              return (
                <motion.article
                  className={`why-problem-card ${index % 2 ? 'is-reversed' : ''}`}
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, ...offset, scale: 0.98 }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.45,
                    delay: reducedMotion ? 0 : index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ zIndex: index + 1 }}
                  key={problem.id}
                >
                  <div className="why-problem-copy">
                    <span className="why-problem-index">
                      {String(index + 1).padStart(2, '0')} / 04
                    </span>
                    <h4>{problem.title}</h4>
                    <p>{problem.description}</p>
                  </div>
                  <div className="why-problem-visual">
                    <img
                      alt={problem.imageAlt}
                      loading="lazy"
                      src={problem.imageSrc}
                    />
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>

        <div className="why-solutions-layout mt-16 grid gap-9 lg:mt-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="why-solutions-intro lg:sticky lg:top-28 lg:self-start">
            <p className="why-choose-eyebrow mb-4 text-xs font-bold tracking-[0.16em]">
              WHY CHOOSE US
            </p>
            <h3 className="text-3xl leading-tight font-bold tracking-[-0.035em] text-mythri-deep sm:text-4xl">
              {whyChooseUsContent.solutionsHeading}
            </h3>
            <p className="mt-5 max-w-[480px] text-base leading-7 text-mythri-gray sm:text-lg">
              {whyChooseUsContent.solutionsIntro}
            </p>
          </div>

          <div
            aria-label={whyChooseUsContent.solutionsHeading}
            className="why-solution-list"
          >
            {whyChooseUsContent.solutions.map((solution, index) => {
              const SolutionIcon = solution.icon
              const expanded = expandedSolution === solution.id
              const panelId = `solution-panel-${solution.id}`
              const buttonId = `solution-button-${solution.id}`

              return (
                <article
                  className={`why-solution-item ${expanded ? 'is-expanded' : ''}`}
                  key={solution.id}
                >
                  <h4>
                    <button
                      aria-controls={panelId}
                      aria-expanded={expanded}
                      className="why-solution-trigger"
                      id={buttonId}
                      onClick={() =>
                        setExpandedSolution(expanded ? '' : solution.id)
                      }
                      type="button"
                    >
                      <span className="why-solution-icon grid size-11 shrink-0 place-items-center rounded-xl">
                        <SolutionIcon
                          aria-hidden="true"
                          className="size-5"
                          strokeWidth={1.8}
                        />
                      </span>
                      <span className="flex-1 text-left">
                        <span className="why-solution-index">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="why-solution-title">
                          {solution.title}
                        </span>
                      </span>
                      <motion.span
                        animate={{ rotate: expanded ? 180 : 0 }}
                        transition={{ duration: 0.22 }}
                      >
                        <ChevronDown
                          aria-hidden="true"
                          className="size-5"
                        />
                      </motion.span>
                    </button>
                  </h4>
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div
                        animate={{ height: 'auto', opacity: 1 }}
                        className="why-solution-panel"
                        exit={{ height: 0, opacity: 0 }}
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        role="region"
                        aria-labelledby={buttonId}
                        transition={{
                          duration: reducedMotion ? 0 : 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <p>{solution.description}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUsSection
