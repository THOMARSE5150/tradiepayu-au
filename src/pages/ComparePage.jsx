import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, X, ArrowRight } from 'lucide-react'
import providers from '../data/providers.json'
import Breadcrumb from '../components/Breadcrumb'
import Meta from '../components/Meta'
import RelatedLinks from '../components/RelatedLinks'
import FaqSection from '../components/FaqSection'
import AffiliateButton from '../components/AffiliateButton'

import siteMeta from '../data/site-meta.json'
import { SITE_URL as SITE, BRAND_NAME } from '../constants/brand'
import { getComparisonCells } from '../utils/providerComparison'

const PAIR_SEO = {
  'zeller-vs-tyro': {
    title: 'Zeller vs Tyro (2026): Which EFTPOS Costs Less for Tradies?',
    description: 'Compare Zeller and Tyro on standard in-person rates, rental, quote-based pricing, contracts, SIM connectivity, settlement timing, and mobile tradie fit.',
  },
  'zeller-vs-square': {
    title: 'Zeller vs Square for Tradies: Fees, Hardware & Payout Speed Compared',
    description: 'Compare Zeller and Square on published rates, hardware costs, payout timing, conditional offline mode, SIM options, and mobile tradie fit.',
  },
  'square-vs-tyro': {
    title: 'Square vs Tyro (2026): Which EFTPOS Fits Mobile Tradies?',
    description: 'Compare Square Terminal and Tyro Pro Lite on in-person fees, rental, conditional offline support, hardware, settlement, and mobile fit.',
  },
}

function providerRank(providerId) {
  return providers.findIndex(provider => provider.id === providerId)
}

function canonicalPair(providerA, providerB) {
  return providerRank(providerA.id) <= providerRank(providerB.id)
    ? [providerA, providerB]
    : [providerB, providerA]
}

function rateText(provider) {
  return getComparisonCells(provider).rate.label
}

function feeDifferenceText(providerA, providerB) {
  return `${providerA.name}: ${rateText(providerA)}. ${providerB.name}: ${rateText(providerB)}. Total cost also depends on transaction count, rental and optional services.`
}

function hardwareText(provider) {
  return getComparisonCells(provider).hardware.label
}

function settlementText(provider) {
  const settlement = getComparisonCells(provider).settlement
  return settlement.type === 'quote'
    ? provider.settlement?.notes || settlement.label
    : settlement.label
}

function mobileText(provider) {
  const sim = getComparisonCells(provider).sim
  if (provider.sim_plan?.available === true) return `Mobile connectivity: ${sim.label}`
  if (provider.hardware?.[0]?.connectivity?.includes('Bluetooth')) {
    return 'Paired phone/tablet connectivity; data costs depend on your plan'
  }
  if (provider.sim_plan?.available === false) return 'Wi-Fi, Ethernet option or phone hotspot; no direct SIM'
  return 'Connectivity not published'
}

function offlineText(provider) {
  return provider.offline_mode?.notes || getComparisonCells(provider).offline.label
}

function recurringText(provider) {
  return getComparisonCells(provider).monthly.label
}

function pricingCheckedText(providerA, providerB) {
  if (!providerA.pricingLastVerified || providerA.pricingLastVerified !== providerB.pricingLastVerified) {
    return 'See provider sources for pricing dates'
  }
  const date = new Date(`${providerA.pricingLastVerified}T00:00:00Z`)
  return `Pricing checked ${date.toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}`
}

function comparisonTitle(canonicalSlug, providerA, providerB) {
  return PAIR_SEO[canonicalSlug]?.title || `${providerA.name} vs ${providerB.name} for Australian Tradies — Full Comparison (2026)`
}

function comparisonDescription(canonicalSlug, providerA, providerB) {
  return PAIR_SEO[canonicalSlug]?.description || `${providerA.name} vs ${providerB.name}: side-by-side rates, hardware, SIM connectivity, offline mode, and settlement speed for Australian tradies. Which one is right for your trade?`
}

