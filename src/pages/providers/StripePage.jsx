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
  { label: 'Stripe Review' },
]


const setupSteps = [
  { title: 'Create a Stripe account', body: 'Sign up at stripe.com/au. ABN required. Approval is typically same-day. Stripe\'s verification is stricter than Zeller — have your ID ready.' },
  { title: 'Order Stripe BBPOS WisePad 3', body: 'Purchase the Stripe BBPOS WisePad 3 ($89 excluding GST; $97.90 including GST) from the Stripe dashboard. It connects by Bluetooth to a compatible phone/tablet running a supported POS app or integration; app, device and data costs are separate.' },
  { title: 'Set up Stripe Invoicing', body: 'Enable Stripe Invoicing in the dashboard. Configure invoice templates with your ABN, payment terms, and automatic reminder schedules.' },
  { title: 'Configure payment links', body: 'Create payment link templates for deposits and remote billing. Stripe payment links work on any device and can be embedded in your website or sent via SMS.' },
  { title: 'Integrate with your website (optional)', body: 'If you have a booking site, use Stripe\'s plugin (WordPress, Squarespace) or API to accept payments directly. This is Stripe\'s key advantage over other providers.' },
]
const faqs = [
  { q: 'Is Stripe good for tradies?', a: 'Stripe is best for tradies who need website integration, online booking deposits, or automated recurring billing. For simple on-site tap-and-go, Zeller\'s 1.4% rate beats Stripe\'s 1.65% + $0.10. Use Stripe when you need its API, recurring billing, or 24/7 support.' },
  { q: 'What is Stripe\'s in-person rate in Australia?', a: '1.65% + $0.10 per successful domestic-card charge through Stripe Terminal. Tap to Pay on your phone adds $0.15 per authorisation on top — making phone-only Stripe more expensive at volume.' },
  { q: 'Does Stripe have same-day settlement?', a: 'Payout timing varies by account and payout schedule. Check your Stripe Dashboard and account conditions before relying on a settlement date.' },
  { q: 'When should I use Stripe instead of Zeller?', a: 'Use Stripe when: (1) you have a website or booking system that needs payment API integration, (2) you have regular weekly/fortnightly clients and want fully automated recurring billing, or (3) you process international cards regularly.' },
  { q: 'Does Stripe have a monthly fee?', a: 'Standard Payments has no monthly base fee; optional services and integration costs may apply. Standard processing is 1.65% + $0.10 for domestic cards in person, or 1.65% + $0.30 for domestic online card payments. Invoicing and Billing services may charge separately. Current standard international cards are 3.5% + $0.10 for Terminal or 3.5% + $0.30 online. Currency conversion and optional services can add fees.' },
  { q: 'Can Stripe send automatic invoice reminders?', a: 'Yes — Stripe Invoicing supports automatic payment reminders on unpaid invoices. You can configure reminder sequences (e.g., 3 days before due, on due date, 7 days overdue). This is a significant advantage over Zeller for tradies with 14–30 day commercial invoicing terms.' },
  { q: 'Does Stripe work for taking deposits before a job starts?', a: 'Yes — Stripe payment links are the simplest way to collect a deposit. Send a link via SMS or email at booking confirmation. The customer pays online before you arrive. Payout timing depends on your account and schedule. Payment Links are an online/card-not-present product, separate from in-person Terminal pricing.' },
  { q: 'Can I use Stripe with my existing website or booking software?', a: 'Yes — Stripe has one of the most comprehensive API and plugin libraries available from any payment provider in Australia. If your website is on Squarespace, WordPress, or a custom build, Stripe likely has a direct integration. This is its core advantage over Zeller and Square for tradies with an online presence.' },
]

const SITE = 'https://tradiepayau.directory'
const _p = providers.find(p => p.id === 'stripe')
const lastVerified = _p?.lastVerified ?? '2026-04-05'
const lastVerifiedDisplay = new Date(lastVerified).toLocaleString('en-AU', { month: 'long', year: 'numeric' })
const pricingVerifiedDisplay = _p?.pricingLastVerified
  ? new Date(_p.pricingLastVerified).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  : 'Not verified'
