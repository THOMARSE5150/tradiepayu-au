import { Link } from 'react-router-dom'
import Meta from '../../components/Meta'
import Breadcrumb from '../../components/Breadcrumb'
import FaqSection from '../../components/FaqSection'
import RelatedLinks from '../../components/RelatedLinks'

import { blogHeroUrl, blogOgUrl } from '../../utils/blogImage'

const SITE = 'https://tradiepayau.directory'

const crumbs = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'Shift4 EFTPOS Review (2026): Check the Full Merchant Quote' },
]

const faqs = [
  {
    "q": "What does Shift4 charge in Australia?",
    "a": "A tailored quote is required. Confirm the merchant-paid rate, any monthly minimum, hardware or rental, and other charges before comparing totals. Unquoted fees are not $0."
  },
  {
    "q": "Can covered card payments be surcharged?",
    "a": "From 1 October 2026, businesses cannot add card surcharges for Visa, Mastercard, American Express, UnionPay or eftpos payments. Build card costs into your overall price instead."
  },
  {
    "q": "What should I ask for before signing?",
    "a": "Ask for the written plan, card-present and remote rate schedules, the monthly minimum and how it works, tax treatment, hardware and connectivity costs, term and exit fees, and settlement timing."
  }
]

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Shift4 EFTPOS Review (2026): Check the Full Merchant Quote',
    description: "Compare Shift4 using the full merchant quote, including processing, minimums, and applicable charges. Do not assume zero processing cost or card surcharging.",
    image: {
      '@type': 'ImageObject',
      url: blogOgUrl('shift4-eftpos-review-2026'),
      width: 1200,
      height: 630,
    },
    datePublished: '2026-04-02',
    dateModified: '2026-12-19',
    author: {
      '@type': 'Organization',
      name: 'TradiePay AU',
      url: SITE,
    },
    publisher: {
      '@type': 'Organization',
      name: 'TradiePay AU',
      url: SITE,
    },
    url: `${SITE}/blog/shift4-eftpos-review-2026`,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
      { '@type': 'ListItem', position: 3, name: 'Shift4 EFTPOS Review (2026): Check the Full Merchant Quote', item: `${SITE}/blog/shift4-eftpos-review-2026` },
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
]

export default function Shift4ReviewPost() {
  return (
    <>
      <Meta
        title="Shift4 EFTPOS Review (2026): Check the Full Merchant Quote"
        description="Compare Shift4 using the full merchant quote, including processing, minimums, and applicable charges. Do not assume zero processing cost or card surcharging."
        canonical="/blog/shift4-eftpos-review-2026"
        ogType="article"
        ogImage={blogOgUrl('shift4-eftpos-review-2026')}
        jsonLd={jsonLd}
      />

      <header className="hero relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={blogHeroUrl('shift4-eftpos-review-2026')}
            alt=""
            fetchPriority="high"
            className="w-full h-full object-cover"
            onError={e => { e.currentTarget.style.opacity = '0' }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-dark/93 via-brand-dark/80 to-slate-900/70" />
        </div>
        <div className="container-page relative z-10">
          <Breadcrumb crumbs={crumbs} />
          <div className="hero-meta">
            <span className="inline-block px-2 py-0.5 bg-white/10 text-white/70 rounded text-xs font-semibold">Review</span>
            <span>·</span>
            <span>2 Apr 2026</span>
            <span>·</span>
            <span>7 min read</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight mt-3">
            Shift4 EFTPOS Review (2026): Check the Full Merchant Quote
          </h1>
          <p className="hero-sub">
            Shift4 offers tailored Australian EFTPOS pricing. Get the full merchant quote before comparing it with a published flat-rate plan.
          </p>
        </div>
      </header>

      <article className="container-page section max-w-3xl space-y-8">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-brand-dark">The price to compare is what your business pays</h2>
          <p>Shift4 describes a tailored rate and a monthly minimum. Neither the old pass-through example nor a zero merchant charge is a reliable baseline. Ask for an itemised quote and compare the total at your usual card volume. If remote payments matter, compare them separately from terminal payments.</p>
          <p>Since 1 October 2026, businesses cannot add a card surcharge for Visa, Mastercard, American Express, UnionPay or eftpos. Use the <Link className="text-brand-blue underline" to="/blog/surcharging-eftpos-tradies-australia-2026">current surcharge guide</Link> rather than an old terminal configuration.</p>
        </section>
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-brand-dark">What to get in writing</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>Card rates, GST treatment, monthly minimum and which fees count towards it.</li>
            <li>Terminal rental or hardware charges, contract term, and any exit costs.</li>
            <li>Settlement destination and timing, plus available connectivity and support.</li>
          </ul>
          <p>Check <a className="text-brand-blue underline" href="https://www.shift4-au.com.au/eftpos-solutions/low-cost-eftpos/">Shift4’s Australian plan overview</a> and the <a className="text-brand-blue underline" href="https://www.accc.gov.au/consumers/pricing/card-surcharges">ACCC guidance</a>. The <Link className="text-brand-blue underline" to="/calculator">calculator</Link> leaves quote-only plans out of its ranking.</p>
        </section>

        <FaqSection items={faqs} />
        <RelatedLinks slug="shift4-eftpos-review-2026" />
      </article>
    </>
  )
}
