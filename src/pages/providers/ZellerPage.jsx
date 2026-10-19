import { Link } from 'react-router-dom'
import providers from '../../data/providers.json'
import RelatedLinks from '../../components/RelatedLinks'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import FaqSection from '../../components/FaqSection'
import SetupSteps from '../../components/SetupSteps'
import ComparisonTable from '../../components/ComparisonTable'
import ProviderVerdict from '../../components/ProviderVerdict'
import Meta from '../../components/Meta'
import AffiliateButton from '../../components/AffiliateButton'
import StickyProviderBar from '../../components/StickyProviderBar'
import SectionNav from '../../components/SectionNav'
import ProviderHero from '../../components/ProviderHero'

const crumbs = [
  { label: 'Home', href: '/' },
  { label: 'All Providers', href: '/providers' },
  { label: 'Zeller Review' },
]

const faqs = [
  { q: 'Does Zeller work without WiFi?', a: 'Yes — Zeller Terminal 1x supports an optional SIM plan (Optus, $15/month, no lock-in). The terminal operates on Optus mobile data, independently of any customer WiFi or phone hotspot.' },
  { q: 'What is Zeller\'s in-person rate?', a: '1.4% including GST for ordinary standalone in-person Terminal payments, with no fixed per-transaction fee. Online Payment Links and invoice payments are separate products. Zeller’s Payment Links page currently shows conflicting headline and FAQ rates; confirm the current rate before relying on it.' },
  { q: 'How does Zeller settlement depend on the account?', a: 'Zeller advertises nightly settlement to its Transaction Account. Settlement to a nominated external bank account is next business day, subject to provider conditions.' },
  { q: 'What is the Zeller Terminal 1x price?', a: '$99 including GST is the current displayed offer for either Terminal 1x or Terminal 2, against a displayed regular price of $199. Tap to Pay requires a compatible phone rather than a separate terminal; processing and phone/data costs still apply.' },
  { q: 'Is Zeller good for glaziers and electricians?', a: 'The optional Optus SIM reduces dependence on customer WiFi where mobile coverage is available. It does not solve zero-signal job sites: Zeller requires an active internet connection and has no offline mode.' },
  { q: 'Can my whole team use Zeller?', a: 'Yes — you can issue multiple Zeller Terminals to different team members. All payments settle centrally into your Zeller Transaction Account, with a full transaction log per device. No expensive per-terminal rental fees — you just buy the hardware outright.' },
  { q: 'Can I accept payments over the phone?', a: 'Zeller lists MOTO (mail order / telephone order) payments separately at 1.7% including GST. Confirm eligibility and the relevant Virtual Terminal terms; this is separate from ordinary in-person Terminal payments and Payment Links.' },
  { q: 'Can I get a lower rate than 1.4%?', a: 'Zeller offers custom pricing for eligible businesses. Its ordinary standalone Terminal rate is 1.4% including GST. Compare complete costs: Tyro also publishes 1.3% standard in-person pricing plus mandatory terminal rental.' },
  { q: 'Can I pass the fee on to my customer?', a: 'Zeller says it disabled card surcharging on 1 October 2026. Ordinary card-payment comparisons must include merchant processing fees; do not assume these can be passed to the customer.' },
]

const setupSteps = [
  { title: 'Sign up online', body: 'Create your Zeller account at myzeller.com/au. Australian business (ABN required). Approval typically within 24 hours.' },
  { title: 'Order Terminal 1x', body: 'Confirm the current Terminal 1x offer ($99 incl. GST when checked). The optional Optus SIM costs $15 including the first month, then $15/month including GST; check coverage before ordering.' },
  { title: 'Set up your Zeller Transaction Account', body: 'Choose a Zeller Transaction Account for advertised nightly settlement, or a nominated external account for next-business-day settlement. Confirm the applicable conditions.' },
  { title: 'Set up Tap to Pay (optional)', body: 'Download the Zeller app on your iPhone or Android. Enable Tap to Pay — accept cards on your phone immediately, no hardware wait.' },
  { title: 'Configure payment links', body: 'In the dashboard, set up your payment link template. Send via SMS or email for remote payment. Useful for deposits, absent clients, and after-hours invoicing.' },
  { title: 'Add Zeller Invoice (optional)', body: 'Enable invoicing from the dashboard. Send itemised tax invoices with a built-in payment link — client pays directly from the invoice.' },
]