const jsonLd = [
  { '@context': 'https://schema.org', '@type': 'Review', inLanguage: 'en-AU', name: 'Stripe for Australian Tradies — Full Review (2026)', description: 'Best for website integration, online deposits, and automated recurring billing. Not the cheapest on-site, but the most powerful for digital-first Australian tradie operations.', url: `${SITE}/providers/stripe`, datePublished: '2026-01-15', dateModified: lastVerified, reviewRating: { '@type': 'Rating', ratingValue: '4.2', bestRating: '5', worstRating: '1' }, itemReviewed: { '@type': 'FinancialService', name: 'Stripe', url: 'https://stripe.com/au', description: 'Global payments infrastructure provider offering API-first payment processing, EFTPOS readers, and automated invoicing in Australia.', aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.2', reviewCount: '3', bestRating: '5', worstRating: '1' } }, author: { '@type': 'Organization', name: 'TradiePay AU Editorial Team', url: `${SITE}/about` }, publisher: { '@type': 'Organization', name: 'TradiePay AU', url: SITE } },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: 'All Providers', item: `${SITE}/providers` }, { '@type': 'ListItem', position: 3, name: 'Stripe Review', item: `${SITE}/providers/stripe` }] },
    { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to set up Stripe for your trade business', step: setupSteps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.body })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
]

export default function StripePage() {
  return (
    <>
      <Meta
        title="Stripe for Australian Tradies — Full Review (2026)"
        description="Best for website integration, online deposits, and automated recurring billing. Not the cheapest on-site, but the most powerful for digital-first Australian tradie operations."
        canonical="/providers/stripe"
        ogType="article"
        jsonLd={jsonLd}
      />

      <ProviderHero
        providerId="stripe"
        heading="Stripe for Tradies — Full Review (2026)"
        subheading="Best for website integration, online deposits, and automated recurring billing. Not the cheapest on-site, but the most powerful for digital-first operations."
        bgImage="https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=900&h=560&fit=crop&crop=center&q=80"
        bgImageAlt=""
        rating={4.2}
        crumbs={crumbs}
        keyStats={[
          { label: 'Rate', value: '1.65%+$0.10' },
          { label: 'Hardware', value: '$97.90 incl. GST' },
          { label: 'Payout timing', value: 'Account dependent' },
        ]}
        signupLabel="Get Stripe →"
        signupIntent="signup"
        signupTrust="ABN required · Approval typically same day · No monthly fee"
        socialProof="Trusted by millions of businesses globally"
        lastVerifiedDisplay={lastVerifiedDisplay}
        navItems={[
          { href: '#fees', label: 'Fees' },
          { href: '#when-to-use', label: 'When to Use' },
          { href: '#recurring', label: 'Recurring Billing' },
          { href: '#faq', label: 'FAQ' },
        ]}
        shareTitle="Stripe for Tradies — Full Review (2026)"
        shareText="API-first payments with invoicing and recurring billing for Australian tradies."
        shareUrl="https://tradiepayau.directory/providers/stripe"
      />

      <StickyProviderBar providerId="stripe" />
      <p className="container-page pt-4 text-xs text-slate-500">Selected pricing and connectivity checked {pricingVerifiedDisplay}. Broader review date shown above. <a href="https://stripe.com/au/pricing" target="_blank" rel="noopener noreferrer" className="text-brand-blue underline">Official pricing and conditions</a>.</p>
      <SectionNav sections={[{id:'fees',label:'Fees'},{id:'when-to-use',label:'When to Use'},{id:'recurring',label:'Recurring'},{id:'faq',label:'FAQ'}]} cta={<AffiliateButton providerId="stripe" label="section-nav" campaign="provider-nav" intent="signup" className="px-3 py-1.5 bg-brand-blue text-white text-xs font-semibold rounded-xl hover:bg-blue-600 transition-colors">Get Stripe →</AffiliateButton>} />

      {/* Quick Summary */}
      <section className="container-page pt-8">
        <div className="lg-light rounded-2xl p-5 border border-slate-200 mb-2">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">At a Glance</p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center mb-4">
            {[
              { label: 'In-person rate', value: '1.65% + $0.10' },
              { label: 'Hardware', value: '$97.90 incl. GST (WisePad 3)' },
              { label: 'Payments base fee', value: '$0/month' },
              { label: 'SIM connectivity', value: '✗ No' },
              { label: 'Payout timing', value: 'Account dependent' },
            ].map((s, i) => (
              <div key={i} className="bg-white rounded-xl p-3 border border-slate-100">
                <span className="block text-[11px] text-slate-500 mb-1">{s.label}</span>
                <span className="block text-sm font-bold text-brand-dark">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-2 text-xs">
            <span className="flex-1 bg-green-50 border border-green-200 rounded-xl px-3 py-2 text-green-800">
              <strong>Best for:</strong> Website integration, recurring billing, automated invoice reminders
            </span>
            <span className="flex-1 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-amber-800">
              <strong>Skip if:</strong> You mainly take on-site payments — Zeller is cheaper at 1.4% with SIM connectivity
            </span>
          </div>
        </div>
      </section>

      <section className="section container-page">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            { label: 'In-person rate', value: '1.65% + $0.10' },
            { label: 'Tap to Pay add-on', value: '$0.15/auth' },
            { label: 'Payout timing', value: 'Account dependent' },
            { label: 'Recurring billing', value: '✓ Automated', highlight: true },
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
              <span className={`block text-lg font-bold ${s.highlight ? 'text-brand-purple' : 'text-brand-dark'}`}>{s.value}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="fees" className="section section-alt">
        <div className="container-page">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-2xl font-bold text-brand-dark mb-6"
          >
            Stripe Fees
          </motion.h2>
          <ComparisonTable
            headers={['Payment type', 'Rate', 'Fixed fee', 'Notes']}
            rows={[
              { cells: ['Domestic in-person (Terminal)', '1.65%', '+$0.10', 'WisePad 3 $89 ex GST / $97.90 incl. GST; compatible POS app/device required'] },
              { cells: ['Domestic Tap to Pay (phone)', '1.65%', '+$0.10 + $0.15/auth', 'Additional provider fee per authorisation; compatible app/device required'] },
              { cells: ['Domestic online / Payment Links', '1.65%', '+$0.30', 'Online card fees include GST; optional services cost extra'] },
              { cells: ['Recurring (Stripe Billing)', 'Separate Billing fee', 'Plus online processing', 'Optional Billing fees apply in addition to payment processing'] },
              { cells: ['International Terminal / online', '3.5%', '+$0.10 / +$0.30', 'Current rates; currency conversion can add fees'] },
              { cells: ['Payments base fee', '$0/month', '—', 'App, integration, Billing and Invoicing costs may apply'] },
            ]}
          />
          <div className="mt-4 breakeven-box">
            <strong>Hardware and tax:</strong> WisePad 3 is $89 excluding GST ($97.90 including GST). Its paired phone/tablet provides connectivity; it has no direct SIM. Offline support depends on the POS integration and provider conditions. The checked Terminal processing section does not explicitly state its GST basis; confirm this alongside app and integration costs.
          </div>
        </div>
      </section>

      <section id="when-to-use" className="section container-page">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold text-brand-dark mb-6"
        >
          When to Choose Stripe
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { title: 'You have a website with online booking', body: 'Stripe\'s API is widely adopted across the industry. If your booking platform (ServiceM8, Tradify, or a custom site) needs payment integration, Stripe is a common standard.' },
            { title: 'You want fully automated recurring billing', body: 'Stripe Billing lets you charge a client\'s card automatically on a schedule — weekly, fortnightly, monthly. Client enters card once; you never manually send a payment link again.' },
            { title: 'You process international clients', body: 'Stripe handles multi-currency and international cards better than Zeller or Square. If you have overseas-based property owners as clients, Stripe handles it cleanly.' },
            { title: 'You need extended support hours', body: 'Stripe offers 24/7 chat and email support; phone support is also advertised on its Australian pricing page. Confirm the support available to your account. For time-sensitive payment operations, Stripe\'s support coverage is a genuine advantage.' },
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
      </section>

      <section id="recurring" className="section section-alt">
        <div className="container-page">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-2xl font-bold text-brand-dark mb-4"
          >
            Automated Recurring Billing for Tradies
          </motion.h2>
          <p className="text-slate-600 text-sm mb-6">For cleaners, landscapers, and maintenance contractors with regular clients, Stripe Billing can automate recurring payments. Billing charges apply separately from standard card-processing fees.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { step: '1', title: 'Set up a subscription', body: 'Create a recurring payment in Stripe Dashboard — set the amount, frequency, and start date.' },
              { step: '2', title: 'Client enters card once', body: 'Send the client a Stripe checkout link. They enter their card once via a secure Stripe-hosted page.' },
              { step: '3', title: 'Auto-charged on schedule', body: 'Stripe charges the card automatically every week / fortnight / month. You get notified when each charge succeeds.' },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
                whileHover={{ y: -3 }}
                className="lg-light rounded-2xl p-5"
              >
                <div className="w-8 h-8 rounded-full bg-brand-purple text-white text-sm font-bold flex items-center justify-center mb-3">{s.step}</div>
                <h4 className="font-semibold text-brand-dark mb-1 text-sm">{s.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-alt">
        <div className="container-page">
          <div className="bg-brand-dark rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="flex-1">
              <h2 className="text-xl font-bold text-white mb-1">Ready to get started with Stripe?</h2>
              <p className="text-slate-400 text-sm">Standard Payments has no monthly base fee; optional services and integration costs apply separately.</p>
            </div>
            <AffiliateButton providerId="stripe" label="page-cta" intent="signup" className="btn-primary flex-shrink-0">
              Create Stripe account →
            </AffiliateButton>
          </div>
          <p className="text-xs text-slate-400 mt-3 px-1">TradiePay AU may earn a commission if you sign up — this does not affect your pricing or terms.</p>
          <div className="mt-5 flex items-center justify-between bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4">
            <div>
              <p className="text-sm font-semibold text-brand-dark">Not sure Stripe is right for you?</p>
              <p className="text-xs text-slate-500 mt-0.5">Answer 3 questions — get a personalised recommendation.</p>
            </div>
            <Link to="/#finder" className="text-sm font-semibold text-brand-blue hover:underline whitespace-nowrap ml-4">
              Take the quiz →
            </Link>
          </div>

          {/* Head-to-head */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">Compare Stripe head-to-head</p>
            <div className="flex flex-wrap gap-2">
              <Link to="/compare/zeller-vs-stripe" className="text-sm font-medium text-slate-500 hover:text-brand-blue border border-slate-200 hover:border-brand-blue px-3 py-2 rounded-xl transition-all">Zeller vs Stripe →</Link>
            <Link to="/compare/square-vs-stripe" className="text-sm font-medium text-slate-500 hover:text-brand-blue border border-slate-200 hover:border-brand-blue px-3 py-2 rounded-xl transition-all">Square vs Stripe →</Link>
            <Link to="/compare/stripe-vs-tyro" className="text-sm font-medium text-slate-500 hover:text-brand-blue border border-slate-200 hover:border-brand-blue px-3 py-2 rounded-xl transition-all">Stripe vs Tyro →</Link>
            </div>
          </div>
        </div>
      </section>

      
      {/* Setup */}
      <section id="setup" className="section section-alt">
        <div className="container-page">
          <h2 className="text-2xl font-bold text-brand-dark mb-6">How to Get Set Up with Stripe</h2>
          <SetupSteps steps={setupSteps} collapsible />
        </div>
      </section>

      <FaqSection items={faqs} title="Stripe FAQ" />

      {/* Compare chips */}
      <section className="section-alt py-8">
        <div className="container-page max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">Compare Stripe vs.</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Zeller', href: '/compare/zeller-vs-stripe' },
              { label: 'Square', href: '/compare/square-vs-stripe' },
              { label: 'Tyro', href: '/compare/stripe-vs-tyro' },
              { label: 'Shift4', href: '/compare/stripe-vs-shift4' },
            ].map(c => (
              <Link key={c.href} to={c.href} className="inline-flex items-center gap-1 px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-semibold text-brand-dark hover:border-brand-blue hover:text-brand-blue transition-all">
                Stripe vs {c.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <RelatedLinks slug="stripe" type="provider" />
    </>
  )
}
