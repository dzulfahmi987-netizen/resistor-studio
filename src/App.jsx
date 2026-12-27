import { useMemo, useState } from 'react';
import {
  Cpu,
  RotateCcw,
  Shuffle,
  BookOpen,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import ResistorCanvas from './components/ResistorCanvas';
import ColorPalette from './components/ColorPalette';
import StepByStepPanel from './components/StepByStepPanel';
import {
  BAND_CONFIGS,
  COLORS,
  PRESETS,
  calculateResistor,
  formatNumberID,
  isColorAllowedForRole,
} from './data/resistorData';

function createEmptyBands(count) {
  return Array(count).fill(null);
}

export default function App() {
  const [bandCount, setBandCount] = useState(4);
  const [bands, setBands] = useState(() => createEmptyBands(4));
  const [selectedSlot, setSelectedSlot] = useState(0);
  const [draggingColorId, setDraggingColorId] = useState(null);
  const [showTable, setShowTable] = useState(false);

  const result = useMemo(
    () => calculateResistor(bandCount, bands),
    [bandCount, bands]
  );

  const handleChangeBandCount = (newCount) => {
    setBandCount(newCount);
    setBands(createEmptyBands(newCount));
    setSelectedSlot(0);
  };

  const handleAssignColor = (slotIndex, colorId) => {
    const nextBands = [...bands];
    nextBands[slotIndex] = colorId;
    setBands(nextBands);

    // Automatically advance to the next empty slot for smooth assembly
    const nextEmptyAfter = nextBands.findIndex(
      (val, idx) => idx > slotIndex && val === null
    );
    if (nextEmptyAfter !== -1) {
      setSelectedSlot(nextEmptyAfter);
    } else {
      const anyEmpty = nextBands.findIndex((val) => val === null);
      if (anyEmpty !== -1) {
        setSelectedSlot(anyEmpty);
      } else {
        setSelectedSlot(slotIndex);
      }
    }
  };

  const handleRemoveBand = (slotIndex) => {
    const nextBands = [...bands];
    nextBands[slotIndex] = null;
    setBands(nextBands);
    setSelectedSlot(slotIndex);
  };

  const handleReset = () => {
    setBands(createEmptyBands(bandCount));
    setSelectedSlot(0);
  };

  const handleRandomize = () => {
    const slots = BAND_CONFIGS[bandCount];
    const randomBands = slots.map((slot) => {
      const validColors = COLORS.filter((c) =>
        isColorAllowedForRole(c.id, slot.role)
      );
      const picked =
        validColors[Math.floor(Math.random() * validColors.length)];
      return picked.id;
    });
    setBands(randomBands);
    setSelectedSlot(0);
  };

  const handleApplyPreset = (presetBands) => {
    setBands([...presetBands]);
    setSelectedSlot(0);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-slate-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 border border-amber-400/40 text-amber-300">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-white">
                Resistor Studio
              </h1>
              <p className="text-xs text-slate-400">
                Rakit gelang warna resistor kosong &amp; hitung nilainya secara interaktif
              </p>
            </div>
          </div>

          {/* Band Count Segmented Switcher */}
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-xs font-medium text-slate-400">
              Jumlah Gelang:
            </span>
            <div
              role="tablist"
              aria-label="Pilih jumlah gelang resistor"
              className="inline-flex rounded-xl border border-slate-800 bg-slate-900 p-1"
            >
              {[4, 5, 6].map((count) => {
                const active = bandCount === count;
                return (
                  <button
                    key={count}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleChangeBandCount(count)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-amber-400 text-slate-950 shadow'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {count} Gelang
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
        {/* Interactive Resistor Workbench */}
        <section>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            {/* Quick Presets */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-slate-400 mr-1">Contoh cepat:</span>
              {PRESETS[bandCount].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handleApplyPreset(preset.bands)}
                  className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:border-amber-400/50 hover:text-amber-300 transition-colors cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Reset & Randomize */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRandomize}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-slate-500 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5 text-sky-400" />
                Acak Warna
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-rose-500/50 hover:text-rose-300 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Kosongkan
              </button>
            </div>
          </div>

          <ResistorCanvas
            bandCount={bandCount}
            bands={bands}
            selectedSlot={selectedSlot}
            draggingColorId={draggingColorId}
            onSelectSlot={setSelectedSlot}
            onDropColor={handleAssignColor}
            onRemoveBand={handleRemoveBand}
          />
        </section>

        {/* Two-Column Workspace: Palette + Calculation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <ColorPalette
              bandCount={bandCount}
              bands={bands}
              selectedSlot={selectedSlot}
              onSelectColor={handleAssignColor}
              onRemoveBand={handleRemoveBand}
              onDragStartColor={setDraggingColorId}
              onDragEndColor={() => setDraggingColorId(null)}
            />
          </div>

          <div className="lg:col-span-5">
            <StepByStepPanel result={result} />
          </div>
        </div>

        {/* Collapsible Reference Table */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden">
          <button
            type="button"
            onClick={() => setShowTable((v) => !v)}
            className="flex w-full items-center justify-between px-5 py-4 text-left hover:bg-slate-800/40 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-amber-400" />
              <span className="text-sm font-bold text-slate-100">
                Tabel Referensi Kode Warna Resistor (Standar IEC 60062)
              </span>
            </div>
            {showTable ? (
              <ChevronUp className="h-4 w-4 text-slate-400" />
            ) : (
              <ChevronDown className="h-4 w-4 text-slate-400" />
            )}
          </button>

          {showTable && (
            <div className="border-t border-slate-800 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950/70 text-slate-400 uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="px-4 py-3">Warna</th>
                    <th className="px-4 py-3">Digit</th>
                    <th className="px-4 py-3">Pengali</th>
                    <th className="px-4 py-3">Toleransi</th>
                    <th className="px-4 py-3">Koefisien Suhu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {COLORS.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-800/30">
                      <td className="px-4 py-2.5 font-medium text-slate-200 flex items-center gap-2.5">
                        <span
                          className={`inline-block h-4 w-4 rounded border border-white/25 ${
                            c.isMetallic === 'gold'
                              ? 'metallic-gold'
                              : c.isMetallic === 'silver'
                                ? 'metallic-silver'
                                : ''
                          }`}
                          style={!c.isMetallic ? { backgroundColor: c.hex } : undefined}
                        />
                        {c.name}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-slate-300">
                        {c.digit !== null ? c.digit : '—'}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-slate-300">
                        {c.multiplierLabel}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-slate-300">
                        {c.tolerance !== null ? `±${formatNumberID(c.tolerance)}%` : '—'}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-slate-300">
                        {c.tempco !== null ? `${c.tempco} ppm/K` : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
