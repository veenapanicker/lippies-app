import { useState, useRef } from 'react';
import { SKIN_TONE_LABELS, SKIN_TONE_COLORS, PRODUCT_TYPES } from '../types';
import type { LipCombo, LipProduct, SkinTone } from '../types';

interface Props {
  onAdd: (combo: LipCombo) => void;
  onClose: () => void;
}

const emptyProduct = (): LipProduct => ({ type: 'liner', brand: '', shade: '' });

export function AddComboModal({ onAdd, onClose }: Props) {
  const [products, setProducts] = useState<LipProduct[]>([
    { type: 'liner', brand: '', shade: '' },
    { type: 'lipstick', brand: '', shade: '' },
    { type: 'gloss', brand: '', shade: '' },
  ]);
  const [skinTone, setSkinTone] = useState<SkinTone>('medium');
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [addedBy, setAddedBy] = useState('');
  const [detecting, setDetecting] = useState(false);
  const [productPhotoPreview, setProductPhotoPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const productFileRef = useRef<HTMLInputElement>(null);

  const updateProduct = (index: number, field: keyof LipProduct, value: string) => {
    setProducts((prev) =>
      prev.map((p, i) => (i === index ? { ...p, [field]: value } : p))
    );
  };

  const addProduct = () => {
    if (products.length < 5) {
      setProducts([...products, emptyProduct()]);
    }
  };

  const removeProduct = (index: number) => {
    if (products.length > 1) {
      setProducts(products.filter((_, i) => i !== index));
    }
  };

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhotoPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleProductPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const dataUrl = reader.result as string;
      setProductPhotoPreview(dataUrl);
      setDetecting(true);

      try {
        const res = await fetch('/api/detect-products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: dataUrl }),
        });
        const data = await res.json();

        if (data.products?.length > 0) {
          const detected: LipProduct[] = data.products.map((p: LipProduct) => ({
            type: PRODUCT_TYPES.includes(p.type) ? p.type : 'lipstick',
            brand: p.brand || '',
            shade: p.shade || '',
          }));
          setProducts(detected);
        }
      } catch {
        // Detection failed — user can still fill in manually
      } finally {
        setDetecting(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const filledProducts = products.filter((p) => p.brand && p.shade);
    if (!photoPreview || filledProducts.length === 0) return;

    const combo: LipCombo = {
      id: Date.now().toString(),
      photo: photoPreview,
      products: filledProducts,
      skinTone,
      addedBy: addedBy || 'anonymous',
      createdAt: new Date().toISOString().split('T')[0],
    };
    onAdd(combo);
  };

  const tones: SkinTone[] = ['fair', 'light', 'medium', 'tan', 'deep'];

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-3xl sm:rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit} className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-warm-800">Add a combo</h2>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-warm-100 flex items-center justify-center text-warm-800/60 hover:bg-warm-200 transition-colors"
            >
              x
            </button>
          </div>

          {/* Lip look photo */}
          <div
            onClick={() => fileRef.current?.click()}
            className="mb-6 aspect-video rounded-xl border-2 border-dashed border-warm-200 flex items-center justify-center cursor-pointer hover:border-rose-300 transition-colors overflow-hidden"
          >
            {photoPreview ? (
              <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center text-warm-800/40">
                <p className="text-sm font-medium">tap to add a photo</p>
                <p className="text-xs mt-1">of your lip look</p>
              </div>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            capture="user"
            onChange={handlePhoto}
            className="hidden"
          />

          {/* Product photo for auto-detect */}
          <div className="mb-6">
            <label className="text-sm font-medium text-warm-800 mb-2 block">Products</label>
            <div
              onClick={() => productFileRef.current?.click()}
              className="mb-3 rounded-xl border-2 border-dashed border-warm-200 flex items-center justify-center cursor-pointer hover:border-rose-300 transition-colors overflow-hidden"
            >
              {productPhotoPreview ? (
                <div className="relative w-full">
                  <img src={productPhotoPreview} alt="Products" className="w-full h-32 object-cover" />
                  {detecting && (
                    <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                      <div className="flex items-center gap-2 text-sm text-warm-800">
                        <span className="inline-block w-4 h-4 border-2 border-rose-500 border-t-transparent rounded-full animate-spin" />
                        Detecting products...
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center text-warm-800/40 py-6 px-4">
                  <p className="text-sm font-medium">snap a photo of your products</p>
                  <p className="text-xs mt-1">we'll auto-detect brand &amp; shade</p>
                </div>
              )}
            </div>
            <input
              ref={productFileRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleProductPhoto}
              className="hidden"
            />

            {/* Product fields */}
            <div className="space-y-3">
              {products.map((product, i) => (
                <div key={i} className="flex gap-2">
                  <select
                    value={product.type}
                    onChange={(e) => updateProduct(i, 'type', e.target.value)}
                    className="w-24 shrink-0 px-2 py-2 rounded-lg border border-warm-200 text-sm bg-white text-warm-800"
                  >
                    {PRODUCT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t.charAt(0).toUpperCase() + t.slice(1)}
                      </option>
                    ))}
                  </select>
                  <input
                    value={product.brand}
                    onChange={(e) => updateProduct(i, 'brand', e.target.value)}
                    placeholder="Brand"
                    className="flex-1 px-3 py-2 rounded-lg border border-warm-200 text-sm text-warm-800 placeholder:text-warm-800/30"
                  />
                  <input
                    value={product.shade}
                    onChange={(e) => updateProduct(i, 'shade', e.target.value)}
                    placeholder="Shade"
                    className="flex-1 px-3 py-2 rounded-lg border border-warm-200 text-sm text-warm-800 placeholder:text-warm-800/30"
                  />
                  {products.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeProduct(i)}
                      className="w-9 h-9 shrink-0 rounded-lg border border-warm-200 text-warm-800/40 hover:bg-rose-50 hover:text-rose-500 transition-colors text-sm"
                    >
                      -
                    </button>
                  )}
                </div>
              ))}
              {products.length < 5 && (
                <button
                  type="button"
                  onClick={addProduct}
                  className="text-sm text-rose-500 font-medium hover:text-rose-600"
                >
                  + add product
                </button>
              )}
            </div>
          </div>

          {/* Skin tone */}
          <div className="mb-6">
            <label className="text-sm font-medium text-warm-800 mb-2 block">Skin tone</label>
            <div className="flex gap-2">
              {tones.map((tone) => (
                <button
                  key={tone}
                  type="button"
                  onClick={() => setSkinTone(tone)}
                  className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all flex flex-col items-center gap-1.5 ${
                    skinTone === tone
                      ? 'bg-warm-800 text-white'
                      : 'bg-warm-100 text-warm-800 hover:bg-warm-200'
                  }`}
                >
                  <span
                    className="w-5 h-5 rounded-full border border-warm-200"
                    style={{ backgroundColor: SKIN_TONE_COLORS[tone] }}
                  />
                  {SKIN_TONE_LABELS[tone]}
                </button>
              ))}
            </div>
          </div>

          {/* Added by */}
          <div className="mb-6">
            <label className="text-sm font-medium text-warm-800 mb-2 block">Your name (optional)</label>
            <input
              value={addedBy}
              onChange={(e) => setAddedBy(e.target.value)}
              placeholder="@handle or name"
              className="w-full px-3 py-2 rounded-lg border border-warm-200 text-sm text-warm-800 placeholder:text-warm-800/30"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={detecting}
            className="w-full py-3 rounded-xl bg-rose-500 text-white font-semibold hover:bg-rose-600 transition-colors disabled:opacity-50"
          >
            Add combo
          </button>
        </form>
      </div>
    </div>
  );
}
