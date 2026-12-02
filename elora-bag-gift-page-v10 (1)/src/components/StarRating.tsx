import React from 'react';
import { StarIcon } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  size?: number;
  showValue?: boolean;
  count?: number;
}

export function StarRating({ rating, size = 14, showValue = false, count }: StarRatingProps) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={`Rating ${rating} dari 5`}>
      <span className="flex">
        {[1, 2, 3, 4, 5].map((i) =>
        <StarIcon
          key={i}
          style={{ width: size, height: size }}
          className={i <= Math.round(rating) ? 'fill-[#E9A23B] text-[#E9A23B]' : 'fill-cocoa/10 text-cocoa/10'} />

        )}
      </span>
      {showValue && <span className="text-xs font-semibold text-cocoa">{rating.toFixed(1)}</span>}
      {count !== undefined && <span className="text-xs text-muted">({count})</span>}
    </span>);

}