import test from 'node:test'
import assert from 'node:assert/strict'
import { loadComponent, renderComponent } from './helpers/render.js'

const Calculator = await loadComponent('src/components/CostCalculator.jsx', 'calculator-validation')
function renderQuery(query) {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'window')
  Object.defineProperty(globalThis, 'window', { configurable: true, value: { location: { search: query }, addEventListener: () => {}, removeEventListener: () => {} } })
  try {
    return renderComponent(Calculator).html
  } finally {
    if (previous) Object.defineProperty(globalThis, 'window', previous)
    else delete globalThis.window
  }
}

test('the actual calculator displays invalid amounts and pauses ranked estimates and sharing', () => {
  for (const raw of ['', '0', '-200', '200.501', '1.79e308', '9'.repeat(400)]) {
    const html = renderQuery(`?monthly=5000&avg=${encodeURIComponent(raw)}`)
    assert.match(html, /Estimates and sharing are paused/)
    assert.match(html, /id="calculator-average"[^>]*aria-invalid="true"/)
    assert.match(html, /id="calculator-average-error"/)
    assert.match(html, /<button[^>]*disabled=""[^>]*>[\s\S]*?Share this result<\/button>/)
    assert.doesNotMatch(html, /Lowest estimate|Sign up →|per month<|\$1\.00 per/)
    assert.ok(html.includes(`value="${raw}"`), `Input was changed: ${raw}`)
  }
})

test('the actual calculator preserves decimal monetary input and keeps valid estimates available', () => {
  const html = renderQuery('?monthly=5000.50&avg=200.50')
  assert.match(html, /value="5000\.50"/)
  assert.match(html, /value="200\.50"/)
  assert.match(html, /Lowest estimate/)
  assert.doesNotMatch(html, /aria-invalid="true"|Estimates and sharing are paused|Infinity|NaN/)
})

test('invalid monthly amount or shared amortisation period cannot become a default quote', () => {
  const monthly = renderQuery('?monthly=-5000&avg=200')
  assert.match(monthly, /id="calculator-monthly-error"/)
  assert.doesNotMatch(monthly, /Lowest estimate/)
  const period = renderQuery('?monthly=5000&avg=200&amort=1')
  assert.match(period, /Choose a period/)
  assert.match(period, /Choose 12, 24 or 36 months/)
  assert.doesNotMatch(period, /Lowest estimate/)
})
