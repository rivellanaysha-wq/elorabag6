import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const isDark = variant === 'dark';
  return (
    <Link to="/" aria-label="Elora Bag — kembali ke beranda" className={`inline-flex items-center ${className}`}>
      <img
        src={isDark ? '/elora-logo.png' : '/elora-logo-light.png'}
        alt="Elora Bag"
        className={`w-auto object-contain ${isDark ? 'h-14' : 'h-28'}`}
        draggable={false} />
      
    </Link>);

}
