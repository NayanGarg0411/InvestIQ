"use client";

import { getSentimentBgColor, cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface Props {
  sentiment: "Positive" | "Neutral" | "Negative" | "positive" | "neutral" | "negative" | string;
  score?: number;
}

export default function SentimentBadge({ sentiment, score }: Props) {
  const norm = sentiment.toLowerCase();
  const Icon = norm === "positive" ? TrendingUp : norm === "negative" ? TrendingDown : Minus;
  const label = norm.charAt(0).toUpperCase() + norm.slice(1);

  return (
    <div className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium",
      getSentimentBgColor(norm)
    )}>
      <Icon className="w-3 h-3" />
      <span>{label}</span>
      {typeof score === "number" && (
        <span className="opacity-75">
          ({score >= 0 ? "+" : ""}{score.toFixed(2)})
        </span>
      )}
    </div>
  );
}
