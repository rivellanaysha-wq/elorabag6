import React from 'react';
import type { ColorName, ColorVariant } from '../types/product';

interface ColorSwatchesProps {
  colors: ColorVariant[];
  selected: ColorName;
  onSelect: (c: ColorName) => void;
  size?: 'sm' | 'md';
}

export function ColorSwatches({ colors, selected, onSelect, size = 'sm' }: ColorSwatchesProps) {
  const dim = size === 'sm' ? 'h-5 w-5' : 'h-9 w-9';
  return (
    <div className="flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Pilih warna">
      {colors.map((c) => {
        const active = c.name === selected;
        const soldOut = c.stock === 0;
        return (
          <button
            key={c.name}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={`${c.name}${soldOut ? ' (habis)' : ''}`}
            title={`${c.name}${soldOut ? ' — habis' : ''}`}
            onClick={() => onSelect(c.name)}
            className={`relative ${dim} shrink-0 overflow-hidden rounded-full border border-cocoa/15 outline-none ring-offset-2 ring-offset-white focus-visible:ring-2 focus-visible:ring-terracotta ${
            active ? 'ring-2 ring-terracotta' : ''}`
            }
            style={{ backgroundColor: c.hex, transition: 'box-shadow 150ms ease-out' }}>
            
            {soldOut &&
            <span className="absolute left-1/2 top-1/2 h-[140%] w-px -translate-x-1/2 -translate-y-1/2 rotate-45 bg-cocoa/70" />
            }
          </button>);

      })}
    </div>);

}