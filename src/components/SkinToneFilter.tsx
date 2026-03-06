import { SKIN_TONE_LABELS, SKIN_TONE_COLORS } from '../types';
import type { SkinTone } from '../types';

interface Props {
  selected: SkinTone | null;
  onSelect: (tone: SkinTone | null) => void;
}

const tones: SkinTone[] = ['fair', 'light', 'medium', 'tan', 'deep'];

export function SkinToneFilter({ selected, onSelect }: Props) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => onSelect(null)}
        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
          selected === null
            ? 'bg-warm-800 text-white'
            : 'bg-white text-warm-800 hover:bg-warm-100'
        }`}
      >
        All
      </button>
      {tones.map((tone) => (
        <button
          key={tone}
          onClick={() => onSelect(selected === tone ? null : tone)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
            selected === tone
              ? 'bg-warm-800 text-white'
              : 'bg-white text-warm-800 hover:bg-warm-100'
          }`}
        >
          <span
            className="w-3.5 h-3.5 rounded-full border border-warm-200"
            style={{ backgroundColor: SKIN_TONE_COLORS[tone] }}
          />
          {SKIN_TONE_LABELS[tone]}
        </button>
      ))}
    </div>
  );
}
