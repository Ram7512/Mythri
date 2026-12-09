import {
  Building2,
  CreditCard,
  FileBadge,
  Fingerprint,
  GraduationCap,
  HandCoins,
  Plane,
  ReceiptText,
  Send,
  ShieldCheck,
  Smartphone,
  Tags,
  TrendingUp,
} from 'lucide-react'
import type { ServiceGroup, ServiceGroupKey } from '../types/services'

export const serviceGroups: Record<ServiceGroupKey, ServiceGroup> = {
  primeCustomer: {
    label: 'Prime Customer',
    services: [
      {
        id: 'prime-utility-bills',
        title: 'Utility Bill Payments',
        summary: 'Pay utility bills, recharge mobile services, and clear credit card bills in one app.',
        icon: ReceiptText,
      },
      {
        id: 'prime-education-fees',
        title: 'Education Fee Payment',
        summary: 'Pay school and college fees, including admission, transport, and uniform charges.',
        icon: GraduationCap,
      },
      {
        id: 'prime-travel',
        title: 'Travel Services',
        summary: 'Book bus and flight tickets, hotels, and trips through the Prime app.',
        icon: Plane,
      },
      {
        id: 'prime-loans',
        title: 'Loans',
        summary: 'Explore financing options for personal, business, and MSME needs.',
        icon: HandCoins,
      },
      {
        id: 'prime-insurance',
        title: 'Insurance Services',
        summary: 'Browse life, health, general, travel, and motor insurance options.',
        icon: ShieldCheck,
      },
      {
        id: 'prime-wealth',
        title: 'Wealth Services',
        summary: 'Access goal-based equity investments and SIPs powered by Axis Securities.',
        icon: TrendingUp,
      },
      {
        id: 'prime-fastag',
        title: 'FASTag',
        summary: 'Get a FASTag, recharge an existing one, and pay tolls with ease.',
        icon: Tags,
      },
      {
        id: 'prime-municipal-tax',
        title: 'Municipal Tax',
        summary: 'Pay municipal taxes that support essential services in your city or town.',
        icon: Building2,
      },
    ],
  },
  businesses: {
    label: 'Businesses',
    services: [
      {
        id: 'business-dmt',
        title: 'Domestic Money Transfer (DMT)',
        summary: 'Help customers transfer funds to recipients across India.',
        icon: Send,
      },
      {
        id: 'business-micro-atm',
        title: 'Micro ATM (mATM)',
        summary: 'Offer cash withdrawals, deposits, and fund transfers from your shop.',
        icon: Smartphone,
      },
      {
        id: 'business-aeps',
        title: 'Aadhaar Enabled Payment System (AePS)',
        summary: 'Let customers withdraw cash or check their balance using Aadhaar.',
        icon: Fingerprint,
      },
      {
        id: 'business-travel',
        title: 'Travel Services',
        summary: 'Book bus, hotel, and flight services for customers at your counter.',
        icon: Plane,
      },
      {
        id: 'business-insurance',
        title: 'Insurance Services',
        summary: 'Help customers access health, motor, travel, and life insurance options.',
        icon: ShieldCheck,
      },
      {
        id: 'business-utility-bills',
        title: 'Utility Bill Payments',
        summary: 'Accept payments for electricity, water, FASTag, credit cards, and mobile bills.',
        icon: ReceiptText,
      },
      {
        id: 'business-credit-card',
        title: 'Credit Card Bill Payment',
        summary: 'Accept credit card bill payments at your service counter.',
        icon: CreditCard,
      },
      {
        id: 'business-pan',
        title: 'PAN Card Services',
        summary: 'Help walk-in customers register for or update PAN cards.',
        icon: FileBadge,
      },
    ],
  },
}
