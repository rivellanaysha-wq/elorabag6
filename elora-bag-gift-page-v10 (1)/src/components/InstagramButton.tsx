import React from 'react';
import { toast } from 'sonner';
import { store } from '../data/store';
import { InstagramIcon } from './InstagramIcon';

interface InstagramButtonProps {
  variant?: 'solid' | 'outline' | 'light';
  label?: string;
}

/** Link hanya aktif jika store.instagramUrl sudah diisi dengan akun resmi yang terverifikasi. */
export function InstagramButton({ variant = 'outline' }: InstagramButtonProps) {
  const styles = {
    solid: 'bg-terracotta text-white hover:bg-terracotta-dark',
    outline: 'border border-terracotta text-terracotta hover:bg-terracotta hover:text-white',
    light: 'border border-cream/30 text-cream hover:bg-cream hover:text-cocoa'
  }[variant];
  const cls = `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold ${styles}`;
  const style = { transition: 'background-color 150ms ease-out, color 150ms ease-out' };

  if (store.instagramUrl) {
    return (
      <a href={store.instagramUrl} target="_blank" rel="noopener noreferrer" className={cls} style={style}>
        <InstagramIcon className="h-4 w-4" />
        {store.instagramUsername}
      </a>);

  }
  return (
    <button
      type="button"
      className={cls}
      style={style}
      onClick={() =>
      toast(`Instagram ${store.instagramName} (${store.instagramUsername}) segera hadir`, {
        description: 'Tautan resmi akan diaktifkan setelah akun dipastikan. Sementara, hubungi kami via WhatsApp.'
      })
      }>
      
      <InstagramIcon className="h-4 w-4" />
      {store.instagramUsername}
    </button>);

}