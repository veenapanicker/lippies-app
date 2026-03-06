import { useState, useEffect } from 'react';
import type { SkinTone, LipCombo } from './types';
import { loadCombos, addCombo } from './store';
import { ComboCard } from './components/ComboCard';
import { SkinToneFilter } from './components/SkinToneFilter';
import { AddComboModal } from './components/AddComboModal';

function App() {
  const [combos, setCombos] = useState<LipCombo[]>([]);
  const [filter, setFilter] = useState<SkinTone | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    setCombos(loadCombos());
  }, []);

  const filtered = filter ? combos.filter((c) => c.skinTone === filter) : combos;

  const handleAdd = (combo: LipCombo) => {
    const updated = addCombo(combo);
    setCombos(updated);
    setShowAdd(false);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-warm-50/80 backdrop-blur-md border-b border-warm-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-xl font-bold text-warm-900 tracking-tight">lippies</h1>
            <button
              onClick={() => setShowAdd(true)}
              className="px-4 py-2 bg-rose-500 text-white text-sm font-semibold rounded-full hover:bg-rose-600 transition-colors"
            >
              + add combo
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-warm-900 tracking-tight">
          the lip combo archive
        </h2>
        <p className="mt-2 text-warm-800/60 text-lg max-w-xl">
          Save, browse, and share the exact products that create the lip looks you love.
        </p>
      </div>

      {/* Filters */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-6">
        <SkinToneFilter selected={filter} onSelect={setFilter} />
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-warm-800/40">
            <p className="text-lg">No combos found</p>
            <p className="text-sm mt-1">Try a different filter or add the first one!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((combo) => (
              <ComboCard key={combo.id} combo={combo} />
            ))}
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showAdd && <AddComboModal onAdd={handleAdd} onClose={() => setShowAdd(false)} />}
    </div>
  );
}

export default App;
