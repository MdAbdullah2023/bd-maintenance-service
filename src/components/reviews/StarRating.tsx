"use client";

import React, { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  interactive?: boolean;
  onRatingChange?: (newRating: number) => void;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

const RATING_LABELS: { [key: number]: string } = {
  1: "ভালো লাগেনি (1/5)",
  2: "উন্নতি প্রয়োজন (2/5)",
  3: "মোটামুটি ভালো (3/5)",
  4: "খুব ভালো সেবা (4/5)",
  5: "অসাধারণ ও বিশ্বস্ত সেবা! (5/5)",
};

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxRating = 5,
  interactive = false,
  onRatingChange,
  size = "md",
  showLabel = false,
}) => {
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  const starSizes = {
    sm: "w-3.5 h-3.5",
    md: "w-5 h-5",
    lg: "w-7 h-7 sm:w-8 sm:h-8",
  };

  const activeRating = hoverRating !== null ? hoverRating : rating;

  return (
    <div className="inline-flex flex-col gap-1 font-bengali">
      <div className="flex items-center gap-1">
        {Array.from({ length: maxRating }).map((_, index) => {
          const starNumber = index + 1;
          const isFilled = starNumber <= activeRating;

          return (
            <button
              key={index}
              type="button"
              disabled={!interactive}
              onClick={() => interactive && onRatingChange && onRatingChange(starNumber)}
              onMouseEnter={() => interactive && setHoverRating(starNumber)}
              onMouseLeave={() => interactive && setHoverRating(null)}
              className={cn(
                "transition-all duration-150 p-0.5 rounded focus:outline-none",
                interactive
                  ? "cursor-pointer hover:scale-125 active:scale-95"
                  : "cursor-default"
              )}
              aria-label={`${starNumber} স্টার`}
            >
              <Star
                className={cn(
                  starSizes[size],
                  isFilled
                    ? "fill-amber-400 text-amber-400 drop-shadow-xs"
                    : "fill-slate-100 text-slate-300"
                )}
              />
            </button>
          );
        })}
      </div>

      {showLabel && activeRating > 0 && (
        <span className="text-xs font-bold text-amber-900 mt-1">
          {RATING_LABELS[activeRating] || ""}
        </span>
      )}
    </div>
  );
};
