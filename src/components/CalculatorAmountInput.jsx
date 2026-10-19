export default function CalculatorAmountInput({ id, value, onChange, onFocus, error }) {
  return (
    <>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          enterKeyHint="done"
          value={value}
          onFocus={onFocus}
          onChange={event => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="w-full pl-7 pr-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
        />
      </div>
      {error && <p id={`${id}-error`} className="mt-2 text-sm text-red-700">{error}</p>}
    </>
  )
}
