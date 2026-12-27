import { useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import { BAND_CONFIGS, COLOR_MAP, isColorAllowedForRole } from '../data/resistorData';

export default function ResistorCanvas({
  bandCount,
  bands,
  selectedSlot,
  draggingColorId,
  onSelectSlot,
  onDropColor,
  onRemoveBand,
}) {
  const [hoverSlot, setHoverSlot] = useState(null);
  const slots = BAND_CONFIGS[bandCount];

  // Classic tan body for 4-band carbon film, cool blue for 5/6-band metal film
  const isMetalFilm = bandCount >= 5;

  const handleDragOver = (e, slot) => {
    e.preventDefault();
    const colorId = draggingColorId || e.dataTransfer.getData('text/plain');
    if (colorId && isColorAllowedForRole(colorId, slot.role)) {
      e.dataTransfer.dropEffect = 'copy';
      if (hoverSlot !== slot.index) setHoverSlot(slot.index);
    } else {
      e.dataTransfer.dropEffect = 'none';
    }
  };

  const handleDragLeave = () => {
    setHoverSlot(null);
  };

  const handleDrop = (e, slot) => {
    e.preventDefault();
    setHoverSlot(null);
    const colorId = e.dataTransfer.getData('text/plain') || draggingColorId;
    if (colorId && isColorAllowedForRole(colorId, slot.role)) {
      onDropColor(slot.index, colorId);
    }
  };

  return (
    <div className="relative w-full select-none">
      {/* Top Status Hint */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
          <span>
            {draggingColorId ? (
              <span className="text-amber-300 font-medium">
                Lepaskan warna <strong className="underline">{COLOR_MAP[draggingColorId]?.name}</strong> pada slot gelang yang menyala
              </span>
            ) : (
              <>
                Klik slot gelang di bawah lalu pilih warna, atau <strong>tarik &amp; lepas (drag &amp; drop)</strong> warna langsung ke badan resistor.
              </>
            )}
          </span>
        </div>
        <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-slate-800/90 border border-slate-700/80 text-slate-300">
          {isMetalFilm ? 'Metal Film (Presisi)' : 'Carbon Film (Standar)'}
        </span>
      </div>

      {/* Main Resistor Stage */}
      <div className="relative rounded-2xl border border-slate-800 bg-slate-900/75 workbench-grid px-4 py-8 sm:px-8 sm:py-12 overflow-x-auto">
        <div className="relative mx-auto min-w-[540px] max-w-[760px]">
          {/* Realistic SVG Resistor Base */}
          <div className="relative h-[168px] w-full flex items-center justify-center">
            <svg
              viewBox="0 0 800 180"
              className="w-full h-full drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]"
              aria-label="Visual Resistor Interaktif"
            >
              <defs>
                {/* Metallic Wire Lead Gradient */}
                <linearGradient id="leadWire" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#94a3b8" />
                  <stop offset="28%" stopColor="#f1f5f9" />
                  <stop offset="55%" stopColor="#cbd5e1" />
                  <stop offset="85%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>

                {/* Carbon Film Beige Body Gradient */}
                <linearGradient id="tanBody" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f5deb3" />
                  <stop offset="18%" stopColor="#edd19c" />
                  <stop offset="55%" stopColor="#d7b174" />
                  <stop offset="88%" stopColor="#b0874c" />
                  <stop offset="100%" stopColor="#856230" />
                </linearGradient>

                {/* Metal Film Blue Body Gradient */}
                <linearGradient id="blueBody" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7dd3fc" />
                  <stop offset="18%" stopColor="#38bdf8" />
                  <stop offset="55%" stopColor="#0284c7" />
                  <stop offset="88%" stopColor="#0369a1" />
                  <stop offset="100%" stopColor="#0c4a6e" />
                </linearGradient>

                {/* Top Specular Highlight */}
                <linearGradient id="specular" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.45)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                </linearGradient>
              </defs>

              {/* Left & Right Leads */}
              <rect x="0" y="80" width="135" height="20" rx="4" fill="url(#leadWire)" />
              <rect x="665" y="80" width="135" height="20" rx="4" fill="url(#leadWire)" />

              {/* Resistor Ceramic Body (Peanut / Contoured Axial Shape) */}
              <path
                d="
                  M 155,34
                  C 132,34 122,52 122,90
                  C 122,128 132,146 155,146
                  C 180,146 196,136 226,136
                  L 574,136
                  C 604,136 620,146 645,146
                  C 668,146 678,128 678,90
                  C 678,52 668,34 645,34
                  C 620,34 604,44 574,44
                  L 226,44
                  C 196,44 180,34 155,34 Z
                "
                fill={isMetalFilm ? 'url(#blueBody)' : 'url(#tanBody)'}
                stroke={isMetalFilm ? '#075985' : '#785627'}
                strokeWidth="2"
              />

              {/* Subtle Top Gloss Reflection */}
              <path
                d="M 162,48 C 190,48 205,54 232,54 L 568,54 C 595,54 610,48 638,48 C 646,48 652,55 650,62 C 630,66 600,66 568,66 L 232,66 C 200,66 170,66 150,62 C 148,55 154,48 162,48 Z"
                fill="url(#specular)"
                opacity="0.55"
              />
            </svg>

            {/* Interactive Band Slots Overlay */}
            <div className="pointer-events-none absolute inset-0">
              {slots.map((slot) => {
                const colorId = bands[slot.index];
                const color = colorId ? COLOR_MAP[colorId] : null;
                const isSelected = selectedSlot === slot.index;
                const isHover = hoverSlot === slot.index;
                const isDragCompatible = draggingColorId
                  ? isColorAllowedForRole(draggingColorId, slot.role)
                  : false;
                const isDragIncompatible = draggingColorId && !isDragCompatible;

                // Determine band vertical height based on whether it's on the thicker ends or center
                const isEndBand = slot.xPercent <= 23 || slot.xPercent >= 77;
                const bandHeightClass = isEndBand ? 'h-[98px]' : 'h-[86px]';

                return (
                  <div
                    key={`${bandCount}-${slot.index}`}
                    style={{ left: `${slot.xPercent}%` }}
                    className="pointer-events-auto absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group"
                    onDragOver={(e) => handleDragOver(e, slot)}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, slot)}
                  >
                    {/* Active Pointer Arrow Above */}
                    <div
                      className={`mb-1.5 transition-all duration-200 ${
                        isSelected
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 -translate-y-1'
                      }`}
                    >
                      <span className="inline-block px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-bold text-[10px] tracking-wide shadow">
                        AKTIF
                      </span>
                    </div>

                    {/* The Band Slot Button */}
                    <button
                      type="button"
                      onClick={() => onSelectSlot(slot.index)}
                      onDoubleClick={() => color && onRemoveBand(slot.index)}
                      title={
                        color
                          ? `${slot.label} (${slot.shortRole}): ${color.name}. Klik untuk ubah, double-klik untuk lepas.`
                          : `${slot.label} (${slot.shortRole}): Kosong. Klik atau drop warna di sini.`
                      }
                      className={`relative w-[34px] sm:w-[40px] ${bandHeightClass} rounded-md transition-all duration-200 cursor-pointer flex items-center justify-center focus:outline-none ${
                        color
                          ? 'shadow-[inset_0_8px_10px_rgba(255,255,255,0.28),inset_0_-10px_12px_rgba(0,0,0,0.45),0_2px_6px_rgba(0,0,0,0.35)]'
                          : 'border-2 border-dashed bg-slate-950/35 backdrop-blur-[1px] hover:bg-slate-950/55'
                      } ${
                        !color && isSelected
                          ? 'border-amber-300 shadow-[0_0_0_3px_rgba(251,191,36,0.35)] scale-105'
                          : !color && isHover
                            ? 'border-emerald-300 bg-emerald-400/30 scale-110 shadow-[0_0_20px_rgba(52,211,153,0.6)]'
                            : !color && isDragCompatible
                              ? 'border-emerald-400/90 animate-pulse'
                              : !color
                                ? 'border-slate-900/55'
                                : ''
                      } ${
                        color && isSelected
                          ? 'ring-3 ring-amber-400 ring-offset-2 ring-offset-slate-900 scale-105 z-10'
                          : color && isHover
                            ? 'ring-3 ring-emerald-400 scale-110 z-10'
                            : ''
                      } ${isDragIncompatible ? 'opacity-35 scale-95' : ''}`}
                      style={
                        color && !color.isMetallic
                          ? { backgroundColor: color.hex }
                          : undefined
                      }
                    >
                      {/* Metallic overlay for gold/silver */}
                      {color?.isMetallic === 'gold' && (
                        <span className="absolute inset-0 rounded-md metallic-gold" />
                      )}
                      {color?.isMetallic === 'silver' && (
                        <span className="absolute inset-0 rounded-md metallic-silver" />
                      )}

                      {/* Specular shine on filled band */}
                      {color && (
                        <span className="pointer-events-none absolute inset-x-0 top-1.5 h-3 rounded-full bg-white/25 blur-[1px]" />
                      )}

                      {/* Empty slot number indicator */}
                      {!color && (
                        <span className="relative z-10 font-mono text-xs font-bold text-white drop-shadow">
                          {slot.index + 1}
                        </span>
                      )}

                      {/* Quick remove X button on hover when filled */}
                      {color && (
                        <span
                          role="button"
                          tabIndex={-1}
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemoveBand(slot.index);
                          }}
                          title="Lepas warna gelang ini"
                          className="absolute -top-2.5 -right-2.5 z-20 hidden group-hover:flex h-5 w-5 items-center justify-center rounded-full bg-slate-950 border border-slate-600 text-slate-200 hover:bg-rose-600 hover:border-rose-400 hover:text-white shadow-md transition-colors"
                        >
                          <X className="h-3 w-3" />
                        </span>
                      )}
                    </button>

                    {/* Spacer so vertical centering stays aligned with the resistor body */}
                    <div className="mt-1.5 h-[18px]" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Slot Callout Labels Underneath Resistor */}
          <div className="relative mt-2 h-[58px] w-full">
            {slots.map((slot) => {
              const colorId = bands[slot.index];
              const color = colorId ? COLOR_MAP[colorId] : null;
              const isSelected = selectedSlot === slot.index;

              return (
                <button
                  key={`label-${bandCount}-${slot.index}`}
                  type="button"
                  onClick={() => onSelectSlot(slot.index)}
                  style={{ left: `${slot.xPercent}%` }}
                  className={`absolute top-0 -translate-x-1/2 flex flex-col items-center px-2 py-1 rounded-lg transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-400/15 border border-amber-400/60 text-amber-200'
                      : 'bg-slate-800/60 border border-slate-700/60 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <span className="text-[10px] uppercase tracking-wider font-semibold whitespace-nowrap">
                    {slot.shortRole}
                  </span>
                  <span className="text-[11px] font-medium whitespace-nowrap flex items-center gap-1 mt-0.5">
                    {color ? (
                      <>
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
                        <span>{color.name}</span>
                      </>
                    ) : (
                      <span className="text-slate-500 italic">Kosong</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State Friendly Floating Prompt */}
        {bands.every((b) => b === null) && (
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-amber-300/90">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>
              Resistor masih kosong — mulai pasang warna di <strong>Gelang 1</strong> lewat palet warna di bawah!
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
