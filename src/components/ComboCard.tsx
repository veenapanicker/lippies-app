import { SKIN_TONE_LABELS, SKIN_TONE_COLORS } from '../types';
import type { LipCombo } from '../types';

interface Props {
  combo: LipCombo;
}

const typeLabels: Record<string, string> = {
  liner: 'Liner',
  lipstick: 'Lipstick',
  gloss: 'Gloss',
  stain: 'Stain',
  balm: 'Balm',
};

export function ComboCard({ combo }: Props) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="aspect-square overflow-hidden">
        <img
          src={combo.photo}
          alt="Lip combo"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <div className="flex items-center gap-1.5 mb-3">
          <span
            className="w-3 h-3 rounded-full border border-warm-200"
            style={{ backgroundColor: SKIN_TONE_COLORS[combo.skinTone] }}
          />
          <span className="text-xs text-warm-800/60 font-medium">
            {SKIN_TONE_LABELS[combo.skinTone]}
          </span>
        </div>
        <div className="space-y-1.5">
          {combo.products.map((product, i) => (
            <div key={i} className="flex items-baseline gap-2">
              <span className="text-[10px] uppercase tracking-wider text-warm-800/40 font-semibold w-12 shrink-0">
                {typeLabels[product.type]}
              </span>
              <span className="text-sm text-warm-800">
                <span className="font-medium">{product.brand}</span>
                {' '}
                <span className="text-warm-800/60">{product.shade}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
