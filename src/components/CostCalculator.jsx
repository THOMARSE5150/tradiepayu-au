import { useState, useMemo, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Check, Link2, CheckCheck } from 'lucide-react'
import { haptic } from '../utils/haptic'
import { trackCalculatorUsed, trackCalculatorEngage } from '../utils/analytics'
import { getEntrySource } from '../utils/entrySource'
import rawProviders from '../data/providers.json'
import { buildCalcProviders, calculateCosts, formatAmount, getCalculatorInitialState } from '../utils/calculator'
import CalculatorAmountInput from './CalculatorAmountInput'

const PRESETS = [
  { label: '~$3k/mo', value: 3000 },
  { label: '~$10k/mo', value: 10000 },
  { label: '~$20k/mo', value: 20000 },
]

// Derive signup URLs from providers.json (single source of truth).
function getSignupUrl(calcId) {
  return rawProviders.find(x => x.id === calcId)?.urls?.signup ?? null
}

const AMORT_OPTIONS = [
  { value: 12, label: '12 months' },
  { value: 24, label: '24 months' },
  { value: 36, label: '36 months' },
]

function AmortSelect({ value, onChange, error }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const selected = AMORT_OPTIONS.find(o => o.value === value)

  useEffect(() => {
    const handler = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        id="calculator-amortisation"
        type="button"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? 'calculator-amortisation-error' : undefined}
        onClick={() => { haptic('light'); setOpen(v => !v) }}
        className={`w-full flex items-center justify-between px-3 py-2.5 border rounded-lg text-sm font-medium transition-all duration-150 bg-white ${
          open ? 'border-brand-blue ring-2 ring-brand-blue/20 text-brand-dark' : 'border-slate-200 text-brand-dark hover:border-slate-300'
        }`}
      >
        {selected?.label ?? 'Choose a period'}
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={15} className="text-slate-400" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute z-20 left-0 right-0 mt-1.5 rounded-xl overflow-hidden"
            style={{
              background: 'rgba(255,255,255,0.95)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(0,0,0,0.08)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)',
            }}
          >
            {AMORT_OPTIONS.map(opt => (
              <button
                key={opt.value}
                type="button"
                onClick={() => { haptic('light'); onChange(opt.value); setOpen(false) }}
                className={`w-full flex items-center justify-between px-4 py-3 text-sm transition-colors text-left ${
                  opt.value === value
                    ? 'text-brand-blue font-semibold bg-brand-blue/5'
                    : 'text-brand-dark hover:bg-slate-50'
                }`}
              >
                {opt.label}
                {opt.value === value && <Check size={14} strokeWidth={2.5} className="text-brand-blue" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const PROVIDERS = buildCalcProviders(rawProviders)

export default function CostCalculator() {
  const init = getCalculatorInitialState(typeof window === 'undefined' ? '' : window.location.search)
  const [monthly, setMonthly] = useState(init.monthly)
  const [avgTx, setAvgTx] = useState(init.avgTx)
  const [amortMonths, setAmortMonths] = useState(init.amortMonths)
  const [includeSim, setIncludeSim] = useState(init.includeSim)
  const [copied, setCopied] = useState(false)

  // One-shot engage beacon — fires on the first interaction with any form
  // control, before the user completes enough input to fire calculator_used.
  const engagedRef = useRef(false)
  const markEngaged = () => {
    if (engagedRef.current) return
    engagedRef.current = true
    trackCalculatorEngage(getEntrySource())
  }

  // One-shot used beacon — fires once per calculator mount after the user
  // has engaged AND inputs have settled with valid values. Debounced so
  // mid-typing keystrokes don't fire. Replaces the previous onBlur-only
  // trigger, which missed preset-button users, avg-tx-only edits, and
  // had flaky mobile blur behaviour (iOS Done / tap-outside).
  const usedRef = useRef(false)

  const { results, excluded, errors, valid, values } = useMemo(
    () => calculateCosts(PROVIDERS, { monthly, avgTx, amortMonths, includeSim }),
    [monthly, avgTx, amortMonths, includeSim],
  )


  function copyShareLink() {
    if (!valid || results.length === 0) return
    const url = new URL(window.location.href.split('?')[0])
    url.searchParams.set('monthly', monthly)
    url.searchParams.set('avg', avgTx)
    url.searchParams.set('amort', amortMonths)
    url.searchParams.set('sim', includeSim ? '1' : '0')
    navigator.clipboard.writeText(url.toString()).then(() => {
      haptic('medium')
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    })
  }


  const cheapest = results[0]?.total
  const secondCost = results[1]?.total
  const numericMonthly = values.monthly
  const numericAverage = values.avgTx

  useEffect(() => {
    if (usedRef.current) return
    if (!engagedRef.current) return
    if (!valid) return
    const winner = results[0]
    if (!winner) return
    const t = setTimeout(() => {
      usedRef.current = true
      trackCalculatorUsed({
        monthly: numericMonthly,
        avgTx: numericAverage,
        winner: winner.id,
        winnerCost: winner.total,
      })
    }, 600)
    return () => clearTimeout(t)
  }, [monthly, avgTx, amortMonths, includeSim, results, valid, numericMonthly, numericAverage])

  return (
    <section id="calculator" className="section section-alt">
      <div className="container-page">
        <h2 className="text-2xl font-bold text-brand-dark mb-2">Monthly Cost Calculator</h2>
        <p className="text-slate-500 mb-8">Compare selected physical terminals using published domestic-card pricing. Phone-only Tap to Pay, payment links and online payments are excluded.</p>

        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-8" style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.055), inset 0 1px 0 rgba(255,255,255,0.9)' }}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label htmlFor="calculator-monthly" className="block text-sm font-semibold text-brand-dark mb-1.5">
                Monthly card revenue
              </label>
              <div className="flex gap-2 mb-2">
                {PRESETS.map(p => (
                  <motion.button
                    key={p.value}
                    type="button"
                    onClick={() => { markEngaged(); haptic('light'); setMonthly(String(p.value)) }}
                    whileTap={{ scale: 0.91 }}
                    transition={{ duration: 0.1, ease: 'easeOut' }}
                    className={`text-xs px-2 py-1 rounded-lg border transition-all ${monthly === String(p.value) ? 'bg-brand-blue text-white border-brand-blue' : 'border-slate-200 text-slate-500 hover:border-brand-blue hover:text-brand-blue'}`}
                  >
                    {p.label}
                  </motion.button>
                ))}
              </div>
              <CalculatorAmountInput id="calculator-monthly" value={monthly} onFocus={markEngaged}
                onChange={value => { haptic('light'); setMonthly(value) }} error={errors.monthly} />
            </div>
            <div>
              <label htmlFor="calculator-average" className="block text-sm font-semibold text-brand-dark mb-1.5">
                Average transaction
              </label>
              <CalculatorAmountInput id="calculator-average" value={avgTx} onFocus={markEngaged}
                onChange={value => { haptic('light'); setAvgTx(value) }} error={errors.avgTx} />
            </div>
            <div>
              <label htmlFor="calculator-amortisation" className="block text-sm font-semibold text-brand-dark mb-1.5">
                Hardware amortised over
              </label>
              <AmortSelect value={amortMonths} onChange={v => { markEngaged(); setAmortMonths(v) }} error={errors.amortMonths} />
              {errors.amortMonths && <p id="calculator-amortisation-error" className="mt-2 text-sm text-red-700">{errors.amortMonths}</p>}
            </div>
          </div>
          <label className="flex items-center gap-2 mt-4 text-sm text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={includeSim}
              onChange={e => { markEngaged(); haptic('light'); setIncludeSim(e.target.checked) }}
              className="rounded"
            />
            Include SIM plan cost where available
          </label>
        </div>

        {!valid && <p role="status" className="mb-5 text-sm text-red-700">Check the amounts and period above. Estimates and sharing are paused until the entries are valid.</p>}

        <motion.div className="space-y-3" layout>
          <AnimatePresence>
            {results.map((p, i) => {
              const pct = cheapest > 0 ? (p.total / cheapest) : 1
              const barWidth = `${Math.min(100, pct * 50)}%`
              return (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, delay: i * 0.07, ease: 'easeOut' }}
                  whileHover={{ y: -2 }}
                  className={`rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-3 ${i === 0 ? 'lg-blue' : 'bg-white border border-slate-200'}`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="font-semibold text-brand-dark text-sm">{p.name}</span>
                      {i === 0 && <span className="badge badge-gold text-xs">Lowest estimate</span>}
                      {p.note && <span className="badge badge-muted text-xs">{p.note}</span>}
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <motion.div
                        className={`h-2 rounded-full ${i === 0 ? 'bg-gradient-to-r from-brand-blue to-blue-400' : 'bg-slate-300'}`}
                        initial={{ width: 0 }}
                        animate={{ width: barWidth }}
                        transition={{ duration: 0.7, delay: i * 0.07 + 0.15, ease: [0.34, 1.1, 0.64, 1] }}
                      />
                    </div>
                    <motion.div
                      className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-slate-500"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: i * 0.07 + 0.25 }}
                    >
                      <span>Processing: ${formatAmount(p.processing)}</span>
                      {p.hwMonthly > 0 && <span>Hardware: ${formatAmount(p.hwMonthly)}/mo</span>}
                      {p.simMonthly > 0 && <span>SIM: ${formatAmount(p.simMonthly)}/mo</span>}
                      {p.rentalMonthly > 0 && <span>Terminal rental: ${formatAmount(p.rentalMonthly)}/mo</span>}
                      {p.monthlyFee > 0 && <span>Account: ${formatAmount(p.monthlyFee)}/mo</span>}
                    </motion.div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <motion.div
                      className={`text-xl font-bold ${i === 0 ? 'text-brand-blue' : 'text-brand-dark'}`}
                      key={formatAmount(p.total)}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                    >
                      ${formatAmount(p.total)}
                    </motion.div>
                    <div className="text-xs text-slate-500">per month</div>
                    {p.rate > 0 && (
                      <div className="text-xs text-slate-400 mt-0.5">
                        ${formatAmount(p.perJob)} per ${avgTx} job
                      </div>
                    )}
                    {i === 0 && secondCost > 0 && (secondCost - p.total) > 0.5 && (
                      <div className="text-xs text-green-600 font-semibold mt-0.5">
                        saves ${formatAmount(secondCost - p.total)}/mo
                      </div>
                    )}
                    {i === 0 && getSignupUrl(p.id) && (
                      <a
                        href={getSignupUrl(p.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block text-xs font-semibold text-white bg-brand-blue hover:bg-blue-600 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        Sign up →
                      </a>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {excluded.length > 0 && (
          <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="text-sm font-semibold text-brand-dark">Not included in the ranking</h3>
            <ul className="mt-2 space-y-2 text-sm text-slate-600">
              {excluded.map(p => <li key={p.id}><strong>{p.name}:</strong> {p.reason}</li>)}
            </ul>
          </div>
        )}

        <div className="flex items-center justify-end mt-4 mb-1">
          <button
            onClick={copyShareLink}
            disabled={!valid || results.length === 0}
            className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-all disabled:opacity-50 disabled:cursor-not-allowed ${copied ? 'bg-green-50 border-green-200 text-green-600' : 'bg-white border-slate-200 text-slate-500 hover:text-brand-blue hover:border-brand-blue/40'}`}
          >
            {copied ? <CheckCheck size={13} /> : <Link2 size={13} />}
            {copied ? 'Link copied!' : 'Share this result'}
          </button>
        </div>
        <p className="text-xs text-slate-400 mt-4">
          Hardware is spread over {amortMonths} months. Published physical-terminal card-present rates only;
          domestic cards unless a plan states otherwise. Phone/data costs, optional software,
          international-card fees and other add-ons are excluded. No surcharging discount is assumed.
          Prices and plan conditions can change; confirm the current offer with the provider.
        </p>
      </div>
    </section>
  )
}
