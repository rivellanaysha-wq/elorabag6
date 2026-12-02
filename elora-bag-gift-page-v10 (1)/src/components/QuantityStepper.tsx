import React from 'react';
import { MinusIcon, PlusIcon } from 'lucide-react';

interface QuantityStepperProps {
  value: number;
  onChange: (v: number) => void;
  max?: number;
  size?: 'sm' | 'md';
}

export function QuantityStepper({ value, onChange, max, size = 'sm' }: QuantityStepperProps) {
  const h = size === 'sm' ? 'h-8 w-8' : 'h-11 w-11';
  return (
    <div className="inline-flex items-center rounded-full border border-cocoa/15 bg-white">
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        className={`${h} flex items-center justify-center rounded-full text-cocoa hover:text-terracotta disabled:opacity-30`}
        aria-label="Kurangi jumlah">
        
        <MinusIcon className="h-3.5 w-3.5" />
      </button>
      <span className="min-w-[2rem] text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={max !== undefined && value >= max}
        className={`${h} flex items-center justify-center rounded-full text-cocoa hover:text-terracotta disabled:opacity-30`}
        aria-label="Tambah jumlah">
        
        <PlusIcon className="h-3.5 w-3.5" />
      </button>
    </div>);

}