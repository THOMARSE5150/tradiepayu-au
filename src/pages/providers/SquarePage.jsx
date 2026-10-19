import { Link } from 'react-router-dom'
import providers from '../../data/providers.json'
import RelatedLinks from '../../components/RelatedLinks'
import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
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
  { label: 'Square Review' },
]


const setupSteps = [
  { title: 'Create a Square account', body: 'Sign up at squareup.com/au. You need an ABN. Account approval is typically instant — no underwriting delay.' },
  { title: 'Order Square Terminal', body: 'Add Square Terminal ($329 outright) to your cart. No monthly rental — you own the hardware.' },
  { title: 'Enable offline mode', body: 'In the Square Point of Sale app, enable offline payments. Reconnect and upload within 24 hours of the first offline payment. You bear the risk of expired, declined or disputed payments.' },
  { title: 'Set up payment links', body: 'In the Square Dashboard, create a payment link for deposits or remote invoicing at 2.2%. Send via SMS or email at booking time.' },
  { title: 'Add team members', body: 'Invite team members in the Square Dashboard. Each can use their own login on a shared terminal, or you can assign individual terminals to workers.' },
]
const faqs = [
  { q: 'Does Square Terminal work offline?', a: 'Yes — Square Terminal supports offline payments. Cards are accepted with no connectivity and processed when you reconnect and upload within 24 hours of the first offline payment. Important: some card types are excluded, and there is a risk of later decline. Not suitable as your primary method, but excellent backup for known dead zones.' },
  { q: 'What is Square\'s in-person rate in Australia?', a: 'Square Terminal card payments are 1.6%, with no fixed per-transaction fee. Other devices and older account cohorts may differ. Invoice/remote payments are 2.2% with no fixed fee.' },
  { q: 'Does Square Terminal have a SIM card?', a: 'No — Square Terminal is WiFi, with Ethernet through the optional $79 hub. For cellular connectivity you need to use your phone as a hotspot, or an external cellular router. This is the main reason many tradies prefer Zeller Terminal 1x with its built-in SIM plan.' },
  { q: 'When should a tradie choose Square over Zeller?', a: 'Specifically for zero-signal job sites: underground, deep basements, large concrete structures with no Optus coverage. Square\'s offline mode is one option, with a 24-hour upload window and merchant risk of decline. Compare total costs and features for your own job sites.' },
  { q: 'Does Square have a monthly fee?', a: 'The Square Free POS plan is $0/month. Square Terminal card payments are 1.6% and the terminal is $329 outright, with no ongoing rental. Optional paid software and the $79 Ethernet hub cost extra.' },
  { q: 'How quickly does Square settle funds in Australia?', a: 'Square advertises free standard next-day transfers, including weekends, subject to provider conditions. Check your account settings and eligibility rather than assuming funds are immediately available.' },
  { q: 'Can I use Square for invoicing?', a: 'Yes — Square Invoices lets you send itemised invoices with a built-in payment link. The rate for invoice and remote payments is 2.2%. Stripe standard domestic online card payments are 1.65% + $0.30; its optional Invoicing services cost extra. Zeller online pricing needs confirmation because its Payment Links page currently shows conflicting rates. Compare the exact product and transaction size.' },
  { q: 'Can my whole team use Square on one account?', a: 'Yes — Square supports multiple terminals and team member logins under one account. All payments settle centrally with a full transaction log per device. There are no per-terminal rental fees — each Square Terminal is purchased outright at $329.' },
]

const SITE = 'https://tradiepayau.directory'
const _p = providers.find(p => p.id === 'square')
const lastVerified = _p?.lastVerified ?? '2026-04-05'
const lastVerifiedDisplay = new Date(lastVerified).toLocaleString('en-AU', { month: 'long', year: 'numeric' })
const pricingVerifiedDisplay = _p?.pricingLastVerified
  ? new Date(_p.pricingLastVerified).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  : 'Not verified'
