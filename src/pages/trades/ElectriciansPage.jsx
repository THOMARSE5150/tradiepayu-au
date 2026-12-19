import { Link } from 'react-router-dom'
import RelatedLinks from '../../components/RelatedLinks'
import TradeCompareLinks from '../../components/TradeCompareLinks'
import { STATES } from '../../data/states'
import { motion, useReducedMotion } from 'framer-motion'
import Breadcrumb from '../../components/Breadcrumb'
import FaqSection from '../../components/FaqSection'
import ComparisonTable from '../../components/ComparisonTable'
import Meta from '../../components/Meta'
import QuickVerdict from '../../components/QuickVerdict'
import { tradeHeroUrl, tradeHeroAlt, tradeOgUrl } from '../../utils/tradeHero'

const crumbs = [
  { label: 'Home', href: '/' },
  { label: 'By Trade', href: '/trades' },
  { label: 'Best EFTPOS for Electricians' },
]

const faqs = [
  { q: 'What is the best EFTPOS for electricians?', a: 'Zeller Terminal 1 with the SIM plan is the top pick. Switchboards, plant rooms, and commercial electrical work are common dead zones — the SIM terminal handles most building coverage. For genuine zero-signal sites, carry Square Terminal as a backup for its offline mode.' },
  { q: 'What EFTPOS works in switchboard rooms?', a: 'It depends on the building. Zeller Terminal 1 with SIM (Optus) covers most switchboard rooms in suburban and metro buildings. For underground switchboards and large concrete structures, Square Terminal offline mode is the fallback.' },
  { q: 'How do electricians get paid for emergency call-outs?', a: 'Zeller Tap to Pay on your phone is the simplest option — always on you, no hardware to forget, 1.4% rate, same-day settlement. If the client isn\'t home, send a Zeller payment link via SMS.' },
  { q: 'Is it hard to set up compared to a bank?', a: 'No — this is one of the biggest advantages of modern EFTPOS providers over banks. Providers like Zeller and Square approve accounts online in minutes with just your ABN. Bank merchant accounts require paperwork, branch visits, and often take days or weeks.' },
  { q: 'Can my team all use the same account?', a: 'Yes — Zeller and Square both support multiple terminals on one account. Payments from all devices settle centrally, with a full transaction log per terminal. No per-terminal rental fees — you purchase the hardware outright.' },
  { q: 'Can I take payments over the phone?', a: 'Yes — Zeller supports MOTO (phone) payments at 1.75% + $0.25 via the Virtual Terminal. Stripe is also strong for remote payments. Useful for taking deposits from customers who can\'t be on site.' },
  { q: 'How much does EFTPOS actually cost an electrician per month?', a: 'At $8,000/month in card revenue (typical for a sole-trader electrician), Zeller costs $112/month in processing fees plus $15 SIM = $127 total. Square at the same volume is $128 (1.6%, no SIM needed). The difference is small — connectivity reliability matters more than the rate difference at this volume.' },
  { q: 'Should electricians charge a surcharge for card payments?', a: 'For the major card networks, no. Since 1 October 2026, Australian businesses cannot add a card surcharge on Visa, Mastercard, American Express, UnionPay or eftpos payments. You can account for card acceptance costs in your overall prices instead. If you are comparing Shift4, get a written quote for your setup rather than assuming it is free. See the ACCC guidance at https://www.accc.gov.au/consumers/pricing/card-surcharges.' },
  { q: 'Can I send an invoice and get paid before arriving on site?', a: 'Yes — Zeller and Stripe both support pre-job payment links. Send the invoice URL via SMS, customer pays online, funds clear before you arrive. Useful for large-ticket jobs: hot water systems, switchboard upgrades, solar installations where the parts cost is significant.' },
  { q: 'What happens if I take an offline payment and it declines later?', a: 'Square Terminal offline payments are processed when connectivity is restored. Square assumes the risk — if a card is declined after the fact, Square covers the loss (up to their offline transaction limits). Always check that offline mode is enabled in the app before entering a dead zone.' },
]

