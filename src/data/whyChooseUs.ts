import {
  Building2,
  Layers,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import type { WhyChooseUsContent } from '../types/whyChooseUs'

export const whyChooseUsContent = {
  intro:
    'We work to make everyday financial services more accessible in rural communities through practical, local-first digital solutions.',
  problemsHeading: 'What Problems Do We Solve',
  problems: [
    {
      id: 'small-town-digital-finance',
      title: 'Lack of Digital Finance in Small Towns',
      description:
        'People in smaller towns may have limited access to nearby digital banking and payment services.',
      imageSrc:
        'https://images.unsplash.com/photo-1766716946030-5869da2a0ead?auto=format&fit=crop&w=1100&q=80',
      imageAlt: 'Man in traditional Indian attire talking on a phone',
    },
    {
      id: 'fragmented-financial-services',
      title: 'Fragmented Financial Services',
      description:
        'Handling different banking and financial needs can require trips between towns and service locations.',
      imageSrc:
        'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1100&q=80',
      imageAlt:
        'A hand holding a smartphone displaying a calculator app over financial paperwork',
    },
    {
      id: 'investment-access',
      title: 'No Access to Investment Options',
      description:
        'Investment and wealth-building choices can be difficult to find in small-town and rural communities.',
      imageSrc:
        'https://images.unsplash.com/photo-1709534486708-fb8f94150d0a?auto=format&fit=crop&w=1100&q=80',
      imageAlt: 'Smartphone calculator app on financial report papers',
    },
    {
      id: 'local-shop-income',
      title: 'Limited Income Opportunities for Local Shops',
      description:
        'Local merchants often face narrow margins and have few additional ways to grow their income.',
      imageSrc:
        'https://images.unsplash.com/photo-1785216346524-38260d16f87f?auto=format&fit=crop&w=1100&q=80',
      imageAlt: 'Man in a white shirt and sarong standing in a shop',
    },
  ],
  solutionsIntro:
    'We support local merchants and make essential services easier to access by bringing them closer to their communities.',
  solutionsHeading: 'How We Solve It',
  solutions: [
    {
      id: 'merchant-tech',
      title: 'Empowering Merchants with Tech',
      description:
        'Give shopkeepers simple digital tools to provide banking, travel, insurance, and related services.',
      icon: Smartphone,
    },
    {
      id: 'secure-platform',
      title: 'Fast, Safe, Reliable Platform',
      description:
        'Support real-time payments with secure technology and transparent customer support.',
      icon: ShieldCheck,
    },
    {
      id: 'services-one-place',
      title: 'Range of Services in One Place',
      description:
        'Bring banking, bookings, and bill payments together through local service points.',
      icon: Layers,
    },
    {
      id: 'app-for-everyone',
      title: 'App Designed for Everyone',
      description:
        'Make services easier to discover and use through a simple, user-friendly app.',
      icon: Building2,
    },
  ],
} satisfies WhyChooseUsContent
