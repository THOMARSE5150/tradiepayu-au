import test from 'node:test'
import assert from 'node:assert/strict'
import { loadComponent, renderComponent } from './helpers/render.js'

const scenarios = [
  ['SurchargingTradiesPost', 'surcharging-eftpos-tradies-australia-2026', ['1 October 2026', 'Visa, Mastercard, American Express, UnionPay or eftpos', 'accc.gov.au/consumers/pricing/card-surcharges']],
  ['Shift4ReviewPost', 'shift4-eftpos-review-2026', ['monthly minimum', 'written plan', 'Unquoted fees are not $0']],
  ['BestEftposBuildersPost', 'best-eftpos-builders-australia-2026', ['1.65% + $0.10', '1.75% + $0.25', '1.4% incl. GST (eligible Visa/Mastercard)']],
  ['StripeTerminalReviewPost', 'stripe-terminal-review-2026', ['1.65% + $0.10', '1.65% + $0.30', '0.4% per paid invoice', '$134.70']],
  ['EftposFeesPost', 'eftpos-fees-tradies-australia-2026', ['Quote required', '$165.00 + $2.50 fixed', '1.75% + $0.25']],
]

for (const [name, slug, expected] of scenarios) {
  test(`renders updated payment guidance and FAQ on /blog/${slug}`, async () => {
    const component = await loadComponent(`src/pages/blog/${name}.jsx`, name)
    const path = `/blog/${slug}`
    const { html, answers, schemas } = renderComponent(component, { path, route: path })
    for (const term of expected) assert.ok(html.includes(term) || answers.includes(term), term)
    assert.ok(answers.length > 0)
    assert.doesNotMatch(html + answers, /Enable surcharging|Zero Merchant Cost|0\.8% for bank transfer|1\.7%\s*\+\s*\$0\.10/)
    assert.ok(schemas.some(s => s['@type'] === 'Article' && s.url.endsWith(path)))
  })
}

test('electricians trade FAQ explains the current card surcharge rules', async () => {
  const question = 'Should electricians charge a surcharge for card payments?'
  const path = '/trades/electricians'
  const component = await loadComponent('src/pages/trades/ElectriciansPage.jsx', 'ElectriciansPage')
  const { html, schemas } = renderComponent(component, { path, route: path })
  assert.match(html, /<button[^>]*aria-expanded="false"[^>]*>[\s\S]*?Should electricians charge a surcharge for card payments\?/)
  const faq = schemas.find(s => s['@type'] === 'FAQPage')
  const matches = faq?.mainEntity.filter(item => item.name === question) || []
  assert.equal(matches.length, 1)
  const answer = matches[0].acceptedAnswer.text
  assert.match(answer, /1 October 2026/)
  assert.match(answer, /cannot add a card surcharge/)
  assert.match(answer, /Visa, Mastercard, American Express, UnionPay or eftpos/)
  assert.match(answer, /overall prices/)
  assert.match(answer, /https:\/\/www\.accc\.gov\.au\/consumers\/pricing\/card-surcharges/)
  assert.doesNotMatch(answer, /the exception|passes the fee|0% merchant cost/i)
})
