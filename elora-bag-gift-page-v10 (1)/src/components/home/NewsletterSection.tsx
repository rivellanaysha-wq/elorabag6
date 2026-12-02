import React, { useState } from 'react';
import { toast } from 'sonner';
import { MailIcon } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribers, setSubscribers] = useLocalStorage<string[]>('elora-newsletter', []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError('Masukkan alamat email yang valid.');
      return;
    }
    setError('');
    if (subscribers.includes(value)) {
      toast('Email ini sudah terdaftar. Terima kasih!');
    } else {
      setSubscribers([...subscribers, value]);
      toast.success('Terima kasih! Kamu akan jadi yang pertama tahu koleksi baru Elora.');
    }
    setEmail('');
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <div className="grid gap-8 rounded-[2rem] bg-coral-soft px-6 py-10 sm:px-10 lg:grid-cols-2 lg:items-center lg:px-14 lg:py-14">
        <div>
          <h2 className="font-display text-4xl font-bold text-terracotta sm:text-5xl">Be the First to Know!</h2>
          <p className="mt-3 text-base text-cocoa/80">
            Dapatkan kabar koleksi baru dan promo Elora Bag langsung di email-mu. Temukan Favoritmu, Kembali untuk Cerita Berikutnya.
          </p>
        </div>
        <form onSubmit={submit} noValidate>
          <label htmlFor="newsletter-email" className="text-sm font-semibold text-cocoa">
            Alamat email
          </label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <MailIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="input-field pl-11"
                aria-invalid={!!error}
                aria-describedby={error ? 'newsletter-error' : undefined} />
              
            </div>
            <button type="submit" className="btn-primary">
              Berlangganan
            </button>
          </div>
          {error &&
          <p id="newsletter-error" className="mt-2 text-sm text-terracotta">
              {error}
            </p>
          }
          <p className="mt-2 text-xs text-muted">Mode demo: email disimpan di perangkat ini saja. Bisa berhenti kapan saja.</p>
        </form>
      </div>
    </section>);

}