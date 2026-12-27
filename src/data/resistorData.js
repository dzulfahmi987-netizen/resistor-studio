export const COLORS = [
  {
    id: 'black',
    name: 'Hitam',
    hex: '#1c1917',
    borderHex: '#44403c',
    textClass: 'text-white',
    digit: 0,
    multiplier: 1,
    multiplierLabel: '×1 Ω',
    multiplierFormula: '1',
    tolerance: null,
    tempco: null,
  },
  {
    id: 'brown',
    name: 'Cokelat',
    hex: '#7c3f1d',
    borderHex: '#9a542c',
    textClass: 'text-white',
    digit: 1,
    multiplier: 10,
    multiplierLabel: '×10 Ω',
    multiplierFormula: '10',
    tolerance: 1,
    tempco: 100,
  },
  {
    id: 'red',
    name: 'Merah',
    hex: '#dc2626',
    borderHex: '#ef4444',
    textClass: 'text-white',
    digit: 2,
    multiplier: 100,
    multiplierLabel: '×100 Ω',
    multiplierFormula: '100',
    tolerance: 2,
    tempco: 50,
  },
  {
    id: 'orange',
    name: 'Oranye',
    hex: '#ea580c',
    borderHex: '#f97316',
    textClass: 'text-white',
    digit: 3,
    multiplier: 1_000,
    multiplierLabel: '×1 kΩ',
    multiplierFormula: '1.000',
    tolerance: null,
    tempco: 15,
  },
  {
    id: 'yellow',
    name: 'Kuning',
    hex: '#eab308',
    borderHex: '#facc15',
    textClass: 'text-slate-950',
    digit: 4,
    multiplier: 10_000,
    multiplierLabel: '×10 kΩ',
    multiplierFormula: '10.000',
    tolerance: null,
    tempco: 25,
  },
  {
    id: 'green',
    name: 'Hijau',
    hex: '#16a34a',
    borderHex: '#22c55e',
    textClass: 'text-white',
    digit: 5,
    multiplier: 100_000,
    multiplierLabel: '×100 kΩ',
    multiplierFormula: '100.000',
    tolerance: 0.5,
    tempco: null,
  },
  {
    id: 'blue',
    name: 'Biru',
    hex: '#2563eb',
    borderHex: '#3b82f6',
    textClass: 'text-white',
    digit: 6,
    multiplier: 1_000_000,
    multiplierLabel: '×1 MΩ',
    multiplierFormula: '1.000.000',
    tolerance: 0.25,
    tempco: 10,
  },
  {
    id: 'violet',
    name: 'Ungu',
    hex: '#7c3aed',
    borderHex: '#8b5cf6',
    textClass: 'text-white',
    digit: 7,
    multiplier: 10_000_000,
    multiplierLabel: '×10 MΩ',
    multiplierFormula: '10.000.000',
    tolerance: 0.1,
    tempco: 5,
  },
  {
    id: 'grey',
    name: 'Abu-abu',
    hex: '#64748b',
    borderHex: '#94a3b8',
    textClass: 'text-white',
    digit: 8,
    multiplier: 100_000_000,
    multiplierLabel: '×100 MΩ',
    multiplierFormula: '100.000.000',
    tolerance: 0.05,
    tempco: null,
  },
  {
    id: 'white',
    name: 'Putih',
    hex: '#f8fafc',
    borderHex: '#cbd5e1',
    textClass: 'text-slate-900',
    digit: 9,
    multiplier: 1_000_000_000,
    multiplierLabel: '×1 GΩ',
    multiplierFormula: '1.000.000.000',
    tolerance: null,
    tempco: 1,
  },
  {
    id: 'gold',
    name: 'Emas',
    hex: '#d4a428',
    borderHex: '#f5d873',
    textClass: 'text-slate-950',
    isMetallic: 'gold',
    digit: null,
    multiplier: 0.1,
    multiplierLabel: '×0,1 Ω',
    multiplierFormula: '0,1',
    tolerance: 5,
    tempco: null,
  },
  {
    id: 'silver',
    name: 'Perak',
    hex: '#94a3b8',
    borderHex: '#e2e8f0',
    textClass: 'text-slate-950',
    isMetallic: 'silver',
    digit: null,
    multiplier: 0.01,
    multiplierLabel: '×0,01 Ω',
    multiplierFormula: '0,01',
    tolerance: 10,
    tempco: null,
  },
];

