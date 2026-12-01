"use client";

import { NewsArticle } from "@/types";
import { timeAgo, getSentimentBgColor, cn } from "@/lib/utils";
import SentimentBadge from "./SentimentBadge";
import { ExternalLink, Newspaper } from "lucide-react";

interface Props {
  article: NewsArticle;
}

export default function NewsCard({ article }: Props) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full group cursor-pointer">
      <div className="flex justify-between items-start mb-3 gap-2">
        <div className="flex flex-wrap gap-2">
          {article.relatedTickers.map(ticker => (
            <span key={ticker} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded">
              {ticker}
            </span>
          ))}
          <span className="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 text-xs font-medium rounded">
            {article.category}
          </span>
        </div>
        <SentimentBadge sentiment={article.sentiment} score={article.sentimentScore} />
      </div>
      
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
        {article.headline}
      </h3>
      
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-3 flex-grow">
        {article.summary}
      </p>
      
      <div className="flex justify-between items-center mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Newspaper className="w-3.5 h-3.5" />
          <span className="font-medium text-slate-700 dark:text-slate-300">{article.source}</span>
          <span>•</span>
          <span>{timeAgo(article.publishedAt)}</span>
        </div>
        <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 transition-colors" />
      </div>
    </div>
  );
}
