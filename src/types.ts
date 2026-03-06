export type SkinTone = 'fair' | 'light' | 'medium' | 'tan' | 'deep';

export interface LipProduct {
  type: 'liner' | 'lipstick' | 'gloss' | 'stain' | 'balm';
  brand: string;
  shade: string;
}

export interface LipCombo {
  id: string;
  photo: string;
  products: LipProduct[];
  skinTone: SkinTone;
  addedBy?: string;
  createdAt: string;
}

export const SKIN_TONE_LABELS: Record<SkinTone, string> = {
  fair: 'Fair',
  light: 'Light',
  medium: 'Medium',
  tan: 'Tan',
  deep: 'Deep',
};

export const SKIN_TONE_COLORS: Record<SkinTone, string> = {
  fair: '#f5e6d3',
  light: '#e8c9a0',
  medium: '#c8956c',
  tan: '#a0724e',
  deep: '#5c3a21',
};

export const PRODUCT_TYPES = ['liner', 'lipstick', 'gloss', 'stain', 'balm'] as const;
