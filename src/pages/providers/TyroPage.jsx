import { Link } from 'react-router-dom'
import providers from '../../data/providers.json'
import RelatedLinks from '../../components/RelatedLinks'
import { motion } from 'framer-motion'
import FaqSection from '../../components/FaqSection'
import ComparisonTable from '../../components/ComparisonTable'
import ProviderVerdict from '../../components/ProviderVerdict'
import Meta from '../../components/Meta'
import AffiliateButton from '../../components/AffiliateButton'
import SetupSteps from '../../components/SetupSteps'
import StickyProviderBar from '../../components/StickyProviderBar'
import SectionNav from '../../components/SectionNav'
import ProviderHero from '../../components/ProviderHero'

const crumbs = [
  { label: 'Home', href: '/' },
  { label: 'All Providers', href: '/providers' },
  { label: 'Tyro Review' },
]


const setupSteps = [
  { title: 'Compare the standard plan or request a custom quote', body: 'Standard Pro-series in-person pricing is 1.3% including GST, plus terminal rental: Pro Lite $19/month or Pro Key/Touch $29/month including GST. Custom pricing is available above $20,000/month; compare account terms and card mix.' },
  { title: 'Review the merchant agreement carefully', body: 'Confirm the recurring terminal rental, applicable account terms, card exclusions and any cancellation conditions in writing. Separate introductory offers and custom quotes have their own terms.' },
  { title: 'Integrate with your field service software', body: 'If you use ServiceM8, simPRO, AroFlo, or Fergus, connect Tyro in the software settings. Payments will sync automatically without manual reconciliation.' },
  { title: 'Set up Tyro Payment Links', body: 'Enable Tyro\'s payment link feature for remote billing. The rate is 1.4% including GST — competitive for invoice-heavy trade businesses.' },
  { title: 'Configure settlement account', body: 'Select your settlement account. Same-day/seven-day settlement requires an eligible Tyro Transaction Account and Tyro-settled funds, subject to cutoff and other conditions. Confirm timing for an external bank.' },
]
const faqs = [
  { q: 'What is Tyro\'s in-person rate?', a: 'Standard Pro-series in-person EFTPOS is 1.3% including GST, plus terminal rental: Pro Lite $19/month or Pro Key/Touch $29/month including GST. Custom pricing above $20,000/month and introductory promotions have separate terms.' },
  { q: 'What is Tyro\'s Payment Links rate?', a: 'Payment Links are a separate online product at 1.4% including GST for eligible merchants and supported cards. Visa, Mastercard and Amex OptBlue are included; Amex Classic direct agreements have separate Amex fees plus a Tyro switch fee. Payment Links require an eligible Tyro relationship.' },
  { q: 'Is Tyro good for tradies?', a: 'Tyro suits tradies who invoice heavily via payment links rather than tap on site, or those already integrated with a POS system that partners with Tyro (like ServiceM8 or simPRO). For on-site payments, compare Tyro\'s published 1.3% processing plus terminal rental with each alternative\'s complete costs.' },
  { q: 'Does Tyro have same-day settlement?', a: 'Same-day and seven-day settlement is available to an eligible Tyro Transaction Account for Tyro-settled funds, subject to cutoff and other conditions. Confirm the timing for your chosen external bank.' },
  { q: 'Does Tyro terminal have a built-in SIM?', a: 'Pro terminals include mobile backup. Confirm coverage with Tyro; the carrier was not established in this pricing review. Mobile backup requires signal and is not evidence of offline payment support.' },
  { q: 'Does Tyro have a monthly fee?', a: 'Yes — standard Pro Lite rental is $19/month including GST; Pro Key and Pro Touch are $29/month including GST. These are recurring rental charges, separate from the 1.3% in-person processing fee. Introductory offers have separate eligibility and end dates.' },
  { q: 'Is Tyro regulated as a bank in Australia?', a: 'Yes — Tyro holds an Australian banking licence and is regulated by APRA. This gives it bank-grade security and compliance obligations. For tradies, this means your merchant account is held with a regulated institution — different to Zeller and Square, which are registered payment service providers.' },
  { q: 'What trade software integrates with Tyro?', a: 'Tyro integrates with ServiceM8, simPRO, AroFlo, Fergus, and several other field service management platforms. If you already use one of these tools, Tyro may offer the most seamless payment workflow — invoices and payments sync automatically without manual reconciliation.' },
]

