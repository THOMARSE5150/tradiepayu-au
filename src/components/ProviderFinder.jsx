import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { trackFinderComplete, trackProviderClick } from '../utils/analytics'

const QUESTIONS = [
  {
    id: 'wifi',
    q: 'How often do you work somewhere without reliable WiFi?',
    options: [
      { value: 'always', label: 'All the time', sub: 'New estates, plant rooms, remote sites' },
      { value: 'sometimes', label: 'Sometimes', sub: 'A few jobs a week, mostly fine' },
      { value: 'rarely', label: 'Rarely', sub: 'Established buildings, always WiFi available' },
    ],
  },
  {
    id: 'signal',
    q: 'Do you ever work in total dead zones — no mobile signal at all?',
    options: [
      { value: 'yes', label: 'Yes', sub: 'Underground, remote rural, deep basements' },
      { value: 'no', label: 'No', sub: 'Always have some mobile coverage' },
    ],
  },
  {
    id: 'volume',
    q: 'What is your monthly card revenue (roughly)?',
    options: [
      { value: 'low',  label: 'Under $5,000', sub: 'Part-time or just starting out' },
      { value: 'mid',  label: '$5,000–$20,000', sub: 'Full-time sole trader or small team' },
      { value: 'high', label: 'Over $20,000', sub: 'Larger operation or multiple staff' },
    ],
  },
]

function recommend(answers) {
  const { wifi, signal, volume } = answers

  // Total dead zones → shortlist an eligible offline setup
  if (signal === 'yes') {
    return {
      id: 'square',
      name: 'Square Terminal',
      tag: 'Offline option',
      tagColour: 'bg-slate-700',
      reason: 'Square Terminal is one option to compare for zero-signal sites. Offline payments depend on eligible cards, software and reconnection rules, and may later decline. Confirm the conditions before relying on it.',
      href: '/providers/square',
      secondary: { label: 'Also consider Zeller + SIM for non-dead-zone jobs', href: '/compare/zeller-vs-square' },
    }
  }

  // Frequent WiFi issues but not zero signal → Zeller SIM
  if (wifi === 'always' || wifi === 'sometimes') {
    if (volume === 'high') {
      return {
        id: 'zeller',
        name: 'Zeller Terminal 1x + SIM',
        tag: 'SIM option',
        tagColour: 'bg-brand-blue',
        reason: 'Zeller Terminal 1x with an optional Optus SIM is one setup to compare where WiFi is unreliable; mobile coverage is still required. At higher volumes, compare its full estimated cost with Tyro standard pricing and any custom quote, including terminal rental.',
        href: '/providers/zeller',
        secondary: { label: 'Compare Tyro standard pricing and custom quotes', href: '/providers/tyro' },
      }
    }
    return {
      id: 'zeller',
      name: 'Zeller Terminal 1x + SIM',
      tag: 'SIM option',
      tagColour: 'bg-brand-blue',
      reason: 'An optional Optus SIM lets Zeller Terminal 1x connect without customer WiFi where mobile coverage is available. Include the separate SIM cost in your comparison. Same-day settlement requires a Zeller Transaction Account.',
      href: '/providers/zeller',
      secondary: { label: 'Compare Zeller vs Square', href: '/compare/zeller-vs-square' },
    }
  }

  // Reliable WiFi, high volume → compare total costs and custom quotes
  if (volume === 'high') {
    return {
      id: 'zeller',
      name: 'Zeller Terminal 1x',
      tag: 'High-volume shortlist',
      tagColour: 'bg-brand-blue',
      reason: 'With reliable WiFi, Zeller Terminal 1x without a SIM is one setup to compare. Check its full estimated cost against Tyro standard pricing and any custom quote, including rental. Transaction size and volume can change which option costs less.',
      href: '/providers/zeller',
      secondary: { label: 'Compare Tyro standard pricing and custom quotes', href: '/providers/tyro' },
    }
  }

  // Good WiFi, normal volume → Zeller standard (no need for SIM)
  return {
    id: 'zeller',
    name: 'Zeller Terminal 1x',
    tag: 'WiFi option',
    tagColour: 'bg-brand-blue',
    reason: 'Zeller Terminal 1x without a SIM is one setup to compare when site WiFi is reliable. Use your card volume and transaction size to compare current processing, hardware and rental costs in the calculator. Same-day settlement requires a Zeller Transaction Account.',
    href: '/providers/zeller',
    secondary: { label: 'Compare estimates with the cost calculator', href: '/calculator' },
  }
}

export default function ProviderFinder() {
  const [answers, setAnswers] = useState({})
  const [step, setStep] = useState(0)
  const [result, setResult] = useState(null)

  const currentQ = QUESTIONS[step]

  function select(value) {
    const next = { ...answers, [currentQ.id]: value }
    setAnswers(next)
    if (step < QUESTIONS.length - 1) {
      setStep(s => s + 1)
    } else {
      const rec = recommend(next)
      setResult(rec)
      trackFinderComplete(rec.id)
    }
  }

  function reset() {
    setAnswers({})
    setStep(0)
    setResult(null)
  }

  return (
    <div className="bg-brand-dark rounded-2xl overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-brand-blue via-blue-400 to-blue-600" />
      <div className="px-6 py-6 sm:px-8 sm:py-8">

        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-white/40 mb-0.5">Provider Finder</p>
            <h2 className="text-lg font-bold text-white">Which EFTPOS suits you?</h2>
          </div>
          {(step > 0 || result) && (
            <button onClick={reset} className="text-xs text-white/40 hover:text-white/70 transition-colors">
              Start over
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.22 }}
            >
              {/* Progress dots */}
              <div className="flex gap-1.5 mb-5">
                {QUESTIONS.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      i < step ? 'bg-brand-blue flex-1' :
                      i === step ? 'bg-brand-blue flex-[2]' :
                      'bg-white/15 flex-1'
                    }`}
                  />
                ))}
              </div>

              <p className="text-sm font-semibold text-white mb-4">{currentQ.q}</p>
              <div className="space-y-2">
                {currentQ.options.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => select(opt.value)}
                    className="w-full text-left px-4 py-3 rounded-xl border border-white/10 hover:border-brand-blue/60 hover:bg-brand-blue/10 transition-all group"
                  >
                    <span className="block text-sm font-medium text-white group-hover:text-brand-blue transition-colors">{opt.label}</span>
                    <span className="block text-xs text-white/40 mt-0.5">{opt.sub}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-2">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full text-white ${result.tagColour}`}>
                  {result.tag}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mt-2 mb-3">{result.name}</h3>
              <p className="text-sm text-white/60 leading-relaxed mb-6">{result.reason}</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to={result.href}
                  onClick={() => trackProviderClick(result.id, 'finder_result')}
                  className="inline-flex items-center justify-center gap-2 bg-brand-blue hover:bg-blue-500 text-white font-semibold rounded-xl px-5 py-2.5 text-sm transition-colors"
                >
                  Full review →
                </Link>
                <Link
                  to={`/calculator?monthly=${{ low: 3000, mid: 10000, high: 25000 }[answers.volume] || 5000}`}
                  className="inline-flex items-center justify-center gap-2 border border-white/20 hover:bg-white/10 text-white/70 hover:text-white font-medium rounded-xl px-5 py-2.5 text-sm transition-colors"
                >
                  Compare estimated costs →
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  )
}
