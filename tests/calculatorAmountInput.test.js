import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { loadComponent, renderComponent } from './helpers/render.js'
import { buildCalcProviders, calculateCosts, parseCurrencyAmount } from '../src/utils/calculator.js'

const AmountInput = await loadComponent('src/components/CalculatorAmountInput.jsx', 'amount-input')
const providers = JSON.parse(readFileSync(new URL('../src/data/providers.json', import.meta.url)))
function findInput(element) {
  if (!element || typeof element !== 'object') return null
  if (element.type === 'input') return element
  const children = element.props?.children
  for (const child of Array.isArray(children) ? children : [children]) {
    const input = findInput(child)
    if (input) return input
  }
  return null
}

test('the actual rendered amount-input handler preserves the entered characters, including decimal and invalid values', () => {
  for (const raw of ['200.50', '', '0', '-200', '200.501', '1.79e308', '9'.repeat(400)]) {
    let value = '200'
    const input = findInput(AmountInput({ id: 'test-amount', value, onChange: next => { value = next } }))
    input.props.onChange({ target: { value: raw } })
    assert.equal(value, raw)
    const parsed = parseCurrencyAmount(value)
    const output = calculateCosts(buildCalcProviders(providers), { monthly: '5000', avgTx: value, amortMonths: 24, includeSim: true })
    const { html } = renderComponent(AmountInput, { props: { id: 'test-amount', value, error: parsed.error, onChange: () => {} } })
    if (raw === '200.50') {
      assert.equal(output.valid, true)
      assert.equal(output.values.avgTx, 200.5)
      assert.match(html, /value="200\.50"/)
      assert.match(html, /inputMode="decimal"/)
      assert.match(html, /aria-invalid="false"/)
    } else {
      assert.equal(output.results.length, 0)
      assert.equal(output.valid, false)
      assert.match(html, /aria-invalid="true"/)
      assert.match(html, /aria-describedby="test-amount-error"/)
      assert.match(html, /id="test-amount-error"/)
      assert.ok(html.includes(parsed.error))
    }
  }
})