function quickAnswerRows(providerA, providerB, winner) {
  return [
    {
      label: 'Quick answer',
      text: `Compare the selected terminal plans against your transaction count, rental and connectivity needs. Editorial scores do not establish the cheapest plan.`,
    },
    {
      label: 'Fees',
      text: feeDifferenceText(providerA, providerB),
    },
    {
      label: 'Hardware',
      text: `${providerA.name}: ${hardwareText(providerA)}. ${providerB.name}: ${hardwareText(providerB)}.`,
    },
    {
      label: 'Biggest downside',
      text: `${winner.name}: ${winner.cons[0] || 'check current terms before signing'}.`,
    },
    {
      label: 'Terms',
      text: `${providerA.name}: ${providerA.contract || 'check contract terms'}. ${providerB.name}: ${providerB.contract || 'check contract terms'}.`,
    },
    {
      label: 'Mobile fit',
      text: `${providerA.name}: ${mobileText(providerA)}, ${settlementText(providerA)}. ${providerB.name}: ${mobileText(providerB)}, ${settlementText(providerB)}.`,
    },
  ]
}

function Cell({ value, positive, className = '' }) {
  if (value === true)  return <span className={`flex items-center gap-1 font-semibold text-green-600 ${className}`}><Check size={14} strokeWidth={2.5} /> Yes</span>
  if (value === false) return <span className={`flex items-center gap-1 text-slate-400 ${className}`}><X size={14} strokeWidth={2.5} /> No</span>
  return <span className={`${positive ? 'text-brand-blue font-semibold' : 'text-brand-dark'} ${className}`}>{value ?? 'Not published'}</span>
}

function CompareRow({ label, note, v1, v2, pos1, pos2 }) {
  return (
    <div className="grid grid-cols-3 gap-3 py-3 border-b border-slate-100 last:border-0 items-center">
      <div>
        <span className="text-xs text-slate-500 font-medium leading-tight">{label}</span>
        {note && <span className="block text-[10px] text-slate-400 leading-tight mt-0.5">{note}</span>}
      </div>
      <div className="text-sm"><Cell value={v1} positive={pos1} /></div>
      <div className="text-sm"><Cell value={v2} positive={pos2} /></div>
    </div>
  )
}

