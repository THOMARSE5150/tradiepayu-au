const isAmount = value => typeof value === 'number' && Number.isFinite(value) && value >= 0
const money = value => `$${value.toLocaleString('en-AU', { maximumFractionDigits: 2, minimumFractionDigits: Number.isInteger(value) ? 0 : 2 })}`
const cell = (type, label) => ({ type, label, mobile: label })
const unpublished = () => cell('quote', 'Not published')
const hardwareLabel = (hardware, label) => typeof hardware.name === 'string' && hardware.name.trim()
  ? `${hardware.name.trim()} · ${label}`
  : label

function rateCell(fees) {
  if (!isAmount(fees?.in_person_percent)) {
    return fees?.in_person_quote_required === true ? cell('quote', 'Quote required') : unpublished()
  }
  const fixed = fees.in_person_fixed_cents
  const fixedLabel = isAmount(fixed)
    ? (fixed > 0 ? ` + ${money(fixed / 100)}` : '')
    : ' (fixed fee not published)'
  return cell('good', `${fees.in_person_percent}%${fixedLabel}`)
}

function hardwareCell(hardware) {
  const first = hardware?.[0]
  if (!first) return unpublished()
  if (first.rental === true) {
    return isAmount(first.rental_monthly_aud)
      ? cell('good', hardwareLabel(first, `Rental ${money(first.rental_monthly_aud)}/mo`))
      : cell('quote', hardwareLabel(first, first.quote_required === true ? 'Rental · quote required' : 'Rental · cost not published'))
  }
  const offer = typeof first.price_status === 'string' && first.price_status.trim() ? ' · Current offer' : ''
  if (isAmount(first.price_aud_incl_gst)) return cell('good', hardwareLabel(first, `${money(first.price_aud_incl_gst)} incl. GST${offer}`))
  if (isAmount(first.price_aud_excl_gst)) return cell('good', hardwareLabel(first, `${money(first.price_aud_excl_gst)} excl. GST${offer}`))
  if (isAmount(first.price_aud)) return cell('good', hardwareLabel(first, `${money(first.price_aud)}${offer}`))
  return first.quote_required === true ? cell('quote', 'Quote required') : unpublished()
}

function simCell(plan) {
  if (plan?.available === false) return cell('no', 'Not available')
  if (plan?.available !== true) return unpublished()
  const network = typeof plan.network === 'string' && plan.network.trim() ? `${plan.network.trim()} · ` : ''
  if (plan.included === true) return cell('best', `${network}Included`)
  if (isAmount(plan.cost_monthly_aud)) return cell('good', `${network}${money(plan.cost_monthly_aud)}/mo`)
  return cell('quote', `${network}Cost not published`)
}

function offlineCell(offline) {
  if (offline?.available === true) return cell('best', 'Available (conditions apply)')
  if (offline?.available === false) return cell('no', 'Requires signal')
  return unpublished()
}

function settlementCell(settlement) {
  if (settlement?.same_day_available === true) {
    const condition = typeof settlement.same_day_condition === 'string' && settlement.same_day_condition.trim()
      ? settlement.same_day_condition.trim()
      : 'conditions apply'
    return cell('good', `Same day (${condition})`)
  }
  if (isAmount(settlement?.standard_days)) {
    const days = settlement.standard_days
    return cell('good', `${days} business ${days === 1 ? 'day' : 'days'}`)
  }
  if (typeof settlement?.notes === 'string' && settlement.notes.trim()) return cell('quote', settlement.notes.trim())
  return unpublished()
}

function monthlyCell(fees, hardware) {
  if (isAmount(fees?.minimum_monthly_service_fee_aud)) {
    return cell('quote', `Minimum ${money(fees.minimum_monthly_service_fee_aud)}/mo · quote required`)
  }
  const terminal = hardware?.[0]
  if (terminal?.rental === true && !isAmount(terminal.rental_monthly_aud)) {
    return fees?.monthly_quote_required === true || terminal.quote_required === true
      ? cell('quote', 'Quote required (rental cost)')
      : cell('quote', 'Rental cost not published')
  }
  if (isAmount(fees?.monthly_fee)) {
    const rental = terminal?.rental === true ? terminal.rental_monthly_aud : 0
    const total = fees.monthly_fee + rental
    return cell(total === 0 ? 'best' : 'good', `${money(total)}/mo${terminal?.rental === true ? ' incl. rental' : ''}`)
  }
  return fees?.monthly_quote_required === true ? cell('quote', 'Quote required') : unpublished()
}

// Keep missing amounts distinct from a verified zero in both responsive views.
export function getComparisonCells(provider) {
  return {
    rate: rateCell(provider?.fees),
    hardware: hardwareCell(provider?.hardware),
    sim: simCell(provider?.sim_plan),
    offline: offlineCell(provider?.offline_mode),
    settlement: settlementCell(provider?.settlement),
    monthly: monthlyCell(provider?.fees, provider?.hardware),
  }
}
