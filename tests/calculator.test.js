import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildCalcProviders, calculateCosts, formatAmount, getCalculatorInitialState, hardwareCost, MAX_INPUT_AMOUNT, parseCurrencyAmount } from '../src/utils/calculator.js'

const providers = JSON.parse(readFileSync(new URL('../src/data/providers.json', import.meta.url)))
const inputs = { monthly: 5000, avgTx: 200, amortMonths: 24, includeSim: true }
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 0.000001, `${actual} != ${expected}`)

test('displayed currency rounds half cents consistently despite percentage multiplication noise', () => {
  assert.equal(formatAmount(5000 * 0.014 + 99 / 24 + 15), '89.13')
  assert.equal(formatAmount(97.9 / 24), '4.08')
  assert.equal(formatAmount(0), '0.00')
})

test('physical-terminal ranking includes processing, fixed cents, GST-normalised hardware and mandatory rental', () => {
  const { results, excluded } = calculateCosts(buildCalcProviders(providers), inputs)
  assert.deepEqual(results.map(p => p.id), ['tyro', 'stripe', 'zeller', 'square'])
  assert.deepEqual(excluded.map(p => p.id), ['shift4'])
  const byId = Object.fromEntries(results.map(p => [p.id, p]))
  close(byId.tyro.processing, 65)
  close(byId.tyro.rentalMonthly, 19)
  close(byId.tyro.total, 84)
  close(byId.stripe.processing, 85)
  close(byId.stripe.hwMonthly, 97.9 / 24)
  close(byId.stripe.total, 85 + 97.9 / 24)
  close(byId.zeller.total, 70 + 99 / 24 + 15)
  close(byId.square.total, 80 + 329 / 24)
})

test('SIM toggle changes the selected physical-terminal estimate without double-counting included backup', () => {
  const { results } = calculateCosts(buildCalcProviders(providers), { ...inputs, includeSim: false })
  assert.equal(results[0].id, 'zeller')
  close(results[0].total, 70 + 99 / 24)
  close(results.find(p => p.id === 'tyro').total, 84)
})

test('no surcharge or online Payment Links plan can enter the card-present ranking', () => {
  const plans = buildCalcProviders(providers)
  assert.deepEqual(plans.map(p => p.id), providers.map(p => p.id))
  assert.ok(plans.every(p => !/surcharge|payment links|tap to pay/i.test(p.name)))
  const tyro = structuredClone(providers.find(p => p.id === 'tyro'))
  tyro.fees.in_person_percent = null
  tyro.fees.payment_links_percent = 1.4
  assert.equal(calculateCosts(buildCalcProviders([tyro]), inputs).results.length, 0)
})

test('missing rates, fixed charges, hardware, monthly fees and rental are never converted to zero', () => {
  const source = providers.find(p => p.id === 'square')
  for (const key of ['in_person_percent', 'in_person_fixed_cents', 'monthly_fee']) {
    const p = structuredClone(source)
    p.fees[key] = null
    assert.equal(calculateCosts(buildCalcProviders([p]), inputs).results.length, 0, key)
  }
  const p = structuredClone(source)
  p.hardware[0].price_aud = null
  assert.equal(calculateCosts(buildCalcProviders([p]), inputs).results.length, 0)
  const tyro = structuredClone(providers.find(p => p.id === 'tyro'))
  tyro.hardware[0].rental_monthly_aud = null
  assert.equal(calculateCosts(buildCalcProviders([tyro]), inputs).results.length, 0)
  assert.equal(calculateCosts(buildCalcProviders([{}]), inputs).results.length, 0)
})

test('known zero amounts remain valid; unavailable SIM is distinct from unknown SIM cost', () => {
  const p = { id: 'zero', name: 'Known zero', fees: { in_person_percent: 0, in_person_fixed_cents: 0, monthly_fee: 0 }, hardware: [{ price_aud: 0 }], sim_plan: { available: false } }
  assert.equal(calculateCosts(buildCalcProviders([p]), inputs).results[0].total, 0)
  p.sim_plan = { available: true, cost_monthly_aud: null }
  assert.equal(calculateCosts(buildCalcProviders([p]), inputs).results.length, 0)
  assert.equal(calculateCosts(buildCalcProviders([p]), { ...inputs, includeSim: false }).results[0].total, 0)
})

test('increasing payment count applies the 10c Terminal fee rather than online 30c', () => {
  const plans = buildCalcProviders(providers)
  const a = calculateCosts(plans, inputs).results.find(p => p.id === 'stripe')
  const b = calculateCosts(plans, { ...inputs, avgTx: 100 }).results.find(p => p.id === 'stripe')
  close(b.processing - a.processing, 2.5)
})

test('hardware tax and rental handling preserve missing values', () => {
  close(hardwareCost({ price_aud_excl_gst: 89 }), 97.9)
  assert.equal(hardwareCost({ price_aud: 89, price_aud_incl_gst: 97.9 }), 97.9)
  assert.equal(hardwareCost({ price_aud: null }), null)
  assert.equal(hardwareCost({ rental: true, rental_monthly_aud: 19 }), 0)
  assert.equal(hardwareCost({ rental: true, rental_monthly_aud: null }), null)
})

