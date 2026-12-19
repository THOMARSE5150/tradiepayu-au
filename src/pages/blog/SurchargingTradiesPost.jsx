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
  { label: 'Card Surcharges for Tradies: What Changed in October 2026' },
]

const faqs = [
  {
    "q": "Can I add a surcharge when a customer pays by card?",
    "a": "From 1 October 2026, businesses cannot add card surcharges for Visa, Mastercard, American Express, UnionPay or eftpos payments. Build card costs into your overall price instead. The same rule applies to covered credit, debit and prepaid cards."
  },
  {
    "q": "Do payment links and phone tap-to-pay make a difference?",
    "a": "No. The card network still matters. A change in how you accept a covered card does not make a card surcharge permissible."
  },
  {
    "q": "How do I recover the cost of accepting cards?",
    "a": "Use your actual merchant fees to set an overall quote or shelf price. Show the total before payment and do not rename a card surcharge as an admin fee."
  },
  {
    "q": "What should I check if a terminal still shows a surcharge?",
    "a": "Ask the provider to confirm the terminal and the agreed merchant rate. Do not rely on a terminal setting or an old offer as permission to add the surcharge."
  }
]

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Card Surcharges for Tradies: What Changed in October 2026',
    description: "Australian card surcharge rules changed on 1 October 2026. Which cards are covered, how to quote one clear price, and how to compare merchant costs.",
    image: {
      '@type': 'ImageObject',
      url: blogOgUrl('surcharging-eftpos-tradies-australia-2026'),
      width: 1200,
      height: 630,
    },
    datePublished: '2026-04-02',
    dateModified: '2026-12-19',
    author: { '@type': 'Organization', name: 'TradiePay AU', url: SITE },
    publisher: { '@type': 'Organization', name: 'TradiePay AU', url: SITE },
    url: `${SITE}/blog/surcharging-eftpos-tradies-australia-2026`,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
      { '@type': 'ListItem', position: 3, name: 'Card Surcharges for Tradies: What Changed in October 2026', item: `${SITE}/blog/surcharging-eftpos-tradies-australia-2026` },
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

export default function SurchargingTradiesPost() {
  return (
    <>
      <Meta
        title="Card Surcharges for Tradies: What Changed in October 2026"
        description="Australian card surcharge rules changed on 1 October 2026. Which cards are covered, how to quote one clear price, and how to compare merchant costs."
        canonical="/blog/surcharging-eftpos-tradies-australia-2026"
        ogType="article"
        ogImage={blogOgUrl('surcharging-eftpos-tradies-australia-2026')}
        jsonLd={jsonLd}
      />

      <header className="hero relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={blogHeroUrl('surcharging-eftpos-tradies-australia-2026')}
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
            <span className="inline-block px-2 py-0.5 bg-white/10 text-white/70 rounded text-xs font-semibold">Guide</span>
            <span>·</span>
            <span>2 Apr 2026</span>
            <span>·</span>
            <span>5 min read</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight mt-3">
            Card Surcharges for Tradies: What Changed in October 2026
          </h1>
          <p className="hero-sub">
            From 1 October 2026, businesses cannot add card surcharges for Visa, Mastercard, American Express, UnionPay or eftpos payments. Build card costs into your overall price instead.
          </p>
        </div>
      </header>

      <article className="container-page section max-w-3xl space-y-8">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-brand-dark">Quote one clear price</h2>
          <p>Card processing still costs your business money. For example, if your merchant rate is 1.4%, processing a $600 card payment costs $8.40. The customer pays the agreed $600; your proceeds before other costs are $591.60. You can account for that cost when setting your overall job price, not as a separate surcharge for paying by a covered card.</p>
          <p>The change is about card payments, not unrelated charges. Do not disguise a card surcharge as a service or administration fee.</p>
          <p><a className="text-brand-blue underline" href="https://www.accc.gov.au/consumers/pricing/card-surcharges">Read the ACCC card surcharge guidance</a>.</p>
        </section>
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-brand-dark">Compare what you actually pay</h2>
          <p>Check the card rate, fixed fee, hardware or rental, mobile data and settlement terms. Use the <Link className="text-brand-blue underline" to="/calculator">terminal cost calculator</Link> for card-present estimates, then confirm your provider’s quote. Payment links and invoicing are separate products.</p>
        </section>

        <FaqSection items={faqs} />
        <RelatedLinks slug="surcharging-eftpos-tradies-australia-2026" />
      </article>
    </>
  )
}
