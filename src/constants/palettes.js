export const DEFAULT_PALETTE = 'eklipto';

export const PALETTES = [
  {
    id: 'eklipto',
    label: 'Eklipto',
    swatch: 'linear-gradient(135deg, #18181b 50%, #ffffff 50%)',
    accentLight: '#18181b',
    accentDark: '#f4f4f5',
    gridHover: 'rgba(255, 255, 255, 0.09)',
    asciiColors: ['#18181b', '#52525b', '#a1a1aa', '#f4f4f5']
  },
  {
    id: 'takipsilim',
    label: 'Takipsilim',
    swatch: 'linear-gradient(135deg, #f97316 0%, #ef4444 100%)',
    accentLight: '#ea580c',
    accentDark: '#f97316',
    gridHover: 'rgba(249, 115, 22, 0.14)',
    asciiColors: ['#9a3412', '#fff7ed', '#fb923c', '#ef4444']
  },
  {
    id: 'hampashangin',
    label: 'Hampashangin',
    swatch: 'linear-gradient(135deg, #06b6d4 0%, #10b981 100%)',
    accentLight: '#059669',
    accentDark: '#10b981',
    gridHover: 'rgba(16, 185, 129, 0.14)',
    asciiColors: ['#065f46', '#ecfeff', '#22d3ee', '#10b981']
  },
  {
    id: 'karimlang-dagat',
    label: 'Karimlang Dagat',
    swatch: 'linear-gradient(135deg, #312e81 0%, #7c3aed 100%)',
    accentLight: '#6d28d9',
    accentDark: '#8b5cf6',
    gridHover: 'rgba(124, 58, 237, 0.14)',
    asciiColors: ['#1e1b4b', '#ede9fe', '#6366f1', '#7c3aed']
  },
  {
    id: 'chroma',
    label: 'Chroma',
    swatch: 'conic-gradient(from 0deg, #fef08a, #93c5fd, #e9d5ff, #fef08a)',
    accentLight: '#60a5fa',
    accentDark: '#e9d5ff',
    gridHover: 'rgba(196, 181, 253, 0.16)',
    asciiColors: ['#fef08a', '#93c5fd', '#e9d5ff', '#bae6fd']
  }
];

export const getPaletteConfig = (paletteId) =>
  PALETTES.find((item) => item.id === paletteId) || PALETTES[0];
