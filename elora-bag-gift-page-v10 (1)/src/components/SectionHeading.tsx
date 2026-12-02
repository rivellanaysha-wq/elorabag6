import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';

interface SectionHeadingProps {
  title: string;
  description?: string;
  linkTo?: string;
  linkLabel?: string;
  light?: boolean;
}

export function SectionHeading({ title, description, linkTo, linkLabel = 'Lihat semua', light = false }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <h2 className={`font-display text-4xl font-bold leading-tight sm:text-5xl ${light ? 'text-cream' : 'text-terracotta'}`}>{title}</h2>
        {description && <p className={`mt-3 text-base ${light ? 'text-cream/80' : 'text-cocoa/75'}`}>{description}</p>}
      </div>
      {linkTo &&
      <Link
        to={linkTo}
        className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold ${
        light ? 'text-cream hover:text-white' : 'text-terracotta hover:text-terracotta-dark'}`
        }>
        
          {linkLabel} <ArrowRightIcon className="h-4 w-4" />
        </Link>
      }
    </div>);

}