export const BRAND_NAME = 'Imaginity';
export const BRAND_TAGLINE = 'From Imagination to Layer-by-Layer Reality';

// Preserved Instagram handle
export const INSTAGRAM_HANDLE =
  import.meta.env.VITE_INSTAGRAM_HANDLE || 'imaginity.3d';

export const INSTAGRAM_DM_URL = `https://ig.me/m/${INSTAGRAM_HANDLE}`;
export const INSTAGRAM_PROFILE_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;

export const CURRENCY_SYMBOL = '₹';

export const DEMO_ADMIN_PASSWORD =
  import.meta.env.VITE_DEMO_ADMIN_PASSWORD || 'imaginity2026';

export const STORAGE_KEYS = {
  PRODUCTS: 'imaginity_products_v2_white',
  DEMO_AUTH: 'imaginity_demo_admin_session',
};

export const PRODUCT_CATEGORIES = [
  'All',
  'Wall Art',
  'Miniatures',
  'Desk Accessories',
  'Custom',
];

export const IMAGE_COMPRESSION_OPTIONS = {
  maxSizeMB: 0.195,
  maxWidthOrHeight: 1000,
  useWebWorker: true,
  fileType: 'image/webp',
  initialQuality: 0.75,
};

export const FIREBASE_CONFIG = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
};

export const CLOUDINARY_CONFIG = {
  cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || '',
  uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || '',
};

export const isFirebaseConfigured = () =>
  Boolean(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId && FIREBASE_CONFIG.authDomain);

export const isCloudinaryConfigured = () =>
  Boolean(CLOUDINARY_CONFIG.cloudName && CLOUDINARY_CONFIG.uploadPreset);

export const buildInstagramOrderMessage = (product) =>
  `Hi ${BRAND_NAME}! I'd like to order Product Code: ${product.code} (${product.name}) — ${CURRENCY_SYMBOL}${Number(product.price).toLocaleString('en-IN')}.`;

export const buildStlOrderMessage = ({ fileName, dims, material, notes } = {}) => {
  const lines = [`Hi ${BRAND_NAME}! I'd like a 3D print quote for my .STL model.`];
  if (fileName) lines.push(`File: ${fileName}`);
  if (dims) lines.push(`Dimensions: ${dims.x.toFixed(1)} × ${dims.y.toFixed(1)} × ${dims.z.toFixed(1)} mm`);
  if (material) lines.push(`Preferred Material: ${material}`);
  if (notes?.trim()) lines.push(`Notes: ${notes.trim()}`);
  return lines.join('\n');
};

export const buildCustomOrderMessage = () =>
  `Hi ${BRAND_NAME}! I'd love to inquire about your 3D prints or discuss a custom 3D printing order.`;

export const SAMPLE_PRODUCTS = [
  {
    id: 'prod-img-001',
    code: 'IMG-001',
    featured: true,
    name: 'Voronoi Topographic Wall Relief',
    category: 'Wall Art',
    price: 2499,
    dimensions: '300 × 300 × 28 mm',
    material: 'Bambu Matte Ivory White / Charcoal PLA+ (0.16mm layers)',
    description:
      'Architectural cellular Voronoi lattice layered over sculpted elevation contours. Engineered to catch raking daylight and cast crisp geometric shadows with concealed rear keyhole mounts.',
    images: [
      { url: '/images/img-001-white.webp', label: 'Porcelain White' },
      { url: '/images/img-001.webp', label: 'Obsidian Matte' },
    ],
    imageUrl: '/images/img-001-white.webp',
    createdAt: '2026-01-12T10:00:00Z',
  },
  {
    id: 'prod-img-002',
    code: 'IMG-002',
    featured: true,
    name: 'Aegis-09 Mecha Knight Figurine',
    category: 'Miniatures',
    price: 1850,
    dimensions: '115 × 78 × 145 mm (1:18 Scale)',
    material: '8K Photopolymer Pearl White / Titanium Resin (0.03mm layers)',
    description:
      'High-resolution SLA collector miniature featuring crisp armor paneling, articulated thruster geometry, broadsword, and sculpted display plinth. Cured and primed ready for display or painting.',
    images: [
      { url: '/images/img-002-white.webp', label: 'Pearl White' },
      { url: '/images/img-002.webp', label: 'Graphite Primer' },
    ],
    imageUrl: '/images/img-002-white.webp',
    createdAt: '2026-01-18T10:00:00Z',
  },
  {
    id: 'prod-img-003',
    code: 'IMG-003',
    featured: true,
    name: 'Fluted Architectural Desk Dock',
    category: 'Desk Accessories',
    price: 1299,
    dimensions: '210 × 125 × 110 mm',
    material: 'Ceramic White PLA+ with Oak Trim / Obsidian Copper Edition',
    description:
      'Multi-tier architectural desk caddy with vertical ribbed siding, angled smartphone charging stand with hidden cable channel, and dual compartments for everyday carry essentials.',
    images: [
      { url: '/images/img-003-white.webp', label: 'Ceramic & Oak' },
      { url: '/images/img-003.webp', label: 'Obsidian & Copper' },
    ],
    imageUrl: '/images/img-003-white.webp',
    createdAt: '2026-01-24T10:00:00Z',
  },
  {
    id: 'prod-img-004',
    code: 'IMG-004',
    featured: false,
    name: 'Parametric Wave Wall Sculpture',
    category: 'Wall Art',
    price: 3199,
    dimensions: '420 × 340 × 36 mm',
    material: 'Bone-White Matte PLA / Carbon-Filled Graphite PLA',
    description:
      'Algorithmically generated undulating wave relief printed with subtle micro-stepped contour lines. Lightweight yet rigid, tailored for sunlit studios and architectural feature walls.',
    images: [
      { url: '/images/img-004-white.webp', label: 'Bone White' },
      { url: '/images/img-004.webp', label: 'Graphite Matte' },
    ],
    imageUrl: '/images/img-004-white.webp',
    createdAt: '2026-02-02T10:00:00Z',
  },
  {
    id: 'prod-img-005',
    code: 'IMG-005',
    featured: false,
    name: 'Hex-Core Modular Desk Tray Set',
    category: 'Desk Accessories',
    price: 1599,
    dimensions: '310 × 140 × 24 mm (Tray + Wrist Rest)',
    material: 'Matte White & Ash Grey PLA / CF-PETG Carbon Black',
    description:
      'Interlocking hexagonal honeycomb desk organizer paired with a matching ergonomic 65%/75% mechanical keyboard wrist rest. Built with reinforced perimeter walls and silicone feet.',
    images: [
      { url: '/images/img-005-white.webp', label: 'Matte White & Ash' },
      { url: '/images/img-005.webp', label: 'Carbon Black' },
    ],
    imageUrl: '/images/img-005-white.webp',
    createdAt: '2026-02-10T10:00:00Z',
  },
  {
    id: 'prod-img-006',
    code: 'IMG-006',
    featured: true,
    name: 'Helix Lattice Ambient Table Lamp',
    category: 'Custom',
    price: 2899,
    dimensions: '130 × 130 × 265 mm',
    material: 'Translucent Ivory Filament / Dark Bronze Lattice (Warm LED)',
    description:
      'Bespoke twin-helix sculptural table lamp combining solid structural ribs with perforated Voronoi light channels. Includes a warm 2700K USB-powered LED base.',
    images: [
      { url: '/images/img-006-white.webp', label: 'Ivory Translucent' },
      { url: '/images/img-006.webp', label: 'Bronze Lattice' },
    ],
    imageUrl: '/images/img-006-white.webp',
    createdAt: '2026-02-16T10:00:00Z',
  },
];
