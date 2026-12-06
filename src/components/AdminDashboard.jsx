import React, { useState } from 'react';
import { CURRENCY_SYMBOL, PRODUCT_CATEGORIES } from '../config';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductContext';
import { useToast } from '../context/ToastContext';
import { compressImageToWebP, formatBytes, uploadProductImage } from '../services/cloudinary';

const CATS = PRODUCT_CATEGORIES.filter((c) => c !== 'All');

export default function AdminDashboard({ onClose }) {
  const { logout } = useAuth();
  const { products, addProduct, editProduct, removeProduct, nextSuggestedCode } = useProducts();
  const { addToast } = useToast();
  const [editingId, setEditingId] = useState(null);
  const [stats, setStats] = useState(null);
  const [form, setForm] = useState({
    code: nextSuggestedCode, name: '', category: CATS[0], price: '', dimensions: '', material: '', description: '', featured: true, images: [],
  });

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (!files.length) return;
    let orig = 0, comp = 0;
    const added = [];
    for (const f of files) {
      const res = await compressImageToWebP(f);
      orig += res.originalSize; comp += res.compressedSize;
      const uploaded = await uploadProductImage(res.file, res.dataUrl);
      added.push({ url: uploaded.url, label: form.images.length + added.length === 0 ? 'Porcelain White' : `Angle ${form.images.length + added.length + 1}` });
    }
    setForm((prev) => ({ ...prev, images: [...prev.images, ...added] }));
    setStats(`${formatBytes(orig)} → ${formatBytes(comp)}`);
    addToast('Compressed to WebP', 'success');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.images.length) { addToast('Upload at least one image', 'error'); return; }
    if (editingId) { await editProduct(editingId, form); addToast(`Updated ${form.code}`, 'success'); }
    else { await addProduct(form); addToast(`Published ${form.code}`, 'success'); }
    setEditingId(null); setStats(null);
    setForm({ code: nextSuggestedCode, name: '', category: CATS[0], price: '', dimensions: '', material: '', description: '', featured: true, images: [] });
  };

  const toggleFeatured = async (p) => {
    await editProduct(p.id, { ...p, featured: !p.featured });
  };

  return (
    <div className="fixed inset-0 z-50 th-bg-primary th-text-on-primary overflow-y-auto p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b th-border">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold th-text-on-primary">Imaginity Admin Dashboard</h1>
            <p className="text-xs th-text-on-primary-muted mt-1">Adapts automatically to your selected 3-color theme</p>
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl th-bg-surface th-text-on-surface text-sm font-semibold">Storefront</button>
            <button type="button" onClick={async () => { await logout(); onClose(); }} className="px-4 py-2 rounded-xl th-bg-accent th-text-on-accent text-sm font-semibold">Logout</button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={handleSubmit} className="lg:col-span-5 studio-card rounded-2xl p-6 space-y-4" style={{ borderTop: '4px solid var(--c-accent)' }}>
            <h2 className="text-lg font-bold th-text-on-surface">{editingId ? 'Edit Product' : 'Add New Product'}</h2>
            <div className="grid grid-cols-2 gap-3">
              <input required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="IMG-007" className="px-3 py-2 rounded-xl th-input text-sm font-bold" />
              <input required type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="Price (₹)" className="px-3 py-2 rounded-xl th-input text-sm" />
            </div>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Product Name" className="w-full px-3 py-2 rounded-xl th-input text-sm" />
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2 rounded-xl th-input text-sm">
              {CATS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <textarea required rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" className="w-full px-3 py-2 rounded-xl th-input text-sm resize-none" />
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input type="checkbox" checked={Boolean(form.featured)} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="w-4 h-4 rounded" />
              <span className="text-xs font-semibold th-text-on-surface">Show in Home Page Featured Strip</span>
            </label>
            <input type="file" accept="image/*" multiple onChange={(e) => handleFiles(e.target.files)} className="text-xs th-text-on-surface-muted" />
            {stats && <p className="text-xs font-semibold th-text-accent">WebP Ready: {stats}</p>}
            <button type="submit" className="sheen-btn w-full py-3 rounded-xl th-bg-accent th-text-on-accent font-semibold text-sm">{editingId ? 'Save Changes' : 'Publish Product'}</button>
          </form>

          <div className="lg:col-span-7 studio-card rounded-2xl p-6 divide-y th-surface-border" style={{ borderTop: '4px solid var(--c-primary-deep)' }}>
            <h2 className="text-lg font-bold th-text-on-surface pb-4">Catalog Inventory ({products.length})</h2>
            {products.map((p) => (
              <div key={p.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-bold th-text-on-surface truncate">{p.code} — {p.name}</p>
                  <p className="text-xs th-text-on-surface-muted">{CURRENCY_SYMBOL}{Number(p.price).toLocaleString('en-IN')}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button type="button" onClick={() => toggleFeatured(p)} title="Toggle Featured" className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold ${p.featured ? 'th-bg-accent th-text-on-accent' : 'th-surface-subtle th-text-on-surface-muted'}`}>★</button>
                  <button type="button" onClick={() => { setEditingId(p.id); setForm({ ...p, price: String(p.price) }); }} className="px-3 py-1.5 rounded-xl th-surface-subtle th-text-on-surface text-xs font-semibold">Edit</button>
                  <button type="button" onClick={() => removeProduct(p.id)} className="px-3 py-1.5 rounded-xl th-bg-accent th-text-on-accent text-xs font-semibold">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
