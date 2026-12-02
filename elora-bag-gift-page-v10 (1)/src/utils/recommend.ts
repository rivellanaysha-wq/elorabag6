import type { BagSize, Product } from '../types/product';
import { formatDimensions } from './format';

export type HeightOption = 'u150' | '150-159' | '160-169' | '170+';
export type BodyOption = 'petite' | 'medium' | 'curvy' | 'lainnya';
export type ModelOption = 'tali-pendek' | 'tali-panjang' | 'minimalis' | 'statement';

export interface MatchInput {
  height: HeightOption;
  body: BodyOption;
  size: BagSize;
  model: ModelOption;
}

export interface MatchResult {
  product: Product;
  score: number;
  reasons: string[];
}

const sizeOrder: BagSize[] = ['kecil', 'sedang', 'besar'];

export function recommend(list: Product[], input: MatchInput, limit = 4): MatchResult[] {
  return list.
  map((p) => {
    let score = 0;
    const reasons: string[] = [];

    const diff = Math.abs(sizeOrder.indexOf(p.size) - sizeOrder.indexOf(input.size));
    if (diff === 0) {
      score += 3;
      reasons.push(`Ukuran ${p.size} sesuai pilihanmu (${formatDimensions(p)})`);
    } else if (diff === 1) score += 1;

    if (input.model === 'tali-pendek' && p.strapDrop <= 30) {
      score += 2;
      reasons.push(`Tali pendek — ${p.strapLength.toLowerCase()}`);
    }
    if (input.model === 'tali-panjang' && p.strapDrop >= 50) {
      score += 2;
      reasons.push(`Tali panjang — ${p.strapLength.toLowerCase()}`);
    }
    if ((input.model === 'minimalis' || input.model === 'statement') && p.style === input.model) {
      score += 2;
      reasons.push(input.model === 'minimalis' ? 'Desain minimalis yang mudah dipadukan' : 'Desain statement yang mencuri perhatian');
    }

    if (input.height === 'u150' || input.height === '150-159') {
      if (p.strapType === 'adjustable') {
        score += 1.5;
        reasons.push('Tali bisa diatur agar posisi tas pas di pinggang');
      } else if (p.size !== 'besar') score += 1;
    } else {
      if (p.strapDrop >= 22 || p.strapType === 'adjustable') score += 1;
      if (p.size !== 'kecil' && input.height === '170+') {
        score += 0.5;
        reasons.push('Proporsi bodi tas terlihat seimbang saat dibawa');
      }
    }

    if (input.body === 'petite' && p.dimensions.width <= 28) {
      score += 1;
      reasons.push('Lebar tas proporsional, tidak terasa “tenggelam”');
    }
    if (input.body === 'curvy' && p.dimensions.width >= 24 && p.dimensions.width <= 35) {
      score += 1;
      reasons.push('Bentuk berstruktur dengan lebar seimbang');
    }

    return { product: p, score, reasons: reasons.slice(0, 3) };
  }).
  sort((a, b) => b.score - a.score || b.product.rating - a.product.rating).
  slice(0, limit);
}