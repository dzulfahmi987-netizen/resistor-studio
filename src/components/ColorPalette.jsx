import { GripVertical, Trash2 } from 'lucide-react';
import {
  BAND_CONFIGS,
  COLORS,
  getColorValueForRole,
  isColorAllowedForRole,
} from '../data/resistorData';

export default function ColorPalette({
  bandCount,
  bands,
  selectedSlot,
  onSelectColor,
  onRemoveBand,
  onDragStartColor,
  onDragEndColor,
}) {
  const slots = BAND_CONFIGS[bandCount];
  const activeSlot = slots[selectedSlot] ?? slots[0];
  const currentColorId = bands[activeSlot.index];

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-slate-100">
              Palet Warna Gelang
            </h2>
            <span className="rounded-full bg-amber-400/15 border border-amber-400/40 px-2.5 py-0.5 text-xs font-semibold text-amber-300">
              Target: {activeSlot.label} ({activeSlot.shortRole})
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-400">
            Klik warna untuk memasang ke <strong>{activeSlot.label}</strong> ({activeSlot.description}), atau <strong>drag</strong> ke gelang mana saja.
          </p>
        </div>

        {currentColorId && (
          <button
            type="button"
            onClick={() => onRemoveBand(activeSlot.index)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20 transition-colors cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Lepas {activeSlot.label}
          </button>
        )}
      </div>

      {/* Color Swatch Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
        {COLORS.map((color) => {
          const allowed = isColorAllowedForRole(color.id, activeSlot.role);
          const isInstalled = currentColorId === color.id;
          const roleValue = getColorValueForRole(color, activeSlot.role);

          return (
            <button
              key={color.id}
              type="button"
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('text/plain', color.id);
                e.dataTransfer.effectAllowed = 'copy';
                onDragStartColor(color.id);
              }}
              onDragEnd={onDragEndColor}
              onClick={() => {
                if (allowed) onSelectColor(activeSlot.index, color.id);
              }}
              disabled={!allowed}
              title={
                allowed
                  ? `Pasang ${color.name} (${roleValue}) ke ${activeSlot.label} atau drag ke gelang lain`
                  : `${color.name} tidak digunakan untuk ${activeSlot.shortRole} (tetap bisa di-drag ke gelang lain yang sesuai)`
              }
              className={`group relative flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all ${
                isInstalled
                  ? 'border-amber-400 bg-amber-400/15 ring-2 ring-amber-400/40 cursor-pointer'
                  : allowed
                    ? 'border-slate-700/80 bg-slate-800/70 hover:border-slate-500 hover:bg-slate-800 hover:-translate-y-0.5 cursor-grab active:cursor-grabbing'
                    : 'border-slate-800/70 bg-slate-900/40 opacity-35 cursor-not-allowed'
              }`}
            >
              {/* Color Band Swatch */}
              <div
                className={`relative h-9 w-5 shrink-0 rounded-md border shadow-inner ${
                  color.isMetallic === 'gold'
                    ? 'metallic-gold'
                    : color.isMetallic === 'silver'
                      ? 'metallic-silver'
                      : ''
                }`}
                style={{
                  backgroundColor: color.isMetallic ? undefined : color.hex,
                  borderColor: color.borderHex,
                }}
              >
                <span className="pointer-events-none absolute inset-y-0 left-0.5 w-1 rounded-full bg-white/25" />
              </div>

              {/* Name & Value */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="truncate text-xs font-semibold text-slate-100">
                    {color.name}
                  </span>
                  <GripVertical className="h-3.5 w-3.5 shrink-0 text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-slate-400 truncate">
                  {allowed ? roleValue : 'Tidak valid'}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
