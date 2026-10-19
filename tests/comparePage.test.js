import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { loadComponent, renderComponent } from './helpers/render.js'

const providers = JSON.parse(readFileSync(new URL('../src/data/providers.json', import.meta.url), 'utf8'))
const ComparePage = await loadComponent('src/pages/ComparePage.jsx', 'compare-current')
const renderPage = (Page, slug) => renderComponent(Page, { path: `/compare/${slug}`, route: '/compare/:slug' })

test('every current provider pair renders without missing-data literals or obsolete price winners', () => {
  for (let index = 0; index < providers.length; index += 1) {
    for (const other of providers.slice(index + 1)) {
      const { html, answers, schemas } = renderPage(ComparePage, `${providers[index].id}-vs-${other.id}`)
      assert.doesNotMatch(html, /undefined|NaN/)
      assert.doesNotMatch(answers, /undefined|null|NaN|saves \$|has the lower in-person rate|zero out-of-pocket|customers accept surcharging/i)
      assert.match(html, /Pricing checked 19 October 2026/)
      assert.match(html, /Editorial scores predate this pricing check/)
      assert.ok(schemas.every(schema => !JSON.stringify(schema).includes('UnitPriceSpecification')))
    }
  }
})

test('Stripe comparisons include fixed cents, GST-inclusive WisePad pricing and paired-device connectivity', () => {
  const { html, answers } = renderPage(ComparePage, 'zeller-vs-stripe')
  assert.match(html, /1\.65% \+ \$0\.10/)
  assert.match(html, /Current offer/)
  assert.match(html, /Processing promotions and custom quotes are excluded/)
  assert.match(html, /current hardware offers are marked/)
  assert.match(html, /\$97\.90 incl\. GST/)
  assert.match(html, /Paired phone\/tablet connectivity; data costs depend on your plan/)
  assert.match(html, /Varies by account and payout schedule/)
  assert.match(answers, /subject to compatible integration/)
  assert.doesNotMatch(answers, /1\.7%|2 business days|Stripe.*SIM plan/)
})

test('Tyro comparisons include rental and keep standard in-person pricing separate from online links', () => {
  const { html, answers } = renderPage(ComparePage, 'zeller-vs-tyro')
  assert.match(html, /1\.3%/)
  assert.match(html, /Rental \$19\/mo/)
  assert.match(html, /\$19\/mo incl\. rental/)
  assert.match(answers, /online payments, with separate fees/)
  assert.doesNotMatch(answers, /Tyro.*uses a quote-based pricing model|Neither .*charges a monthly fee/)
})

test('Shift4 comparisons show quote-required pricing and minimum merchant service fees', () => {
  const { html, answers } = renderPage(ComparePage, 'zeller-vs-shift4')
  assert.match(html, /Quote required/)
  assert.match(html, /Minimum \$110\/mo/)
  assert.match(html, /Rental · quote required/)
  assert.doesNotMatch(html, /Zero out-of-pocket|accept surcharging|zero upfront cost/i)
  assert.match(answers, /quote-only plans cannot be ranked without complete written pricing/)
})

test('sparse pricing never becomes free SIM, assumed rental, or zero-cost processing', async () => {
  const fixture = providers.map(provider => provider.id !== 'tyro' ? provider : {
    ...provider,
    fees: {},
    hardware: [{ name: 'Unpriced terminal', price_aud: null }],
    sim_plan: { available: true, cost_monthly_aud: null },
    settlement: { same_day_available: null, standard_days: null },
    offline_mode: { available: null },
  })
  const Page = await loadComponent('src/pages/ComparePage.jsx', 'compare-missing-pricing', { providerFixture: fixture })
  const { html, answers } = renderPage(Page, 'zeller-vs-tyro')
  assert.match(html, /Cost not published/)
  assert.match(html, /Not published/)
  assert.doesNotMatch(html, /Included|Rental|undefined|NaN/)
  assert.doesNotMatch(answers, /Tyro: 0%|Tyro: \$0|Tyro.*SIM plan \(included\)/)
})
