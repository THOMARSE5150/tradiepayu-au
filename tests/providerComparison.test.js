import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { getComparisonCells } from '../src/utils/providerComparison.js'

test('sparse and null providers render unknown values rather than inventing fees or features', () => {
  for (const provider of [undefined, null, {}, { fees: null, hardware: null, sim_plan: null, settlement: null }]) {
    const cells = getComparisonCells(provider)
    assert.equal(Object.keys(cells).length, 6)
    for (const result of Object.values(cells)) {
      assert.equal(result.type, 'quote')
      assert.equal(result.label, 'Not published')
      assert.equal(result.mobile, result.label)
    }
  }
})

test('zero amounts remain zero while null, negative, string and non-finite values remain unknown', () => {
  const zero = getComparisonCells({
    fees: { in_person_percent: 0, in_person_fixed_cents: 0, monthly_fee: 0 },
    hardware: [{ price_aud: 0 }],
    sim_plan: { available: true, cost_monthly_aud: 0 },
  })
  assert.equal(zero.rate.label, '0%')
  assert.equal(zero.hardware.label, '$0')
  assert.equal(zero.monthly.label, '$0/mo')
  assert.equal(zero.sim.label, '$0/mo')
  assert.doesNotMatch(zero.sim.label, /Included/)
  for (const value of [null, undefined, -1, '0', NaN, Infinity]) {
    const cells = getComparisonCells({
      fees: { in_person_percent: value, monthly_fee: value },
      hardware: [{ price_aud: value }],
      sim_plan: { available: true, cost_monthly_aud: value },
    })
    assert.equal(cells.rate.label, 'Not published')
    assert.equal(cells.monthly.label, 'Not published')
    assert.equal(cells.hardware.label, 'Not published')
    assert.equal(cells.sim.label, 'Cost not published')
  }
})

test('percentage rates include fixed transaction fees without substituting a missing fee', () => {
  const rate = fixed => getComparisonCells({ fees: { in_person_percent: 1.7, in_person_fixed_cents: fixed } }).rate
  assert.equal(rate(10).label, '1.7% + $0.10')
  assert.equal(rate(0).label, '1.7%')
  assert.equal(rate(null).label, '1.7% (fixed fee not published)')
  assert.equal(rate(undefined).label, '1.7% (fixed fee not published)')
  assert.equal(getComparisonCells({ fees: { in_person_quote_required: true } }).rate.label, 'Quote required')
  assert.equal(getComparisonCells({ fees: { monthly_quote_required: true } }).monthly.label, 'Quote required')
})

test('hardware uses the GST-inclusive price and does not infer rental from a missing purchase price', () => {
  const hardware = value => getComparisonCells({ hardware: [value] }).hardware
  assert.equal(hardware({ price_aud: 89, price_aud_incl_gst: 97.9 }).label, '$97.90 incl. GST')
  assert.equal(hardware({ price_aud_excl_gst: 89 }).label, '$89 excl. GST')
  assert.equal(hardware({ price_aud: null }).label, 'Not published')
  assert.equal(hardware({ quote_required: true }).label, 'Quote required')
  assert.equal(hardware({ rental: true, price_aud: null }).label, 'Rental · cost not published')
  assert.equal(hardware({ rental: true, quote_required: true }).label, 'Rental · quote required')
  assert.equal(hardware({ rental: true, rental_monthly_aud: 29 }).label, 'Rental $29/mo')
  assert.equal(hardware({ name: 'WisePad 3', price_aud: 89, price_aud_incl_gst: 97.9 }).label, 'WisePad 3 · $97.90 incl. GST')
  assert.equal(hardware({ name: 'Tyro Pro', rental: true, rental_monthly_aud: 19 }).label, 'Tyro Pro · Rental $19/mo')
})

