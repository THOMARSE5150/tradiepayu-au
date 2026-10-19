import assert from 'node:assert/strict'
import { test } from 'node:test'
import { loadComponent, renderComponent } from './helpers/render.js'

const ProvidersIndexPage = await loadComponent('src/pages/ProvidersIndexPage.jsx', 'providers-index')

test('directory FAQ schema uses complete current in-person pricing and recurring costs', () => {
  const { html, schemas, answers } = renderComponent(ProvidersIndexPage, { path: '/providers' })
  assert.match(answers, /Stripe: 1\.65% \+ \$0\.10/)
  assert.match(answers, /Tyro: 1\.3%/)
  assert.match(answers, /Tyro: \$19\/mo incl\. rental/)
  assert.match(answers, /Shift4: Quote required/)
  assert.match(answers, /Shift4: Minimum \$110\/mo/)
  assert.match(answers, /Payment Links and invoicing are separate online channels/)
  assert.match(answers, /Merchant processing fees remain payable/)
  assert.doesNotMatch(answers, /Stripe \(1\.7|Stripe is 1\.7|lowest published flat|0% merchant cost|passes the fee to the customer|Tyro requires a custom quote|minimum term agreement/)
  const faq = schemas.find(schema => schema['@type'] === 'FAQPage')
  assert.equal(faq.mainEntity.length, 5)
  for (const item of faq.mainEntity) assert.ok(html.includes(item.name))
})

test('directory decision shortcuts state features or quote needs without an unsupported price winner', () => {
  const { html } = renderComponent(ProvidersIndexPage, { path: '/providers' })
  assert.match(html, /Editorial review April 2026/)
  assert.match(html, /Selected pricing checked 19 October 2026/)
  assert.doesNotMatch(html, /updated April 2026/)
  assert.match(html, /Optional mobile SIM/)
  assert.match(html, /Offline mode \(conditions apply\)/)
  assert.match(html, /Tailored quote/)
  assert.doesNotMatch(html, /Lowest fees|No upfront cost/)
})
