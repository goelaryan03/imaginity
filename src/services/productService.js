import { SAMPLE_PRODUCTS, STORAGE_KEYS } from '../config';

function normalizeProduct(p) {
  if (Array.isArray(p.images) && p.images.length > 0) return p;
  return { ...p, images: [{ url: p.imageUrl || '', label: 'Studio View' }] };
}

function readLocalProducts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(SAMPLE_PRODUCTS));
      return SAMPLE_PRODUCTS.map(normalizeProduct);
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed.map(normalizeProduct)
      : SAMPLE_PRODUCTS.map(normalizeProduct);
  } catch {
    return SAMPLE_PRODUCTS.map(normalizeProduct);
  }
}

function writeLocalProducts(products) {
  try {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  } catch {}
}

export function getNextProductCode(products) {
  const maxNum = products.reduce((max, p) => {
    const m = String(p.code || '').match(/IMG-(\d+)/i);
    const n = m ? parseInt(m[1], 10) : 0;
    return n > max ? n : max;
  }, 0);
  return `IMG-${String(maxNum + 1).padStart(3, '0')}`;
}

export async function fetchProducts() {
  return readLocalProducts();
}

export async function createProduct(data) {
  const images = Array.isArray(data.images) && data.images.length > 0
    ? data.images
    : [{ url: data.imageUrl || '', label: 'Studio View' }];
  const created = {
    id: `prod-${Date.now()}`,
    code: data.code.trim().toUpperCase(),
    name: data.name.trim(),
    category: data.category,
    price: Number(data.price),
    dimensions: data.dimensions?.trim() || 'Standard Studio Scale',
    material: data.material?.trim() || 'Matte White PLA+',
    description: data.description.trim(),
    featured: Boolean(data.featured),
    images,
    imageUrl: images[0]?.url || '',
    createdAt: new Date().toISOString(),
  };
  writeLocalProducts([created, ...readLocalProducts()]);
  return created;
}

export async function updateProduct(id, updates) {
  const images = Array.isArray(updates.images) && updates.images.length > 0
    ? updates.images
    : [{ url: updates.imageUrl || '', label: 'Studio View' }];
  const payload = {
    code: updates.code.trim().toUpperCase(),
    name: updates.name.trim(),
    category: updates.category,
    price: Number(updates.price),
    dimensions: updates.dimensions?.trim() || 'Standard Studio Scale',
    material: updates.material?.trim() || 'Matte White PLA+',
    description: updates.description.trim(),
    featured: Boolean(updates.featured),
    images,
    imageUrl: images[0]?.url || '',
  };
  const next = readLocalProducts().map((p) => (p.id === id ? { ...p, ...payload } : p));
  writeLocalProducts(next);
  return { id, ...payload };
}

export async function deleteProduct(id) {
  writeLocalProducts(readLocalProducts().filter((p) => p.id !== id));
  return id;
}