test('monthly total includes the selected terminal rental and keeps missing rental costs unknown', () => {
  const monthly = (fees, terminal) => getComparisonCells({ fees, hardware: [terminal] }).monthly
  assert.equal(monthly({ monthly_fee: 0 }, { rental: true, rental_monthly_aud: 19 }).label, '$19/mo incl. rental')
  assert.equal(monthly({ monthly_fee: 5 }, { rental: true, rental_monthly_aud: 19 }).label, '$24/mo incl. rental')
  assert.equal(monthly({ monthly_fee: 0 }, { rental: true, rental_monthly_aud: 0 }).label, '$0/mo incl. rental')
  assert.equal(monthly({ monthly_fee: 0 }, { rental: true, rental_monthly_aud: null }).label, 'Rental cost not published')
  assert.equal(monthly({ monthly_fee: 0 }, { rental: true, rental_monthly_aud: '19' }).type, 'quote')
  assert.equal(monthly({ monthly_fee: 0 }, { rental: true, quote_required: true }).label, 'Quote required (rental cost)')
  assert.equal(monthly({ monthly_fee: null }, { rental: true, rental_monthly_aud: 19 }).label, 'Not published')
})

test('a monthly service-fee minimum is a quote threshold rather than a flat total', () => {
  const fees = { minimum_monthly_service_fee_aud: 110, monthly_fee: null, monthly_quote_required: true }
  const result = getComparisonCells({ fees, hardware: [{ rental: true, rental_monthly_aud: null }] }).monthly
  assert.equal(result.label, 'Minimum $110/mo · quote required')
  assert.equal(result.type, 'quote')
  assert.equal(result.mobile, result.label)
})

test('SIM inclusion is explicit and an unavailable SIM is distinct from an unpublished cost', () => {
  const sim = value => getComparisonCells({ sim_plan: value }).sim
  assert.equal(sim({ available: true }).label, 'Cost not published')
  assert.equal(sim({ available: true, included: true, cost_monthly_aud: null }).label, 'Included')
  assert.equal(sim({ available: true, included: true, network: 'Telstra' }).label, 'Telstra · Included')
  assert.equal(sim({ available: true, included: 'true' }).label, 'Cost not published')
  assert.equal(sim({ available: true, cost_monthly_aud: 15, network: null }).label, '$15/mo')
  assert.equal(sim({ available: false, included: true }).label, 'Not available')
  assert.equal(sim({}).label, 'Not published')
})

test('settlement never invents a range and keeps same-day conditions on mobile', () => {
  const settlement = value => getComparisonCells({ settlement: value }).settlement
  assert.equal(settlement({ same_day_available: null, standard_days: null }).label, 'Not published')
  assert.equal(settlement({ same_day_available: false, standard_days: 1 }).label, '1 business day')
  assert.equal(settlement({ standard_days: 2 }).label, '2 business days')
  const sameDay = settlement({ same_day_available: true, same_day_condition: 'Tyro account' })
  assert.equal(sameDay.label, 'Same day (Tyro account)')
  assert.equal(sameDay.mobile, sameDay.label)
  assert.equal(settlement({ same_day_available: true }).label, 'Same day (conditions apply)')
  assert.equal(settlement({ standard_days: null, notes: 'Varies by account and payout schedule' }).label, 'Varies by account and payout schedule')
})

test('availability is strict and offline limitations remain visible in both responsive views', () => {
  const offline = value => getComparisonCells({ offline_mode: value }).offline
  assert.equal(offline({ available: true }).label, 'Available (conditions apply)')
  assert.equal(offline({ available: false }).label, 'Requires signal')
  assert.equal(offline({ available: 'true' }).label, 'Not published')
})

test('current provider data never emits literal null, undefined, NaN or an invented settlement range', () => {
  const providers = JSON.parse(readFileSync(new URL('../src/data/providers.json', import.meta.url), 'utf8'))
  for (const provider of providers) {
    for (const result of Object.values(getComparisonCells(provider))) {
      assert.doesNotMatch(result.label, /undefined|null|NaN|1–2 days/)
      assert.equal(result.mobile, result.label)
    }
  }
})
