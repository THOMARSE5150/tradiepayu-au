import { Link } from 'react-router-dom'
import providers from '../data/providers.json'
import ProviderCard from '../components/ProviderCard'
import Breadcrumb from '../components/Breadcrumb'
import Meta from '../components/Meta'
import FaqSection from '../components/FaqSection'
import { getComparisonCells } from '../utils/providerComparison'

import siteMeta from '../data/site-meta.json'

const SITE = 'https://tradiepayau.directory'

const sharedPricingDate = providers[0]?.pricingLastVerified
const pricingChecked = sharedPricingDate && providers.every(provider => provider.pricingLastVerified === sharedPricingDate)
  ? new Date(`${sharedPricingDate}T00:00:00Z`).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  : null

const rateSummary = providers.map(provider => `${provider.name}: ${getComparisonCells(provider).rate.label}`).join('; ')
const recurringSummary = providers.map(provider => `${provider.name}: ${getComparisonCells(provider).monthly.label}`).join('; ')
const contractSummary = providers.map(provider => `${provider.name}: ${provider.contract || 'terms not published'}`).join('; ')

const faqs = [
  {
    q: 'What is the best EFTPOS provider for Australian tradies?',
    a: 'Choose around your transaction count, selected terminal, rental and connectivity needs. Existing editorial scores do not establish the cheapest plan. Use the calculator to compare complete published domestic in-person costs; a quote-only plan needs written pricing before it can be ranked.',
  },
  {
    q: 'How do I compare EFTPOS providers for my trade?',
    a: 'Compare the percentage and fixed transaction fee, terminal purchase or rental, monthly minimums, optional SIM/data, and app or software costs. Check coverage, device-dependent offline conditions and payout-account requirements. Payment Links and invoicing are separate online channels; their pricing must not be used as terminal pricing.',
  },
  {
    q: 'Do any EFTPOS providers have no monthly fee?',
    a: `The selected plans show these recurring costs: ${recurringSummary}. A $0 base fee does not make the terminal or processing free. Tyro Pro Lite rental is included in its monthly figure; Shift4's merchant-service minimum is a floor rather than an extra charge on top of processing. Optional SIM, data, software and other services can add costs.`,
  },
  {
    q: 'Which EFTPOS provider has the lowest fees in Australia?',
    a: `Published domestic in-person processing for the selected products: ${rateSummary}. Percentages alone do not determine the cheapest total: fixed fees, transaction count, rental, hardware and optional services matter. Shift4 needs a tailored quote and cannot be ranked as zero cost. Merchant processing fees remain payable; do not assume they can be recovered through card surcharging.`,
  },
  {
    q: 'Do I need a contract to get an EFTPOS terminal?',
    a: `The listed terms are ${contractSummary}. Hardware may be purchased or rented depending on the selected product. Read the current merchant agreement and confirm any minimum fees, rental, cancellation and eligibility conditions before signing.`,
  },
]

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Best EFTPOS Providers for Australian Tradies 2026',
    url: `${SITE}/providers`,
    numberOfItems: 5,
    itemListElement: providers.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.name,
      url: `${SITE}/providers/${p.id}`,
    })),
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
]


const crumbs = [
  { label: 'Home', href: '/' },
  { label: 'All Providers' },
]

const comparisons = [
  { slug: 'zeller-vs-square',  label: 'Zeller vs Square' },
  { slug: 'zeller-vs-stripe',  label: 'Zeller vs Stripe' },
  { slug: 'zeller-vs-tyro',    label: 'Zeller vs Tyro' },
  { slug: 'zeller-vs-shift4',  label: 'Zeller vs Shift4' },
  { slug: 'square-vs-stripe',  label: 'Square vs Stripe' },
  { slug: 'square-vs-tyro',    label: 'Square vs Tyro' },
  { slug: 'square-vs-shift4',  label: 'Square vs Shift4' },
  { slug: 'stripe-vs-tyro',    label: 'Stripe vs Tyro' },
  { slug: 'stripe-vs-shift4',  label: 'Stripe vs Shift4' },
  { slug: 'tyro-vs-shift4',    label: 'Tyro vs Shift4' },
]

export default function ProvidersIndexPage() {
  return (
    <>
      <Meta
        title="All EFTPOS Providers for Australian Tradies (2026)"
        description="Compare all 5 mobile card payment providers for Australian tradies — Zeller, Square, Stripe, Tyro, and Shift4. Real fees, hardware costs, connectivity, and settlement speed."
        canonical="/providers"
        jsonLd={jsonLd}
      />

      <header className="hero relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&h=560&fit=crop&crop=center&q=80"
            alt=""
            fetchPriority="high" className="w-full h-full object-cover"
            onError={e => { e.currentTarget.style.opacity = '0' }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-dark/95 via-brand-dark/85 to-slate-900/75" />
        </div>
        <div className="container-page relative z-10">
          <Breadcrumb crumbs={crumbs} />
          <div className="hero-meta">
            <span className="inline-block px-2 py-0.5 bg-white/10 text-white/70 rounded text-xs font-semibold">Provider Directory</span>
            <span>·</span><span>Editorial review {siteMeta.lastVerifiedDisplay}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight mt-3">
            All EFTPOS Providers for Australian Tradies
          </h1>
          <p className="hero-sub">5 providers compared. {pricingChecked ? `Selected pricing checked ${pricingChecked}.` : 'See each provider’s pricing check date.'} Existing editorial scores are separate from current cost estimates.</p>
        </div>
      </header>

      <section className="section">
        <div className="container-page">

          {/* ── Decision shortcut — assistive, not primary ── */}
          <div className="mb-7 pb-6 border-b border-slate-100">
            <div className="flex flex-wrap gap-2">
              {[
                { need: 'Optional mobile SIM', provider: 'Zeller', href: '/providers/zeller' },
                { need: 'Offline mode (conditions apply)', provider: 'Square', href: '/providers/square' },
                { need: 'Tailored quote', provider: 'Shift4', href: '/providers/shift4' },
              ].map(({ need, provider, href }) => (
                <Link
                  key={href}
                  to={href}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-50 border border-slate-100 rounded-xl text-xs hover:border-brand-blue/40 hover:bg-blue-50/30 transition-all group"
                >
                  <span className="text-slate-400 group-hover:text-slate-600">{need}</span>
                  <span className="text-slate-200">·</span>
                  <span className="font-semibold text-slate-600 group-hover:text-brand-blue">{provider} →</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {providers.map((p, i) => (
              <ProviderCard key={p.id} provider={p} featured={p.id === 'zeller'} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container-page">
          <h2 className="text-xl font-bold text-brand-dark mb-1">Head-to-head comparisons</h2>
          <p className="text-slate-500 text-sm mb-5">Side-by-side breakdowns for the most common decisions.</p>

          {/* Top comparisons — most commonly used decisions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {comparisons.slice(0, 3).map(c => (
              <Link
                key={c.slug}
                to={`/compare/${c.slug}`}
                className="flex items-center justify-between px-5 py-3.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-brand-dark hover:border-brand-blue hover:text-brand-blue transition-all group"
              >
                <span>{c.label}</span>
                <span className="text-slate-300 group-hover:text-brand-blue transition-colors">→</span>
              </Link>
            ))}
          </div>

          {/* All remaining comparisons */}
          <div className="flex flex-wrap gap-2">
            {comparisons.slice(3).map(c => (
              <Link
                key={c.slug}
                to={`/compare/${c.slug}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-600 hover:border-brand-blue hover:text-brand-blue transition-all"
              >
                {c.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FaqSection items={faqs} title="EFTPOS providers — common questions" />
    </>
  )
}