export default function ComparePage() {
  const { slug } = useParams()
  const parts = (slug || '').split('-vs-')
  const rawP1 = providers.find(p => p.id === parts[0])
  const rawP2 = providers.find(p => p.id === parts[1])

  if (!rawP1 || !rawP2) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="text-2xl font-bold text-brand-dark mb-3">Comparison not found</h1>
        <p className="text-slate-500 mb-6">Check the URL or browse all providers below.</p>
        <Link to="/providers" className="btn-primary">Browse all providers →</Link>
      </div>
    )
  }

  const [p1, p2] = canonicalPair(rawP1, rawP2)
  const canonicalSlug = `${p1.id}-vs-${p2.id}`
  const title = comparisonTitle(canonicalSlug, p1, p2)
  const description = comparisonDescription(canonicalSlug, p1, p2)
  const canonical = `/compare/${canonicalSlug}`
  const winner = p1.score_overall >= p2.score_overall ? p1 : p2
  const quickRows = quickAnswerRows(p1, p2, winner)

  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Providers', href: '/providers' },
    { label: `${p1.name} vs ${p2.name}` },
  ]

  // Dynamic FAQs built from provider data — must be declared before jsonLd
  const faqs = (() => {
    const items = []

    // Compare complete fee structures without declaring a winner from percentages alone.
    items.push({
      q: `Is ${p1.name} or ${p2.name} cheaper for tradies?`,
      a: `${feeDifferenceText(p1, p2)} ${p1.name} recurring costs: ${recurringText(p1)}. ${p2.name} recurring costs: ${recurringText(p2)}. Hardware: ${hardwareText(p1)}; ${hardwareText(p2)}. Compare domestic in-person payments at the same volume and transaction count in the calculator; quote-only plans cannot be ranked without complete written pricing.`,
    })

    // A mobile backup still needs coverage; it is not offline acceptance.
    items.push({
      q: `How do ${p1.name} and ${p2.name} connect on job sites?`,
      a: `${p1.name}: ${mobileText(p1)}. ${p2.name}: ${mobileText(p2)}. Mobile connections require coverage. A SIM or phone hotspot does not guarantee payments in a dead zone.`,
    })
    items.push({
      q: `Can ${p1.name} or ${p2.name} take payments without a signal?`,
      a: `${p1.name}: ${offlineText(p1)} ${p2.name}: ${offlineText(p2)} Confirm the selected device and app support, upload deadline and merchant risk before relying on offline payments.`,
    })
    items.push({
      q: `How quickly do ${p1.name} and ${p2.name} settle funds?`,
      a: `${p1.name}: ${settlementText(p1)}. ${p2.name}: ${settlementText(p2)}. Account, cutoff and provider conditions apply; confirm the payout schedule before signing.`,
    })

    // Online channels must not inherit terminal transaction pricing.
    items.push({
      q: `Are invoice and Payment Links fees the same as terminal payments?`,
      a: `Invoicing and Payment Links are online payments, with separate fees, optional services and eligibility conditions. The in-person rates above do not apply automatically. Invoicing tools and standalone Payment Links are different products; confirm the feature and current online pricing you need with each provider.`,
    })

    // Rental and minimum merchant-service fees are not a zero monthly total.
    items.push({
      q: `What monthly costs should I compare for ${p1.name} and ${p2.name}?`,
      a: `${p1.name}: ${recurringText(p1)}. ${p2.name}: ${recurringText(p2)}. Processing charges, optional SIM/data and software can add costs. ${p1.contract ? p1.name + ': ' + p1.contract + '. ' : ''}${p2.contract ? p2.name + ': ' + p2.contract + '.' : ''}`,
    })

    // Overall winner
    const winner = p1.score_overall >= p2.score_overall ? p1 : p2
    const loser = winner.id === p1.id ? p2 : p1
    items.push({
      q: `How should a sole-trader tradie choose between ${p1.name} and ${p2.name}?`,
      a: `The existing editorial scores are ${winner.name} ${winner.score_overall}/10 and ${loser.name} ${loser.score_overall}/10; these are not a cost ranking or a fresh review of every feature. ${p1.name} lists these use cases: ${p1.best_for.slice(0, 2).join(', ')}. ${p2.name}: ${p2.best_for.slice(0, 2).join(', ')}. Compare complete costs and confirm connectivity for your jobs before choosing.`,
    })

    return items
  })()

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      name: title,
      description,
      inLanguage: 'en-AU',
      image: { '@type': 'ImageObject', url: p1.product_image?.startsWith('http') ? p1.product_image : `${SITE}/og-provider.svg`, width: 1200, height: 630 },
      url: `${SITE}${canonical}`,
      datePublished: '2026-01-15',
      dateModified: siteMeta.lastVerified,
      author: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: BRAND_NAME, url: SITE },
      publisher: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: BRAND_NAME, url: SITE },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Providers', item: `${SITE}/providers` },
        { '@type': 'ListItem', position: 3, name: `${p1.name} vs ${p2.name}`, item: `${SITE}${canonical}` },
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
      '@type':    'ItemList',
      '@id':      `${SITE}${canonical}#comparison`,
      name:       `${p1.name} vs ${p2.name} — EFTPOS Comparison for Australian Tradies (2026)`,
      description: `${p1.name} and ${p2.name}: published in-person fees, selected terminal hardware and connectivity. Existing editorial-score order is not a cheapest-price ranking.`,
      numberOfItems: 2,
      itemListElement: [
        {
          '@type':    'ListItem',
          position:   1,
          item: {
            '@type':  'Product',
            '@id':    `${SITE}/providers/${winner.id}#product`,
            name:     winner.name,
            description: `${winner.best_for.slice(0, 2).join('. ')}.`,
            image:    `${SITE}${winner.product_image ?? `/images/providers/${winner.id}.jpg`}`,
            brand:    { '@type': 'Brand', name: winner.name },
          },
        },
        {
          '@type':    'ListItem',
          position:   2,
          item: {
            '@type':  'Product',
            '@id':    `${SITE}/providers/${(winner.id === p1.id ? p2 : p1).id}#product`,
            name:     (winner.id === p1.id ? p2 : p1).name,
            description: `${(winner.id === p1.id ? p2 : p1).best_for.slice(0, 2).join('. ')}.`,
            image:    `${SITE}${(winner.id === p1.id ? p2 : p1).product_image ?? `/images/providers/${(winner.id === p1.id ? p2 : p1).id}.jpg`}`,
            brand:    { '@type': 'Brand', name: (winner.id === p1.id ? p2 : p1).name },
          },
        },
      ],
    },
  ]

  const cells1 = getComparisonCells(p1)
  const cells2 = getComparisonCells(p2)
  const rate1 = cells1.rate.label
  const rate2 = cells2.rate.label
  const rateNote = 'Domestic in-person processing; fixed fee per successful payment. Online payments priced separately.'
  const hw1 = hardwareText(p1)
  const hw2 = hardwareText(p2)
  const sim1 = cells1.sim.label
  const sim2 = cells2.sim.label
  const settle1 = settlementText(p1)
  const settle2 = settlementText(p2)
  const conn1 = mobileText(p1)
  const conn2 = mobileText(p2)
  const pricingChecked = pricingCheckedText(p1, p2)

  return (
    <>
      <Meta title={title} description={description} canonical={canonical} ogType="article" jsonLd={jsonLd} />

      <header className="hero relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-brand-dark" />
          <div className="absolute top-0 left-0 w-80 h-80 bg-brand-blue/15 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="absolute top-10 right-10 w-60 h-60 bg-blue-600/10 rounded-full blur-3xl" />
        </div>
        <div className="container-page relative z-10">
          <Breadcrumb crumbs={crumbs} />
          <div className="hero-meta">
            <span className="inline-block px-2 py-0.5 bg-white/10 text-white/70 rounded text-xs font-semibold">Head-to-Head</span>
            <span>·</span><span>{pricingChecked}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight mt-3">
            {p1.name} vs {p2.name} for Australian Tradies
          </h1>
          <p className="hero-sub">Fees, hardware, settlement, contracts, and mobile job-site fit — the quick answer before you choose.</p>

          {/* Provider name chips */}
          <div className="flex items-center gap-3 mt-5">
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white font-bold text-sm"
              style={{ background: p1.logo_colour }}
            >
              {p1.logo_text} {p1.name}
            </span>
            <span className="text-white/40 font-bold text-lg">vs</span>
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white font-bold text-sm"
              style={{ background: p2.logo_colour }}
            >
              {p2.logo_text} {p2.name}
            </span>
          </div>

        </div>
      </header>

      {/* Verdict strip */}
      {(() => {
        const winner  = p1.score_overall >= p2.score_overall ? p1 : p2
        const loser   = winner.id === p1.id ? p2 : p1
        return (
          <section aria-label="Comparison Verdict" className="bg-white border-b border-slate-100">
            <p className="sr-only">Editorial scores compare existing provider assessments; they do not determine the cheapest plan.</p>
            <div className="container-page max-w-2xl py-5 sm:py-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                <span className="flex-shrink-0 text-[11px] font-bold uppercase tracking-widest text-slate-400 hidden sm:block">Editorial score</span>
                <div className="flex items-start sm:items-center gap-3 flex-1 min-w-0">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: winner.logo_colour }}>{winner.logo_text}</div>
                  <div className="min-w-0">
                    <p className="font-extrabold text-brand-dark text-[15px] sm:text-base leading-tight">Higher existing score → {winner.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-semibold text-brand-blue bg-blue-50 px-1.5 py-0.5 rounded flex-shrink-0">{winner.score_overall}/10</span>
                      <p className="text-xs text-slate-400 leading-snug">{loser.name}: {loser.score_overall}/10 · Compare costs below</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0 sm:pl-5 sm:border-l sm:border-slate-200">
                  <AffiliateButton providerId={winner.id} label="compare-verdict" campaign="compare" intent="signup" className="inline-flex items-center gap-1 px-3.5 py-2 bg-brand-blue text-white text-xs font-semibold rounded-xl hover:bg-blue-600 transition-colors">
                    Visit {winner.name} ↗
                  </AffiliateButton>
                  <Link to={`/providers/${winner.id}`} className="text-xs font-medium text-slate-400 hover:text-brand-blue transition-colors">
                    Full review →
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )
      })()}

      {/* Quick answer strip */}
      <section className="bg-brand-dark border-b border-white/10">
        <div className="container-page max-w-4xl py-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {quickRows.map(row => (
              <div key={row.label} className="bg-white/[0.08] border border-white/[0.14] rounded-xl px-3 py-2">
                <span className="block text-[10px] font-bold uppercase tracking-widest text-white/45">{row.label}</span>
                <span className="block text-sm font-semibold text-white leading-snug mt-0.5">{row.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick stats strip */}
      <div className="bg-white border-b border-slate-100">
        <div className="container-page max-w-2xl py-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {[
              {
                label: 'In-person rate',
                v1: rate1, v2: rate2,
                p1Better: false, p2Better: false,
              },
              {
                label: 'Connectivity',
                v1: conn1, v2: conn2,
                p1Better: false, p2Better: false,
              },
              {
                label: 'Settlement',
                v1: settle1, v2: settle2,
                p1Better: false, p2Better: false,
              },
              {
                label: 'Hardware',
                v1: hw1, v2: hw2,
                p1Better: false, p2Better: false,
              },
            ].map((item, i) => (
              <div key={i}>
                <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 mb-1.5">{item.label}</p>
                <div className="flex items-center justify-center gap-1.5 flex-wrap">
                  <span className={`text-sm font-bold ${item.p1Better ? 'text-brand-blue' : 'text-slate-500'}`}>{item.v1}</span>
                  <span className="text-slate-300 text-[10px]">vs</span>
                  <span className={`text-sm font-bold ${item.p2Better ? 'text-brand-blue' : 'text-slate-500'}`}>{item.v2}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Comparison table */}
      <section className="section">
        <div className="container-page max-w-2xl">
          <p className="text-sm text-slate-500 mb-3">Here's how they compare at a glance:</p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-3 gap-3 px-5 py-4 bg-slate-50 border-b border-slate-200">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Feature</span>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ background: p1.logo_colour }}>{p1.logo_text}</div>
                <span className="font-bold text-sm text-brand-dark">{p1.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ background: p2.logo_colour }}>{p2.logo_text}</div>
                <span className="font-bold text-sm text-brand-dark">{p2.name}</span>
              </div>
            </div>

            {/* Rows */}
            <div className="px-5">
              <CompareRow label="In-person rate" note={rateNote} v1={rate1} v2={rate2} />
              <CompareRow label="SIM plan" note="Mobile coverage required" v1={sim1} v2={sim2} />
              <CompareRow label="Offline mode" note="Device, app and upload conditions apply" v1={cells1.offline.label} v2={cells2.offline.label} />
              <CompareRow label="Settlement" v1={settle1} v2={settle2} />
              <CompareRow label="Hardware" v1={hw1} v2={hw2} />
              <CompareRow label="Monthly costs" note="Processing and optional services extra; minimum fees are a floor, not an added charge" v1={cells1.monthly.label} v2={cells2.monthly.label} />
              <CompareRow label="Invoicing" v1={p1.invoicing ?? 'Not published'} v2={p2.invoicing ?? 'Not published'} />
              <CompareRow label="Payment links" v1={p1.payment_links ?? 'Not published'} v2={p2.payment_links ?? 'Not published'} />
              <CompareRow label="Recurring billing" v1={p1.recurring_billing ?? 'Not published'} v2={p2.recurring_billing ?? 'Not published'} />
              <CompareRow label="Contract" v1={p1.contract} v2={p2.contract} />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial note */}
      <div className="container-page max-w-2xl -mt-2 pb-4">
        <p className="text-xs text-slate-400 text-center leading-relaxed">
          Editorial scores predate this pricing check and do not establish the cheapest plan. Compare percentage and fixed fees, rental, hardware, minimum fees and optional services.{' '}
          <Link to="/about" className="hover:text-slate-300 underline underline-offset-2">See methodology →</Link>
          {' '}· Some links may earn a small commission.{' '}
          <Link to="/disclaimer" className="hover:text-slate-300 underline underline-offset-2">Disclosure</Link>
        </p>
      </div>

      {/* Pros/cons */}
      <section className="section section-alt">
        <div className="container-page max-w-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[p1, p2].map(p => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-white border border-slate-200 rounded-2xl p-5"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold" style={{ background: p.logo_colour }}>{p.logo_text}</div>
                  <h3 className="font-bold text-brand-dark">{p.name}</h3>
                </div>
                <ul className="space-y-2 text-sm">
                  {p.pros.map((pro, i) => (
                    <li key={i} className="flex gap-2 items-start text-slate-700">
                      <Check size={13} className="text-green-500 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                      {pro}
                    </li>
                  ))}
                  {p.cons.map((con, i) => (
                    <li key={i} className="flex gap-2 items-start text-slate-400">
                      <X size={13} className="text-red-400 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                      {con}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Best for */}
      <section className="section">
        <div className="container-page max-w-2xl">
          <h2 className="text-xl font-bold text-brand-dark mb-5">Which should you choose?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[p1, p2].map(p => (
              <div key={p.id} className={`rounded-2xl p-5 border ${p.id === winner.id ? 'bg-white border-brand-blue/25 shadow-sm shadow-blue-900/5' : 'bg-slate-50 border-slate-100'}`}>
                <h3 className={`mb-2 ${p.id === winner.id ? 'font-extrabold text-brand-dark' : 'font-semibold text-slate-600'}`}>Choose {p.name} if you {winner.id === p.id ? 'want:' : 'need:'}</h3>
                <ul className="space-y-1.5 text-sm text-slate-600">
                  {p.best_for.map((b, i) => (
                    <li key={i} className="flex gap-2 items-start">
                      <ArrowRight size={13} className="text-brand-blue flex-shrink-0 mt-0.5" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex gap-2">
                  <AffiliateButton providerId={p.id} label="compare-bestfor" campaign="compare" intent="signup" className="flex-1 block text-center bg-brand-blue text-white font-semibold px-4 py-2.5 rounded-xl transition-all text-sm hover:bg-blue-600">
                    Visit {p.name} ↗
                  </AffiliateButton>
                  <Link
                    to={`/providers/${p.id}`}
                    className="block text-center bg-white border border-slate-200 hover:border-brand-blue hover:text-brand-blue text-brand-dark font-semibold px-4 py-2.5 rounded-xl transition-all text-sm"
                  >
                    Review
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-6 text-center">
            {pricingChecked}. Product, card type, account terms and optional services affect actual costs. Processing promotions and custom quotes are excluded from standard-rate comparisons; current hardware offers are marked. Other editorial content has not been freshly verified.
          </p>
        </div>
      </section>

      <FaqSection items={faqs} title={`${p1.name} vs ${p2.name} — FAQ`} />

      {/* Not sure? Take the quiz */}
      <div className="container-page max-w-2xl py-4 border-t border-slate-100">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs text-slate-400">Not sure? Answer 3 questions for a personalised pick.</p>
          <Link to="/#finder" className="text-xs font-semibold text-slate-500 hover:text-brand-blue transition-colors whitespace-nowrap">
            Take the quiz →
          </Link>
        </div>
      </div>

      <RelatedLinks slug={p1.id} type="provider" />
    </>
  )
}
