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
  { label: 'Stripe Terminal Review (2026): In-person, online and invoice fees' },
]

const faqs = [
  {
    "q": "What does Stripe Terminal cost per payment?",
    "a": "Stripe’s standard domestic in-person rate is 1.65% + $0.10. Phone Tap to Pay can add a separate authorisation fee. The published international Terminal rate is 3.5% + $0.10."
  },
  {
    "q": "What do Stripe Payment Links and Invoicing cost?",
    "a": "Domestic online cards are 1.65% + $0.30. Standard international online cards are 3.5% + $0.30; currency conversion can add fees. Invoicing Starter lists 0.4% per paid invoice separately from the relevant payment-method fee. Check which invoice payment methods are available to your business."
  },
  {
    "q": "How much does the WisePad 3 cost?",
    "a": "The Australian hardware price starts at $89 excluding GST ($97.90 including GST). It pairs over Bluetooth with a compatible phone or tablet. Check the cost of your point-of-sale app, phone and data separately."
  },
  {
    "q": "Does Stripe pay out in two days?",
    "a": "Payout timing and availability depend on account setup and payout schedule. Check your Stripe account rather than assuming two days."
  }
]

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Stripe Terminal Review (2026): In-person, online and invoice fees',
    description: "Compare Stripe Australia’s domestic Terminal and online card pricing, hardware, and separate invoicing fees.",
    image: {
      '@type': 'ImageObject',
      url: blogOgUrl('stripe-terminal-review-2026'),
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
    url: `${SITE}/blog/stripe-terminal-review-2026`,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
      { '@type': 'ListItem', position: 3, name: 'Stripe Terminal Review (2026): In-person, online and invoice fees', item: `${SITE}/blog/stripe-terminal-review-2026` },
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

export default function StripeTerminalReviewPost() {
  return (
    <>
      <Meta
        title="Stripe Terminal Review (2026): In-person, online and invoice fees"
        description="Compare Stripe Australia’s domestic Terminal and online card pricing, hardware, and separate invoicing fees."
        canonical="/blog/stripe-terminal-review-2026"
        ogType="article"
        ogImage={blogOgUrl('stripe-terminal-review-2026')}
        jsonLd={jsonLd}
      />

      <header className="hero relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={blogHeroUrl('stripe-terminal-review-2026')}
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
            <span>8 min read</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight mt-3">
            Stripe Terminal Review (2026): In-person, online and invoice fees
          </h1>
          <p className="hero-sub">
            Stripe publishes 1.65% + $0.10 for domestic in-person cards, and 1.65% + $0.30 for domestic online cards. Invoicing can add a separate fee.
          </p>
        </div>
      </header>

      <article className="container-page section max-w-3xl space-y-8">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-brand-dark">Compare the right Stripe fee</h2>
          <p><strong>Terminal:</strong> 1.65% + $0.10 for a domestic card. A $150 call-out costs about $2.58 to process, against $2.10 at a 1.4% terminal rate. Neither figure includes hardware, mobile data or other charges.</p>
          <p><strong>Online / Payment Links:</strong> 1.65% + $0.30 for domestic cards. International rates and currency conversion are separate.</p>
          <p><strong>Invoicing:</strong> Stripe lists a separate 0.4% Starter fee per paid invoice. Add the applicable payment-method charge when modelling costs; a hosted invoice does not have one universal bank-payment cost.</p>
          <p><a className="text-brand-blue underline" href="https://stripe.com/au/pricing">Check Stripe’s Australian pricing</a>. Rates checked 19 December 2026; figures are in AUD. Confirm GST treatment for Terminal processing in your agreement.</p>
        </section>
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-brand-dark">Example: $8,000 in domestic terminal payments</h2>
          <p>At 27 transactions, Stripe processing is $132 + $2.70 = $134.70. At a 1.4% rate, Zeller processing is $112, or $127 with its optional $15 SIM. That is $7.70 less than Stripe in this example. Hardware, phone/data and optional software are not included, so this is not a universal ranking.</p>
          <p>Use the <Link className="text-brand-blue underline" to="/calculator">terminal calculator</Link> for your own volume and transaction size.</p>
        </section>

        <FaqSection items={faqs} />
        <RelatedLinks slug="stripe-terminal-review-2026" />
      </article>
    </>
  )
}