export const COLOR_MAP = Object.fromEntries(COLORS.map((c) => [c.id, c]));

export const BAND_CONFIGS = {
  4: [
    {
      index: 0,
      role: 'digit1',
      label: 'Gelang 1',
      shortRole: 'Digit 1',
      description: 'Angka pertama (1–9)',
      xPercent: 25,
    },
    {
      index: 1,
      role: 'digit2',
      label: 'Gelang 2',
      shortRole: 'Digit 2',
      description: 'Angka kedua (0–9)',
      xPercent: 39,
    },
    {
      index: 2,
      role: 'multiplier',
      label: 'Gelang 3',
      shortRole: 'Pengali',
      description: 'Faktor pengali (10ⁿ)',
      xPercent: 53,
    },
    {
      index: 3,
      role: 'tolerance',
      label: 'Gelang 4',
      shortRole: 'Toleransi',
      description: 'Batas penyimpangan (%)',
      xPercent: 75,
    },
  ],
  5: [
    {
      index: 0,
      role: 'digit1',
      label: 'Gelang 1',
      shortRole: 'Digit 1',
      description: 'Angka pertama (1–9)',
      xPercent: 22,
    },
    {
      index: 1,
      role: 'digit2',
      label: 'Gelang 2',
      shortRole: 'Digit 2',
      description: 'Angka kedua (0–9)',
      xPercent: 34,
    },
    {
      index: 2,
      role: 'digit3',
      label: 'Gelang 3',
      shortRole: 'Digit 3',
      description: 'Angka ketiga (0–9)',
      xPercent: 46,
    },
    {
      index: 3,
      role: 'multiplier',
      label: 'Gelang 4',
      shortRole: 'Pengali',
      description: 'Faktor pengali (10ⁿ)',
      xPercent: 58,
    },
    {
      index: 4,
      role: 'tolerance',
      label: 'Gelang 5',
      shortRole: 'Toleransi',
      description: 'Batas penyimpangan (%)',
      xPercent: 76,
    },
  ],
  6: [
    {
      index: 0,
      role: 'digit1',
      label: 'Gelang 1',
      shortRole: 'Digit 1',
      description: 'Angka pertama (1–9)',
      xPercent: 20,
    },
    {
      index: 1,
      role: 'digit2',
      label: 'Gelang 2',
      shortRole: 'Digit 2',
      description: 'Angka kedua (0–9)',
      xPercent: 31,
    },
    {
      index: 2,
      role: 'digit3',
      label: 'Gelang 3',
      shortRole: 'Digit 3',
      description: 'Angka ketiga (0–9)',
      xPercent: 42,
    },
    {
      index: 3,
      role: 'multiplier',
      label: 'Gelang 4',
      shortRole: 'Pengali',
      description: 'Faktor pengali (10ⁿ)',
      xPercent: 53,
    },
    {
      index: 4,
      role: 'tolerance',
      label: 'Gelang 5',
      shortRole: 'Toleransi',
      description: 'Batas penyimpangan (%)',
      xPercent: 68,
    },
    {
      index: 5,
      role: 'tempco',
      label: 'Gelang 6',
      shortRole: 'Suhu (TCR)',
      description: 'Koefisien suhu (ppm/K)',
      xPercent: 80,
    },
  ],
};

