import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number, currency: string = 'INR'): string {
  if (currency === 'INR') {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value: number): string {
  if (value >= 1e12) return `${(value / 1e12).toFixed(2)}T`;
  if (value >= 1e9) return `${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e7) return `${(value / 1e7).toFixed(2)}Cr`;
  if (value >= 1e5) return `${(value / 1e5).toFixed(2)}L`;
  if (value >= 1e3) return `${(value / 1e3).toFixed(1)}K`;
  return value.toFixed(2);
}

export function formatPercent(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

export function formatLargeNumber(value: number): string {
  if (value >= 1e12) return `₹${(value / 1e12).toFixed(2)}T`;
  if (value >= 1e9) return `₹${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e7) return `₹${(value / 1e7).toFixed(2)}Cr`;
  if (value >= 1e5) return `₹${(value / 1e5).toFixed(2)}L`;
  return `₹${value.toLocaleString('en-IN')}`;
}

export function getSignalColor(signal: string): string {
  switch (signal) {
    case 'BUY': return 'text-emerald-500';
    case 'SELL': return 'text-red-500';
    case 'HOLD': return 'text-amber-500';
    case 'WAIT': return 'text-blue-500';
    default: return 'text-slate-400';
  }
}

export function getSignalBgColor(signal: string): string {
  switch (signal) {
    case 'BUY': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    case 'SELL': return 'bg-red-500/10 text-red-500 border-red-500/20';
    case 'HOLD': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    case 'WAIT': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }
}

export function getSentimentColor(sentiment: string): string {
  switch (sentiment) {
    case 'positive': return 'text-emerald-500';
    case 'negative': return 'text-red-500';
    case 'neutral': return 'text-amber-500';
    default: return 'text-slate-400';
  }
}

export function getSentimentBgColor(sentiment: string): string {
  switch (sentiment) {
    case 'positive': return 'bg-emerald-500/10 text-emerald-500';
    case 'negative': return 'bg-red-500/10 text-red-500';
    case 'neutral': return 'bg-amber-500/10 text-amber-500';
    default: return 'bg-slate-500/10 text-slate-400';
  }
}

export function getRiskColor(risk: string): string {
  switch (risk) {
    case 'LOW': return 'text-emerald-500';
    case 'MEDIUM': return 'text-amber-500';
    case 'HIGH': return 'text-red-500';
    case 'EXTREME': return 'text-red-600';
    default: return 'text-slate-400';
  }
}

export function getRiskBgColor(risk: string): string {
  switch (risk) {
    case 'LOW': return 'bg-emerald-500/10 text-emerald-500';
    case 'MEDIUM': return 'bg-amber-500/10 text-amber-500';
    case 'HIGH': return 'bg-red-500/10 text-red-500';
    case 'EXTREME': return 'bg-red-600/10 text-red-600';
    default: return 'bg-slate-500/10 text-slate-400';
  }
}

export function getChangeColor(value: number): string {
  if (value > 0) return 'text-emerald-500';
  if (value < 0) return 'text-red-500';
  return 'text-slate-400';
}

export function timeAgo(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export function generatePriceHistory(
  basePrice: number,
  days: number,
  volatility: number = 0.02
): { date: string; open: number; high: number; low: number; close: number; volume: number }[] {
  const data = [];
  let price = basePrice * (1 - volatility * days * 0.1);
  const now = new Date();

  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    const change = (Math.random() - 0.48) * volatility * price;
    const open = price;
    price = Math.max(price + change, price * 0.5);
    const close = price;
    const high = Math.max(open, close) * (1 + Math.random() * volatility * 0.5);
    const low = Math.min(open, close) * (1 - Math.random() * volatility * 0.5);
    const volume = Math.floor(1000000 + Math.random() * 5000000);

    data.push({
      date: date.toISOString().split('T')[0],
      open: Math.round(open * 100) / 100,
      high: Math.round(high * 100) / 100,
      low: Math.round(low * 100) / 100,
      close: Math.round(close * 100) / 100,
      volume,
    });
  }

  return data;
}

export const SECTORS = [
  'Technology',
  'Banking & Finance',
  'Healthcare',
  'Energy',
  'Automobile',
  'FMCG',
  'Infrastructure',
  'Pharmaceuticals',
  'Real Estate',
  'Telecommunications',
  'Media & Entertainment',
  'Metals & Mining',
] as const;

export const DISCLAIMER = 
  'AI-generated market signals are probabilistic estimates based on available data and model assumptions. ' +
  'They are not guaranteed outcomes or personalized financial advice. ' +
  'Past performance does not guarantee future results. Always consult a qualified financial advisor before making investment decisions.';
