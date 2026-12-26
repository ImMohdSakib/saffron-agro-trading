import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { isAuthed, login, DEMO_USER, DEMO_PASS } from '../auth';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  if (isAuthed()) return <Navigate to="/webadmin/dashboard" replace />;

  function onSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    if (login(fd.get('user'), fd.get('pass'))) {
      navigate('/webadmin/dashboard');
    } else {
      setError('Invalid username or password');
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-[#0a1210] px-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm rounded-2xl border border-white/15 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
        <h1 className="font-display text-2xl text-gold">Admin login</h1>
        <p className="mt-1 text-sm text-white/50">Saffron Agro Trading Co</p>
        <label className="mt-6 block text-sm">
          Username
          <input name="user" required autoComplete="username" defaultValue={DEMO_USER} />
        </label>
        <label className="mt-4 block text-sm">
          Password
          <input name="pass" type="password" required autoComplete="current-password" defaultValue={DEMO_PASS} />
        </label>
        {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
        <button type="submit" className="btn-gold mt-6 w-full">Sign in</button>
        <p className="mt-4 text-center text-xs text-white/40">
          Demo: {DEMO_USER} / {DEMO_PASS}
        </p>
      </form>
    </div>
  );
}
