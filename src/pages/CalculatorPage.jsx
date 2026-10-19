import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Meta from '../components/Meta'
import Breadcrumb from '../components/Breadcrumb'
import CostCalculator from '../components/CostCalculator'
import { Link } from 'react-router-dom'
import { resolveEntrySource } from '../utils/entrySource'

import providers from '../data/providers.json'

const SITE = 'https://tradiepayau.directory'

const crumbs = [
  { label: 'Home', href: '/' },
  { label: 'EFTPOS Cost Calculator' },
]

const pricingChecked = '19 October 2026'
const faqs = [
  {
    q: 'How do I calculate EFTPOS costs for my tradie business?',
    a: 'Enter your monthly domestic-card revenue and average payment value. The estimated payment count is revenue divided by average payment value. We add percentage and fixed processing fees, terminal rental, hardware spread over your chosen period, and optional SIM costs where published. Plans with incomplete pricing are not ranked.',
  },
  {
    q: 'Which EFTPOS provider is cheapest for tradies in Australia?',
    a: 'The lowest estimate depends on volume, payment size, device choice, rental and connectivity. The calculator ranks only the plans with enough published pricing to estimate those costs. Phone-only Tap to Pay and BYO plans are outside this physical-terminal comparison. The lowest estimate does not establish the best fit for your business.',
  },
  {
    q: 'Should I include the SIM plan cost in my EFTPOS calculation?',
    a: 'Include it if you plan to buy the optional Zeller SIM. A Wi-Fi connection or phone hotspot may suit other sites. Tyro Pro mobile backup is included in rental. Square Terminal and Stripe WisePad 3 do not have a direct SIM plan; their phone, hotspot or external data costs are outside this estimate.',
  },
  {
    q: 'Why does Stripe cost more than the percentage rate suggests?',
    a: 'Stripe Terminal domestic-card pricing includes a fixed 10 cents per successful charge in addition to its percentage rate. Payment Links are online payments with a different fixed fee of 30 cents, so they are excluded from this card-present calculator. Compatible POS software, integration and device costs may also apply.',
  },
  {
    q: 'What does amortisation period mean in the calculator?',
    a: 'Amortisation spreads an upfront terminal purchase price across your chosen number of months. It is an estimate for comparison, not an instalment payment plan. Rented terminals such as Tyro Pro Lite have their monthly rental added separately, with no invented upfront purchase price.',
  },
  {
    q: 'How is Tyro represented?',
    a: 'Tyro Pro Lite uses the published standard in-person rate of 1.3% plus $19 monthly terminal rental, including GST. Pro Key and Pro Touch cost $29 monthly and are not the selected calculator device. Introductory transaction offers and custom quotes are excluded. Tyro Payment Links at 1.4% are a separate online product and are not used as an in-person proxy.',
  },
  {
    q: 'Why is Shift4 not ranked?',
    a: 'Shift4 publishes tailored processing pricing and a minimum monthly merchant service fee of $100 plus GST ($110 including GST). The checked pages do not establish a complete processing and hardware price, so we cannot calculate a comparable total. A quote is required; missing prices do not mean free.',
  },
  {
    q: 'How accurate are the results?',
    a: 'Indicative selected-product pricing was checked on 19 October 2026. Results assume domestic card payments and published standard processing rates, with current displayed hardware prices where marked. Card type, account eligibility, optional software, connectivity and provider terms can change actual costs. No surcharge reimbursement is assumed. Confirm your pricing before signing up.',
  },
]

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'EFTPOS Cost Calculator for Australian Tradies',
    description: 'Compare monthly EFTPOS costs across Zeller, Square, Stripe, and Tyro. Enter monthly domestic-card volume and average payment size to estimate published card-present costs.',
    url: `${SITE}/calculator`,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'AUD', availability: 'https://schema.org/InStock' },
    publisher: { '@type': 'Organization', name: 'TradiePay AU', url: SITE },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Calculator', item: `${SITE}/calculator` },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Calculate EFTPOS Costs for Your Tradie Business',
    description: 'Compare monthly EFTPOS costs across Zeller, Square, Stripe, and Tyro by entering your card volume and transaction size.',
    step: [
      { '@type': 'HowToStep', position: 1, name: 'Enter your monthly card revenue', text: 'Type your estimated monthly card revenue into the calculator. This is the total amount customers pay by card each month — not your total revenue.' },
      { '@type': 'HowToStep', position: 2, name: 'Set your average transaction value', text: 'Enter a typical domestic-card payment value. We use it to estimate transaction count and any fixed per-payment fees.' },
      { '@type': 'HowToStep', position: 3, name: 'Choose your amortisation period', text: 'Set how many months you plan to use purchased hardware. Monthly rental is charged separately rather than amortised.' },
      { '@type': 'HowToStep', position: 4, name: 'Toggle the SIM plan option', text: 'Tick the SIM checkbox if you plan to use an optional provider SIM. Phone, hotspot and other external data costs are excluded.' },
      { '@type': 'HowToStep', position: 5, name: 'Compare the ranked results', text: 'Review the published-price estimates and excluded plans. Processing, amortised hardware, rental and optional SIM charges appear separately.' },
    ],
    tool: [{ '@type': 'HowToTool', name: 'EFTPOS Cost Calculator' }],
    supply: [{ '@type': 'HowToSupply', name: 'Monthly card revenue figure' }, { '@type': 'HowToSupply', name: 'Average transaction value' }],
  },
]

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-slate-100 last:border-0">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between gap-4 py-4 text-left"
        aria-expanded={open}
      >
        <span className="font-semibold text-brand-dark text-sm leading-snug">{q}</span>
        <ChevronDown
          size={16}
          className={`flex-shrink-0 text-slate-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <p className="text-sm text-slate-600 leading-relaxed pb-4">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function CalculatorPage() {
  // Resolve and persist entry_source once on calculator mount — read by
  // trackCalculatorEngage / trackCalculatorUsed in CostCalculator.
  useEffect(() => { resolveEntrySource() }, [])

  return (
    <>
      <Meta
        title="EFTPOS Cost Calculator for Australian Tradies (2026)"
        description="Compare monthly EFTPOS costs for Zeller, Square, Stripe, and Tyro. Enter your card volume and transaction size — estimate comparable card-present costs, including known rental and hardware charges."
        canonical="/calculator"
        jsonLd={jsonLd}
      />

      <header className="hero relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-brand-dark via-brand-dark/90 to-slate-900" />
        <div className="container-page relative z-10">
          <Breadcrumb crumbs={crumbs} />
          <div className="hero-meta">
            <span className="inline-block px-2 py-0.5 bg-white/10 text-white/70 rounded text-xs font-semibold">Free Tool</span>
            <span>·</span><span>Selected pricing checked {pricingChecked}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight mt-3">
            EFTPOS Cost Calculator for Tradies
          </h1>
          <p className="hero-sub">
            Enter your monthly domestic-card volume to estimate costs for selected physical terminals from Zeller, Square, Stripe, and Tyro.
            Hardware amortised over your chosen period. No sign-up required.
          </p>
        </div>
      </header>

      <CostCalculator />

      {/* How to read your results */}
      <section className="section section-alt">
        <div className="container-page max-w-2xl">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-xl font-bold text-brand-dark mb-5"
          >
            How to read your results
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                label: 'Include every known ongoing charge',
                body: 'Processing fees, terminal rental and optional SIM charges affect monthly costs. Upfront hardware is spread across your selected period. Optional software, phone and external data costs are excluded.',
              },
              {
                label: 'SIM changes the estimate',
                body: 'Use the checkbox to include an optional provider SIM. A compatible phone, Wi-Fi or hotspot may be an alternative. Mobile backup included in terminal rental is not charged twice.',
              },
              {
                label: 'Tyro uses one published in-person plan',
                body: 'The selected Tyro Pro Lite plan uses the standard EFTPOS rate plus monthly rental. Payment Links are a separate online channel. Custom quotes and introductory processing offers are not used.',
              },
              {
                label: 'The lowest estimate is only one factor',
                body: 'Check receipt options, supported software, connectivity, offline conditions and settlement terms before choosing. Results are estimates for selected devices and plans, not a universal recommendation.',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
                className="lg-light rounded-2xl p-5"
              >
                <h3 className="font-semibold text-brand-dark text-sm mb-2">{item.label}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How the calculator works + links */}
      <section className="section container-page max-w-2xl">
        <h2 className="text-xl font-bold text-brand-dark mb-4">How the calculator works</h2>
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            <strong className="text-brand-dark">Processing cost</strong> — monthly domestic-card revenue × the in-person rate, plus estimated payment count × any fixed fee. Phone-only Tap to Pay/BYO, Payment Links and online payments are outside this comparison.
          </p>
          <p>
            <strong className="text-brand-dark">Hardware cost</strong> — terminal purchase price divided by your chosen period, with known GST-exclusive hardware converted to its GST-inclusive equivalent. Tyro Pro Lite rental is a recurring charge. Square hardware GST labelling and Stripe Terminal processing GST treatment were not explicit in the checked sections; confirm the tax treatment on your quote.
          </p>
          <p>
            <strong className="text-brand-dark">SIM cost</strong> — optional provider SIM charges are included when selected. Included mobile backup is counted within terminal rental. Phone, hotspot and other external data charges are excluded.
          </p>
          <p className="text-xs text-slate-400 pt-2 border-t border-slate-100">
            Selected product pricing checked {pricingChecked}. Processing promotions and custom quotes are excluded. Current displayed hardware offers are marked in the results. Shift4 needs a complete quote and is not ranked. Zeller disabled surcharging on 1 October 2026; this calculator assumes you bear the processing cost.
          </p>
        </div>

        <div className="mt-5 text-xs text-slate-500">
          <p className="font-semibold mb-2">Official pricing sources for this estimate</p>
          <ul className="space-y-1">
            {providers.map(p => (
              <li key={p.id}>
                <a href={p.pricing_sources?.[0] ?? p.urls.pricing} target="_blank" rel="noopener noreferrer" className="text-brand-blue hover:underline">{p.name} pricing</a>
                {' · '}selected pricing checked {p.pricingLastVerified}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link to="/providers/zeller" className="flex flex-col gap-1 p-4 bg-white border border-slate-200 rounded-2xl hover:border-brand-blue hover:shadow-sm transition-all group">
            <span className="text-xs font-bold text-brand-blue">Standalone EFTPOS</span>
            <span className="font-semibold text-brand-dark group-hover:text-brand-blue transition-colors text-sm">Zeller full review →</span>
          </Link>
          <Link to="/providers/square" className="flex flex-col gap-1 p-4 bg-white border border-slate-200 rounded-2xl hover:border-brand-blue hover:shadow-sm transition-all group">
            <span className="text-xs font-bold text-slate-500">Best offline</span>
            <span className="font-semibold text-brand-dark group-hover:text-brand-blue transition-colors text-sm">Square full review →</span>
          </Link>
          <Link to="/compare/zeller-vs-square" className="flex flex-col gap-1 p-4 bg-white border border-slate-200 rounded-2xl hover:border-brand-blue hover:shadow-sm transition-all group">
            <span className="text-xs font-bold text-slate-500">Head-to-head</span>
            <span className="font-semibold text-brand-dark group-hover:text-brand-blue transition-colors text-sm">Zeller vs Square →</span>
          </Link>
        </div>
      </section>

      {/* FAQ section */}
      <section className="section section-alt">
        <div className="container-page max-w-2xl">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-xl font-bold text-brand-dark mb-2"
          >
            Frequently asked questions
          </motion.h2>
          <div className="mt-4">
            {faqs.map((f, i) => <FaqItem key={i} q={f.q} a={f.a} />)}
          </div>
        </div>
      </section>
    </>
  )
}
