import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';

export default function ThemeStudioModal({ isOpen, onClose }) {
  const { slots, activeSlot, current, setCurrent, selectSlot, saveCurrentToSlot, resetThemes } = useTheme();
  const { addToast } = useToast();
  if (!isOpen) return null;

  const updateColor = (key, raw) => {
    let val = raw.trim().toUpperCase();
    if (val && !val.startsWith('#')) val = '#' + val;
    if (/^#[0-9A-F]{6}$/.test(val)) setCurrent((prev) => ({ ...prev, [key]: val }));
  };

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-lg rounded-3xl p-6 sm:p-7 relative shadow-2xl" style={{ background: 'var(--c-surface)', color: 'var(--c-on-surface)' }}>
        <button type="button" onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-xl font-bold" style={{ background: 'var(--c-primary)', color: 'var(--c-on-primary)' }}>×</button>
        <h2 className="text-lg font-bold mb-1">3-Color Theme Studio</h2>
        <p className="text-xs opacity-70 mb-5">Click any of the 3 theme buttons or enter your own hex codes below.</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-6">
          {slots.map((slot, idx) => (
            <button
              key={slot.id}
              type="button"
              onClick={() => selectSlot(idx)}
              className="p-3 rounded-2xl border text-left"
              style={{ borderColor: activeSlot === idx ? 'var(--c-accent)' : 'rgba(0,0,0,0.15)' }}
            >
              <div className="flex gap-1.5 mb-2">
                <span className="w-4 h-4 rounded-md border border-black/15" style={{ background: slot.primary }} />
                <span className="w-4 h-4 rounded-md border border-black/15" style={{ background: slot.surface }} />
                <span className="w-4 h-4 rounded-md border border-black/15" style={{ background: slot.accent }} />
              </div>
              <p className="text-xs font-bold truncate">{slot.name}</p>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-black/10">
          {['primary', 'surface', 'accent'].map((k, i) => (
            <div key={k}>
              <label className="block text-[11px] font-bold uppercase opacity-70 mb-1.5">{i + 1}. {k}</label>
              <div className="flex items-center gap-2 p-1.5 rounded-xl border border-black/15">
                <input type="color" value={current[k]} onChange={(e) => updateColor(k, e.target.value)} className="w-8 h-8 rounded-lg cursor-pointer bg-transparent" />
                <input type="text" defaultValue={current[k]} key={current[k]} maxLength={7} onBlur={(e) => updateColor(k, e.target.value)} className="w-full bg-transparent text-xs font-bold uppercase focus:outline-none" />
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between pt-5">
          <button type="button" onClick={() => { saveCurrentToSlot(); addToast('Saved to active theme button', 'success'); }} className="px-4 py-2 rounded-xl text-xs font-semibold" style={{ background: 'var(--c-accent)', color: 'var(--c-on-accent)' }}>Save to Active Button</button>
          <button type="button" onClick={() => { resetThemes(); addToast('Reset defaults', 'success'); }} className="px-3.5 py-2 rounded-xl border border-black/15 text-xs font-semibold">Reset Defaults</button>
        </div>
      </div>
    </div>
  );
}
