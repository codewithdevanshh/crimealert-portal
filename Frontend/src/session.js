import axios from 'axios';
import { toast } from 'react-toastify';

function clearSession() {
  for (const key of ['citizen_token', 'law_token', 'UUID', 'portalRole']) localStorage.removeItem(key);
}

export function startSession(role, id) {
  clearSession();
  localStorage.setItem('portalRole', role);
  if (id) localStorage.setItem('UUID', id);
}

export async function signOut() {
  const officer = localStorage.getItem('portalRole') === 'officer';
  try {
    await axios.post('/api/logout', {}, { withCredentials: true });
    clearSession();
    window.location.replace(officer ? '/lawEnforcementLogin' : '/citizenLogin');
  } catch {
    toast.error('Sign-out failed. Check your connection and retry.');
  }
}

axios.interceptors.response.use(result => result, error => {
  const path = error.config?.url || '';
  if (error.response?.status === 401 && path.startsWith('/api/') && !path.endsWith('/login')) {
    const officer = localStorage.getItem('portalRole') === 'officer';
    clearSession();
    window.location.replace(officer ? '/lawEnforcementLogin' : '/citizenLogin');
  }
  return Promise.reject(error);
});