export function isColorAllowedForRole(colorId, role) {
  const color = COLOR_MAP[colorId];
  if (!color) return false;

  switch (role) {
    case 'digit1':
      return color.digit !== null && color.digit !== 0;
    case 'digit2':
    case 'digit3':
      return color.digit !== null;
    case 'multiplier':
      return color.multiplier !== null;
    case 'tolerance':
      return color.tolerance !== null;
    case 'tempco':
      return color.tempco !== null;
    default:
      return false;
  }
}

export function getColorValueForRole(color, role) {
  switch (role) {
    case 'digit1':
    case 'digit2':
    case 'digit3':
      return color.digit !== null ? String(color.digit) : '—';
    case 'multiplier':
      return color.multiplierLabel;
    case 'tolerance':
      return color.tolerance !== null ? `±${formatNumberID(color.tolerance)}%` : '—';
    case 'tempco':
      return color.tempco !== null ? `${color.tempco} ppm/K` : '—';
    default:
      return '—';
  }
}

export function formatNumberID(num, maxDecimals = 3) {
  if (num === null || num === undefined || Number.isNaN(num)) return '';
  return new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: maxDecimals,
  }).format(num);
}

export function formatResistance(ohms) {
  if (ohms === null || ohms === undefined || Number.isNaN(ohms)) return null;

  if (ohms >= 1_000_000_000) {
    return `${formatNumberID(ohms / 1_000_000_000, 3)} GΩ`;
  }
  if (ohms >= 1_000_000) {
    return `${formatNumberID(ohms / 1_000_000, 3)} MΩ`;
  }
  if (ohms >= 1_000) {
    return `${formatNumberID(ohms / 1_000, 3)} kΩ`;
  }
  return `${formatNumberID(ohms, 3)} Ω`;
}

