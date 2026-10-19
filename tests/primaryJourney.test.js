import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { loadComponent, renderComponent } from './helpers/render.js'

const providers = JSON.parse(readFileSync(new URL('../src/data/providers.json', import.meta.url)))
const Calculator = await loadComponent('src/components/CostCalculator.jsx', 'calculator')
const CalculatorPage = await loadComponent('src/pages/CalculatorPage.jsx', 'calculator-page')
const Comparison = await loadComponent('src/components/ProviderComparison.jsx', 'comparison')
const ProviderCard = await loadComponent('src/components/ProviderCard.jsx', 'provider-card')
const Home = await loadComponent('src/pages/Home.jsx', 'home')

test('actual calculator HTML ranks physical terminals with merchant fees and excludes the quote-only plan', () => {
  const { html } = renderComponent(Calculator)
  assert.match(html, /selected physical terminals/)
  assert.match(html, /Lowest estimate/)
  assert.match(html, /Tyro \(Pro Lite\)/)
  assert.match(html, /Terminal rental: \$19\.00\/mo/)
  assert.match(html, /\$84\.00/)
  assert.match(html, /\$89\.08/)
  assert.match(html, /\$89\.13/)
  assert.match(html, /\$93\.71/)
  assert.ok(html.indexOf('Tyro (Pro Lite)') < html.indexOf('Stripe (BBPOS WisePad 3)'))
  assert.match(html, /Shift4 \(Rental terminal\)/)
  assert.match(html, /not ranked/)
  assert.doesNotMatch(html, /Zeller \(Surcharge on\)|Tyro Payment Links|Zeller \(Tap to Pay\)|looks like the best fit|undefined|NaN/)
})

test('calculator article and structured FAQ agree on Tyro, excluded online channel and checked date', () => {
  const { html, answers } = renderComponent(CalculatorPage, { path: '/calculator' })
  assert.match(html, /Selected pricing checked 19 October 2026/)
  assert.match(answers, /Tyro Pro Lite.*1\.3% plus \$19/)
  assert.match(answers, /Tyro Payment Links at 1\.4% are a separate online product/)
  assert.match(answers, /\$110 including GST/)
  assert.doesNotMatch(answers, /0\.8%|rate range|as of April 2026|cost is effectively \$0/)
})

test('both responsive comparison layouts render current pricing and honest missing-data labels', () => {
  const { html } = renderComponent(Comparison)
  assert.match(html, /md:hidden/)
  assert.match(html, /hidden md:block/)
  assert.ok(html.split('Current offer').length >= 3, 'the hardware offer must be marked in both responsive layouts')
  for (const label of ['1.65% + $0.10', '$97.90 incl. GST', 'Rental $19/mo', 'Minimum $110/mo', 'Varies by account and payout schedule']) {
    assert.ok(html.split(label).length >= 3, `${label} should appear in both responsive layouts`)
  }
  assert.doesNotMatch(html, /undefined|NaN|\$null|\$undefined|1–2 days/)
})

test('provider cards keep fixed fees, selected rental and service-fee minimum visible', () => {
  for (const p of providers) {
    const { html } = renderComponent(ProviderCard, { props: { provider: p } })
    assert.doesNotMatch(html, /undefined|NaN|\$null|\$undefined/)
    if (p.id === 'stripe') assert.match(html, /1\.65% \+ \$0\.10/)
    if (p.id === 'tyro') assert.match(html, /\$19\/mo incl\. rental/)
    if (p.id === 'shift4') assert.match(html, /Minimum \$110\/mo/)
  }
})

test('home HTML and FAQ use current scoped pricing without fixed cheapest or free-merchant assertions', () => {
  const { html, answers } = renderComponent(Home)
  assert.match(html, /19 October 2026/)
  assert.match(answers, /Stripe: 1\.65% \+ \$0\.10/)
  assert.match(answers, /Tyro: 1\.3%; \$19\/mo incl\. rental/)
  assert.match(answers, /Minimum \$110\/mo/)
  assert.doesNotMatch(answers, /Zeller has the lowest|Stripe is 1\.7%|in-person rates require a quote|\$0 merchant|Zeller.*top pick/)
})

test('primary provider reviews and their FAQs agree with the corrected selected-product facts', async () => {
  for (const id of ['zeller', 'square', 'stripe', 'tyro', 'shift4']) {
    const file = `${id[0].toUpperCase()}${id.slice(1)}Page`
    const Page = await loadComponent(`src/pages/providers/${file}.jsx`, `review-${id}`)
    const { html, answers } = renderComponent(Page, { path: `/providers/${id}` })
    assert.match(html, /19 October 2026/)
    assert.doesNotMatch(html, /undefined|NaN|\$null|\$undefined/)
    if (id === 'stripe') {
      assert.match(answers, /1\.65% \+ \$0\.10/)
      assert.doesNotMatch(answers, /1\.7%|Funds clear in 2|No offline mode/)
    }
    if (id === 'tyro') {
      assert.match(answers, /1\.3%/)
      assert.match(answers, /\$19/)
      assert.doesNotMatch(answers, /0\.8%|no published in-person|does not publish/)
    }
    if (id === 'shift4') {
      assert.match(answers, /\$110/)
      assert.doesNotMatch(answers, /Your processing cost is \$0|you pay nothing/)
    }
  }
})
