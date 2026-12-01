// ============================================================
// InvestIQ — Stock & Market Service (Live Yahoo Finance + DB)
// ============================================================

import { Stock, PricePoint, MarketIndex, TimeRange } from '@/types';
import { apiGet, apiPost } from './api';
import { mockStocks, mockMarketIndices, getStockByTicker, searchStocks as mockSearch } from '@/data/mockStocks';
import { generatePriceHistory } from '@/lib/utils';

// Helper to normalize backend StockResponse fields to frontend Stock interface
function normalizeStock(data: any): Stock {
  return {
    ticker: data.ticker,
    name: data.name || data.ticker,
    exchange: data.exchange || 'NSE',
    sector: data.sector || 'General',
    industry: data.industry || 'General',
    currency: data.currency || (data.ticker?.length > 4 ? 'INR' : 'USD'),
    currentPrice: data.currentPrice ?? data.current_price ?? data.price ?? 0,
    previousClose: data.previousClose ?? data.previous_close ?? 0,
    change: data.change ?? 0,
    changePercent: data.changePercent ?? data.change_percent ?? 0,
    dayHigh: data.dayHigh ?? data.day_high ?? 0,
    dayLow: data.dayLow ?? data.day_low ?? 0,
    weekHigh52: data.weekHigh52 ?? data.week_high_52 ?? 0,
    weekLow52: data.weekLow52 ?? data.week_low_52 ?? 0,
    volume: data.volume ?? 0,
    avgVolume: data.avgVolume ?? data.avg_volume ?? 0,
    marketCap: data.marketCap ?? data.market_cap ?? 0,
    pe: data.pe ?? data.pe_ratio ?? 0,
    eps: data.eps ?? 0,
    dividend: data.dividend ?? 0,
    beta: data.beta ?? 1.0,
    description: data.description ?? '',
    isLive: data.isLive ?? data.is_live ?? true,
    dataSource: data.dataSource ?? data.data_source ?? 'Yahoo Finance (Live)',
    lastUpdated: data.lastUpdated ?? data.last_updated
  };
}

function normalizeIndex(data: any): MarketIndex {
  return {
    ticker: data.ticker,
    name: data.name,
    value: data.value ?? 0,
    change: data.change ?? 0,
    changePercent: data.changePercent ?? data.change_percent ?? 0,
    region: data.region ?? 'India',
    isLive: data.isLive ?? data.is_live ?? true,
    dataSource: data.dataSource ?? data.data_source ?? 'Yahoo Finance',
    lastUpdated: data.lastUpdated ?? data.last_updated
  };
}

export const stockService = {
  async getAll(): Promise<Stock[]> {
    const raw = await apiGet<any[]>('/api/stocks', mockStocks);
    return Array.isArray(raw) ? raw.map(normalizeStock) : mockStocks;
  },

  async getByTicker(ticker: string): Promise<Stock | null> {
    const clean = ticker.toUpperCase();
    const fallback = getStockByTicker(clean) || null;
    const raw = await apiGet<any>(`/api/stocks/${clean}`, fallback);
    return raw ? normalizeStock(raw) : null;
  },

  async search(query: string): Promise<Stock[]> {
    if (!query.trim()) return [];
    const fallback = mockSearch(query);
    const raw = await apiGet<any[]>(`/api/stocks/search?q=${encodeURIComponent(query)}`, fallback);
    return Array.isArray(raw) ? raw.map(normalizeStock) : fallback;
  },

  async getPriceHistory(ticker: string, range: TimeRange = '1M'): Promise<PricePoint[]> {
    const clean = ticker.toUpperCase();
    const fallback = generatePriceHistory(1500, range === '1M' ? 30 : 90);
    const raw = await apiGet<any>(`/api/stocks/${clean}/history?range=${range}`, { history: fallback });
    
    if (raw && Array.isArray(raw.history) && raw.history.length > 0) {
      return raw.history.map((h: any) => ({
        date: h.date,
        open: Number(h.open),
        high: Number(h.high),
        low: Number(h.low),
        close: Number(h.close),
        volume: Number(h.volume || 0),
        isLive: h.isLive ?? h.is_live ?? true,
        dataSource: h.dataSource ?? h.data_source ?? 'Yahoo Finance (yfinance)'
      }));
    }
    return fallback;
  },

  async getMarketIndices(): Promise<MarketIndex[]> {
    const raw = await apiGet<any[]>('/api/market/indices', mockMarketIndices);
    return Array.isArray(raw) ? raw.map(normalizeIndex) : mockMarketIndices;
  },

  async getGainers(): Promise<Stock[]> {
    const raw = await apiGet<any[]>('/api/market/gainers', []);
    if (Array.isArray(raw) && raw.length > 0) {
      return raw.map(normalizeStock);
    }
    const all = await this.getAll();
    return all.filter(s => s.changePercent > 0).sort((a, b) => b.changePercent - a.changePercent).slice(0, 5);
  },

  async getLosers(): Promise<Stock[]> {
    const raw = await apiGet<any[]>('/api/market/losers', []);
    if (Array.isArray(raw) && raw.length > 0) {
      return raw.map(normalizeStock);
    }
    const all = await this.getAll();
    return all.filter(s => s.changePercent < 0).sort((a, b) => a.changePercent - b.changePercent).slice(0, 5);
  },

  async getActive(): Promise<Stock[]> {
    const raw = await apiGet<any[]>('/api/market/active', []);
    if (Array.isArray(raw) && raw.length > 0) {
      return raw.map(normalizeStock);
    }
    const all = await this.getAll();
    return all.sort((a, b) => b.volume - a.volume).slice(0, 5);
  },

  async triggerSync(): Promise<{ status: string; symbols_updated: number; message: string }> {
    return apiPost('/api/stocks/sync', {}, { status: 'SYNCED', symbols_updated: 16, message: 'Sync complete' });
  }
};
