import { Link } from 'react-router-dom'
import providers from '../../data/providers.json'
import RelatedLinks from '../../components/RelatedLinks'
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
  { label: 'Shift4 Review' },
]


const setupSteps = [
  { title: 'Request a Shift4 quote', body: 'Contact Shift4 (formerly Smartpay) at shift4-au.com.au or via their local sales team. They will confirm eligibility and present a contract proposal.' },
  { title: 'Review the contract terms carefully', body: 'Before signing, request the tailored processing rate, all hardware/rental charges, the $100 + GST monthly minimum merchant service fee, contract term and any early termination charges in writing.' },
  { title: 'Confirm the terminal and connectivity', body: 'Ask which terminal model your quote includes and confirm its receipt and hardware features. Shift4 advertises included 4G multi-network SIM connectivity plus WiFi/broadband; check coverage for your sites.' },
  { title: 'Confirm merchant fees and the minimum', body: 'Budget for the merchant processing fees in your quote. If monthly merchant service fees fall below $100 + GST ($110 including GST), the difference is billed. Do not assume customer surcharging reimburses these costs.' },
  { title: 'Set up reporting', body: 'Log in to the Shift4 merchant portal to review daily settlements, transaction reports, and reconciliation. All settlements are processed through Shift4\'s system.' },
]
const faqs = [
  { q: 'What is Shift4 (formerly Smartpay)?', a: 'Shift4 (formerly Smartpay) currently advertises Low Cost EFTPOS with a tailored processing quote. Merchant service fees have a $100 + GST monthly minimum ($110 including GST), with a shortfall billed when fees are below it. Hardware/rental pricing needs a written quote.' },
  { q: 'Is "zero cost EFTPOS" actually free?', a: 'No unconditional zero-cost assumption is appropriate for the current product. Processing fees and the monthly minimum apply. Ordinary card-payment comparisons must not assume customer surcharging pays those merchant costs.' },
  { q: 'Which Shift4 terminal will I receive?', a: 'Confirm the exact terminal model, hardware/rental costs and receipt features in your written quote. Included 4G multi-network SIM connectivity is advertised; the checked pricing does not establish a universal hardware/rental price.' },
  { q: 'Does Shift4 have built-in mobile connectivity?', a: 'Shift4 advertises an included 4G multi-network SIM plus WiFi/broadband. The exact carrier set is not published in the checked source, so confirm coverage for your job sites. Mobile connectivity is not offline payment support.' },
  { q: 'What are the risks of signing up with Shift4?', a: 'The tailored percentage and hardware/rental cost need written confirmation. The published monthly merchant service fee minimum is $100 + GST ($110 including GST); low-volume businesses may pay a shortfall. Request the full agreement, term, termination charges and total cost before signing.' },
  { q: 'How does Shift4 compare to Zeller for tradies?', a: "Zeller publishes 1.4% including GST for ordinary standalone Terminal payments, with optional SIM costs. Shift4 needs a processing and hardware quote and has a $110 including GST monthly merchant service fee minimum. Compare full merchant-borne costs; a quote-only rate cannot be ranked as zero." },
  { q: 'What cards are covered by the Shift4 tailored rate?', a: "Shift4 describes a tailored flat rate for standard cards. Amex can be added but is excluded from that flat rate; confirm the complete card-specific fees in your quote." },
  { q: 'Can I exit my Shift4 contract early?', a: 'Confirm cancellation terms in the written agreement, including any minimum term, equipment return requirements and termination charges. Do not infer those costs from a missing published price.' },
]

const SITE = 'https://tradiepayau.directory'
const _p = providers.find(p => p.id === 'shift4')
const lastVerified = _p?.lastVerified ?? '2026-04-05'
const lastVerifiedDisplay = new Date(lastVerified).toLocaleString('en-AU', { month: 'long', year: 'numeric' })
const pricingVerifiedDisplay = _p?.pricingLastVerified
  ? new Date(_p.pricingLastVerified).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  : 'Not verified'
