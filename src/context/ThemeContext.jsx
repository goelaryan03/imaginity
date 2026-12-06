import React, { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'imaginity_3color_themes_v1';

export const DEFAULT_THEMES = [
  { id: 0, name: 'Royal Blueprint', primary: '#1338A8', surface: '#FFFFFF', accent: '#FF4331' },
  { id: 1, name: 'Bambu Ceramic', primary: '#F5F4EF', surface: '#FFFFFF', accent: '#FF4D1C' },
  { id: 2, name: 'Obsidian Forge', primary: '#111318', surface: '#FFFFFF', accent: '#00C278' },
];

const isHex = (h) => /^#[0-9A-Fa-f]{6}$/.test(String(h || '').trim());
const toRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const toHex = (r, g, b) =>
  '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('').toUpperCase();
const shade = (hex, amt) => {
  const [r, g, b] = toRgb(hex);
  return amt < 0
    ? toHex(r * (1 + amt), g * (1 + amt), b * (1 + amt))
    : toHex(r + (255 - r) * amt, g + (255 - g) * amt, b + (255 - b) * amt);
};
const lum = (hex) => {
  const [r, g, b] = toRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [slots, setSlots] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (Array.isArray(saved?.slots) && saved.slots.length === 3) return saved.slots;
    } catch {}
    return DEFAULT_THEMES;
  });

  const [activeSlot, setActiveSlot] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (typeof saved?.activeSlot === 'number') return saved.activeSlot;
    } catch {}
    return 0;
  });

  const [current, setCurrent] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved?.current && isHex(saved.current.primary)) return saved.current;
    } catch {}
    return { primary: '#1338A8', surface: '#FFFFFF', accent: '#FF4331' };
  });

  useEffect(() => {
    const { primary, surface, accent } = current;
    if (!isHex(primary) || !isHex(surface) || !isHex(accent)) return;
    const root = document.documentElement.style;
    const pLum = lum(primary), sLum = lum(surface), aLum = lum(accent);
    const pDeep = pLum > 0.6 ? shade(primary, -0.07) : shade(primary, -0.24);
    root.setProperty('--c-primary', primary);
    root.setProperty('--c-primary-deep', pDeep);
    root.setProperty('--c-primary-light', pLum > 0.6 ? shade(primary, -0.14) : shade(primary, 0.16));
    root.setProperty('--c-surface', surface);
    const [ar, ag, ab] = toRgb(accent);
    root.setProperty('--c-accent', accent);
    root.setProperty('--c-accent-glow', `rgba(${ar},${ag},${ab},0.42)`);
    root.setProperty('--c-accent-soft', `rgba(${ar},${ag},${ab},0.14)`);
    root.setProperty('--c-accent-edge', `rgba(${ar},${ag},${ab},0.62)`);
    root.setProperty('--c-surface-border', sLum > 0.45 ? 'rgba(20,20,19,0.14)' : 'rgba(255,255,255,0.18)');
    root.setProperty('--c-surface-subtle', sLum > 0.45 ? 'rgba(20,20,19,0.05)' : 'rgba(255,255,255,0.08)');
    root.setProperty('--c-on-primary', pLum > 0.45 ? '#141413' : '#FFFFFF');
    root.setProperty('--c-on-primary-muted', pLum > 0.45 ? 'rgba(20,20,19,0.7)' : 'rgba(255,255,255,0.78)');
    root.setProperty('--c-on-surface', sLum > 0.45 ? (pLum < 0.35 ? pDeep : '#141413') : '#FFFFFF');
    root.setProperty('--c-on-surface-muted', sLum > 0.45 ? 'rgba(20,20,19,0.68)' : 'rgba(255,255,255,0.74)');
    root.setProperty('--c-on-accent', aLum > 0.52 ? '#141413' : '#FFFFFF');
    root.setProperty('--c-grid', pLum > 0.45 ? 'rgba(20,20,19,0.06)' : 'rgba(255,255,255,0.085)');
    root.setProperty('--c-border', pLum > 0.45 ? 'rgba(20,20,19,0.14)' : 'rgba(255,255,255,0.2)');
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ slots, activeSlot, current })); } catch {}
  }, [current, slots, activeSlot]);

  const selectSlot = (idx) => {
    setActiveSlot(idx);
    const s = slots[idx];
    setCurrent({ primary: s.primary, surface: s.surface, accent: s.accent });
  };

  const saveCurrentToSlot = () => {
    setSlots((prev) => prev.map((s, i) => (i === activeSlot ? { ...s, ...current } : s)));
  };

  const resetThemes = () => {
    setSlots(DEFAULT_THEMES);
    setActiveSlot(0);
    setCurrent({ primary: DEFAULT_THEMES[0].primary, surface: DEFAULT_THEMES[0].surface, accent: DEFAULT_THEMES[0].accent });
  };

  return (
    <ThemeContext.Provider value={{ slots, activeSlot, current, setCurrent, selectSlot, saveCurrentToSlot, resetThemes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
