import type { ThemeId, ThemeTokens } from '../types/wedding';

/**
 * Theme Registry for the Reusable Digital Wedding Invitation Product.
 *
 * Currently implements the flagship `traditional-kannada` theme with full
 * Karnataka wedding aesthetics. Additional theme keys are typed and ready
 * to be expanded into full presets without modifying core UI components.
 */
export const THEME_PRESETS: Record<ThemeId, ThemeTokens> = {
  'traditional-kannada': {
    id: 'traditional-kannada',
    name: 'Traditional Karnataka Red & Ivory',
    description: 'Warm antique ivory paper with classic red invitation ink and gold accents.',
    colors: {
      bgPrimary: '#F8F0E5',
      bgSecondary: '#FFF8F0',
      accentPrimary: '#B64C55',
      accentDeep: '#8C2637',
      accentMaroon: '#651C2B',
      accentRose: '#C97B7E',
      accentGold: '#B58A45',
      textPrimary: '#4A302C',
    },
    fonts: {
      kannadaHeading: "'Noto Serif Kannada', 'Noto Sans Kannada', serif",
      kannadaBody: "'Noto Sans Kannada', 'Noto Serif Kannada', sans-serif",
      englishHeading: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
      englishBody: "'Lora', Georgia, serif",
    },
    paperTexture: 'antique-ivory',
    ornamentStyle: 'karnataka-red',
  },
  // Extensible template slots for future freelance offerings (inherit base tokens until customized):
  'modern-minimalist': {
    id: 'modern-minimalist',
    name: 'Modern Minimalist (Template Slot)',
    description: 'Reserved preset slot for future clean editorial invitations.',
    colors: {
      bgPrimary: '#F8F0E5',
      bgSecondary: '#FFF8F0',
      accentPrimary: '#B64C55',
      accentDeep: '#8C2637',
      accentMaroon: '#651C2B',
      accentRose: '#C97B7E',
      accentGold: '#B58A45',
      textPrimary: '#4A302C',
    },
    fonts: {
      kannadaHeading: "'Noto Serif Kannada', serif",
      kannadaBody: "'Noto Sans Kannada', sans-serif",
      englishHeading: "'Cormorant Garamond', serif",
      englishBody: "'Lora', serif",
    },
    paperTexture: 'clean-linen',
    ornamentStyle: 'minimal',
  },
  'royal-indian': {
    id: 'royal-indian',
    name: 'Royal Indian (Template Slot)',
    description: 'Reserved preset slot for royal heritage wedding editions.',
    colors: {
      bgPrimary: '#F8F0E5',
      bgSecondary: '#FFF8F0',
      accentPrimary: '#B64C55',
      accentDeep: '#8C2637',
      accentMaroon: '#651C2B',
      accentRose: '#C97B7E',
      accentGold: '#B58A45',
      textPrimary: '#4A302C',
    },
    fonts: {
      kannadaHeading: "'Noto Serif Kannada', serif",
      kannadaBody: "'Noto Sans Kannada', sans-serif",
      englishHeading: "'Playfair Display', serif",
      englishBody: "'Lora', serif",
    },
    paperTexture: 'royal-parchment',
    ornamentStyle: 'royal-arch',
  },
  floral: {
    id: 'floral',
    name: 'Floral Heritage (Template Slot)',
    description: 'Reserved preset slot for botanical floral invitations.',
    colors: {
      bgPrimary: '#F8F0E5',
      bgSecondary: '#FFF8F0',
      accentPrimary: '#B64C55',
      accentDeep: '#8C2637',
      accentMaroon: '#651C2B',
      accentRose: '#C97B7E',
      accentGold: '#B58A45',
      textPrimary: '#4A302C',
    },
    fonts: {
      kannadaHeading: "'Noto Serif Kannada', serif",
      kannadaBody: "'Noto Sans Kannada', sans-serif",
      englishHeading: "'Cormorant Garamond', serif",
      englishBody: "'Lora', serif",
    },
    paperTexture: 'antique-ivory',
    ornamentStyle: 'karnataka-red',
  },
  luxury: {
    id: 'luxury',
    name: 'Luxury Gold Foil (Template Slot)',
    description: 'Reserved preset slot for luxury foil-inspired editions.',
    colors: {
      bgPrimary: '#F8F0E5',
      bgSecondary: '#FFF8F0',
      accentPrimary: '#B64C55',
      accentDeep: '#8C2637',
      accentMaroon: '#651C2B',
      accentRose: '#C97B7E',
      accentGold: '#B58A45',
      textPrimary: '#4A302C',
    },
    fonts: {
      kannadaHeading: "'Noto Serif Kannada', serif",
      kannadaBody: "'Noto Sans Kannada', sans-serif",
      englishHeading: "'Playfair Display', serif",
      englishBody: "'Lora', serif",
    },
    paperTexture: 'royal-parchment',
    ornamentStyle: 'royal-arch',
  },
  'traditional-telugu': {
    id: 'traditional-telugu',
    name: 'Traditional Telugu (Template Slot)',
    description: 'Reserved preset slot for Telugu Subhalekha editions.',
    colors: {
      bgPrimary: '#F8F0E5',
      bgSecondary: '#FFF8F0',
      accentPrimary: '#B64C55',
      accentDeep: '#8C2637',
      accentMaroon: '#651C2B',
      accentRose: '#C97B7E',
      accentGold: '#B58A45',
      textPrimary: '#4A302C',
    },
    fonts: {
      kannadaHeading: "'Noto Serif Kannada', serif",
      kannadaBody: "'Noto Sans Kannada', sans-serif",
      englishHeading: "'Cormorant Garamond', serif",
      englishBody: "'Lora', serif",
    },
    paperTexture: 'antique-ivory',
    ornamentStyle: 'karnataka-red',
  },
  'traditional-hindi': {
    id: 'traditional-hindi',
    name: 'Traditional Hindi (Template Slot)',
    description: 'Reserved preset slot for Hindi Vivah Patrika editions.',
    colors: {
      bgPrimary: '#F8F0E5',
      bgSecondary: '#FFF8F0',
      accentPrimary: '#B64C55',
      accentDeep: '#8C2637',
      accentMaroon: '#651C2B',
      accentRose: '#C97B7E',
      accentGold: '#B58A45',
      textPrimary: '#4A302C',
    },
    fonts: {
      kannadaHeading: "'Noto Serif Kannada', serif",
      kannadaBody: "'Noto Sans Kannada', sans-serif",
      englishHeading: "'Cormorant Garamond', serif",
      englishBody: "'Lora', serif",
    },
    paperTexture: 'antique-ivory',
    ornamentStyle: 'karnataka-red',
  },
  'english-classic': {
    id: 'english-classic',
    name: 'English Classic (Template Slot)',
    description: 'Reserved preset slot for classic English typography editions.',
    colors: {
      bgPrimary: '#F8F0E5',
      bgSecondary: '#FFF8F0',
      accentPrimary: '#B64C55',
      accentDeep: '#8C2637',
      accentMaroon: '#651C2B',
      accentRose: '#C97B7E',
      accentGold: '#B58A45',
      textPrimary: '#4A302C',
    },
    fonts: {
      kannadaHeading: "'Noto Serif Kannada', serif",
      kannadaBody: "'Noto Sans Kannada', sans-serif",
      englishHeading: "'Cormorant Garamond', serif",
      englishBody: "'Lora', serif",
    },
    paperTexture: 'clean-linen',
    ornamentStyle: 'minimal',
  },
};

export function applyThemeToDocument(theme: ThemeTokens): void {
  const root = document.documentElement;
  root.style.setProperty('--bg-primary', theme.colors.bgPrimary);
  root.style.setProperty('--bg-secondary', theme.colors.bgSecondary);
  root.style.setProperty('--accent-primary', theme.colors.accentPrimary);
  root.style.setProperty('--accent-deep', theme.colors.accentDeep);
  root.style.setProperty('--accent-maroon', theme.colors.accentMaroon);
  root.style.setProperty('--accent-rose', theme.colors.accentRose);
  root.style.setProperty('--accent-gold', theme.colors.accentGold);
  root.style.setProperty('--text-primary', theme.colors.textPrimary);
  root.style.setProperty('--font-kn-heading', theme.fonts.kannadaHeading);
  root.style.setProperty('--font-kn-body', theme.fonts.kannadaBody);
  root.style.setProperty('--font-en-heading', theme.fonts.englishHeading);
  root.style.setProperty('--font-en-body', theme.fonts.englishBody);
}
