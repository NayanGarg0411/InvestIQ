// ============================================================
// InvestIQ — Portfolio Service
// ============================================================

import { Portfolio, WatchlistItem } from '@/types';
import { apiGet, apiPost } from './api';
import { mockPortfolio, mockWatchlist } from '@/data/mockPortfolio';

export const portfolioService = {
  async getPortfolio(): Promise<Portfolio> {
    return apiGet('/api/portfolio', mockPortfolio);
  },

  async getWatchlist(): Promise<WatchlistItem[]> {
    return apiGet('/api/watchlist', mockWatchlist);
  },

  async addToWatchlist(ticker: string): Promise<void> {
    await apiPost('/api/watchlist', { ticker }, undefined);
  },

  async removeFromWatchlist(ticker: string): Promise<void> {
    await apiPost('/api/watchlist/remove', { ticker }, undefined);
  },

  async addHolding(ticker: string, quantity: number, price: number): Promise<void> {
    await apiPost('/api/portfolio', { ticker, quantity, price }, undefined);
  },
};
