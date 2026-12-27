import { CheckCircle2, Circle, Calculator, Thermometer, ShieldCheck } from 'lucide-react';
import { formatNumberID } from '../data/resistorData';

function ColorPill({ color }) {
  if (!color) return null;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/90 px-2 py-0.5 text-[11px] font-medium text-slate-200">
      <span
        className={`inline-block h-2.5 w-2.5 rounded-full border border-white/30 ${
          color.isMetallic === 'gold'
            ? 'metallic-gold'
            : color.isMetallic === 'silver'
              ? 'metallic-silver'
              : ''
        }`}
        style={!color.isMetallic ? { backgroundColor: color.hex } : undefined}
      />
      {color.name}
    </span>
  );
}

export default function StepByStepPanel({ result }) {
  const {
    filledCount,
    totalBands,
    canComputeOhms,
    formatted,
    ohms,
    tolerance,
    minFormatted,
    maxFormatted,
    tempco,
    steps,
  } = result;

  const progressPct = Math.round((filledCount / totalBands) * 100);

  return (
    <div className="flex flex-col gap-5">
      {/* Main Readout Card */}
      <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-5 shadow-lg">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Nilai Resistansi
          </span>
          <span className="font-mono text-xs text-slate-400">
            {filledCount}/{totalBands} gelang terpasang
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Big Numeric Display */}
        {canComputeOhms ? (
          <div>
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-mono text-4xl sm:text-5xl font-bold tracking-tight text-amber-300">
                {formatted}
              </span>
              {tolerance !== null && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 px-2.5 py-1 font-mono text-sm font-semibold text-emerald-300">
                  <ShieldCheck className="h-4 w-4" />
                  ±{formatNumberID(tolerance)}%
                </span>
              )}
              {tempco !== null && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-sky-500/15 border border-sky-500/35 px-2.5 py-1 font-mono text-sm font-semibold text-sky-300">
                  <Thermometer className="h-4 w-4" />
                  {tempco} ppm/K
                </span>
              )}
            </div>

            {/* Raw Ohms & Tolerance Range */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5">
                <span className="text-slate-400 block">Nilai Eksak (Ohm)</span>
                <span className="mt-0.5 block font-mono text-sm font-semibold text-slate-100">
                  {formatNumberID(ohms, 4)} Ω
                </span>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5">
                <span className="text-slate-400 block">Rentang Toleransi (Min – Maks)</span>
                <span className="mt-0.5 block font-mono text-sm font-semibold text-slate-100">
                  {minFormatted && maxFormatted
                    ? `${minFormatted} – ${maxFormatted}`
                    : 'Pasang gelang toleransi'}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-700/80 bg-slate-950/50 px-4 py-6 text-center">
            <div className="font-mono text-2xl font-bold text-slate-600">
              --- Ω
            </div>
            <p className="mt-1.5 text-xs text-slate-400">
              Pasang warna pada semua gelang <strong>Digit</strong> dan <strong>Pengali</strong> untuk melihat nilai resistor.
            </p>
          </div>
        )}
      </section>

      {/* Step-by-Step Breakdown Card */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg">
        <div className="mb-4 flex items-center gap-2">
          <Calculator className="h-4 w-4 text-amber-400" />
          <h2 className="text-base font-bold text-slate-100">
            Cara Menghitung (Step-by-Step)
          </h2>
        </div>

        <ol className="space-y-3">
          {steps.map((step) => (
            <li
              key={step.id}
              className={`rounded-xl border p-3.5 transition-colors ${
                step.done
                  ? 'border-emerald-500/30 bg-emerald-500/5'
                  : 'border-slate-800 bg-slate-950/50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 shrink-0">
                  {step.done ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  ) : (
                    <Circle className="h-5 w-5 text-slate-600" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xs font-bold uppercase tracking-wide text-slate-200">
                      Langkah {step.number}: {step.title}
                    </h3>
                    {step.colors.filter(Boolean).length > 0 && (
                      <div className="flex flex-wrap items-center gap-1">
                        {step.colors.filter(Boolean).map((c, idx) => (
                          <ColorPill key={`${step.id}-${c.id}-${idx}`} color={c} />
                        ))}
                      </div>
                    )}
                  </div>

                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {step.summary}
                  </p>

                  {step.formula && (
                    <div className="mt-2 inline-block rounded-lg bg-slate-900 border border-slate-700/80 px-2.5 py-1 font-mono text-xs font-semibold text-amber-300">
                      {step.formula}
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
