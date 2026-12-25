'use client';
import { useState } from 'react';
import { ArrowRight, Loader2, Lock, Mail } from 'lucide-react';

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ email: '', password: '' });

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Could not sign in');
      // Full reload so the server sees the new session cookie.
      const next = new URLSearchParams(window.location.search).get('next');
      window.location.href = next && next.startsWith('/') && !next.startsWith('//') ? next : '/admin';
    } catch (err) {
      setError(err.message || 'Could not sign in');
      setLoading(false);
    }
  };

  const input =
    'w-full rounded-xl border border-ink-100 bg-white py-3 pl-11 pr-4 text-sm text-ink-900 outline-none transition placeholder:text-ink-300 focus:border-primary focus:ring-2 focus:ring-primary/20';

  return (
    <div className="admin-root flex min-h-screen items-center justify-center bg-[#f6f5f9] px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-ink-100 bg-white p-8 shadow-soft">
        <div className="mb-6 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-[15px] font-black text-ink-900">S</div>
          <div className="leading-none">
            <span className="text-[16px] font-black tracking-tight text-ink-900">StudyDex</span>
            <span className="ml-1.5 rounded-md bg-primary/15 px-1.5 py-0.5 align-middle text-[10px] font-bold text-primary-700">ADMIN</span>
          </div>
        </div>

        <h1 className="mb-1 text-2xl font-black tracking-tight text-ink-900">Sign in</h1>
        <p className="mb-6 text-sm text-ink-500">Admin access for the StudyDex team.</p>

        {error && (
          <p role="alert" className="mb-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-[13px] text-red-700">
            {error}
          </p>
        )}

        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="login-email" className="block text-[12px] font-bold uppercase tracking-wide text-ink-500">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300" />
              <input id="login-email" name="email" type="email" required autoComplete="username" value={form.email} onChange={change} className={input} />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="login-password" className="block text-[12px] font-bold uppercase tracking-wide text-ink-500">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300" />
              <input id="login-password" name="password" type="password" required autoComplete="current-password" value={form.password} onChange={change} className={input} />
            </div>
          </div>

          <button
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-extrabold text-ink-900 transition-colors hover:bg-primary-500 disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Sign in <ArrowRight className="h-4 w-4" /></>}
          </button>
        </form>
      </div>
    </div>
  );
}
