import React from 'react';
import { CheckIcon } from 'lucide-react';
import { bagCategories, needs, sizes } from '../data/categories';
import { allColors, colorHex } from '../data/colors';
import type { CatalogFilters } from '../utils/catalog';
import { priceRanges } from '../utils/catalog';

interface CategoryFilterProps {
  filters: CatalogFilters;
  onChange: (patch: Partial<CatalogFilters>) => void;
  onReset: () => void;
}

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function Group({ title, children }: {title: string;children: React.ReactNode;}) {
  return (
    <fieldset className="border-b border-cocoa/10 py-5 first:pt-0">
      <legend className="mb-3 text-sm font-semibold text-cocoa">{title}</legend>
      {children}
    </fieldset>);

}

function Check({ checked, onChange, label }: {checked: boolean;onChange: () => void;label: string;}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-1 text-sm text-cocoa/85 hover:text-terracotta">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-4 w-4 rounded accent-terracotta" />
      {label}
    </label>);

}

export function CategoryFilter({ filters, onChange, onReset }: CategoryFilterProps) {
  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold text-cocoa">Filter</h2>
        <button type="button" onClick={onReset} className="text-sm font-medium text-terracotta hover:underline">
          Reset filter
        </button>
      </div>

      <Group title="Kategori">
        {bagCategories.map((c) =>
        <Check
          key={c.id}
          label={c.name}
          checked={filters.categories.includes(c.id)}
          onChange={() => onChange({ categories: toggle(filters.categories, c.id) })} />

        )}
      </Group>

      <Group title="Harga">
        {priceRanges.map((r) =>
        <label key={r.id} className="flex cursor-pointer items-center gap-2.5 py-1 text-sm text-cocoa/85 hover:text-terracotta">
            <input
            type="radio"
            name="price"
            checked={filters.price === r.id}
            onChange={() => onChange({ price: r.id })}
            className="h-4 w-4 accent-terracotta" />
          
            {r.label}
          </label>
        )}
      </Group>

      <Group title="Warna">
        <div className="grid grid-cols-5 gap-2.5">
          {allColors.map((c) => {
            const active = filters.colors.includes(c);
            return (
              <button
                key={c}
                type="button"
                onClick={() => onChange({ colors: toggle(filters.colors, c) })}
                aria-pressed={active}
                aria-label={c}
                title={c}
                className={`relative flex h-8 w-8 items-center justify-center rounded-full border border-cocoa/15 ring-offset-2 ring-offset-cream ${active ? 'ring-2 ring-terracotta' : ''}`}
                style={{ backgroundColor: colorHex[c] }}>
                
                {active &&
                <CheckIcon className={`h-4 w-4 ${['White', 'Cream', 'Blush Pink', 'Grey', 'Sage Green', 'Dusty Pink'].includes(c) ? 'text-cocoa' : 'text-white'}`} />
                }
              </button>);

          })}
        </div>
        {filters.colors.length > 0 && <p className="mt-2 text-xs text-muted">{filters.colors.join(', ')}</p>}
      </Group>

      <Group title="Ukuran">
        <div className="flex flex-wrap gap-2">
          {sizes.map((s) => {
            const active = filters.sizes.includes(s.id);
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ sizes: toggle(filters.sizes, s.id) })}
                className={`rounded-full border px-4 py-1.5 text-sm ${active ? 'border-terracotta bg-terracotta text-white' : 'border-cocoa/15 bg-white text-cocoa hover:border-terracotta'}`}>
                
                {s.name}
              </button>);

          })}
        </div>
      </Group>

      <Group title="Kebutuhan">
        {needs.map((n) =>
        <Check key={n.id} label={n.name} checked={filters.needs.includes(n.id)} onChange={() => onChange({ needs: toggle(filters.needs, n.id) })} />
        )}
      </Group>

      <Group title="Lainnya">
        <Check label="Sedang promo" checked={filters.promoOnly} onChange={() => onChange({ promoOnly: !filters.promoOnly })} />
        <Check label="Terlaris (Best Seller)" checked={filters.bestSellerOnly} onChange={() => onChange({ bestSellerOnly: !filters.bestSellerOnly })} />
        <Check label="Stok tersedia" checked={filters.inStockOnly} onChange={() => onChange({ inStockOnly: !filters.inStockOnly })} />
      </Group>
    </div>);

}