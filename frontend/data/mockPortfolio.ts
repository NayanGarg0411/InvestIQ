// ============================================================
// InvestIQ — Mock Portfolio Data
// ============================================================

import { Portfolio, WatchlistItem } from '@/types';

export const mockPortfolio: Portfolio = {
  totalInvested: 845000,
  currentValue: 912340,
  totalPnl: 67340,
  totalPnlPercent: 7.97,
  dayChange: 3420,
  dayChangePercent: 0.38,
  holdings: [
    {
      ticker: 'TCS', name: 'Tata Consultancy Services', quantity: 20, avgPrice: 3280.00,
      currentPrice: 3421.55, investedValue: 65600, currentValue: 68431,
      pnl: 2831, pnlPercent: 4.31, dayChange: 667, dayChangePercent: 0.98,
      signal: 'BUY', sector: 'Technology',
    },
    {
      ticker: 'HDFCBANK', name: 'HDFC Bank', quantity: 50, avgPrice: 1520.00,
      currentPrice: 1678.90, investedValue: 76000, currentValue: 83945,
      pnl: 7945, pnlPercent: 10.45, dayChange: 1330, dayChangePercent: 1.61,
      signal: 'BUY', sector: 'Banking & Finance',
    },
    {
      ticker: 'RELIANCE', name: 'Reliance Industries', quantity: 30, avgPrice: 2750.00,
      currentPrice: 2934.70, investedValue: 82500, currentValue: 88041,
      pnl: 5541, pnlPercent: 6.72, dayChange: 484.5, dayChangePercent: 0.55,
      signal: 'HOLD', sector: 'Energy',
    },
    {
      ticker: 'INFY', name: 'Infosys', quantity: 40, avgPrice: 1720.00,
      currentPrice: 1856.30, investedValue: 68800, currentValue: 74252,
      pnl: 5452, pnlPercent: 7.92, dayChange: -886, dayChangePercent: -1.18,
      signal: 'WAIT', sector: 'Technology',
    },
    {
      ticker: 'ICICIBANK', name: 'ICICI Bank', quantity: 60, avgPrice: 1100.00,
      currentPrice: 1245.60, investedValue: 66000, currentValue: 74736,
      pnl: 8736, pnlPercent: 13.24, dayChange: 768, dayChangePercent: 1.04,
      signal: 'BUY', sector: 'Banking & Finance',
    },
    {
      ticker: 'ITC', name: 'ITC Limited', quantity: 100, avgPrice: 425.00,
      currentPrice: 468.25, investedValue: 42500, currentValue: 46825,
      pnl: 4325, pnlPercent: 10.18, dayChange: -385, dayChangePercent: -0.82,
      signal: 'HOLD', sector: 'FMCG',
    },
    {
      ticker: 'TATAMOTORS', name: 'Tata Motors', quantity: 45, avgPrice: 880.00,
      currentPrice: 952.30, investedValue: 39600, currentValue: 42853.5,
      pnl: 3253.5, pnlPercent: 8.22, dayChange: -727, dayChangePercent: -1.67,
      signal: 'SELL', sector: 'Automobile',
    },
    {
      ticker: 'SUNPHARMA', name: 'Sun Pharma', quantity: 25, avgPrice: 1580.00,
      currentPrice: 1724.60, investedValue: 39500, currentValue: 43115,
      pnl: 3615, pnlPercent: 9.15, dayChange: 157.5, dayChangePercent: 0.37,
      signal: 'HOLD', sector: 'Healthcare',
    },
  ],
  sectorAllocation: [
    { sector: 'Technology', value: 142683, percentage: 28.4 },
    { sector: 'Banking & Finance', value: 158681, percentage: 31.6 },
    { sector: 'Energy', value: 88041, percentage: 17.5 },
    { sector: 'FMCG', value: 46825, percentage: 9.3 },
    { sector: 'Automobile', value: 42853.5, percentage: 8.5 },
    { sector: 'Healthcare', value: 43115, percentage: 8.6 },
  ],
  insights: [
    'Portfolio is showing healthy overall returns of +7.97% since inception.',
    'Technology exposure is relatively high at 28.4% — consider diversification if risk appetite is conservative.',
    'Banking & Finance sector allocation is the largest at 31.6%, which aligns with the current positive sector outlook.',
    'Portfolio volatility has increased slightly over the past week due to Tata Motors position.',
    'Model detected concentration in two sectors (Technology + Banking = 60%). Monitor for sector-specific risks.',
    'TATAMOTORS is showing a SELL signal — consider reviewing this position based on your risk tolerance.',
    'INFY has a WAIT signal — the model recommends monitoring before taking action.',
  ],
};

export const mockWatchlist: WatchlistItem[] = [
  {
    ticker: 'WIPRO', name: 'Wipro Limited', price: 542.80, change: 4.20,
    changePercent: 0.78, signal: 'HOLD', confidence: 62, sentiment: 'neutral',
    riskLevel: 'MEDIUM', addedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
  {
    ticker: 'BHARTIARTL', name: 'Bharti Airtel', price: 1587.45, change: 15.15,
    changePercent: 0.96, signal: 'BUY', confidence: 72, sentiment: 'positive',
    riskLevel: 'LOW', addedAt: new Date(Date.now() - 3 * 86400000).toISOString(),
  },
  {
    ticker: 'SBIN', name: 'State Bank of India', price: 812.40, change: 6.70,
    changePercent: 0.83, signal: 'BUY', confidence: 68, sentiment: 'positive',
    riskLevel: 'MEDIUM', addedAt: new Date(Date.now() - 7 * 86400000).toISOString(),
  },
  {
    ticker: 'AAPL', name: 'Apple Inc.', price: 226.84, change: 2.31,
    changePercent: 1.03, signal: 'HOLD', confidence: 65, sentiment: 'positive',
    riskLevel: 'LOW', addedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  {
    ticker: 'MSFT', name: 'Microsoft Corporation', price: 418.56, change: 2.74,
    changePercent: 0.66, signal: 'BUY', confidence: 75, sentiment: 'positive',
    riskLevel: 'LOW', addedAt: new Date(Date.now() - 4 * 86400000).toISOString(),
  },
  {
    ticker: 'TSLA', name: 'Tesla Inc.', price: 248.92, change: -5.76,
    changePercent: -2.26, signal: 'WAIT', confidence: 52, sentiment: 'negative',
    riskLevel: 'HIGH', addedAt: new Date(Date.now() - 1 * 86400000).toISOString(),
  },
  {
    ticker: 'HINDUNILVR', name: 'Hindustan Unilever', price: 2645.30, change: -13.60,
    changePercent: -0.51, signal: 'HOLD', confidence: 60, sentiment: 'neutral',
    riskLevel: 'LOW', addedAt: new Date(Date.now() - 6 * 86400000).toISOString(),
  },
];
