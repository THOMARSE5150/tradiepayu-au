import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Zap, Shield, Wifi, TrendingDown } from 'lucide-react'
import providers from '../data/providers.json'
import CostCalculator from '../components/CostCalculator'
import ProviderFinder from '../components/ProviderFinder'
import FaqSection from '../components/FaqSection'
import ProviderComparison from '../components/ProviderComparison'
import Meta from '../components/Meta'
import HeroTradeSelector from '../components/HeroTradeSelector'
import AffiliateButton from '../components/AffiliateButton'
import { STATES } from '../data/states'
import { SITE_URL, BRAND_NAME } from '../constants/brand'
import { trackHeroVariantView, trackHeroCTAClick, trackHomepageFlowRouterView, trackHomepageFlowRouterClick } from '../utils/analytics'
import { getComparisonCells } from '../utils/providerComparison'

const comparisonById = Object.fromEntries(providers.map(provider => [provider.id, getComparisonCells(provider)]))
const zellerCells = comparisonById.zeller
const pricingCheckedDisplay = new Date(`${providers[0].pricingLastVerified}T00:00:00Z`).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const pricingSummary = `The lowest total cost depends on volume, transaction size and hardware. ${providers.map(provider => {
  const cells = comparisonById[provider.id]
  const monthly = provider.hardware?.[0]?.rental === true || Number.isFinite(provider.fees?.minimum_monthly_service_fee_aud)
    ? `; ${cells.monthly.label}`
    : ''
  return `${provider.name}: ${cells.rate.label}${monthly}`
}).join('. ')}. These are in-person plans; payment links are a separate channel.`
const offlineSummary = `${providers.filter(provider => provider.offline_mode?.available === true).map(provider => provider.name).join(' and ')} support offline payments on eligible setups. Hardware, software, card type and reconnection conditions apply, and an offline payment may later decline. Check the provider's current conditions before relying on it.`

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'TradiePay AU',
    url: SITE_URL,
    inLanguage: 'en-AU',
    description: 'Independent comparison of EFTPOS and mobile payment providers for Australian tradies.',
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/providers/{search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'TradiePay AU',
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/favicon.svg`, width: 512, height: 512 },
    description: 'Independent comparison site for EFTPOS and mobile card payment systems for Australian tradies. Reviews cover Zeller, Square, Stripe, Tyro, and Shift4 across 18 trade categories.',
    foundingDate: '2025',
    areaServed: { '@type': 'Country', name: 'Australia' },
    address: { '@type': 'PostalAddress', addressCountry: 'AU' },
    contactPoint: { '@type': 'ContactPoint', contactType: 'editorial', email: 'hello@tradiepayau.directory', areaServed: 'AU', availableLanguage: 'en-AU' },
    publishingPrinciples: `${SITE_URL}/disclaimer`,
    knowsAbout: [
      'EFTPOS terminals for tradies',
      'mobile card payment systems Australia',
      'Zeller Terminal EFTPOS review',
      'Square Terminal EFTPOS review',
      'tradie payment solutions',
      'merchant services Australia',
      'SIM-enabled EFTPOS terminals',
      'payment processing for sole traders',
      'EFTPOS fees comparison Australia',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'EFTPOS Options for Australian Tradies',
    url: SITE_URL,
    numberOfItems: providers.length,
    itemListElement: providers.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.name,
      url: `${SITE_URL}/providers/${p.id}`,
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      { '@type': 'Question', name: 'What is the best EFTPOS for tradies in Australia?', acceptedAnswer: { '@type': 'Answer', text: 'The best fit depends on your volume, transaction size, connectivity and software needs. Compare the published rates, hardware and rental in the calculator, then check provider eligibility and conditions.' } },
      { '@type': 'Question', name: 'Which EFTPOS has the lowest fees for tradies?', acceptedAnswer: { '@type': 'Answer', text: pricingSummary } },
      { '@type': 'Question', name: 'Do tradies need a SIM-enabled terminal?', acceptedAnswer: { '@type': 'Answer', text: 'A SIM-enabled terminal can help where customer WiFi is unavailable. Zeller Terminal 1x offers an optional Optus SIM plan; mobile coverage is still required.' } },
      { '@type': 'Question', name: 'Can tradies take card payments offline?', acceptedAnswer: { '@type': 'Answer', text: offlineSummary } },
    ],
  },
]

const heroStats = [
  { icon: TrendingDown, label: 'Zeller in-person', value: zellerCells.rate.label },
  { icon: Zap,          label: 'To Zeller account', value: 'Same day' },
  { icon: Shield,       label: 'Zeller base monthly', value: zellerCells.monthly.label },
  { icon: Wifi,         label: 'Optional SIM', value: 'Coverage required' },
]

const trades = [
  { label: 'Electricians', href: '/trades/electricians', icon: '⚡' },
  { label: 'Plumbers',     href: '/trades/plumbers',     icon: '🔧' },
  { label: 'Builders',     href: '/trades/builders',     icon: '🏗️' },
  { label: 'Glaziers',     href: '/trades/glaziers',     icon: '🪟' },
  { label: 'Roofers',      href: '/trades/roofers',      icon: '🏠' },
  { label: 'Painters',     href: '/trades/painters',     icon: '🖌️' },
  { label: 'Cleaners',     href: '/trades/cleaners',     icon: '🧹' },
  { label: 'Landscapers',  href: '/trades/landscapers',  icon: '🌿' },
  { label: 'HVAC',         href: '/trades/hvac',         icon: '❄️' },
]

const faqs = [
  { q: 'What is the best EFTPOS for tradies in Australia?', a: 'The best fit depends on your volume, transaction size, connectivity and software needs. Compare the published rates, hardware and rental in the calculator, then check provider eligibility and conditions.' },
  { q: 'Which EFTPOS has the lowest fees for tradies?', a: pricingSummary },
  { q: 'Do tradies need a SIM-enabled terminal?', a: 'A SIM-enabled terminal can help where customer WiFi is unavailable. Zeller Terminal 1x offers an optional Optus SIM plan; mobile coverage is still required, so a SIM will not solve a genuine signal dead zone.' },
  { q: 'Can tradies take card payments offline?', a: offlineSummary },
  { q: 'Can I pass card fees on to customers?', a: 'Zeller disabled card surcharging from 1 October 2026. Check current provider terms and card-scheme rules before choosing a setup based on surcharging; do not assume a zero merchant cost.' },
  { q: 'What is the best EFTPOS for emergency call-outs?', a: 'Compare mobile coverage at your work sites, access to support and payout timing. A SIM-enabled terminal still requires a signal. Square Terminal supports eligible offline payments under its card, software and reconnection conditions; these payments may later decline.' },
]

const HERO_IMAGES = {
  A: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&h=700&fit=crop&crop=center&q=80',
  B: '/images/hero-variant-b.jpg',
  C: '/images/trades/plumbers-hero.jpg',
}

// OG images map 1:1 with hero variants.
// Note: social crawlers see the static fallback (og-default.svg) since they
// don't execute JS. Real users who share from a loaded page get the variant
// image. True per-user OG swapping requires SSR — not available in this CSR SPA.
const OG_IMAGES = {
  A: `${SITE_URL}/og-default.svg`,
  B: `${SITE_URL}/images/hero-variant-b.jpg`,
  C: `${SITE_URL}/images/trades/plumbers-hero.jpg`,
}

export default function Home() {
  const reduced = useReducedMotion()

  // ── Hero image split test ──────────────────────────────────────────────────
  // Assign once per browser, persist in localStorage. Equal 33/33/33 split.
  const [heroVariant] = useState(() => {
    try {
      const stored = localStorage.getItem('hero_variant')
      if (stored && ['A', 'B', 'C'].includes(stored)) return stored
      const v = ['A', 'B', 'C'][Math.floor(Math.random() * 3)]
      localStorage.setItem('hero_variant', v)
      return v
    } catch {
      return 'A'  // SSR / storage-blocked fallback
    }
  })

  useEffect(() => {
    trackHeroVariantView(heroVariant)
  }, [heroVariant])

  useEffect(() => {
    trackHomepageFlowRouterView(heroVariant)
  }, [])

  return (
    <>
      <Meta
        title="EFTPOS Comparison for Australian Tradies (2026) — Rates, Hardware & Rental"
        description={`Compare EFTPOS for Australian tradies on published in-person rates, hardware, rental, connectivity and payout conditions — selected pricing checked ${pricingCheckedDisplay}.`}
        canonical="/"
        ogImage={OG_IMAGES[heroVariant]}
        jsonLd={jsonLd}
      />

      {/* ── Hero ── */}
      <section className="hero relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={HERO_IMAGES[heroVariant]}
            alt=""
            fetchPriority="high"
            className="w-full h-full object-cover"
            onError={e => { e.currentTarget.style.opacity = '0' }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-dark/95 via-brand-dark/85 to-slate-900/75" />
          <div className="absolute top-0 left-0 w-80 h-80 bg-brand-blue/15 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="container-page relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tighter leading-[1.08] max-w-2xl">
              How much are you actually losing in EFTPOS fees?
            </h1>
            <p className="hero-sub">
              Most tradies don't realise how much fees eat into jobs. Check your real monthly cost in under 30 seconds.
            </p>

            {/* ── Verdict-first pill — stays as trust context ── */}
            <div className="mt-5 inline-flex flex-wrap items-center gap-x-3 gap-y-2
              bg-white/[0.07] border border-white/[0.14] rounded-2xl
              px-4 py-3 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
                  Device option
                </span>
                <span className="text-white/20 text-xs">·</span>
                <span className="text-white font-bold text-sm">Zeller Terminal 1x</span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {[`${zellerCells.rate.label} rate`, `${zellerCells.monthly.label} base`, 'Optional SIM extra', 'Same-day to Zeller account'].map(tag => (
                  <span key={tag} className="text-[11px] text-white/55 bg-white/[0.07] border border-white/[0.10] px-2 py-0.5 rounded-lg">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA row — calculator is the single primary action */}
            <div className="flex flex-wrap items-center gap-3 mt-5">
              <motion.div
                whileHover={reduced ? undefined : { y: -2 }}
                whileTap={reduced  ? undefined : { scale: 0.95, y: 0 }}
                transition={{ duration: 0.14, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="inline-block"
              >
                <Link
                  to="/calculator"
                  onClick={() => trackHeroCTAClick(heroVariant)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand-blue text-white font-semibold rounded-2xl text-[15px] hover:bg-blue-600 transition-colors shadow-[0_8px_28px_rgba(0,106,255,0.40)]"
                >
                  Calculate your cost →
                </Link>
              </motion.div>
              <Link
                to="/compare"
                className="text-white/70 text-sm font-semibold hover:text-white transition-colors underline underline-offset-2"
              >
                Compare providers
              </Link>
            </div>

            {/* Flow router — guidance block for visitors who aren't sure which path to take */}
            <div className="mt-6 max-w-2xl">
              <p className="text-white text-sm font-semibold">How do you usually get paid?</p>
              <p className="text-white/60 text-xs mt-1">Pick the path that matches how you actually get paid.</p>
              <div className="mt-3 flex flex-col md:flex-row md:items-start gap-2">
                <Link
                  to="/calculator"
                  onClick={() => trackHomepageFlowRouterClick({ route_choice: 'onsite', destination: '/calculator', variant: heroVariant })}
                  className="flex-1 inline-flex items-center justify-between gap-2 px-4 py-3 bg-white/5 border border-white/15 hover:bg-white/10 hover:border-white/30 rounded-2xl text-white text-sm font-medium transition-colors"
                >
                  <span>I take payment on site</span>
                  <span className="text-white/40">→</span>
                </Link>
                <details
                  id="invoice-options"
                  className="flex-1 rounded-2xl border border-white/15 bg-white/5 text-white"
                  onToggle={event => {
                    if (event.currentTarget.open) {
                      trackHomepageFlowRouterClick({ route_choice: 'invoice', destination: '#invoice-options', variant: heroVariant })
                    }
                  }}
                >
                  <summary className="cursor-pointer rounded-2xl px-4 py-3 text-sm font-medium hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
                    I send invoices / get paid later
                  </summary>
                  <div className="space-y-3 px-4 pb-4 text-sm leading-relaxed text-white/90">
                    <p><strong>Bank transfer:</strong> Put the due date, payment details and invoice number together so the customer knows what reference to use.</p>
                    <p><strong>Card payment:</strong> If your invoicing app supports a payment link, check its online fee before adding it. The calculator compares in-person card payments only.</p>
                  </div>
                </details>
                <Link
                  to="/how-tradies-get-paid"
                  onClick={() => trackHomepageFlowRouterClick({ route_choice: 'unsure', destination: '/how-tradies-get-paid', variant: heroVariant })}
                  className="flex-1 inline-flex items-center justify-between gap-2 px-4 py-3 bg-white/5 border border-white/15 hover:bg-white/10 hover:border-white/30 rounded-2xl text-white text-sm font-medium transition-colors"
                >
                  <span>Not sure — show me how tradies get paid</span>
                  <span className="text-white/40">→</span>
                </Link>
              </div>
            </div>

            {/* Social proof — directly below CTA for conversion reinforcement */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              {[
                { value: '100,000+', label: 'AU businesses using Zeller' },
                { value: pricingCheckedDisplay, label: 'Selected pricing checked' },
                { value: 'Australian', label: 'ABN 77 133 011 874' },
              ].map(s => (
                <div key={s.label} className="flex items-center gap-2">
                  <span className="text-white text-sm font-bold">{s.value}</span>
                  <span className="text-white/40 text-xs">{s.label}</span>
                </div>
              ))}
            </div>

            <HeroTradeSelector />
          </motion.div>

          {/* Stat pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
            {heroStats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.2 + i * 0.07, ease: [0.34, 1.4, 0.64, 1] }}
                className="relative overflow-hidden rounded-2xl px-3 sm:px-4 py-3 flex items-center gap-2.5 sm:gap-3 select-none
                  backdrop-blur-xl bg-white/[0.08] border border-white/[0.18]
                  shadow-[0_8px_32px_rgba(0,0,0,0.25),inset_0_1.5px_0_rgba(255,255,255,0.22)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.12] via-transparent to-transparent pointer-events-none rounded-2xl" />
                <s.icon size={17} className="text-white/70 flex-shrink-0 relative z-10" />
                <div className="relative z-10">
                  <p className="text-white/45 text-[11px] leading-none mb-0.5">{s.label}</p>
                  <p className="text-white font-bold text-sm">{s.value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Trust strip marquee ── */}
        {/* Items duplicated once so the -50% translateX loop is seamless. */}
        <div className="mt-10 border-t border-white/[0.06] overflow-hidden select-none" aria-hidden="true">
          <div className="marquee-track py-3">
            {[...Array(2)].map((_, pass) => (
              <div key={pass} className="flex items-center gap-0 flex-shrink-0">
                {providers.map(provider => ({
                  name: provider.name,
                  rate: comparisonById[provider.id].rate.label,
                  note: provider.id === 'tyro' || provider.id === 'shift4' ? comparisonById[provider.id].monthly.label : 'in-person',
                  accent: provider.logo_colour,
                })).map(p => (
                  <div
                    key={`${pass}-${p.name}`}
                    className="flex items-center gap-3 px-7 border-r border-white/[0.06] whitespace-nowrap"
                  >
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: p.accent }} />
                    <span className="text-white/70 text-[13px] font-semibold">{p.name}</span>
                    <span className="text-white/35 text-xs font-mono">{p.rate}</span>
                    <span className="text-white/25 text-[11px] hidden sm:inline">{p.note}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Comparison table ── */}
      <section id="compare" className="section">
        <div className="container-page">
          <div className="flex items-end justify-between mb-5 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-brand-dark">Compare EFTPOS Providers for Australian Tradies</h2>
              <p className="text-slate-500 text-sm mt-1">Compare the rate, hardware and monthly costs. Tap any name for the full review.</p>
            </div>
            <Link to="/providers" className="text-sm font-semibold text-brand-blue hover:underline whitespace-nowrap">
              All reviews →
            </Link>
          </div>
          <ProviderComparison />
          <p className="text-xs text-slate-400 mt-3">
            Tyro standard pricing includes terminal rental. Shift4 uses a tailored quote with a monthly minimum. Verify eligibility and all rates with providers before signing up.
            {' '}Some links on this site may be referral links — this does not affect our editorial rankings.
          </p>

          {/* Post-table routing strip */}
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              { label: 'See full Zeller review', to: '/providers/zeller' },
              { label: 'Zeller vs Square — deep dive', to: '/compare/zeller-vs-square' },
              { label: 'Best EFTPOS for your trade in Australia', to: '/trades' },
              { label: 'All Australian EFTPOS comparisons', to: '/compare' },
            ].map(item => (
              <Link
                key={item.to}
                to={item.to}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-600 hover:border-brand-blue hover:text-brand-blue transition-all"
              >
                {item.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Use-case scenarios ── */}
      <section className="section-alt py-10 sm:py-12">
        <div className="container-page">
          <h2 className="text-2xl font-bold text-brand-dark mb-1">Which EFTPOS is Right for Your Work?</h2>
          <p className="text-slate-500 text-sm mb-6">Common tradie scenarios and payment options to compare.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                icon: '🏗️',
                heading: 'Job site work without WiFi',
                body: 'Customer WiFi is unavailable on new estates, commercial sites, and mid-reno houses. You need a SIM-enabled terminal.',
                pick: 'Zeller',
                pickId: 'zeller',
                why: `${zellerCells.rate.label} · ${zellerCells.sim.label} SIM extra`,
              },
              {
                icon: '📵',
                heading: 'Zero signal / underground / no coverage',
                body: 'SIM can\'t help in basement car parks, concrete voids, or remote rural properties. Offline mode is the only option.',
                pick: 'Square',
                pickId: 'square',
                why: 'Accepts cards offline, syncs on reconnect',
              },
              {
                icon: '⚡',
                heading: 'Plan material purchases around settlement',
                body: 'Zeller settlement timing depends on the account you choose. Check when funds will settle before committing them to materials.',
                pick: 'Zeller',
                pickId: 'zeller',
                why: 'Nightly to Zeller Transaction Account · next business day external · provider conditions apply',
              },
              {
                icon: '💻',
                heading: 'Online invoicing, subscriptions, or websites',
                body: 'If you send invoices or take deposits online, compare payment link fees and check that the service works with your invoicing software.',
                pick: 'Stripe',
                pickId: 'stripe',
                why: 'Online payments · payment links',
              },
            ].map(s => (
              <div key={s.heading} className="bg-white rounded-2xl border border-slate-100 p-5 flex gap-4">
                <span className="text-2xl flex-shrink-0 mt-0.5">{s.icon}</span>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-brand-dark leading-snug mb-1">{s.heading}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-3">{s.body}</p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-semibold text-slate-500">Option:</span>
                    <AffiliateButton
                      providerId={s.pickId}
                      label={`usecase-${s.pickId}`}
                      campaign="homepage-usecase"
                      intent="signup"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-blue text-white text-xs font-semibold rounded-xl hover:bg-blue-600 transition-colors"
                    >
                      Get {s.pick} →
                    </AffiliateButton>
                    <Link
                      to={`/providers/${s.pickId}`}
                      className="text-xs text-slate-400 hover:text-brand-blue transition-colors"
                    >
                      Read the {s.pick} review
                    </Link>
                    <span className="text-[11px] text-slate-400 hidden sm:inline">{s.why}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mid-page CTA ── */}
      <section className="section py-10 sm:py-12">
        <div className="container-page">
          <div className="bg-brand-dark rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8">
            <div className="flex-1 min-w-0">
              <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">An on-site setup to compare</p>
              <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                Zeller Terminal 1x — optional SIM, no lock-in
              </h2>
              <p className="text-slate-400 text-sm mt-1.5">
                {zellerCells.rate.label} in-person · {zellerCells.monthly.label} base · {zellerCells.sim.label} optional SIM · same day to Zeller account
              </p>
            </div>
            <div className="flex flex-col sm:items-end gap-2.5 flex-shrink-0">
              <AffiliateButton
                providerId="zeller"
                label="midpage-cta"
                campaign="homepage-mid"
                intent="signup"
                className="inline-flex items-center gap-2 px-5 py-3 bg-brand-blue text-white font-semibold rounded-xl text-sm hover:bg-blue-600 transition-colors whitespace-nowrap shadow-[0_6px_20px_rgba(0,106,255,0.30)]"
              >
                Get Zeller →
              </AffiliateButton>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <Link to="/providers/zeller" className="hover:text-slate-300 transition-colors">
                  Full review
                </Link>
                <span>·</span>
                <AffiliateButton providerId="square" label="midpage-alt-square" campaign="homepage-mid" intent="signup" className="hover:text-slate-300 transition-colors">
                  Sign up with Square
                </AffiliateButton>
                <span>·</span>
                <Link to="/providers" className="hover:text-slate-300 transition-colors">All providers</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── By trade ── */}
      <section className="section-alt py-10 sm:py-12">
        <div className="container-page">
          <div className="flex items-end justify-between mb-5 gap-4">
            <h2 className="text-2xl font-bold text-brand-dark">Guides by Trade</h2>
            <Link to="/trades" className="text-sm font-semibold text-brand-blue hover:underline whitespace-nowrap">
              All 18 trades →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-9 gap-2">
            {trades.map(t => (
              <Link
                key={t.href}
                to={t.href}
                className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-white border border-slate-100 hover:border-brand-blue hover:shadow-sm transition-all text-center group"
              >
                <span className="text-xl">{t.icon}</span>
                <span className="text-[11px] font-semibold text-slate-600 group-hover:text-brand-blue transition-colors leading-tight">{t.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Top reads ── */}
      <section className="section-alt py-8 sm:py-10">
        <div className="container-page">
          <div className="flex items-end justify-between mb-4 gap-4">
            <h2 className="text-lg font-bold text-brand-dark">In-depth guides</h2>
            <Link to="/blog" className="text-sm font-semibold text-brand-blue hover:underline whitespace-nowrap">All articles →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { to: '/blog/zeller-terminal-1-review-2026', label: 'Zeller Terminal Review (2026)', desc: 'Hardware, optional SIM and settlement — detailed tradie verdict.' },
              { to: '/blog/zeller-vs-square-vs-stripe-eftpos-tradies-2026', label: 'Zeller vs Square vs Stripe', desc: 'Head-to-head comparison at every monthly volume.' },
              { to: '/blog/stripe-terminal-review-2026', label: 'Stripe Terminal Review (2026)', desc: 'The right choice if you invoice digitally or take online deposits.' },
            ].map(({ to, label, desc }) => (
              <Link key={to} to={to} className="flex flex-col gap-1 p-4 rounded-2xl bg-white border border-slate-100 hover:border-brand-blue hover:shadow-sm transition-all group">
                <span className="text-sm font-semibold text-brand-dark group-hover:text-brand-blue transition-colors leading-snug">{label}</span>
                <span className="text-xs text-slate-500 leading-relaxed">{desc}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── By state ── */}
      <section className="section py-10 sm:py-12">
        <div className="container-page">
          <h2 className="text-2xl font-bold text-brand-dark mb-5">Guides by State</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {STATES.map(s => (
              <Link
                key={s.slug}
                to={`/states/${s.slug}`}
                className="flex flex-col gap-1 p-3 rounded-2xl bg-white border border-slate-100 hover:border-brand-blue hover:shadow-sm transition-all group"
              >
                <span className="text-xs font-bold text-brand-blue">{s.abbr}</span>
                <span className="text-sm font-semibold text-brand-dark group-hover:text-brand-blue transition-colors leading-tight">{s.name}</span>
                <span className="text-[11px] text-slate-400 mt-0.5 leading-tight">{s.cities[0]} · {s.cities[1]}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Provider Finder ── */}
      <section className="section">
        <div className="container-page max-w-xl">
          <ProviderFinder />
        </div>
      </section>

      {/* ── Calculator ── */}
      <CostCalculator />

      {/* ── FAQ ── */}
      <div className="section-alt">
        <FaqSection items={faqs} />
      </div>
    </>
  )
}