const SITE = 'https://tradiepayau.directory'
const _p = providers.find(p => p.id === 'zeller')
const lastVerified = _p?.lastVerified ?? '2026-04-05'
const lastVerifiedDisplay = new Date(lastVerified).toLocaleString('en-AU', { month: 'long', year: 'numeric' })
const pricingVerifiedDisplay = _p?.pricingLastVerified
  ? new Date(_p.pricingLastVerified).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  : 'Not verified'
const jsonLd = [
  { '@context': 'https://schema.org', '@type': 'Review', inLanguage: 'en-AU', name: 'Zeller for Australian Tradies — Full Review (2026)', description: 'Published 1.4% standalone Terminal rate, optional SIM connectivity, and settlement account choices. Everything an Australian tradie needs to know about Zeller EFTPOS.', url: `${SITE}/providers/zeller`, datePublished: '2026-01-15', dateModified: lastVerified, reviewRating: { '@type': 'Rating', ratingValue: '4.8', bestRating: '5', worstRating: '1' }, itemReviewed: { '@type': 'FinancialService', name: 'Zeller', url: 'https://www.myzeller.com/au', description: 'Australian EFTPOS and business banking provider offering flat-rate card payments, SIM-enabled terminals, with account-dependent settlement.', aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '3', bestRating: '5', worstRating: '1' } }, author: { '@type': 'Organization', name: 'TradiePay AU Editorial Team', url: `${SITE}/about` }, publisher: { '@type': 'Organization', name: 'TradiePay AU', url: SITE } },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: 'All Providers', item: `${SITE}/providers` }, { '@type': 'ListItem', position: 3, name: 'Zeller Review', item: `${SITE}/providers/zeller` }] },
  { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to set up Zeller for your trade business', step: setupSteps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.body })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
]

