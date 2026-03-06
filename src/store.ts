import type { LipCombo } from './types';
import { SEED_COMBOS } from './data';

const STORAGE_KEY = 'lippies-combos';

export function loadCombos(): LipCombo[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_COMBOS));
  return SEED_COMBOS;
}

export function saveCombos(combos: LipCombo[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(combos));
}

export function addCombo(combo: LipCombo): LipCombo[] {
  const combos = loadCombos();
  const updated = [combo, ...combos];
  saveCombos(updated);
  return updated;
}
