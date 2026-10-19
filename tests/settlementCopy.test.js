import test from 'node:test'
import assert from 'node:assert/strict'
import { loadComponent, renderComponent } from './helpers/render.js'

const Home = await loadComponent('src/pages/Home.jsx', 'home-settlement')

test('home material-purchase example explains account-dependent settlement without promising immediate availability', () => {
  const { html } = renderComponent(Home)
  const start = html.indexOf('Which EFTPOS is Right for Your Work?')
  assert.notEqual(start, -1, 'rendered use-case section should exist')
  const useCases = html.slice(start, html.indexOf('</section>', start))

  assert.match(useCases, /Plan material purchases around settlement/)
  assert.match(useCases, /Zeller settlement timing depends on the account you choose/)
  assert.match(useCases, /Check when funds will settle before committing them to materials/)
  assert.match(useCases, /Nightly to Zeller Transaction Account/)
  assert.match(useCases, /next business day external/)
  assert.match(useCases, /provider conditions apply/)
  assert.doesNotMatch(useCases, /Same-day settlement for material runs|before the hardware store closes|Same-day to Zeller account/)
})
