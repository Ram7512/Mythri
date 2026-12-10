import { ArrowUpRight } from 'lucide-react'
import logo from '../assets/logo.png'
import { container } from './sectionStyles'

const footerGroups = [
  { title: 'Explore', links: [['Services', '/#services'], ['About Mythri', '/#about'], ['Blog', '/#blog'], ['Contact', '/#contact']] },
  { title: 'Company', links: [['Company information', '/#company'], ['Investor relations', '/#investors'], ['Corporate governance', '/#governance'], ['Careers', '/#company-careers']] },
  { title: 'Help centre', links: [['FAQs', '/#faq'], ['Privacy policy', '/#policies-privacy'], ['Refund policy', '/#policies-refunds'], ['Terms and conditions', '/#policies-terms'], ['Disclaimer', '/#policies-disclaimer']] },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-black text-white">
      <div className={`${container} grid gap-10 pt-19 pb-13 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]`}>
        <div>
          <a className="inline-flex rounded-lg bg-[#f6f7fb] px-3 py-2" href="/#home"><img alt="Mythri DigiTech Solutions Private Limited" className="h-auto w-22" height={585} src={logo} width={859} /></a>
          <p className="mt-4 max-w-[30ch] text-sm leading-6 text-white/65">Explore everyday digital banking and payment services.</p>
          <div className="mt-7" id="newsletter">
            <h2 className="text-sm font-semibold">Newsletter</h2>
            <p className="mt-2 text-sm leading-6 text-mythri-gray">Email subscriptions are currently unavailable.</p>
            <a className="mt-3 inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-2 text-xs hover:border-mythri-gold" href="/#blog">Read the blog <ArrowUpRight aria-hidden="true" className="size-3" /></a>
          </div>
        </div>
        {footerGroups.map(({ title, links }) => (
          <nav aria-label={title} key={title}>
            <h2 className="mb-5 text-xs font-semibold tracking-wider text-white uppercase">{title}</h2>
            <ul className="space-y-3">
              {links.map(([label, href]) => <li key={href}><a className="text-sm text-white/65 transition-colors hover:text-mythri-gold" href={href}>{label}</a></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className={container}>
        <div className="flex flex-wrap justify-between gap-4 border-t border-white/15 py-6 text-sm text-white/65">
          <p>© {new Date().getFullYear()} Mythri DigiTech Solutions Private Limited</p>
          <a className="inline-flex items-center gap-1 hover:text-mythri-gold" href="/#home">Back to top <ArrowUpRight aria-hidden="true" className="size-4" /></a>
        </div>
      </div>
    </footer>
  )
}