export default function ZellerPage() {
  return (
    <>
      <Meta
        title="Zeller for Australian Tradies — Full Review (2026)"
        description="Published 1.4% standalone Terminal rate, optional SIM connectivity, and settlement account choices. Everything an Australian tradie needs to know about Zeller EFTPOS."
        canonical="/providers/zeller"
        ogType="article"
        jsonLd={jsonLd}
      />

      <ProviderHero
        providerId="zeller"
        heading="Zeller for Tradies — Full Review (2026)"
        subheading="Published 1.4% Terminal rate. Optional SIM connectivity. Nightly settlement to a Zeller account. Here's everything a tradie needs to know about Zeller."
        bgImage="/zeller-hero.webp"
        bgImageAlt="Tradie holding a Zeller Terminal beside his work ute"
        rating={4.8}
        crumbs={crumbs}
        keyStats={[
          { label: 'Rate', value: '1.4%' },
          { label: 'Hardware offer', value: '$99 incl. GST' },
          { label: 'SIM', value: '$15/mo' },
        ]}
        signupLabel="Get Zeller →"
        signupIntent="signup"
        signupTrust="ABN required · No lock-in · Typically approved within 24 hrs"
        socialProof="100,000+ Australian businesses"
        lastVerifiedDisplay={lastVerifiedDisplay}
        navItems={[
          { href: '#fees', label: 'Fees' },
          { href: '#hardware', label: 'Hardware' },
          { href: '#connectivity', label: 'Connectivity' },
          { href: '#settlement', label: 'Settlement' },
          { href: '#setup', label: 'Setup' },
          { href: '#faq', label: 'FAQ' },
        ]}
        shareTitle="Zeller for Tradies — Full Review (2026)"
        shareText="Published 1.4% standalone Terminal rate, optional SIM connectivity, and settlement account choices. See if Zeller is right for your trade."
        shareUrl="https://tradiepayau.directory/providers/zeller"
      />
      <StickyProviderBar providerId="zeller" />
      <p className="container-page pt-4 text-xs text-slate-500">Selected pricing and connectivity checked {pricingVerifiedDisplay}. Broader review date shown above. <a href="https://www.myzeller.com/au/pricing" target="_blank" rel="noopener noreferrer" className="text-brand-blue underline">Official pricing and conditions</a>.</p>
      <SectionNav sections={[{id:'fees',label:'Fees'},{id:'hardware',label:'Hardware'},{id:'connectivity',label:'Connectivity'},{id:'settlement',label:'Settlement'},{id:'setup',label:'Setup'},{id:'faq',label:'FAQ'}]} cta={<AffiliateButton providerId="zeller" label="section-nav" campaign="provider-nav" intent="signup" className="px-3 py-1.5 bg-brand-blue text-white text-xs font-semibold rounded-xl hover:bg-blue-600 transition-colors">Get Zeller →</AffiliateButton>} />
      <ProviderVerdict providerId="zeller" />

      {/* Quick Summary */}
      <section className="container-page pt-8">
        <div className="lg-blue rounded-2xl p-5 mb-2">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-blue mb-3">At a Glance</p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center mb-4">
            {[
              { label: 'In-person rate', value: '1.4%' },
              { label: 'Hardware offer', value: '$99 incl. GST' },
              { label: 'Monthly fee', value: '$0' },
              { label: 'SIM connectivity', value: '$15/mo' },
              { label: 'Settlement', value: 'Account dependent' },
            ].map((s, i) => (
              <div key={i} className="bg-white/70 rounded-xl p-3">
                <span className="block text-[11px] text-slate-500 mb-1">{s.label}</span>
                <span className="block text-sm font-bold text-brand-dark">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-2 text-xs">
            <span className="flex-1 bg-green-50 border border-green-200 rounded-xl px-3 py-2 text-green-800">
              <strong>Best for:</strong> Tradies without reliable WiFi where the optional Optus SIM has coverage
            </span>
            <span className="flex-1 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-amber-800">
              <strong>Skip if:</strong> Your sites have no internet connection — Zeller has no offline mode
            </span>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="section container-page">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            { label: 'In-person rate', value: '1.4%', highlight: true },
            { label: 'Monthly fee', value: '$0' },
            { label: 'Settlement', value: 'Account dependent' },
            { label: 'Aussie businesses', value: '100,000+' },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.07 }}
              className="lg-light rounded-xl p-4 text-center"
            >
              <span className="block text-xs text-slate-500 mb-1">{s.label}</span>
              <span className={`block text-lg font-bold ${s.highlight ? 'text-brand-blue' : 'text-brand-dark'}`}>{s.value}</span>
            </motion.div>
          ))}
        </div>

        <div className="prose-sm max-w-none text-slate-600 space-y-4">
          <p>Zeller is an Australian fintech (Melbourne, founded 2020) built specifically for the Australian market. For tradies, it ticks the three boxes that matter most: a published 1.4% standalone Terminal rate including GST, optional SIM connectivity where mobile coverage is available, and advertised nightly settlement into a Zeller account. More than 100,000 Australian businesses are already using it.</p>
          <p>Unlike setting up merchant facilities with a bank — which is complex, slow, and often requires paperwork — Zeller approval is typically fast — just your ABN, online. Its fit depends on total costs, receipt needs and local mobile coverage. The 1.4% processing rate is not a claim that Zeller is cheapest for every business.</p>
        </div>

        {/* Product ecosystem */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
          {[
            { emoji: '📱', title: 'Free invoicing', body: 'Send itemised tax invoices with a built-in pay-now link' },
            { emoji: '🏦', title: 'Transaction account', body: 'Business account with advertised nightly settlement, subject to conditions' },
            { emoji: '💳', title: 'Debit card', body: 'Free Mastercard to spend your settled funds immediately' },
            { emoji: '👥', title: 'Team terminals', body: 'Multiple devices, one account — no per-terminal rental' },
          ].map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.07 }}
              className="lg-light rounded-xl p-4"
            >
              <span className="text-2xl mb-2 block">{p.emoji}</span>
              <h4 className="font-semibold text-brand-dark text-sm mb-1">{p.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonial */}
        <blockquote className="mt-8 infobox">
          <p className="text-slate-700 text-sm leading-relaxed italic">"Setting up merchant facilities with a bank is a complex process — Zeller was better commercially than any bank. From purchase through set-up, the experience was seamless from the very first transaction."</p>
          <footer className="mt-2 text-xs text-slate-500 not-italic">— Tim, Zeller merchant</footer>
        </blockquote>

        {/* Case study */}
        <div className="mt-6 bg-green-50 border border-green-200 rounded-2xl p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-green-700 mb-2">Illustrative savings example</p>
          <p className="text-sm text-green-900 font-semibold mb-1">Electrician doing $12,000/month in card payments</p>
          <p className="text-sm text-green-800">At Zeller's 1.4%, total processing costs = <strong>$168/month</strong>. At Square's 1.6%, that would be $192/month. The processing-fee difference is <strong>$24/month ($288/year)</strong>. This example excludes hardware, optional SIM costs and other services; a Zeller SIM adds $15/month.</p>
        </div>

        {/* Author credentials */}
        <p className="mt-5 text-xs text-slate-400">
          Reviewed by the <strong>TradiePay AU Editorial Team</strong> — broader review dated {lastVerifiedDisplay}. Selected pricing and connectivity checks are dated separately above. Rankings are editorially independent.
        </p>
      </section>

      {/* Fees */}
      <section id="fees" className="section section-alt">
        <div className="container-page">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-2xl font-bold text-brand-dark mb-6"
          >
            Zeller Fees
          </motion.h2>
          <ComparisonTable
            headers={['Payment type', 'Rate', 'Fixed fee', 'Notes']}
            rows={[
              { highlight: true, cells: ['Standalone Terminal in-person', '1.4% incl. GST', '$0', 'Terminal 1x or Terminal 2; merchant pays processing fees'] },
              { cells: ['Payment links', 'Confirm current rate', 'Confirm with Zeller', 'Headline and FAQ rates conflict on the official product page'] },
              { cells: ['Invoice payments', 'Confirm applicable rate', 'Confirm with Zeller', 'Separate product and eligibility-limited promotions; not the Terminal rate'] },
              { cells: ['Monthly fee', '$0', '—', 'No monthly or account fee'] },
              { cells: ['SIM plan', '$15/mo', '—', 'Optus network, no lock-in, optional'] },
              { cells: ['MOTO', '1.7% incl. GST', '—', 'Separate mail/telephone-order payment product'] },
            ]}
          />
        </div>
      </section>

      {/* Hardware */}
      <section id="hardware" className="section container-page">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold text-brand-dark mb-6"
        >
          Hardware Options
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            {
              name: 'Terminal 1x',
              price: '$99 incl. GST offer',
              best: 'Current offer; displayed regular price $199',
              featured: true,
              features: ['Receipt printer (paper roll)', 'WiFi + Ethernet + SIM', '1,300+ transaction battery', 'Landscape touchscreen'],
            },
            {
              name: 'Terminal 2',
              price: '$99 incl. GST offer',
              best: 'Paperless; displayed regular price $199',
              featured: false,
              features: ['No receipt printer — digital only', 'WiFi + Ethernet + SIM', '1,300+ transaction battery', 'Larger display'],
            },
            {
              name: 'Tap to Pay',
              price: '$0 hardware',
              best: 'Compatible phone required; processing/data costs apply',
              featured: false,
              features: ['Use your iPhone or Android', '1.4% rate, same as Terminal', 'No hardware to carry', 'Phone battery is your dependency'],
            },
          ].map((hw, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.07 }}
              whileHover={{ y: -3 }}
              className={hw.featured ? 'lg-blue rounded-2xl p-5' : 'lg-light rounded-2xl p-5'}
            >
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-bold text-brand-dark">{hw.name}</h3>
                {hw.featured && <span className="badge badge-gold">Best pick</span>}
              </div>
              <p className="text-2xl font-bold text-brand-blue mb-3">{hw.price}</p>
              <p className="text-xs text-slate-500 mb-3">{hw.best}</p>
              <ul className="space-y-1.5 text-xs text-slate-600">
                {hw.features.map((f, j) => (
                  <li key={j} className="flex gap-1.5 items-center">
                    <Check size={14} className="text-brand-green inline mr-1 flex-shrink-0" />{f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Connectivity */}
      <section id="connectivity" className="section section-alt">
        <div className="container-page">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-2xl font-bold text-brand-dark mb-6"
          >
            Connectivity for Tradie Job Sites
          </motion.h2>
          <div className="overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Site type</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Recommendation</th>
                  <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden sm:table-cell">Zeller SIM works?</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { site: '🏠 Residential suburban', rec: 'Use available WiFi, hotspot or optional SIM after checking the connection', sim: 'Check coverage' },
                  { site: '🏗️ New estate (no WiFi)', rec: 'Optional SIM or phone hotspot requires mobile coverage', sim: 'Check coverage' },
                  { site: '🏢 Commercial / high-rise', rec: 'Test WiFi and mobile signal at the actual payment location', sim: 'Test first' },
                  { site: '⚡ Mechanical rooms / switchboards', rec: 'SIM plan. Test before quoting — Square as backup for dead zones', sim: '⚠️ Test first' },
                  { site: '🕳️ Underground / basement', rec: 'If all connections fail, Zeller cannot accept payments offline', sim: 'Test first' },
                  { site: '🌾 Rural / remote', rec: 'Check Optus coverage map — Square offline as backup', sim: '⚠️ Check map' },
                ].map((row, i) => (
                  <tr key={i} className={`border-b border-slate-100 last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}>
                    <td className="px-4 py-3 font-medium text-brand-dark text-xs sm:text-sm">{row.site}</td>
                    <td className="px-4 py-3 text-slate-600 text-xs sm:text-sm">{row.rec}</td>
                    <td className="px-4 py-3 text-center text-xs font-medium hidden sm:table-cell">{row.sim}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-5 breakeven-box">
            <strong>Two-device strategy:</strong> For known coverage gaps, consider a compatible offline-payment option as a backup. Neither Zeller nor Square Free POS has a base monthly fee, but the Zeller SIM costs $15/month and Square offline payments must reconnect within 24 hours of the first offline payment; declined or expired payments remain your risk.
          </div>
        </div>
      </section>

      {/* Settlement */}
      <section id="settlement" className="section container-page">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold text-brand-dark mb-4"
        >
          Settlement Speed
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="bg-green-50 border border-green-200 rounded-xl p-5">
            <h3 className="font-bold text-green-800 mb-2">Nightly to a Zeller account</h3>
            <p className="text-sm text-green-700">Zeller advertises nightly settlement into a <strong>Zeller Transaction Account</strong>, subject to its settlement conditions. Do not assume funds are available immediately after a customer pays.</p>
          </div>
          <div className="lg-light rounded-xl p-5">
            <h3 className="font-bold text-brand-dark mb-2">External bank: next business day</h3>
            <p className="text-sm text-slate-600">Settlement to a nominated external bank account is next business day, subject to provider conditions. Confirm the settlement account and timing that apply to your business.</p>
          </div>
        </div>
      </section>

      {/* Setup */}
      <section id="setup" className="section section-alt">
        <div className="container-page">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-2xl font-bold text-brand-dark mb-6"
          >
            How to Get Set Up
          </motion.h2>
          <SetupSteps steps={setupSteps} collapsible />
        </div>
      </section>

      {/* FAQ */}

      {/* CTA */}
      <section className="section section-alt">
        <div className="container-page">
          <div className="bg-brand-dark rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="flex-1">
              <h2 className="text-xl font-bold text-white mb-1">Ready to get started with Zeller?</h2>
              <p className="text-slate-400 text-sm">Apply online with your ABN — approval typically within 24 hours.</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                {['No monthly fee', 'No lock-in contract', '1.4% in-person rate'].map(t => (
                  <span key={t} className="text-xs text-slate-500">✓ {t}</span>
                ))}
              </div>
            </div>
            <AffiliateButton providerId="zeller" label="page-cta" intent="signup" className="btn-primary flex-shrink-0">
              Create Zeller account →
            </AffiliateButton>
          </div>
          <p className="text-xs text-slate-400 mt-3 px-1">TradiePay AU may earn a commission if you sign up — this does not affect your pricing or terms.</p>

          {/* Not sure? Take the quiz */}
          <div className="mt-5 flex items-center justify-between bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4">
            <div>
              <p className="text-sm font-semibold text-brand-dark">Not sure Zeller is right for you?</p>
              <p className="text-xs text-slate-500 mt-0.5">Answer 3 questions — get a personalised recommendation.</p>
            </div>
            <Link to="/#finder" className="text-sm font-semibold text-brand-blue hover:underline whitespace-nowrap ml-4">
              Take the quiz →
            </Link>
          </div>

          {/* Head-to-head */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">Compare Zeller head-to-head</p>
            <div className="flex flex-wrap gap-2">
              <Link to="/compare/zeller-vs-square" className="text-sm font-medium text-slate-500 hover:text-brand-blue border border-slate-200 hover:border-brand-blue px-3 py-2 rounded-xl transition-all">Zeller vs Square →</Link>
            <Link to="/compare/zeller-vs-stripe" className="text-sm font-medium text-slate-500 hover:text-brand-blue border border-slate-200 hover:border-brand-blue px-3 py-2 rounded-xl transition-all">Zeller vs Stripe →</Link>
            <Link to="/compare/zeller-vs-tyro" className="text-sm font-medium text-slate-500 hover:text-brand-blue border border-slate-200 hover:border-brand-blue px-3 py-2 rounded-xl transition-all">Zeller vs Tyro →</Link>
            </div>
          </div>
        </div>
      </section>

      <FaqSection items={faqs} title="Zeller FAQ" />

      {/* Compare chips */}
      <section className="section-alt py-8">
        <div className="container-page max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">Compare Zeller vs.</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Square', href: '/compare/zeller-vs-square' },
              { label: 'Stripe', href: '/compare/zeller-vs-stripe' },
              { label: 'Tyro', href: '/compare/zeller-vs-tyro' },
              { label: 'Shift4', href: '/compare/zeller-vs-shift4' },
            ].map(c => (
              <Link key={c.href} to={c.href} className="inline-flex items-center gap-1 px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-semibold text-brand-dark hover:border-brand-blue hover:text-brand-blue transition-all">
                Zeller vs {c.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <RelatedLinks slug="zeller" type="provider" />
    </>
  )
}
