import React, { useState } from 'react';
import { EyeIcon, EyeOffIcon, InfoIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../contexts/AuthContext';
import { isEmail, isPhone } from '../../utils/validation';

type Mode = 'login' | 'register';

export function AuthForms() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<Mode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!isEmail(email)) errs.email = 'Email tidak valid.';
    if (mode === 'register') {
      if (name.trim().length < 3) errs.name = 'Nama minimal 3 karakter.';
      if (!isPhone(phone)) errs.phone = 'Nomor WhatsApp tidak valid.';
      if (password.length < 8) errs.password = 'Kata sandi minimal 8 karakter.';
      if (confirm !== password) errs.confirm = 'Konfirmasi kata sandi tidak sama.';
    } else if (!password) errs.password = 'Masukkan kata sandi.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    const res = mode === 'login' ? await login(email, password) : await register({ name, email, phone, password });
    setLoading(false);
    if (res.ok) toast.success(res.message);else
    setErrors({ form: res.message });
  };

  const field = (id: string, label: string, value: string, set: (v: string) => void, type = 'text', autoComplete?: string) =>
  <div>
      <label htmlFor={`auth-${id}`} className="text-sm font-medium">{label}</label>
      <input id={`auth-${id}`} type={type} value={value} autoComplete={autoComplete} onChange={(e) => set(e.target.value)} className="input-field mt-1" aria-invalid={!!errors[id]} />
      {errors[id] && <p className="mt-1 text-xs text-terracotta">{errors[id]}</p>}
    </div>;


  return (
    <div className="mx-auto max-w-md">
      <div className="grid grid-cols-2 rounded-full bg-white p-1" role="tablist">
        {(['login', 'register'] as Mode[]).map((m) =>
        <button
          key={m}
          type="button"
          role="tab"
          aria-selected={mode === m}
          onClick={() => {
            setMode(m);
            setErrors({});
          }}
          className={`rounded-full py-2.5 text-sm font-semibold ${mode === m ? 'bg-terracotta text-white' : 'text-cocoa'}`}
          style={{ transition: 'background-color 150ms ease-out, color 150ms ease-out' }}>
          
            {m === 'login' ? 'Masuk' : 'Daftar'}
          </button>
        )}
      </div>

      <form onSubmit={submit} noValidate className="mt-6 space-y-4 rounded-3xl bg-white p-6 sm:p-8">
        <h2 className="font-display text-3xl font-bold text-cocoa">{mode === 'login' ? 'Selamat datang kembali' : 'Buat akun Elora'}</h2>
        {mode === 'register' && field('name', 'Nama lengkap', name, setName, 'text', 'name')}
        {field('email', 'Email', email, setEmail, 'email', 'email')}
        {mode === 'register' && field('phone', 'Nomor WhatsApp', phone, setPhone, 'tel', 'tel')}
        <div>
          <label htmlFor="auth-password" className="text-sm font-medium">Kata sandi</label>
          <div className="relative mt-1">
            <input
              id="auth-password"
              type={show ? 'text' : 'password'}
              value={password}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field pr-11" />
            
            <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted" aria-label={show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}>
              {show ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && <p className="mt-1 text-xs text-terracotta">{errors.password}</p>}
        </div>
        {mode === 'register' && field('confirm', 'Konfirmasi kata sandi', confirm, setConfirm, show ? 'text' : 'password', 'new-password')}
        {errors.form && <p className="rounded-xl bg-coral-soft px-3 py-2 text-sm text-terracotta">{errors.form}</p>}
        <button type="submit" disabled={loading} className="btn-primary w-full py-3.5">
          {loading ? 'Memproses…' : mode === 'login' ? 'Masuk' : 'Daftar'}
        </button>
      </form>

      <p className="mt-4 flex gap-2 rounded-2xl bg-cream-deep/60 px-4 py-3 text-xs leading-relaxed text-cocoa/80">
        <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
        Mode demo tanpa server: akun hanya tersimpan di browser ini. Kata sandi disimpan sebagai hash SHA-256 + salt, bukan teks biasa. Versi produksi memerlukan backend & database.
      </p>
    </div>);

}