import type { NavigationItem } from '../types/navigation'

const serviceLink = (id: string, label: string): NavigationItem => ({
  id,
  label,
  href: '#services',
})

const menu = (
  id: string,
  label: string,
  children: NavigationItem[],
): NavigationItem => ({ id, label, children })

export const navigationItems: NavigationItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  menu('prime-customer', 'Prime Customer', [
    serviceLink('prime-utility-bill-payments', 'Utility Bill Payments'),
    serviceLink('prime-education-fee-payment', 'Education Fee Payment'),
    menu('prime-travel-services', 'Travel Services', [
      serviceLink('prime-flight-booking', 'Flight Booking'),
      serviceLink('prime-bus-ticket', 'Bus Ticket'),
      serviceLink('prime-hotel-booking', 'Hotel Booking'),
      serviceLink('prime-travel-package', 'Travel Package'),
    ]),
    menu('prime-loans', 'Loans', [
      serviceLink('prime-business-loan', 'Business Loan'),
      serviceLink('prime-personal-loan', 'Personal Loan'),
      serviceLink('prime-gold-loan', 'Gold Loan'),
    ]),
    menu('prime-insurance-services', 'Insurance Services', [
      serviceLink('prime-life-insurance', 'Life Insurance'),
      serviceLink('prime-health-insurance', 'Health Insurance'),
      serviceLink('prime-travel-insurance', 'Travel Insurance'),
      serviceLink('prime-general-insurance', 'General Insurance'),
    ]),
    menu('prime-wealth-services', 'Wealth Services', [
      serviceLink('prime-equity', 'Equity'),
      serviceLink('prime-derivatives', 'Derivatives'),
      serviceLink('prime-mutual-funds', 'Mutual Funds'),
      serviceLink('prime-etfs', 'Exchange Traded Funds (ETFs)'),
      serviceLink('prime-sips', 'Systematic Investment Plans (SIP)'),
      serviceLink('prime-tax-saving', 'Tax Saving'),
      serviceLink('prime-commodities', 'Commodities'),
    ]),
    serviceLink('prime-fastag', 'FASTag'),
    serviceLink('prime-municipal-tax', 'Municipal Tax'),
  ]),
  menu('businesses', 'Businesses', [
    serviceLink('business-dmt', 'Domestic Money Transfer (DMT)'),
    menu('business-micro-atm', 'Micro ATM (mATM)', [
      serviceLink('business-matm-cash-withdrawal', 'Cash Withdrawal'),
      serviceLink('business-matm-balance-enquiry', 'Balance Enquiry'),
    ]),
    menu(
      'business-aeps',
      'Aadhaar Enabled Payment System (AePS)',
      [
        serviceLink('business-aeps-cash-deposits', 'Cash Deposits'),
        serviceLink('business-aeps-balance-enquiry', 'Balance Enquiry'),
        serviceLink('business-aeps-aadhaar-banking', 'Aadhaar Banking'),
        serviceLink('business-aeps-mini-statement', 'Mini Statement'),
      ],
    ),
    menu('business-travel-services', 'Travel Services', [
      serviceLink('business-flight-booking', 'Flight Booking'),
      serviceLink('business-bus-ticket', 'Bus Ticket'),
      serviceLink('business-hotel-booking', 'Hotel Booking'),
      serviceLink('business-travel-package', 'Travel Package'),
    ]),
    menu('business-insurance-services', 'Insurance Services', [
      serviceLink('business-life-insurance', 'Life Insurance'),
      serviceLink('business-health-insurance', 'Health Insurance'),
      serviceLink('business-travel-insurance', 'Travel Insurance'),
      serviceLink('business-general-insurance', 'General Insurance'),
    ]),
    menu('business-utility-bill-payments', 'Utility Bill Payments', [
      serviceLink('business-bbps', 'Bharat Bill Payment System (BBPS)'),
      serviceLink('business-recharge', 'Recharge'),
    ]),
    serviceLink('business-credit-card-bill-payment', 'Credit Card Bill Payment'),
    serviceLink('business-pan-card-services', 'PAN Card Services'),
  ]),
  { id: 'travel-package', label: 'Travel Package', href: '#services' },
  menu('loans', 'Loans', [
    serviceLink('business-loan', 'Business Loan'),
    serviceLink('personal-loan', 'Personal Loan'),
    serviceLink('gold-loan', 'Gold Loan'),
  ]),
  menu('company', 'Company', [
    { id: 'about-us', label: 'About Us', href: '#about' },
    { id: 'our-team', label: 'Our Team', href: '#about' },
    { id: 'awards', label: 'Awards', href: '#about' },
    { id: 'news-and-media', label: 'News & Media', href: '#about' },
  ]),
  menu('investor-relations', 'Investor Relations', [
    menu('management', 'Management', [
      { id: 'details-of-board', label: 'Details of Board', href: '#about' },
      { id: 'kmp-smp', label: 'KMP & SMP', href: '#about' },
      { id: 'committees', label: 'Committees', href: '#about' },
    ]),
    { id: 'promoters-message', label: 'Promoters Message', href: '#about' },
    {
      id: 'shareholding-information',
      label: 'Shareholding Information',
      href: '#about',
    },
    { id: 'financial-results', label: 'Financial Results', href: '#about' },
    { id: 'corporate-policies', label: 'Corporate Policies', href: '#about' },
    { id: 'annual-report', label: 'Annual Report', href: '#about' },
    { id: 'ipo', label: 'IPO', href: '#about' },
    { id: 'investor-grievances', label: 'Investor Grievances', href: '#about' },
    { id: 'group-company', label: 'Group Company', href: '#about' },
    { id: 'subsidiary-company', label: 'Subsidiary Company', href: '#about' },
    {
      id: 'corporate-information',
      label: 'Corporate Information',
      href: '#about',
    },
    { id: 'details-of-rta', label: 'Details of RTA', href: '#about' },
    menu('others', 'Others', [
      { id: 'material-creditors', label: 'Material Creditors', href: '#about' },
      { id: 'material-contracts', label: 'Material Contracts', href: '#about' },
      { id: 'material-documents', label: 'Material Documents', href: '#about' },
    ]),
  ]),
  menu('corporate-governance', 'Corporate Governance', [
    menu('general-meeting', 'General Meeting', [
      {
        id: 'annual-general-meeting',
        label: 'Annual General Meeting',
        href: '#about',
      },
      {
        id: 'extraordinary-general-meeting',
        label: 'Extraordinary General Meeting',
        href: '#about',
      },
    ]),
    { id: 'charter-documents', label: 'Charter Documents', href: '#about' },
    {
      id: 'materiality-contact-details',
      label: 'Contact Details of KMP Responsible for Determining Materiality',
      href: '#about',
    },
  ]),
  { id: 'blog', label: 'Blog', href: '#blog' },
  { id: 'contact-us', label: 'Contact Us', href: '#contact' },
]