const SITE = 'https://tradiepayau.directory'
const _p = providers.find(p => p.id === 'tyro')
const lastVerified = _p?.lastVerified ?? '2026-04-05'
const lastVerifiedDisplay = new Date(lastVerified).toLocaleString('en-AU', { month: 'long', year: 'numeric' })
const pricingVerifiedDisplay = _p?.pricingLastVerified
  ? new Date(_p.pricingLastVerified).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  : 'Not verified'
const jsonLd = [
  { '@context': 'https://schema.org', '@type': 'Review', inLanguage: 'en-AU', name: 'Tyro for Australian Tradies — Full Review (2026)', description: "Strong Australian bank-grade footprint and competitive payment links. Standard in-person pricing is 1.3% incl. GST plus terminal rental — here's what tradies need to know.", url: `${SITE}/providers/tyro`, datePublished: '2026-01-15', dateModified: lastVerified, reviewRating: { '@type': 'Rating', ratingValue: '3.8', bestRating: '5', worstRating: '1' }, itemReviewed: { '@type': 'FinancialService', name: 'Tyro', url: 'https://www.tyro.com', description: 'Australian specialist bank offering EFTPOS terminals, payment links, and merchant services for SMEs with bank-grade infrastructure.', aggregateRating: { '@type': 'AggregateRating', ratingValue: '3.8', reviewCount: '3', bestRating: '5', worstRating: '1' } }, author: { '@type': 'Organization', name: 'TradiePay AU Editorial Team', url: `${SITE}/about` }, publisher: { '@type': 'Organization', name: 'TradiePay AU', url: SITE } },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: 'All Providers', item: `${SITE}/providers` }, { '@type': 'ListItem', position: 3, name: 'Tyro Review', item: `${SITE}/providers/tyro` }] },
    { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to set up Tyro for your trade business', step: setupSteps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.body })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
]

