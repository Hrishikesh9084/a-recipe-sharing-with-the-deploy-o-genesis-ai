"use client";

import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating?: number;
  totalRatings?: number;
  interactive?: boolean;
  onRate?: (rating: number) => void;
}

export default function StarRating({ rating = 0, totalRatings, interactive = false, onRate }: StarRatingProps) {
  const [hoverRating, setHoverRating] = useState(0);

  const handleRate = (rateValue: number) => {
    if (interactive && onRate) {
      onRate(rateValue);
    }
  };

  if (!interactive) {
    return (
      <div className="flex items-center space-x-2">
        <div className="flex">
          {[...Array(5)].map((_, index) => {
            const starValue = index + 1;
            return (
              <Star
                key={index}
                size={20}
                className={cn(
                  'text-slate-300',
                  rating >= starValue && 'text-yellow-400'
                )}
                fill={rating >= starValue ? 'currentColor' : 'none'}
              />
            );
          })}
        </div>
        {typeof totalRatings !== 'undefined' && (
          <span className="text-slate-500 text-sm">({totalRatings} ratings)</span>
        )}
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center space-x-1">
      {[...Array(5)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <button
            key={index}
            type="button"
            onClick={() => handleRate(ratingValue)}
            onMouseEnter={() => setHoverRating(ratingValue)}
            onMouseLeave={() => setHoverRating(0)}
            className="focus:outline-none"
          >
            <Star
              size={32}
              className={cn(
                'transition-colors',
                ratingValue <= (hoverRating || rating) ? 'text-yellow-400' : 'text-slate-300'
              )}
              fill="currentColor"
            />
          </button>
        );
      })}
    </div>
  );
}
