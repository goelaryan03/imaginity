import React from 'react';
import { useToast } from '../context/ToastContext';

export default function ToastContainer() {
  const { toasts } = useToast();
  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2 max-w-sm pointer-events-none">
      {toasts.map((t) => (
        <div key={t.id} className="rounded-xl px-4 py-3 shadow-xl border-l-4 border-tomato-500 bg-royal-950 text-white text-xs sm:text-sm">
          {t.message}
        </div>
      ))}
    </div>
  );
}