import siteMeta from '../../data/site-meta.json'
import { SITE_URL as SITE } from '../../constants/brand'
const jsonLd = [
  { '@context': 'https://schema.org', '@type': 'Article', headline: 'Best EFTPOS for Electricians in Australia (2026)', name: 'Best EFTPOS for Electricians in Australia (2026)', image: { '@type': 'ImageObject', url: tradeOgUrl('electricians'), width: 1200, height: 630 }, description: 'Switchboards, plant rooms, and dead zones — the best EFTPOS payment setup for Australian electricians who need connectivity where there is none.', url: `${SITE}/trades/electricians`, datePublished: '2026-01-15', dateModified: siteMeta.lastVerified, author: { '@type': 'Organization', name: 'TradiePay AU', url: SITE }, publisher: { '@type': 'Organization', name: 'TradiePay AU', url: SITE } },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: 'By Trade', item: `${SITE}/trades` }, { '@type': 'ListItem', position: 3, name: 'Best EFTPOS for Electricians', item: `${SITE}/trades/electricians` }] },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  { '@context': 'https://schema.org', '@type': 'Service', name: 'Best EFTPOS for Electricians in Australia', serviceType: 'EFTPOS Payment Processing for Electricians', areaServed: { '@type': 'Country', name: 'Australia' }, provider: { '@type': 'Organization', name: 'TradiePay AU', url: SITE }, url: `${SITE}/trades/electricians` },
]

