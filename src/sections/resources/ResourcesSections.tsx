import { ChevronDown, Minus, Plus } from 'lucide-react'
import { ActionLink, Reveal, SectionHeading } from '../../components/SectionLayout'
import { container, surfaceCard, sectionSpace, textLink } from '../../components/sectionStyles'
import { articles, faqs } from '../../data/resources'

function ArticleGrid() {
  return (
    <div className="grid items-start gap-5 sm:grid-cols-2">
      {articles.map((article) => {
        const cover = (
          <>
            <img alt="" className="aspect-[16/9] w-full object-cover" loading="lazy" src={article.image} />
            <div className="p-6 sm:p-7">
              <p className="text-xs font-semibold text-mythri-link">{article.category}</p>
              <h3 className="mt-2 text-xl leading-tight font-semibold tracking-tight">{article.title}</h3>
              <p className="my-3 text-sm leading-6 text-mythri-gray">{article.summary}</p>
              <span className={`text-sm ${textLink}`}>
                Read article
                <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" />
              </span>
            </div>
          </>
        )
        const cardClass = `${surfaceCard} group overflow-hidden transition-colors hover:border-mythri-blue/35`

        return (
          <details className={cardClass} id={`article-${article.id}`} key={article.id} name="home-articles">
            <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">{cover}</summary>
            <div className="space-y-5 border-t border-white/10 px-6 py-5 sm:px-7">
              {article.sections.map(([heading, copy]) => (
                <div key={heading}>
                  <h4 className="font-semibold">{heading}</h4>
                  <p className="mt-1 text-sm leading-6 text-mythri-gray">{copy}</p>
                </div>
              ))}
            </div>
          </details>
        )
      })}
    </div>
  )
}

export function BlogSection() {
  return (
    <section className={`${container} ${sectionSpace}`} id="blog">
      <Reveal className="mb-11">
        <SectionHeading title="Practical guides to" accent="digital finance" description="Explore practical reads on payments, banking, and business finance." />
      </Reveal>
      <ArticleGrid />
    </section>
  )
}

export function FAQSection() {
  return (
    <section id="faq">
      <div className={`${container} ${sectionSpace} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-18`}>
        <Reveal><SectionHeading title="Frequently asked" accent="questions" description="Answers about everyday payments, assisted banking, and merchant services." align="left" /><div className="mt-7"><ActionLink href="/#contact">Get help</ActionLink></div></Reveal>
        <div className="divide-y divide-white/14 border-y border-white/14">
          {faqs.map(([question, answer]) => (
            <details className="group open:bg-white/4" key={question} name="help-faq">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {question}<Plus aria-hidden="true" className="size-5 shrink-0 text-mythri-link group-open:hidden" /><Minus aria-hidden="true" className="hidden size-5 shrink-0 text-mythri-gold group-open:block" />
              </summary>
              <p className="px-5 pb-5 text-sm leading-6 text-mythri-gray">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}




