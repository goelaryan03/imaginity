import React, { useState } from 'react';
import { DEMO_ADMIN_PASSWORD } from '../config';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function AdminLoginModal({ isOpen, onClose, onSuccess }) {
  const { login } = useAuth();
  const { addToast } = useToast();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login({ password });
      addToast('Signed in to Imaginity Admin', 'success');
      setPassword('');
      onSuccess();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
      <div onClick={(e) => e.stopPropagation()} className="studio-card w-full max-w-md rounded-3xl p-6 sm:p-8 relative">
        <button type="button" onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-xl th-surface-subtle th-text-on-surface font-bold">×</button>
        <h2 className="text-lg font-bold th-text-on-surface mb-2">Imaginity Studio Admin</h2>
        <p className="text-xs th-text-on-surface-muted mb-4">Demo password: <strong className="th-text-on-surface">{DEMO_ADMIN_PASSWORD}</strong></p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter admin password" className="w-full px-4 py-2.5 rounded-xl th-input text-sm" />
          {error && <p className="text-xs th-text-accent">{error}</p>}
          <button type="submit" className="sheen-btn w-full py-3 rounded-xl th-bg-accent th-text-on-accent font-semibold text-sm">Unlock Dashboard</button>
        </form>
      </div>
    </div>
  );
}
