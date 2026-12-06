import { DEMO_ADMIN_PASSWORD, STORAGE_KEYS } from '../config';

export function subscribeAuth(callback) {
  try {
    const active = sessionStorage.getItem(STORAGE_KEYS.DEMO_AUTH) === 'true';
    callback(active ? { email: 'admin@imaginity.local', mode: 'demo' } : null);
  } catch {
    callback(null);
  }
  return () => {};
}

export async function loginAdmin({ password }) {
  if (password !== DEMO_ADMIN_PASSWORD) {
    throw new Error('Invalid admin password. Check VITE_DEMO_ADMIN_PASSWORD in src/config.js.');
  }
  try {
    sessionStorage.setItem(STORAGE_KEYS.DEMO_AUTH, 'true');
  } catch {}
  return { email: 'admin@imaginity.local', mode: 'demo' };
}

export async function logoutAdmin() {
  try {
    sessionStorage.removeItem(STORAGE_KEYS.DEMO_AUTH);
  } catch {}
}
