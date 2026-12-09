import {
  Banknote,
  BriefcaseBusiness,
  Fingerprint,
  GraduationCap,
  ReceiptText,
  Send,
} from 'lucide-react'
import type { HeroSlide } from '../types/hero'

export const heroSlides: HeroSlide[] = [
  {
    id: 'digital-banking',
    title: 'Digital Banking Services',
    summary:
      'Explore everyday digital financial services, from payments and transfers to travel and more.',
    icon: Banknote,
  },
  {
    id: 'education-fees',
    title: 'Education Fee Payment',
    summary:
      'Find digital options for school, college, and other education fee payments.',
    icon: GraduationCap,
  },
  {
    id: 'business-loan',
    title: 'Business Loan',
    summary:
      'Explore business financing services through a digital-first experience.',
    icon: BriefcaseBusiness,
  },
  {
    id: 'domestic-money-transfer',
    title: 'Domestic Money Transfer (DMT)',
    summary:
      'Support domestic money transfers for customers across India through local service access.',
    icon: Send,
  },
  {
    id: 'aeps',
    title: 'Aadhaar Enabled Payment System (AePS)',
    summary:
      'Discover Aadhaar-enabled cash withdrawal, balance enquiry, and banking services.',
    icon: Fingerprint,
  },
  {
    id: 'bill-payments',
    title: 'Bill Payments & Recharges',
    summary:
      'Explore utility bill payments and recharges in one digital experience.',
    icon: ReceiptText,
  },
]
