import { ChevronDown } from 'lucide-react'
import { Reveal, SectionHeading } from '../../components/SectionLayout'
import { container, surfaceCard, sectionSpace } from '../../components/sectionStyles'
import { whyChooseUsContent as content } from '../../data/whyChooseUs'

export default function WhyChooseUsSection() {
  return (
    <section className="ambient-indigo" id="why-choose-us">
      <div className={`${container} ${sectionSpace}`}>
        <Reveal className="mb-11"><SectionHeading title="What problems" accent="do we solve?" description={content.intro} /></Reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          {content.problems.map((problem) => (
            <article className={`${surfaceCard} overflow-hidden p-5 sm:p-7`} key={problem.id}>
              <img alt="" className="aspect-[2.45] w-full rounded-xl border border-white/8 object-cover" loading="lazy" src={problem.imageSrc} />
              <h3 className="mt-6 text-xl font-medium tracking-tight">{problem.title}</h3>
              <p className="mt-2 text-sm leading-6 text-mythri-gray">{problem.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-16 grid gap-8 lg:mt-23 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal><SectionHeading title="How we" accent="solve it" description={content.solutionsIntro} align="left" /></Reveal>
          <div className="divide-y divide-white/13 border-y border-white/13">
            {content.solutions.map(({ id, title, description, icon: Icon }, index) => (
              <details className="group open:bg-white/4" key={id} name="service-solutions" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center gap-3 px-3 py-4 text-base font-semibold [&::-webkit-details-marker]:hidden sm:px-4">
                  <Icon aria-hidden="true" className="size-5 shrink-0 text-mythri-link" />
                  <span className="flex-1">{title}</span>
                  <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-mythri-gold transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                </summary>
                <p className="px-4 pb-5 text-sm leading-6 text-mythri-gray sm:pl-12">{description}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