const jsonLd = [
  { '@context': 'https://schema.org', '@type': 'Review', inLanguage: 'en-AU', name: 'Shift4 for Australian Tradies — Full Review (2026)', description: 'Independent review of Shift4 (formerly Smartpay) EFTPOS for Australian tradies. Tailored processing pricing, a monthly minimum, and included mobile connectivity.', url: `${SITE}/providers/shift4`, datePublished: '2026-01-15', dateModified: lastVerified, reviewRating: { '@type': 'Rating', ratingValue: '3.5', bestRating: '5', worstRating: '1' }, itemReviewed: { '@type': 'FinancialService', name: 'Shift4', url: 'https://www.shift4-au.com.au', description: 'EFTPOS provider (formerly Smartpay) offering tailored EFTPOS pricing and included mobile connectivity for Australian merchants.', aggregateRating: { '@type': 'AggregateRating', ratingValue: '3.5', reviewCount: '3', bestRating: '5', worstRating: '1' } }, author: { '@type': 'Organization', name: 'TradiePay AU Editorial Team', url: `${SITE}/about` }, publisher: { '@type': 'Organization', name: 'TradiePay AU', url: SITE } },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: 'All Providers', item: `${SITE}/providers` }, { '@type': 'ListItem', position: 3, name: 'Shift4 Review', item: `${SITE}/providers/shift4` }] },
    { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to set up Shift4 for your trade business', step: setupSteps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.body })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
]