export default function TyroPage() {
  return (
    <>
      <Meta
        title="Tyro for Australian Tradies — Full Review (2026)"
        description="Strong Australian bank-grade footprint and competitive payment links. Standard in-person pricing is 1.3% incl. GST plus terminal rental — here's what tradies need to know."
        canonical="/providers/tyro"
        ogType="article"
        jsonLd={jsonLd}
      />

      <ProviderHero
        providerId="tyro"
        heading="Tyro for Tradies — Full Review (2026)"
        subheading="Strong Australian bank-grade footprint. Competitive payment links. Standard in-person pricing is 1.3% incl. GST plus terminal rental."
        bgImage="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=900&h=560&fit=crop&crop=center&q=80"
        bgImageAlt=""
        rating={3.8}
        crumbs={crumbs}
        keyStats={[
          { label: 'In-person', value: '1.3% + rental' },
          { label: 'SIM', value: '✓ Built-in' },
          { label: 'Links', value: '1.4%' },
        ]}
        signupLabel="Apply for Tyro →"
        signupIntent="signup"
        signupTrust="ABN required · APRA-regulated bank · Volume rates available"
        lastVerifiedDisplay={lastVerifiedDisplay}
        navItems={[
          { href: '#fees', label: 'Fees' },
          { href: '#when-to-use', label: 'When to Use' },
          { href: '#faq', label: 'FAQ' },
        ]}
        shareTitle="Tyro for Tradies — Full Review (2026)"
        shareText="Australian bank-grade EFTPOS with competitive payment links for tradies."
        shareUrl="https://tradiepayau.directory/providers/tyro"
      />

      <StickyProviderBar providerId="tyro" />
      <p className="container-page pt-4 text-xs text-slate-500">Selected pricing and connectivity checked {pricingVerifiedDisplay}. Broader review date shown above. <a href="https://www.tyro.com/merchant-payment-costs/" target="_blank" rel="noopener noreferrer" className="text-brand-blue underline">Official pricing and conditions</a>.</p>
      <SectionNav sections={[{id:'fees',label:'Fees'},{id:'when-to-use',label:'When to Use'},{id:'faq',label:'FAQ'}]} cta={<AffiliateButton providerId="tyro" label="section-nav" campaign="provider-nav" intent="signup" className="px-3 py-1.5 bg-brand-blue text-white text-xs font-semibold rounded-xl hover:bg-blue-600 transition-colors">Apply for Tyro →</AffiliateButton>} />

      {/* Quick Summary */}
      <section className="container-page pt-8">
        <div className="lg-light rounded-2xl p-5 border border-slate-200 mb-2">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">At a Glance</p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center mb-4">
            {[
              { label: 'In-person rate', value: '1.3% incl. GST' },
              { label: 'Payment links', value: '1.4% incl. GST' },
              { label: 'Pro Lite rental', value: '$19/mo incl. GST' },
              { label: 'SIM connectivity', value: '✓ Built-in' },
              { label: 'Settlement', value: 'Eligible Tyro account' },
            ].map((s, i) => (
              <div key={i} className="bg-white rounded-xl p-3 border border-slate-100">
                <span className="block text-[11px] text-slate-500 mb-1">{s.label}</span>
                <span className="block text-sm font-bold text-brand-dark">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-2 text-xs">
            <span className="flex-1 bg-green-50 border border-green-200 rounded-xl px-3 py-2 text-green-800">
              <strong>Best for:</strong> High-volume businesses with field service software integration (ServiceM8, simPRO)
            </span>
            <span className="flex-1 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-amber-800">
              <strong>Skip if:</strong> You want to own a terminal outright — Pro-series rental adds a recurring cost
            </span>
          </div>
        </div>
      </section>

      <section className="section container-page">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            { label: 'In-person rate', value: '1.3% incl. GST' },
            { label: 'Payment links', value: '1.4% incl. GST', highlight: true },
            { label: 'Settlement', value: 'Eligible Tyro account' },
            { label: 'Support', value: '7 days/week' },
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
              <span className={`block text-lg font-bold ${s.highlight ? 'text-brand-green' : 'text-brand-dark'}`}>{s.value}</span>
            </motion.div>
          ))}
        </div>

        <div className="breakeven-box mb-8">
          <h3 className="font-bold text-amber-900 mb-2">Standard pricing and rental</h3>
          <p className="text-amber-800">Tyro publishes 1.3% including GST for standard in-person EFTPOS, plus Pro Lite rental at $19/month or Pro Key/Touch at $29/month including GST. Custom rates and limited introductory offers are separate from this baseline; confirm your written terms before signing.</p>
        </div>

        <div className="text-sm text-slate-600 space-y-3">
          <p>Tyro is a fully licensed Australian bank (AFSL 571048) with a strong footprint in the Australian business payments space. For tradies, its Pro-series terminals offer published standard pricing and included mobile backup. Its separate Payment Links product is 1.4% including GST for eligible merchants and supported cards, with separate Amex Classic terms.</p>
          <p>The recurring terminal rental matters when comparing total costs. Payment Links pricing must not be used as a proxy for in-person EFTPOS, and mobile backup must not be treated as offline acceptance.</p>
        </div>
      </section>

      <section id="when-to-use" className="section section-alt">
        <div className="container-page">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-2xl font-bold text-brand-dark mb-6"
          >
            When Tyro Makes Sense
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: 'You invoice more than you tap on site', body: 'For eligible Tyro merchants, Payment Links can collect remote deposits at 1.4% including GST for supported cards. Confirm eligibility, Amex terms and your terminal/account costs; this is a separate online product.' },
              { title: 'You\'re integrated with a Tyro-partner job management system', body: 'Tyro integrates with job management software like ServiceM8, simPRO, and Fergus. If you\'re already on one of these platforms, the Tyro integration may reduce admin.' },
              { title: 'You want bank-grade security', body: 'Tyro is a fully licensed Australian bank, not just a payment processor. If bank-grade regulatory oversight matters to your business, Tyro provides it.' },
              { title: 'You need 7-day support', body: 'Tyro\'s support is available 7 days a week with extended hours. Verify current hours with Tyro — generally broader coverage than Zeller\'s business hours.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
                whileHover={{ y: -3 }}
                className="lg-light rounded-2xl p-5"
              >
                <h3 className="font-semibold text-brand-dark mb-2 text-sm">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fees table */}
      <section id="fees" className="section section-alt">
        <div className="container-page">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-2xl font-bold text-brand-dark mb-2"
          >
            Tyro Fees
          </motion.h2>
          <p className="text-sm text-slate-500 mb-5">Standard in-person pricing is 1.3% incl. GST plus terminal rental — compare processing, rental and applicable product conditions.</p>
          <ComparisonTable
            headers={['Payment type', 'Rate', 'Fixed fee', 'Notes']}
            rows={[
              { cells: ['Standard Pro-series in-person', '1.3% incl. GST', '$0', 'Plus mandatory terminal rental; custom quotes and promotions excluded'] },
              { highlight: true, cells: ['Online Payment Links', '1.4% incl. GST', '$0', 'Eligible Tyro relationship required; supported cards; Amex Classic has separate fees'] },
              { cells: ['Terminal rental', '$19 / $29 per month incl. GST', '—', 'Pro Lite / Pro Key or Touch; recurring rental, not a purchase'] },
              { cells: ['Settlement (Tyro a/c)', 'Same-day / seven-day eligible', '—', 'Tyro-settled funds; account, cutoff and other conditions apply'] },
              { cells: ['Settlement (external)', 'Confirm timing', '—', 'Check conditions for your nominated bank account'] },
            ]}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="section section-alt">
        <div className="container-page">
          <div className="bg-brand-dark rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="flex-1">
              <h2 className="text-xl font-bold text-white mb-1">Ready to get started with Tyro?</h2>
              <p className="text-slate-400 text-sm">Compare standard Pro-series pricing or request a custom quote; confirm all account and rental terms.</p>
            </div>
            <AffiliateButton providerId="tyro" label="page-cta" intent="signup" className="btn-primary flex-shrink-0">
              Apply for Tyro →
            </AffiliateButton>
          </div>
          <p className="text-xs text-slate-400 mt-3 px-1">TradiePay AU may earn a commission if you sign up — this does not affect your pricing or terms.</p>
          <div className="mt-5 flex items-center justify-between bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4">
            <div>
              <p className="text-sm font-semibold text-brand-dark">Not sure Tyro is right for you?</p>
              <p className="text-xs text-slate-500 mt-0.5">Answer 3 questions — get a personalised recommendation.</p>
            </div>
            <Link to="/#finder" className="text-sm font-semibold text-brand-blue hover:underline whitespace-nowrap ml-4">
              Take the quiz →
            </Link>
          </div>

          {/* Head-to-head */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">Compare Tyro head-to-head</p>
            <div className="flex flex-wrap gap-2">
              <Link to="/compare/zeller-vs-tyro" className="text-sm font-medium text-slate-500 hover:text-brand-blue border border-slate-200 hover:border-brand-blue px-3 py-2 rounded-xl transition-all">Zeller vs Tyro →</Link>
            <Link to="/compare/square-vs-tyro" className="text-sm font-medium text-slate-500 hover:text-brand-blue border border-slate-200 hover:border-brand-blue px-3 py-2 rounded-xl transition-all">Square vs Tyro →</Link>
            <Link to="/compare/stripe-vs-tyro" className="text-sm font-medium text-slate-500 hover:text-brand-blue border border-slate-200 hover:border-brand-blue px-3 py-2 rounded-xl transition-all">Stripe vs Tyro →</Link>
            <Link to="/compare/tyro-vs-shift4" className="text-sm font-medium text-slate-500 hover:text-brand-blue border border-slate-200 hover:border-brand-blue px-3 py-2 rounded-xl transition-all">Tyro vs Shift4 →</Link>
            </div>
          </div>
        </div>
      </section>

      
      {/* Setup */}
      <section id="setup" className="section section-alt">
        <div className="container-page">
          <h2 className="text-2xl font-bold text-brand-dark mb-6">How to Get Set Up with Tyro</h2>
          <SetupSteps steps={setupSteps} collapsible />
        </div>
      </section>

      <FaqSection items={faqs} title="Tyro FAQ" />

      {/* Compare chips */}
      <section className="section-alt py-8">
        <div className="container-page max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">Compare Tyro vs.</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Zeller', href: '/compare/zeller-vs-tyro' },
              { label: 'Square', href: '/compare/square-vs-tyro' },
              { label: 'Stripe', href: '/compare/stripe-vs-tyro' },
              { label: 'Shift4', href: '/compare/tyro-vs-shift4' },
            ].map(c => (
              <Link key={c.href} to={c.href} className="inline-flex items-center gap-1 px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-semibold text-brand-dark hover:border-brand-blue hover:text-brand-blue transition-all">
                Tyro vs {c.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <RelatedLinks slug="tyro" type="provider" />
    </>
  )
}
