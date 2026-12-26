const KEY = 'saffron_admin_session';

// Demo credentials — change in production / wire to backend later
export const DEMO_USER = 'admin';
export const DEMO_PASS = 'saffron2024';

export function isAuthed() {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

export function login(user, pass) {
  if (user === DEMO_USER && pass === DEMO_PASS) {
    sessionStorage.setItem(KEY, '1');
    return true;
  }
  return false;
}

export function logout() {
  sessionStorage.removeItem(KEY);
}
