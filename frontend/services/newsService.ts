// ============================================================
// InvestIQ — News Service
// ============================================================

import { NewsArticle, MarketEvent } from '@/types';
import { apiGet } from './api';
import { mockNews, mockEvents, getNewsByTicker, getNewsBySentiment, getEventsByCategory } from '@/data/mockNews';

export const newsService = {
  async getAll(): Promise<NewsArticle[]> {
    return apiGet('/api/news', mockNews);
  },

  async getByTicker(ticker: string): Promise<NewsArticle[]> {
    return apiGet(`/api/stocks/${ticker}/news`, getNewsByTicker(ticker));
  },

  async getBySentiment(sentiment: string): Promise<NewsArticle[]> {
    return apiGet(`/api/news?sentiment=${sentiment}`, getNewsBySentiment(sentiment));
  },

  async getEvents(): Promise<MarketEvent[]> {
    return apiGet('/api/events', mockEvents);
  },

  async getEventsByCategory(category: string): Promise<MarketEvent[]> {
    return apiGet(`/api/events?category=${category}`, getEventsByCategory(category));
  },
};