test('invalid shared-link parameters cannot create negative, infinite or unsupported estimates', () => {
  const invalid = getCalculatorInitialState('?monthly=-4&avg=0&amort=1&sim=0')
  assert.deepEqual(invalid, { monthly: '-4', avgTx: '0', amortMonths: null, includeSim: false })
  assert.equal(calculateCosts(buildCalcProviders(providers), invalid).valid, false)
  assert.deepEqual(getCalculatorInitialState('?monthly=10000.50&avg=100.25&amort=36&sim=1'), { monthly: '10000.50', avgTx: '100.25', amortMonths: 36, includeSim: true })
  assert.deepEqual(getCalculatorInitialState(), { monthly: '5000', avgTx: '200', amortMonths: 24, includeSim: true })
  assert.equal(getCalculatorInitialState('?avg=').avgTx, '')
  assert.equal(calculateCosts(buildCalcProviders(providers), { ...inputs, avgTx: 0 }).results.length, 0)
})

test('monetary validation accepts cents and rejects empty, negative, zero, malformed or excessive amounts', () => {
  assert.equal(parseCurrencyAmount('200.50').value, 200.5)
  assert.equal(parseCurrencyAmount('0.01').value, 0.01)
  assert.equal(parseCurrencyAmount(String(MAX_INPUT_AMOUNT)).value, MAX_INPUT_AMOUNT)
  for (const amount of ['', ' ', '0', 0, '-200', -200, '200.501', '200.', '1,000', '$200', '1e3', NaN, Infinity, 1.79e308, Number.MAX_SAFE_INTEGER, '9'.repeat(400)]) {
    const parsed = parseCurrencyAmount(amount)
    assert.equal(parsed.value, null, String(amount))
    assert.equal(typeof parsed.error, 'string', String(amount))
    for (const field of ['monthly', 'avgTx']) {
      const output = calculateCosts(buildCalcProviders(providers), { ...inputs, [field]: amount })
      assert.equal(output.valid, false, `${field}: ${amount}`)
      assert.equal(output.results.length, 0)
      assert.equal(typeof output.errors[field], 'string')
    }
  }
})

test('decimal payment values are used as entered rather than having their decimal point stripped', () => {
  const output = calculateCosts(buildCalcProviders(providers), { ...inputs, monthly: '5000.50', avgTx: '200.50' })
  assert.equal(output.valid, true)
  assert.equal(output.values.monthly, 5000.5)
  assert.equal(output.values.avgTx, 200.5)
  close(output.results.find(p => p.id === 'stripe').processing, 5000.5 * 0.0165 + (5000.5 / 200.5) * 0.1)
})

test('overflow or out-of-range provider computations are never ranked or formatted as numeric quotes', () => {
  const plan = buildCalcProviders(providers).find(p => p.id === 'zeller')
  for (const overrides of [{ rate: 1.79e308 }, { fixed: 1.79e308 }, { monthlyFee: 1.79e308 }, { sim: 1.79e308 }, { hardware: 1.79e308 }]) {
    const output = calculateCosts([{ ...plan, ...overrides }], inputs)
    assert.equal(output.results.length, 0)
    assert.match(output.excluded[0].reason, /supported calculation range/)
  }
  assert.equal(hardwareCost({ price_aud_excl_gst: 1.79e308 }), null)
  for (const amount of [Infinity, -Infinity, NaN, 1.79e308, Number.MAX_SAFE_INTEGER]) {
    assert.equal(formatAmount(amount), 'Unavailable')
  }
  for (const avgTx of ['0.01', '200.50', String(MAX_INPUT_AMOUNT)]) {
    const output = calculateCosts(buildCalcProviders(providers), { ...inputs, monthly: String(MAX_INPUT_AMOUNT), avgTx })
    assert.equal(output.valid, true)
    assert.ok(output.results.every(p => ['processing', 'hwMonthly', 'simMonthly', 'total', 'perJob'].every(key => Number.isFinite(p[key]))))
    for (const p of output.results) assert.doesNotMatch(formatAmount(p.total), /Infinity|NaN/)
  }
})

test('Tyro BYO is verified but remains outside the physical-terminal calculation', () => {
  const tyro = providers.find(p => p.id === 'tyro')
  assert.equal(tyro.tap_to_pay.available, true)
  assert.match(tyro.tap_to_pay.device, /iPhone\/Android/)
  assert.match(tyro.tap_to_pay.notes, /BYO.*1\.3%.*no hardware, setup or rental/)
  const plans = buildCalcProviders(providers)
  assert.equal(plans.filter(p => p.id === 'tyro').length, 1)
  assert.equal(plans.find(p => p.id === 'tyro').rentalMonthly, 19)
  assert.ok(plans.every(p => !/BYO|Tap to Pay/i.test(p.name)))
})