export default function ElectriciansPage() {
  const reduced = useReducedMotion()
  return (
    <>
      <Meta
        title="Best EFTPOS for Electricians in Australia (2026)"
        description="Switchboards, plant rooms, and dead zones — the best EFTPOS payment setup for Australian electricians who need connectivity where there isn't any."
        canonical="/trades/electricians"
        ogType="article"
        jsonLd={jsonLd}
      />

      <header className="hero relative overflow-hidden">
        {/* Trade hero image */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={tradeHeroUrl('electricians')}
            alt={tradeHeroAlt('electricians')}
            fetchPriority="high" className="w-full h-full object-cover"
            onError={e => { e.currentTarget.style.opacity = '0' }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-dark/93 via-brand-dark/80 to-slate-900/70" />
        </div>
        <div className="container-page relative z-10">
          <Breadcrumb crumbs={crumbs} />
          <div className="hero-meta">
            <span className="inline-block px-2 py-0.5 bg-white/10 text-white/70 rounded text-xs font-semibold">Trade Guide</span>
            <span>·</span><span>Updated April 2026</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight mt-3">Best EFTPOS for Electricians in Australia (2026)</h1>
          <p className="hero-sub">Switchboards, plant rooms, and dead zones. The payment setup for electricians who need connectivity where there isn't any.</p>
          <p className="mt-4 text-sm text-white/65 max-w-lg">
            Check what EFTPOS fees actually cost you across call-outs, switchboard jobs, and same-day payment needs.
          </p>
          <div className="mt-4 flex flex-col sm:flex-row items-start gap-3">
            <motion.div
              whileHover={reduced ? undefined : { y: -2 }}
              whileTap={reduced  ? undefined : { scale: 0.95, y: 0 }}
              transition={{ duration: 0.14, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="inline-block"
            >
              <Link to="/calculator" className="inline-flex items-center gap-2 px-5 py-3 bg-brand-blue text-white font-semibold text-sm rounded-xl hover:bg-blue-500 transition-colors shadow-lg shadow-brand-blue/25">
                Calculate your cost →
              </Link>
            </motion.div>
            <a href="#picks" className="inline-flex items-center px-5 py-3 bg-white/10 text-white/80 font-semibold text-sm rounded-xl hover:bg-white/20 transition-colors border border-white/20">
              Compare options
            </a>
          </div>
          <nav className="jump-links">
            <a href="#picks">Comparison</a>
            <a href="#challenges">Context</a>
            <a href="#scenarios">Job Scenarios</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
      </header>
      <QuickVerdict
        pick="Zeller Terminal 1 + SIM"
        rate="1.4%"
        hardware="$99 + $15/mo SIM"
        reason="SIM coverage for switchboards and plant rooms."
        backup="Square Terminal for underground dead zones"
        providerSlug="zeller"
        trade="electricians"
      />

      <section id="picks" className="section section-alt">
        <div className="container-page">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-2xl font-bold text-brand-dark mb-6"
          >
            Top Picks for Electricians
          </motion.h2>
          <div className="breakeven-box mb-6">
            <strong>Two-device strategy:</strong> Zeller Terminal 1 + SIM ($99, primary) + Square Terminal ($329, dead-zone backup). No monthly fee on Square. Total hardware: $428.
          </div>
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-6">
            <p className="text-sm font-semibold text-green-800 mb-1">Real savings example</p>
            <p className="text-sm text-green-700">An electrician processing <strong>$10,000/month</strong> in card payments pays <strong>$140/month</strong> with Zeller (1.4%) vs $160 with Square (1.6%) — saving <strong>$240/year</strong> on rate alone. Add $15/mo SIM and Zeller still wins at most volumes under $150k/year.</p>
          </div>
          <ComparisonTable
            headers={['Provider', 'Rate', 'Hardware', 'SIM', 'Offline', 'Best for']}
            rows={[
              { highlight: true, cells: [<><strong>Zeller Terminal 1 + SIM</strong> <span className="ml-1 badge badge-gold">Primary</span></>, '1.4%', '$99', '✓ $15/mo', '✗', 'Most job sites — lowest rate'] },
              { cells: ['Square Terminal', '1.6%', '$329', '✗', '✓', 'Plant rooms, underground, dead zones'] },
              { cells: ['Zeller Tap to Pay', '1.4%', '$0', '✗ (phone data)', '✗', 'After-hours emergencies, residential'] },
            ]}
          />
          <p className="mt-4 text-xs text-slate-500">Need a deeper comparison? <Link to="/compare/zeller-vs-square" className="text-brand-blue font-medium hover:underline">Zeller vs Square — full head-to-head →</Link></p>
        </div>
      </section>

      <section id="challenges" className="section container-page">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold text-brand-dark mb-6"
        >
          What Makes Electrical Work Different
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { title: 'Switchboards and meter rooms', body: 'Steel enclosures and concrete voids in commercial and industrial buildings frequently kill mobile signal. These are exactly the environments electricians work in daily.', rec: 'SIM terminal (Optus, most metro buildings covered) + Square offline backup.' },
            { title: 'Commercial and industrial dead zones', body: 'Factories, warehouses, plant rooms, underground carparks — these environments combine thick concrete, steel shielding, and no customer WiFi.', rec: 'Square Terminal offline mode for guaranteed zero-connectivity sites.' },
            { title: 'Domestic after-hours emergencies', body: 'Fault-finding at 10pm, emergency hot water repairs, storm damage. Payment needs to work when office support is unavailable.', rec: 'Zeller Tap to Pay on your phone — always on you, 24/7.' },
            { title: 'New estate rough-in work', body: 'New estates have no WiFi and often patchy coverage. Multiple stages of the same build require reliable payment across visits.', rec: 'Zeller Terminal 1 + SIM — Optus covers most metro new estates.' },
          ].map((c, i) => (
            <details key={i} className="lg-light rounded-2xl p-4 group open:ring-1 open:ring-brand-blue/20 transition-all">
              <summary className="font-semibold text-brand-dark cursor-pointer list-none flex items-center justify-between gap-3">
                <span>{c.title}</span>
                <svg className="w-4 h-4 text-slate-400 flex-shrink-0 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
              </summary>
              <p className="text-sm text-slate-600 leading-relaxed mt-3 mb-2">{c.body}</p>
              <div className="infobox py-2 px-2 text-xs text-brand-blue font-medium">Payment need: {c.rec}</div>
            </details>
          ))}
        </div>
      </section>

      <section id="scenarios" className="section container-page">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold text-brand-dark mb-6"
        >
          Payment Playbook by Job Type
        </motion.h2>
        <div className="space-y-4">
          {[
            { title: 'Residential fault-finding — owner at home', body: 'Tap with Zeller Terminal 1 or your phone before leaving. 1.4% rate, same-day settlement.' },
            { title: 'Residential emergency — owner not home', body: 'Complete the job, send a Zeller payment link via SMS. Message: "Hi [name], job done at [address]. Here\'s your payment link." Client pays from their phone.' },
            { title: 'Commercial switchboard room — no signal', body: 'Switch to Square Terminal with offline mode enabled. Take payment in the dead zone, reconnect in the lobby or carpark. Process within 24 hours.' },
            { title: 'New estate rough-in or fit-off', body: 'Zeller Terminal 1 with SIM. Optus covers most metro new estates. No need for the homeowner\'s WiFi or a hotspot.' },
            { title: 'Large commercial job — invoice to accounts', body: 'Send a Zeller or Stripe invoice to the building manager\'s accounts email. Include ABN, job description, labour, materials, and GST breakdown. 14–30 day payment terms for commercial accounts.' },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.07 }}
              className="flex gap-4"
            >
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-brand-blue text-white text-xs font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
              <div>
                <h4 className="font-semibold text-brand-dark mb-1">{s.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{s.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="text-slate-600 text-sm mt-4">Most tradies don't realise where they're losing money until they scale.</p>
        <Link to="/how-tradies-get-paid" className="text-brand-blue font-semibold text-sm mt-4 inline-block">
          How tradies actually get paid (and where it goes wrong) →
        </Link>
      </section>

      <FaqSection items={faqs} title="FAQ for Electricians" />

      <section className="section container-page">
        <div className="infobox">
          <p className="text-sm font-semibold text-brand-dark mb-2">Other trades on the same job sites</p>
          <p className="text-sm text-slate-600 mb-3">Electricians typically work alongside other trades on new builds and renovations. See how they handle payments too:</p>
          <div className="flex flex-wrap gap-2">
            <Link to="/trades/builders" className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:text-brand-blue hover:border-brand-blue transition-all">Builders</Link>
            <Link to="/trades/plumbers" className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:text-brand-blue hover:border-brand-blue transition-all">Plumbers</Link>
            <Link to="/trades/concreters" className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:text-brand-blue hover:border-brand-blue transition-all">Concreters</Link>
            <Link to="/trades/carpenters" className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:text-brand-blue hover:border-brand-blue transition-all">Carpenters</Link>
            <Link to="/trades/hvac" className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:text-brand-blue hover:border-brand-blue transition-all">HVAC Technicians</Link>
            <Link to="/trades/gas-fitters" className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:text-brand-blue hover:border-brand-blue transition-all">Gas Fitters</Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container-page">
          <h2 className="text-xl font-bold text-brand-dark mb-4">Best EFTPOS for Electricians by State</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {STATES.map(s => (
              <Link
                key={s.slug}
                to={`/states/${s.slug}/electricians`}
                className="flex flex-col gap-1 p-3 rounded-2xl bg-white border border-slate-100 hover:border-brand-blue hover:shadow-sm transition-all group"
              >
                <span className="text-xs font-bold text-brand-blue">{s.abbr}</span>
                <span className="text-sm font-semibold text-brand-dark group-hover:text-brand-blue transition-colors leading-tight">{s.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TradeCompareLinks />
      <RelatedLinks slug="electricians" type="trade" />
    </>
  )
}