const jsonLd = [
  { '@context': 'https://schema.org', '@type': 'Review', inLanguage: 'en-AU', name: 'Square for Australian Tradies — Full Review (2026)', description: 'Strong offline capability for dead-zone job sites. The right backup terminal for Australian tradies who work in areas with no signal.', url: `${SITE}/providers/square`, datePublished: '2026-01-15', dateModified: lastVerified, reviewRating: { '@type': 'Rating', ratingValue: '4.5', bestRating: '5', worstRating: '1' }, itemReviewed: { '@type': 'FinancialService', name: 'Square', url: 'https://squareup.com/au', description: 'Global payments provider offering EFTPOS terminals with offline payment capability and flat-rate pricing in Australia.', aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.5', reviewCount: '3', bestRating: '5', worstRating: '1' } }, author: { '@type': 'Organization', name: 'TradiePay AU Editorial Team', url: `${SITE}/about` }, publisher: { '@type': 'Organization', name: 'TradiePay AU', url: SITE } },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: 'All Providers', item: `${SITE}/providers` }, { '@type': 'ListItem', position: 3, name: 'Square Review', item: `${SITE}/providers/square` }] },
    { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to set up Square Terminal for your trade business', step: setupSteps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.body })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
]

export default function SquarePage() {
  return (
    <>
      <Meta
        title="Square for Australian Tradies — Full Review (2026)"
        description="Strong offline capability for dead-zone job sites. The right backup terminal for Australian tradies who work in areas with no signal."
        canonical="/providers/square"
        ogType="article"
        jsonLd={jsonLd}
      />

      <ProviderHero
        providerId="square"
        heading="Square for Tradies — Full Review (2026)"
        subheading="Strong offline capability for dead-zone job sites. The right backup terminal for tradies who work in areas with no signal."
        bgImage="https://images.unsplash.com/photo-1556742031-c6961e8560b0?w=900&h=560&fit=crop&crop=center&q=80"
        bgImageAlt=""
        rating={4.5}
        crumbs={crumbs}
        keyStats={[
          { label: 'Rate', value: '1.6%' },
          { label: 'Hardware', value: '$329' },
          { label: 'Offline', value: '✓ Yes' },
        ]}
        signupLabel="Get Square →"
        signupIntent="signup"
        signupTrust="ABN required · Fast approval · No lock-in"
        socialProof="Millions of businesses globally"
        lastVerifiedDisplay={lastVerifiedDisplay}
        navItems={[
          { href: '#fees', label: 'Fees' },
          { href: '#offline', label: 'Offline Mode' },
          { href: '#vs-zeller', label: 'vs Zeller' },
          { href: '#faq', label: 'FAQ' },
        ]}
        shareTitle="Square for Tradies — Full Review (2026)"
        shareText="Best offline capability in the market — is Square right for your trade?"
        shareUrl="https://tradiepayau.directory/providers/square"
      />

      <StickyProviderBar providerId="square" />
      <p className="container-page pt-4 text-xs text-slate-500">Selected pricing and connectivity checked {pricingVerifiedDisplay}. Broader review date shown above. <a href="https://squareup.com/help/au/en/article/5068-what-are-square-s-fees" target="_blank" rel="noopener noreferrer" className="text-brand-blue underline">Official pricing and conditions</a>.</p>
      <SectionNav sections={[{id:'fees',label:'Fees'},{id:'offline',label:'Offline Mode'},{id:'vs-zeller',label:'vs Zeller'},{id:'faq',label:'FAQ'}]} cta={<AffiliateButton providerId="square" label="section-nav" campaign="provider-nav" intent="signup" className="px-3 py-1.5 bg-brand-blue text-white text-xs font-semibold rounded-xl hover:bg-blue-600 transition-colors">Get Square →</AffiliateButton>} />

      {/* Quick Summary */}
      <section className="container-page pt-8">
        <div className="lg-light rounded-2xl p-5 border border-slate-200 mb-2">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">At a Glance</p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center mb-4">
            {[
              { label: 'In-person rate', value: '1.6%' },
              { label: 'Hardware', value: '$329' },
              { label: 'Free POS plan', value: '$0/month' },
              { label: 'SIM connectivity', value: '✗ No' },
              { label: 'Offline mode', value: '✓ Yes' },
            ].map((s, i) => (
              <div key={i} className="bg-white rounded-xl p-3 border border-slate-100">
                <span className="block text-[11px] text-slate-500 mb-1">{s.label}</span>
                <span className="block text-sm font-bold text-brand-dark">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-2 text-xs">
            <span className="flex-1 bg-green-50 border border-green-200 rounded-xl px-3 py-2 text-green-800">
              <strong>Best for:</strong> Backup terminal for zero-signal dead zones — offline mode is rare among Australian EFTPOS providers
            </span>
            <span className="flex-1 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-amber-800">
              <strong>Skip if:</strong> You prioritise processing cost — compare Tyro’s 1.3% plus rental and Zeller’s 1.4% with optional SIM costs
            </span>
          </div>
        </div>
      </section>

      <section className="section container-page">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            { label: 'In-person rate', value: '1.6%' },
            { label: 'Invoice rate', value: '2.2%' },
            { label: 'Terminal price', value: '$329' },
            { label: 'Offline mode', value: '✓ Yes', highlight: true },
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
        <div className="text-sm text-slate-600 space-y-3">
          <p>Square is a mature, globally trusted platform. For Australian tradies, its standout feature is offline mode — the ability to accept card payments with zero internet connectivity. This is the reason to choose Square Terminal over Zeller for specific job types.</p>
          <p>The trade-off: Square Terminal is $329 (vs Zeller's current $99 Terminal offer), the in-person rate is higher (1.6% vs 1.4%), and there's no built-in SIM — you depend on WiFi or your phone hotspot.</p>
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
            Square Fees
          </motion.h2>
          <ComparisonTable
            headers={['Payment type', 'Rate', 'Notes']}
            rows={[
              { highlight: false, cells: ['Square Terminal in-person cards', '1.6%', 'No fixed cents fee; other devices/account cohorts may differ'] },
              { cells: ['Invoice / remote', '2.2%', 'No fixed per-transaction fee'] },
              { cells: ['Free POS plan', '$0/month', 'Optional paid software costs extra'] },
            ]}
          />
        </div>
      </section>

      <section id="offline" className="section container-page">
        <div className="container-page">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-2xl font-bold text-brand-dark mb-4"
          >
            Offline Mode — How It Works
          </motion.h2>
          <div className="infobox mb-6">
            <p className="font-semibold text-brand-dark mb-2">When to use it: underground work, concrete basements, switchboard rooms, remote properties beyond Optus coverage.</p>
          </div>
          <ol className="space-y-4">
            {[
              { title: 'Enable offline mode in the Square app', body: 'Toggle offline mode on in the Square app before you lose connectivity. The Terminal will accept payments without internet.' },
              { title: 'Take the payment on site', body: 'Customer taps, inserts, or swipes. The Terminal stores the transaction data locally.' },
              { title: 'Reconnect within 24 hours', body: 'The Terminal must reconnect to Square\'s servers within 24 hours of the first offline payment. If you don\'t reconnect in time, transactions will expire.' },
              { title: 'Transactions are processed', body: 'Once reconnected, Square processes the stored transactions. You bear the risk of expired, declined or disputed payments; acceptance offline does not guarantee payment.' },
            ].map((step, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
                className="flex gap-4"
              >
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-brand-blue text-white text-xs font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
                <div>
                  <h4 className="font-semibold text-brand-dark text-sm mb-1">{step.title}</h4>
                  <p className="text-sm text-slate-600">{step.body}</p>
                </div>
              </motion.li>
            ))}
          </ol>
          <div className="mt-5 breakeven-box">
            <strong>Important warnings:</strong> Some card types are excluded from offline mode. For high-value jobs in dead zones, consider requesting a deposit payment link before arriving on site (requires connectivity at quote time) and only taking the balance offline.
          </div>
        </div>
      </section>

      <section id="vs-zeller" className="section section-alt">
        <div className="container-page">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-2xl font-bold text-brand-dark mb-6"
          >
            Square vs Zeller for Tradies
          </motion.h2>
          <ComparisonTable
            headers={['Feature', 'Zeller Terminal 1x + SIM', 'Square Terminal']}
            rows={[
              { highlight: false, cells: ['In-person rate', <strong className="text-brand-blue">1.4%</strong>, '1.6%'] },
              { cells: ['Hardware cost', <strong className="text-brand-blue">$99 current offer incl. GST</strong>, '$329'] },
              { cells: ['SIM / cellular', <span className="text-green-700 font-semibold flex items-center gap-1"><Check size={14} className="text-brand-green" /> $15/mo (Optus)</span>, <span className="flex items-center gap-1"><X size={14} className="text-red-400" /> WiFi/hotspot; $79 Ethernet hub</span>] },
              { cells: ['Offline mode', <span className="flex items-center gap-1"><X size={14} className="text-red-400" /> No</span>, <span className="text-green-700 font-semibold flex items-center gap-1"><Check size={14} className="text-brand-green" /> Yes (24 hours from first offline payment)</span>] },
              { cells: ['Settlement', <span className="text-green-700 font-semibold">Nightly to Zeller account</span>, 'Next day'] },
              { cells: ['Receipt printer', '✓ Terminal 1x', '✓ Built-in'] },
              { cells: ['Recommendation', 'Primary for most job sites', 'Backup for dead zones'] },
            ]}
          />
          <div className="mt-5 lg-light rounded-2xl p-4 text-sm text-slate-700">
            <strong>The two-device strategy:</strong> Many glaziers, electricians, and plumbers carry both. Zeller Terminal 1x ($99, SIM, 1.4%) as primary. Square Terminal ($329, offline) as backup for known dead zones. Both have a $0 base plan, but the Zeller SIM costs $15/month. Hardware and processing fees still apply; the $99 Zeller price is a current offer.
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-alt">
        <div className="container-page">
          <div className="bg-brand-dark rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="flex-1">
              <h2 className="text-xl font-bold text-white mb-1">Ready to get started with Square?</h2>
              <p className="text-slate-400 text-sm">Square Free POS is $0/month; hardware, processing and optional paid services cost extra.</p>
            </div>
            <AffiliateButton providerId="square" label="page-cta" intent="signup" className="btn-primary flex-shrink-0">
              Sign up to Square →
            </AffiliateButton>
          </div>
          <p className="text-xs text-slate-400 mt-3 px-1">TradiePay AU may earn a commission if you sign up — this does not affect your pricing or terms.</p>

          {/* Not sure? Take the quiz */}
          <div className="mt-5 flex items-center justify-between bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4">
            <div>
              <p className="text-sm font-semibold text-brand-dark">Not sure Square is right for you?</p>
              <p className="text-xs text-slate-500 mt-0.5">Answer 3 questions — get a personalised recommendation.</p>
            </div>
            <Link to="/#finder" className="text-sm font-semibold text-brand-blue hover:underline whitespace-nowrap ml-4">
              Take the quiz →
            </Link>
          </div>

          {/* Head-to-head */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">Compare Square head-to-head</p>
            <div className="flex flex-wrap gap-2">
              <Link to="/compare/zeller-vs-square" className="text-sm font-medium text-slate-500 hover:text-brand-blue border border-slate-200 hover:border-brand-blue px-3 py-2 rounded-xl transition-all">Zeller vs Square →</Link>
            <Link to="/compare/square-vs-stripe" className="text-sm font-medium text-slate-500 hover:text-brand-blue border border-slate-200 hover:border-brand-blue px-3 py-2 rounded-xl transition-all">Square vs Stripe →</Link>
            <Link to="/compare/square-vs-tyro" className="text-sm font-medium text-slate-500 hover:text-brand-blue border border-slate-200 hover:border-brand-blue px-3 py-2 rounded-xl transition-all">Square vs Tyro →</Link>
            </div>
          </div>
        </div>
      </section>

      
      {/* Setup */}
      <section id="setup" className="section section-alt">
        <div className="container-page">
          <h2 className="text-2xl font-bold text-brand-dark mb-6">How to Get Set Up with Square</h2>
          <SetupSteps steps={setupSteps} collapsible />
        </div>
      </section>

      <FaqSection items={faqs} title="Square FAQ" />

      {/* Compare chips */}
      <section className="section-alt py-8">
        <div className="container-page max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">Compare Square vs.</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Zeller', href: '/compare/zeller-vs-square' },
              { label: 'Stripe', href: '/compare/square-vs-stripe' },
              { label: 'Tyro', href: '/compare/square-vs-tyro' },
              { label: 'Shift4', href: '/compare/square-vs-shift4' },
            ].map(c => (
              <Link key={c.href} to={c.href} className="inline-flex items-center gap-1 px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-semibold text-brand-dark hover:border-brand-blue hover:text-brand-blue transition-all">
                Square vs {c.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <RelatedLinks slug="square" type="provider" />
    </>
  )
}