export function calculateResistor(bandCount, bands) {
  const slots = BAND_CONFIGS[bandCount];
  const filledCount = bands.filter(Boolean).length;

  const digitSlots = slots.filter((s) => s.role.startsWith('digit'));
  const multSlot = slots.find((s) => s.role === 'multiplier');
  const tolSlot = slots.find((s) => s.role === 'tolerance');
  const tempSlot = slots.find((s) => s.role === 'tempco');

  const digitColors = digitSlots.map((s) => (bands[s.index] ? COLOR_MAP[bands[s.index]] : null));
  const multColor = multSlot && bands[multSlot.index] ? COLOR_MAP[bands[multSlot.index]] : null;
  const tolColor = tolSlot && bands[tolSlot.index] ? COLOR_MAP[bands[tolSlot.index]] : null;
  const tempColor = tempSlot && bands[tempSlot.index] ? COLOR_MAP[bands[tempSlot.index]] : null;

  const hasAllDigits = digitColors.every((c) => c !== null);
  const canComputeOhms = hasAllDigits && multColor !== null;

  let significantValue = null;
  let ohms = null;
  let minOhms = null;
  let maxOhms = null;

  if (hasAllDigits) {
    significantValue = Number(digitColors.map((c) => c.digit).join(''));
  }

  if (canComputeOhms) {
    // Round floating point noise from 0.1 / 0.01 multipliers
    ohms = Number((significantValue * multColor.multiplier).toPrecision(12));
    if (tolColor && tolColor.tolerance !== null) {
      const delta = ohms * (tolColor.tolerance / 100);
      minOhms = Number((ohms - delta).toPrecision(12));
      maxOhms = Number((ohms + delta).toPrecision(12));
    }
  }

  const steps = [];

  // Step 1: Significant digits
  steps.push({
    id: 'digits',
    number: 1,
    title: `Gabungkan ${digitSlots.length} Gelang Digit`,
    done: hasAllDigits,
    colors: digitColors.filter(Boolean),
    summary: hasAllDigits
      ? `Angka signifikan = ${significantValue}`
      : `Pasang warna pada ${digitSlots.map((s) => s.label).join(', ')} terlebih dahulu.`,
    formula: hasAllDigits
      ? `${digitColors.map((c) => `${c.name} (${c.digit})`).join(' + ')} → ${significantValue}`
      : null,
  });

  // Step 2: Multiplier
  steps.push({
    id: 'multiplier',
    number: 2,
    title: 'Kalikan dengan Gelang Pengali',
    done: canComputeOhms,
    colors: multColor ? [multColor] : [],
    summary: canComputeOhms
      ? `${formatNumberID(significantValue)} × ${multColor.multiplierFormula} = ${formatNumberID(ohms)} Ω`
      : multColor
        ? `Pengali ${multColor.name} (${multColor.multiplierLabel}) siap. Lengkapi gelang digit dulu.`
        : `Pasang warna pada ${multSlot.label} (Pengali).`,
    formula: canComputeOhms
      ? `Hasil akhir: ${formatResistance(ohms)}`
      : null,
  });

  // Step 3: Tolerance
  steps.push({
    id: 'tolerance',
    number: 3,
    title: 'Hitung Rentang Toleransi',
    done: Boolean(tolColor && canComputeOhms),
    colors: tolColor ? [tolColor] : [],
    summary:
      tolColor && canComputeOhms
        ? `Toleransi ${tolColor.name} (±${formatNumberID(tolColor.tolerance)}%) → nilai asli berada antara ${formatResistance(minOhms)} hingga ${formatResistance(maxOhms)}.`
        : tolColor
          ? `Toleransi ${tolColor.name} (±${formatNumberID(tolColor.tolerance)}%) terpasang. Lengkapi digit & pengali untuk melihat rentangnya.`
          : `Pasang warna pada ${tolSlot.label} (Toleransi).`,
    formula:
      tolColor && canComputeOhms
        ? `${formatResistance(ohms)} ± ${formatNumberID(tolColor.tolerance)}%`
        : null,
  });

  // Step 4: Tempco (only for 6-band)
  if (tempSlot) {
    steps.push({
      id: 'tempco',
      number: 4,
      title: 'Baca Koefisien Suhu (TCR)',
      done: Boolean(tempColor),
      colors: tempColor ? [tempColor] : [],
      summary: tempColor
        ? `${tempColor.name} = ${tempColor.tempco} ppm/K (perubahan resistansi per kenaikan suhu 1 Kelvin/°C).`
        : `Pasang warna pada ${tempSlot.label} (Suhu/TCR).`,
      formula: tempColor ? `${tempColor.tempco} ppm/K` : null,
    });
  }

  return {
    filledCount,
    totalBands: bandCount,
    isComplete: filledCount === bandCount,
    canComputeOhms,
    ohms,
    formatted: formatResistance(ohms),
    tolerance: tolColor ? tolColor.tolerance : null,
    minFormatted: formatResistance(minOhms),
    maxFormatted: formatResistance(maxOhms),
    tempco: tempColor ? tempColor.tempco : null,
    steps,
  };
}

export const PRESETS = {
  4: [
    { label: '220 Ω ±5%', bands: ['red', 'red', 'brown', 'gold'] },
    { label: '1 kΩ ±5%', bands: ['brown', 'black', 'red', 'gold'] },
    { label: '4,7 kΩ ±5%', bands: ['yellow', 'violet', 'red', 'gold'] },
    { label: '10 kΩ ±5%', bands: ['brown', 'black', 'orange', 'gold'] },
  ],
  5: [
    { label: '1 kΩ ±1%', bands: ['brown', 'black', 'black', 'brown', 'brown'] },
    { label: '4,7 kΩ ±1%', bands: ['yellow', 'violet', 'black', 'brown', 'brown'] },
    { label: '10 kΩ ±1%', bands: ['brown', 'black', 'black', 'red', 'brown'] },
  ],
  6: [
    { label: '10 kΩ ±1% 100ppm', bands: ['brown', 'black', 'black', 'red', 'brown', 'brown'] },
    { label: '4,7 kΩ ±1% 50ppm', bands: ['yellow', 'violet', 'black', 'brown', 'brown', 'red'] },
  ],
};