export default function Shift4Page() {
  return (
    <>
      <Meta
        title="Shift4 for Australian Tradies — Full Review (2026)"
        description="Shift4 (formerly Smartpay) reviewed for Australian tradies. Tailored processing quote, $110 including GST monthly minimum, and included mobile SIM. What tradies need to know before signing."
        canonical="/providers/shift4"
        ogType="article"
        jsonLd={jsonLd}
      />

      <ProviderHero
        providerId="shift4"
        heading="Shift4 for Tradies — Full Review (2026)"
        subheading="Tailored EFTPOS processing pricing, a $110 incl. GST monthly merchant service fee minimum, and included 4G multi-network connectivity. Confirm hardware and contract costs in writing."
        bgImage="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=900&h=560&fit=crop&crop=center&q=80"
        bgImageAlt=""
        rating={3.5}
        crumbs={crumbs}
        keyStats={[
          { label: 'Processing', value: 'Quote required' },
          { label: 'SIM', value: '✓ Built-in' },
          { label: 'Contract', value: 'Confirm terms' },
        ]}
        signupLabel="Contact Shift4 →"
        signupIntent="contact"
        lastVerifiedDisplay={lastVerifiedDisplay}
        navItems={[
          { href: '#how-it-works', label: 'How It Works' },
          { href: '#hardware', label: 'Hardware' },
          { href: '#vs-zeller', label: 'vs Zeller' },
          { href: '#warning', label: 'Before You Sign' },
          { href: '#faq', label: 'FAQ' },
        ]}
        shareTitle="Shift4 for Tradies — Full Review (2026)"
        shareText="Tailored EFTPOS pricing and a monthly minimum — what tradies need to know before signing."
        shareUrl="https://tradiepayau.directory/providers/shift4"
      />

      <StickyProviderBar providerId="shift4" />
      <p className="container-page pt-4 text-xs text-slate-500">Selected pricing and connectivity checked {pricingVerifiedDisplay}. Broader review date shown above. <a href="https://www.shift4-au.com.au/eftpos-solutions/low-cost-eftpos/" target="_blank" rel="noopener noreferrer" className="text-brand-blue underline">Official pricing and conditions</a>.</p>
      <SectionNav sections={[{id:'how-it-works',label:'How It Works'},{id:'hardware',label:'Hardware'},{id:'vs-zeller',label:'vs Zeller'},{id:'warning',label:'Before You Sign'},{id:'faq',label:'FAQ'}]} cta={<AffiliateButton providerId="shift4" label="section-nav" campaign="provider-nav" intent="contact" className="px-3 py-1.5 bg-brand-blue text-white text-xs font-semibold rounded-xl hover:bg-blue-600 transition-colors">Contact Shift4 →</AffiliateButton>} />

      {/* Quick Summary */}
      <section className="container-page pt-8">
        <div className="lg-light rounded-2xl p-5 border border-slate-200 mb-2">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">At a Glance</p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center mb-4">
            {[
              { label: 'Processing rate', value: 'Quote required' },
              { label: 'Monthly minimum', value: '$110 incl. GST' },
              { label: 'Hardware/rental', value: 'Quote required' },
              { label: 'SIM connectivity', value: '✓ Built-in' },
              { label: 'Contract', value: 'Confirm terms' },
            ].map((s, i) => (
              <div key={i} className="bg-white rounded-xl p-3 border border-slate-100">
                <span className="block text-[11px] text-slate-500 mb-1">{s.label}</span>
                <span className="block text-sm font-bold text-brand-dark">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-2 text-xs">
            <span className="flex-1 bg-green-50 border border-green-200 rounded-xl px-3 py-2 text-green-800">
              <strong>Best for:</strong> Businesses evaluating a tailored EFTPOS quote with included mobile connectivity
            </span>
            <span className="flex-1 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-amber-800">
              <strong>Skip if:</strong> You process low volumes — the $110 incl. GST monthly merchant service fee minimum may matter
            </span>
          </div>
        </div>
      </section>

      {/* Key stats */}
      <section className="section container-page">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            { label: 'Processing rate', value: 'Quote required', highlight: true },
            { label: 'Monthly minimum', value: '$110 incl. GST' },
            { label: 'Hardware/rental', value: 'Quote required' },
            { label: 'Mobile SIM', value: '✓ Built-in', highlight: true },
          ].map((s, i) => (
            <div key={i} className="lg-light rounded-xl p-4 text-center">
              <span className="block text-xs text-slate-500 mb-1">{s.label}</span>
              <span className={`block text-lg font-bold ${s.highlight ? 'text-brand-green' : 'text-brand-dark'}`}>{s.value}</span>
            </div>
          ))}
        </div>
        <div className="text-sm text-slate-600 space-y-3">
          <p>Shift4 (formerly Smartpay) advertises Low Cost EFTPOS with a tailored percentage rate. The monthly merchant service fee minimum is $100 + GST ($110 including GST); if processing fees are below it, the shortfall is billed. This is a minimum, not an extra $110 to add again to processing fees already counted toward it.</p>
          <p>Shift4 advertises <strong>included 4G multi-network SIM connectivity</strong> plus WiFi/broadband. Confirm the exact terminal model and hardware/rental terms in your quote, along with mobile coverage at your job sites.</p>
        </div>

        {/* Warning box */}
        <div id="warning" className="mt-6 rounded-xl p-5 text-sm border-l-4 border-amber-400" style={{ background: 'rgba(255,251,235,0.9)', borderTop: '1px solid rgba(252,211,77,0.4)' }}>
          <p className="font-semibold text-amber-900 mb-2">⚠ Before you sign — ask for these in writing:</p>
          <ul className="space-y-1 text-amber-800 list-disc list-inside">
            <li>The full merchant agreement and minimum contract term</li>
            <li>The early termination fee (ETF) — can be substantial</li>
            <li>The tailored processing rate, card exclusions and monthly minimum shortfall</li>
            <li>What happens to the terminal if you cancel mid-contract</li>
          </ul>
        </div>
      </section>

      {/* How current pricing works */}
      <section id="how-it-works" className="section section-alt">
        <div className="container-page">
          <h2 className="text-2xl font-bold text-brand-dark mb-6">How Low Cost EFTPOS Pricing Works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {[
              { step: '1', title: 'Customer taps to pay', body: 'Your customer pays by card on the terminal confirmed in your quote.' },
              { step: '2', title: 'Your quoted rate applies', body: 'Merchant processing fees use your tailored quote. Amex is excluded from the standard flat rate; confirm separate fees.' },
              { step: '3', title: 'Monthly minimum is checked', body: 'If monthly merchant service fees are below $100 + GST ($110 including GST), the difference is billed. Hardware/rental costs must also be confirmed.' },
            ].map((s, i) => (
              <div key={i} className="lg-light rounded-2xl p-5">
                <div className="w-8 h-8 rounded-full bg-brand-blue text-white text-sm font-bold flex items-center justify-center mb-3">{s.step}</div>
                <h3 className="font-semibold text-brand-dark mb-2 text-sm">{s.title}</h3>
                <p className="text-sm text-slate-600">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="infobox">
            <p className="font-semibold text-brand-dark mb-1">Include the merchant processing cost</p>
            <p className="text-slate-600">Current ordinary-card comparisons cannot assume customer surcharging reimburses merchant fees. Network no-surcharge rules took effect on 1 October 2026; check the provider and RBA guidance for applicable conditions. This review therefore uses merchant-borne costs and does not rank an unpriced quote as free.</p>
          </div>
        </div>
      </section>

      {/* Hardware */}
      <section id="hardware" className="section container-page">
        <h2 className="text-2xl font-bold text-brand-dark mb-6">Terminal and Connectivity</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <ComparisonTable
              headers={['Feature', 'Shift4 quote']}
              rows={[
                { cells: ['Terminal model', 'Confirm in your quote'] },
                { cells: ['Connectivity', 'Included 4G multi-network SIM + WiFi/broadband'] },
                { cells: ['Receipt printer', 'Confirm for the quoted terminal'] },
                { cells: ['Device features', 'Confirm for the quoted terminal'] },
                { cells: ['Card acceptance', 'Confirm supported cards; Amex has separate fees'] },
                { cells: ['Hardware/rental cost', 'Written quote required; current public price not established'] },
              ]}
            />
          </div>
          <div className="space-y-4">
            <div className="lg-light rounded-2xl p-5">
              <h3 className="font-semibold text-brand-dark mb-2 text-sm">For tradies: the built-in SIM is the key feature</h3>
              <p className="text-sm text-slate-600">The included 4G multi-network SIM reduces dependence on customer WiFi where mobile coverage is available. The exact carrier set was not published in the checked source, so confirm coverage and test the connection at your payment location.</p>
            </div>
            <div className="lg-light rounded-2xl p-5">
              <h3 className="font-semibold text-brand-dark mb-2 text-sm">Offline availability not verified</h3>
              <p className="text-sm text-slate-600">Offline payment support was not confirmed in the current sources. For zero-signal sites, compare verified offline support and its conditions, such as Square Terminal’s 24-hour upload window and merchant risk.</p>
            </div>
          </div>
        </div>
      </section>

      {/* vs Zeller */}
      <section id="vs-zeller" className="section section-alt">
        <div className="container-page">
          <h2 className="text-2xl font-bold text-brand-dark mb-6">Shift4 vs Zeller for Tradies</h2>
          <ComparisonTable
            headers={['Feature', 'Zeller Terminal 1x + SIM', 'Shift4 Low Cost EFTPOS']}
            rows={[
              { highlight: false, cells: ['Merchant rate', <strong className="text-brand-blue">1.4% flat</strong>, <strong className="text-brand-green">Tailored quote required</strong>] },
              { cells: ['Merchant monthly minimum', 'No base minimum shown', '$110 incl. GST; shortfall billed below minimum'] },
              { cells: ['Hardware cost', <strong className="text-brand-blue">$99 current offer incl. GST</strong>, 'Hardware/rental quote required'] },
              { cells: ['Mobile SIM', <span className="text-green-700 font-semibold">✓ $15/mo (Optus)</span>, <span className="text-green-700 font-semibold">✓ Built-in</span>] },
              { cells: ['Contract', <strong className="text-brand-blue">No lock-in</strong>, 'Quote — ask before signing'] },
              { cells: ['Fee transparency', <strong className="text-brand-blue">Published flat rate</strong>, 'Requires quote'] },
              { cells: ['Offline mode', 'No', 'Not verified'] },
              { cells: ['Settlement', 'Nightly to Zeller account', 'Next business day; timing conditions apply'] },
            ]}
          />
          <div className="mt-5 lg-light rounded-2xl p-5 text-sm text-slate-700">
            <strong>Compare complete costs:</strong> Request Shift4’s processing and hardware quote and account for its monthly minimum. Zeller’s standalone rate and current hardware offer are published, with an optional $15/month SIM. Neither comparison assumes customer surcharging covers merchant fees.
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-alt">
        <div className="container-page">
          <div className="bg-brand-dark rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="flex-1">
              <h2 className="text-xl font-bold text-white mb-1">Ready to get started with Shift4?</h2>
              <p className="text-slate-400 text-sm">Contact Shift4 for a quote — request written terms before signing.</p>
            </div>
            <AffiliateButton providerId="shift4" label="page-cta" intent="contact" className="btn-primary flex-shrink-0">
              Contact Shift4 →
            </AffiliateButton>
          </div>
          <p className="text-xs text-slate-400 mt-3 px-1">TradiePay AU may earn a commission if you sign up — this does not affect your pricing or terms.</p>
          <div className="mt-5 flex items-center justify-between bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4">
            <div>
              <p className="text-sm font-semibold text-brand-dark">Not sure Shift4 is right for you?</p>
              <p className="text-xs text-slate-500 mt-0.5">Answer 3 questions — get a personalised recommendation.</p>
            </div>
            <Link to="/#finder" className="text-sm font-semibold text-brand-blue hover:underline whitespace-nowrap ml-4">
              Take the quiz →
            </Link>
          </div>

          {/* Head-to-head */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">Compare Shift4 head-to-head</p>
            <div className="flex flex-wrap gap-2">
              <Link to="/compare/zeller-vs-shift4" className="text-sm font-medium text-slate-500 hover:text-brand-blue border border-slate-200 hover:border-brand-blue px-3 py-2 rounded-xl transition-all">Zeller vs Shift4 →</Link>
            <Link to="/compare/square-vs-shift4" className="text-sm font-medium text-slate-500 hover:text-brand-blue border border-slate-200 hover:border-brand-blue px-3 py-2 rounded-xl transition-all">Square vs Shift4 →</Link>
            <Link to="/compare/stripe-vs-shift4" className="text-sm font-medium text-slate-500 hover:text-brand-blue border border-slate-200 hover:border-brand-blue px-3 py-2 rounded-xl transition-all">Stripe vs Shift4 →</Link>
            <Link to="/compare/tyro-vs-shift4" className="text-sm font-medium text-slate-500 hover:text-brand-blue border border-slate-200 hover:border-brand-blue px-3 py-2 rounded-xl transition-all">Tyro vs Shift4 →</Link>
            </div>
          </div>
        </div>
      </section>

      
      {/* Setup */}
      <section id="setup" className="section section-alt">
        <div className="container-page">
          <h2 className="text-2xl font-bold text-brand-dark mb-6">How to Get Set Up with Shift4</h2>
          <SetupSteps steps={setupSteps} collapsible />
        </div>
      </section>

      <FaqSection items={faqs} title="Shift4 FAQ" />

      {/* Compare chips */}
      <section className="section-alt py-8">
        <div className="container-page max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">Compare Shift4 vs.</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Zeller', href: '/compare/zeller-vs-shift4' },
              { label: 'Square', href: '/compare/square-vs-shift4' },
              { label: 'Stripe', href: '/compare/stripe-vs-shift4' },
              { label: 'Tyro', href: '/compare/tyro-vs-shift4' },
            ].map(c => (
              <Link key={c.href} to={c.href} className="inline-flex items-center gap-1 px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-semibold text-brand-dark hover:border-brand-blue hover:text-brand-blue transition-all">
                Shift4 vs {c.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <RelatedLinks slug="shift4" type="provider" />
    </>
  )
}
