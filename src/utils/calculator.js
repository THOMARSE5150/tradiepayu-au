const isCost = value => typeof value === 'number' && Number.isFinite(value) && value >= 0
export const MAX_INPUT_AMOUNT = 1_000_000_000
const MAX_ESTIMATE_AMOUNT = 1_000_000_000_000
const isEstimate = value => isCost(value) && value <= MAX_ESTIMATE_AMOUNT

export function parseCurrencyAmount(input) {
  const raw = typeof input === 'string' ? input : typeof input === 'number' ? String(input) : ''
  if (raw === '') return { value: null, error: 'Enter an amount to calculate an estimate.' }
  if (raw.length > 32 || !/^\d+(?:\.\d{1,2})?$/.test(raw)) {
    return { value: null, error: 'Use a positive amount in dollars, with up to two decimal places.' }
  }
  const value = Number(raw)
  if (!Number.isFinite(value) || value <= 0 || value > MAX_INPUT_AMOUNT) {
    return { value: null, error: 'Enter an amount from $0.01 to $1,000,000,000.' }
  }
  return { value, error: null }
}

export function validateCalculatorInputs({ monthly, avgTx, amortMonths }) {
  const revenue = parseCurrencyAmount(monthly)
  const average = parseCurrencyAmount(avgTx)
  const period = Number(amortMonths)
  const errors = {
    monthly: revenue.error,
    avgTx: average.error,
    amortMonths: [12, 24, 36].includes(period) ? null : 'Choose 12, 24 or 36 months.',
  }
  return {
    valid: Object.values(errors).every(error => error === null),
    errors,
    values: { monthly: revenue.value, avgTx: average.value, amortMonths: errors.amortMonths ? null : period },
  }
}

export function formatAmount(value) {
  if (!isEstimate(value)) return 'Unavailable'
  // Neutralise binary floating-point noise before rounding estimates to cents.
  return (Math.round((value + Number.EPSILON * Math.max(1, Math.abs(value))) * 100) / 100).toFixed(2)
}

export function hardwareCost(hardware) {
  if (hardware?.rental === true) return isCost(hardware.rental_monthly_aud) ? 0 : null
  if (isCost(hardware?.price_aud_incl_gst)) return hardware.price_aud_incl_gst
  // A price explicitly excluding GST must be normalised before comparison.
  if (isCost(hardware?.price_aud_excl_gst)) {
    const inclusive = hardware.price_aud_excl_gst * 1.1
    return isEstimate(inclusive) ? inclusive : null
  }
  return isCost(hardware?.price_aud) ? hardware.price_aud : null
}

// Only card-present plans with known processing, hardware and account fees
// enter the ranking. Payment Links are a different channel, never a proxy.
export function buildCalcProviders(providers) {
  const rows = []
  for (const p of providers) {
    const fees = p.fees ?? {}
    const hardware = p.hardware?.[0]
    const simPlan = p.sim_plan ?? {}
    const sim = simPlan.available === false || simPlan.included === true
      ? 0
      : simPlan.available === true && isCost(simPlan.cost_monthly_aud)
        ? simPlan.cost_monthly_aud
        : null
    const base = {
      id: p.id,
      name: hardware?.name ? `${p.name} (${hardware.name})` : p.name,
      rate: isCost(fees.in_person_percent) ? fees.in_person_percent / 100 : null,
      fixed: isCost(fees.in_person_fixed_cents) ? fees.in_person_fixed_cents / 100 : null,
      monthlyFee: isCost(fees.monthly_fee) ? fees.monthly_fee : null,
      rentalMonthly: hardware?.rental === true
        ? (isCost(hardware.rental_monthly_aud) ? hardware.rental_monthly_aud : null)
        : 0,
      hardware: hardwareCost(hardware),
      sim,
      note: fees.calculator_note,
    }
    rows.push(base)

  }
  return rows
}

export function calculateCosts(providers, { monthly, avgTx, amortMonths, includeSim }) {
  const inputState = validateCalculatorInputs({ monthly, avgTx, amortMonths })
  if (!inputState.valid) return { ...inputState, results: [], excluded: [] }
  const revenue = inputState.values.monthly
  const average = inputState.values.avgTx
  const period = inputState.values.amortMonths
  const results = []
  const excluded = []
  for (const p of providers) {
    const costs = [p.rate, p.fixed, p.hardware, p.monthlyFee, p.rentalMonthly]
    if (!costs.every(isCost) || (includeSim && !isCost(p.sim))) {
      excluded.push({ ...p, reason: 'Current card-present pricing is incomplete or requires a quote; not ranked.' })
      continue
    }
    const processing = revenue * p.rate + (revenue / average) * p.fixed
    const hwMonthly = p.hardware / period
    const simMonthly = includeSim ? p.sim : 0
    const total = processing + hwMonthly + simMonthly + p.monthlyFee + p.rentalMonthly
    const perJob = average * p.rate + p.fixed
    if (![processing, hwMonthly, simMonthly, total, perJob].every(isEstimate)) {
      excluded.push({ ...p, reason: 'The estimate exceeds the supported calculation range; not ranked.' })
      continue
    }
    results.push({ ...p, processing, hwMonthly, simMonthly, total, perJob })
  }
  return { ...inputState, results: results.sort((a, b) => a.total - b.total), excluded }
}

export function getCalculatorInitialState(search = '') {
  const params = new URLSearchParams(search)
  const amort = params.has('amort') ? Number(params.get('amort')) : 24
  return {
    monthly: params.has('monthly') ? params.get('monthly') : '5000',
    avgTx: params.has('avg') ? params.get('avg') : '200',
    amortMonths: [12, 24, 36].includes(amort) ? amort : null,
    includeSim: params.get('sim') !== '0',
  }
}
