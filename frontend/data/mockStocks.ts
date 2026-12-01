// ============================================================
// InvestIQ — Mock Stock Data
// ============================================================

import { Stock, MarketIndex, AISignalCard } from '@/types';

export const mockMarketIndices: MarketIndex[] = [
  { name: 'NIFTY 50', ticker: 'NIFTY50', value: 24847.50, change: 187.45, changePercent: 0.76, region: 'India' },
  { name: 'SENSEX', ticker: 'SENSEX', value: 81523.16, change: -142.34, changePercent: -0.17, region: 'India' },
  { name: 'NIFTY Bank', ticker: 'BANKNIFTY', value: 51263.80, change: 342.15, changePercent: 0.67, region: 'India' },
  { name: 'NASDAQ', ticker: 'NASDAQ', value: 17918.48, change: 156.28, changePercent: 0.88, region: 'US' },
  { name: 'S&P 500', ticker: 'SPX', value: 5648.40, change: 23.72, changePercent: 0.42, region: 'US' },
  { name: 'DOW JONES', ticker: 'DJI', value: 41563.08, change: -78.84, changePercent: -0.19, region: 'US' },
];

export const mockStocks: Stock[] = [
  {
    ticker: 'TCS', name: 'Tata Consultancy Services', exchange: 'NSE', sector: 'Technology',
    industry: 'IT Services', currency: 'INR', currentPrice: 3421.55, previousClose: 3388.20,
    change: 33.35, changePercent: 0.98, dayHigh: 3445.00, dayLow: 3395.10,
    weekHigh52: 4258.00, weekLow52: 3056.00, volume: 2845000, avgVolume: 3200000,
    marketCap: 12480000000000, pe: 29.8, eps: 114.82, dividend: 1.18, beta: 0.72,
    description: 'Tata Consultancy Services is a leading global IT services, consulting, and business solutions organization.',
  },
  {
    ticker: 'INFY', name: 'Infosys Limited', exchange: 'NSE', sector: 'Technology',
    industry: 'IT Services', currency: 'INR', currentPrice: 1856.30, previousClose: 1878.45,
    change: -22.15, changePercent: -1.18, dayHigh: 1882.00, dayLow: 1848.50,
    weekHigh52: 1963.00, weekLow52: 1358.00, volume: 5120000, avgVolume: 4800000,
    marketCap: 7710000000000, pe: 28.2, eps: 65.82, dividend: 2.05, beta: 0.85,
    description: 'Infosys is a global leader in next-generation digital services and consulting.',
  },
  {
    ticker: 'RELIANCE', name: 'Reliance Industries', exchange: 'NSE', sector: 'Energy',
    industry: 'Conglomerate', currency: 'INR', currentPrice: 2934.70, previousClose: 2918.55,
    change: 16.15, changePercent: 0.55, dayHigh: 2952.00, dayLow: 2910.30,
    weekHigh52: 3217.00, weekLow52: 2220.00, volume: 8940000, avgVolume: 7500000,
    marketCap: 19850000000000, pe: 27.5, eps: 106.72, dividend: 0.35, beta: 0.88,
    description: 'Reliance Industries is India\'s largest private sector company with businesses spanning energy, petrochemicals, textiles, natural resources, retail, and telecommunications.',
  },
  {
    ticker: 'HDFCBANK', name: 'HDFC Bank', exchange: 'NSE', sector: 'Banking & Finance',
    industry: 'Private Banking', currency: 'INR', currentPrice: 1678.90, previousClose: 1652.30,
    change: 26.60, changePercent: 1.61, dayHigh: 1685.00, dayLow: 1650.00,
    weekHigh52: 1794.00, weekLow52: 1363.00, volume: 12300000, avgVolume: 10500000,
    marketCap: 12750000000000, pe: 19.8, eps: 84.79, dividend: 1.12, beta: 0.92,
    description: 'HDFC Bank is India\'s largest private sector bank by assets and market capitalization.',
  },
  {
    ticker: 'ICICIBANK', name: 'ICICI Bank', exchange: 'NSE', sector: 'Banking & Finance',
    industry: 'Private Banking', currency: 'INR', currentPrice: 1245.60, previousClose: 1232.80,
    change: 12.80, changePercent: 1.04, dayHigh: 1252.00, dayLow: 1228.50,
    weekHigh52: 1362.00, weekLow52: 932.00, volume: 9870000, avgVolume: 8900000,
    marketCap: 8730000000000, pe: 18.5, eps: 67.33, dividend: 0.85, beta: 0.95,
    description: 'ICICI Bank is a leading private sector bank in India offering a wide range of banking products and financial services.',
  },
  {
    ticker: 'ITC', name: 'ITC Limited', exchange: 'NSE', sector: 'FMCG',
    industry: 'Diversified FMCG', currency: 'INR', currentPrice: 468.25, previousClose: 472.10,
    change: -3.85, changePercent: -0.82, dayHigh: 474.00, dayLow: 465.50,
    weekHigh52: 528.00, weekLow52: 399.00, volume: 15600000, avgVolume: 14200000,
    marketCap: 5840000000000, pe: 26.1, eps: 17.94, dividend: 3.20, beta: 0.58,
    description: 'ITC is one of India\'s foremost private sector companies with diversified presence across FMCG, Hotels, Paperboards, Packaging, Agri-Business, and IT.',
  },
  {
    ticker: 'WIPRO', name: 'Wipro Limited', exchange: 'NSE', sector: 'Technology',
    industry: 'IT Services', currency: 'INR', currentPrice: 542.80, previousClose: 538.60,
    change: 4.20, changePercent: 0.78, dayHigh: 548.00, dayLow: 536.20,
    weekHigh52: 586.00, weekLow52: 388.00, volume: 6540000, avgVolume: 5800000,
    marketCap: 2830000000000, pe: 24.6, eps: 22.07, dividend: 0.45, beta: 0.82,
    description: 'Wipro Limited is a leading technology services and consulting company providing services across digital strategy, design, engineering, and operations.',
  },
  {
    ticker: 'HINDUNILVR', name: 'Hindustan Unilever', exchange: 'NSE', sector: 'FMCG',
    industry: 'Consumer Goods', currency: 'INR', currentPrice: 2645.30, previousClose: 2658.90,
    change: -13.60, changePercent: -0.51, dayHigh: 2662.00, dayLow: 2638.00,
    weekHigh52: 2843.00, weekLow52: 2172.00, volume: 1890000, avgVolume: 2100000,
    marketCap: 6210000000000, pe: 58.4, eps: 45.30, dividend: 1.65, beta: 0.45,
    description: 'Hindustan Unilever Limited is India\'s largest FMCG company with brands spanning home care, beauty, personal care, and food & refreshments.',
  },
  {
    ticker: 'BHARTIARTL', name: 'Bharti Airtel', exchange: 'NSE', sector: 'Telecommunications',
    industry: 'Telecom Services', currency: 'INR', currentPrice: 1587.45, previousClose: 1572.30,
    change: 15.15, changePercent: 0.96, dayHigh: 1595.00, dayLow: 1568.00,
    weekHigh52: 1682.00, weekLow52: 1128.00, volume: 4320000, avgVolume: 3900000,
    marketCap: 9450000000000, pe: 78.2, eps: 20.30, dividend: 0.18, beta: 0.75,
    description: 'Bharti Airtel is a leading global telecommunications company with operations in India and Africa.',
  },
  {
    ticker: 'SBIN', name: 'State Bank of India', exchange: 'NSE', sector: 'Banking & Finance',
    industry: 'Public Banking', currency: 'INR', currentPrice: 812.40, previousClose: 805.70,
    change: 6.70, changePercent: 0.83, dayHigh: 818.00, dayLow: 802.00,
    weekHigh52: 912.00, weekLow52: 600.00, volume: 18500000, avgVolume: 16000000,
    marketCap: 7250000000000, pe: 10.8, eps: 75.22, dividend: 2.80, beta: 1.12,
    description: 'State Bank of India is the largest public sector bank in India with a vast network of branches and ATMs.',
  },
  {
    ticker: 'TATAMOTORS', name: 'Tata Motors', exchange: 'NSE', sector: 'Automobile',
    industry: 'Automobile Manufacturing', currency: 'INR', currentPrice: 952.30, previousClose: 968.45,
    change: -16.15, changePercent: -1.67, dayHigh: 972.00, dayLow: 945.00,
    weekHigh52: 1088.00, weekLow52: 612.00, volume: 11200000, avgVolume: 9800000,
    marketCap: 3510000000000, pe: 8.5, eps: 112.04, dividend: 0.00, beta: 1.35,
    description: 'Tata Motors is India\'s largest automobile manufacturer and a leading global automaker.',
  },
  {
    ticker: 'SUNPHARMA', name: 'Sun Pharmaceutical', exchange: 'NSE', sector: 'Healthcare',
    industry: 'Pharmaceuticals', currency: 'INR', currentPrice: 1724.60, previousClose: 1718.30,
    change: 6.30, changePercent: 0.37, dayHigh: 1735.00, dayLow: 1712.00,
    weekHigh52: 1842.00, weekLow52: 1248.00, volume: 3450000, avgVolume: 3200000,
    marketCap: 4130000000000, pe: 35.6, eps: 48.44, dividend: 0.52, beta: 0.55,
    description: 'Sun Pharmaceutical Industries is the world\'s fourth-largest specialty generic pharmaceutical company.',
  },
  {
    ticker: 'AAPL', name: 'Apple Inc.', exchange: 'NASDAQ', sector: 'Technology',
    industry: 'Consumer Electronics', currency: 'USD', currentPrice: 226.84, previousClose: 224.53,
    change: 2.31, changePercent: 1.03, dayHigh: 228.50, dayLow: 223.80,
    weekHigh52: 237.23, weekLow52: 164.08, volume: 45200000, avgVolume: 52000000,
    marketCap: 3480000000000, pe: 34.8, eps: 6.52, dividend: 0.55, beta: 1.24,
    description: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide.',
  },
  {
    ticker: 'TSLA', name: 'Tesla Inc.', exchange: 'NASDAQ', sector: 'Automobile',
    industry: 'Electric Vehicles', currency: 'USD', currentPrice: 248.92, previousClose: 254.68,
    change: -5.76, changePercent: -2.26, dayHigh: 256.00, dayLow: 246.30,
    weekHigh52: 278.98, weekLow52: 138.80, volume: 78400000, avgVolume: 82000000,
    marketCap: 793000000000, pe: 62.4, eps: 3.99, dividend: 0.00, beta: 2.05,
    description: 'Tesla, Inc. designs, develops, manufactures, sells, and leases electric vehicles and energy generation and storage systems.',
  },
  {
    ticker: 'MSFT', name: 'Microsoft Corporation', exchange: 'NASDAQ', sector: 'Technology',
    industry: 'Software', currency: 'USD', currentPrice: 418.56, previousClose: 415.82,
    change: 2.74, changePercent: 0.66, dayHigh: 420.80, dayLow: 414.30,
    weekHigh52: 468.35, weekLow52: 309.45, volume: 21800000, avgVolume: 25000000,
    marketCap: 3110000000000, pe: 35.2, eps: 11.89, dividend: 0.78, beta: 0.92,
    description: 'Microsoft Corporation develops, licenses, and supports software, services, devices, and solutions worldwide.',
  },
  {
    ticker: 'NVDA', name: 'NVIDIA Corporation', exchange: 'NASDAQ', sector: 'Technology',
    industry: 'Semiconductors', currency: 'USD', currentPrice: 124.58, previousClose: 121.40,
    change: 3.18, changePercent: 2.62, dayHigh: 126.00, dayLow: 120.80,
    weekHigh52: 140.76, weekLow52: 39.23, volume: 312000000, avgVolume: 290000000,
    marketCap: 3060000000000, pe: 65.8, eps: 1.89, dividend: 0.02, beta: 1.68,
    description: 'NVIDIA Corporation provides graphics and compute and networking solutions. The company dominates the AI/GPU market.',
  },
];

export const mockAISignals: AISignalCard[] = [
  {
    ticker: 'TCS', name: 'Tata Consultancy Services', price: 3421.55, change: 33.35,
    changePercent: 0.98, signal: 'BUY', confidence: 82, trend: 'Bullish',
    volatility: 'MEDIUM', crashRisk: 'LOW', sentiment: 'positive',
    explanation: 'Positive price momentum combined with improving news sentiment and strong recent technical features.',
    reasons: [
      'Momentum has strengthened over the past 2 weeks',
      'Recent news sentiment is predominantly positive',
      'Trading volume has increased above average',
      'Volatility remains within the model\'s acceptable range',
      'Recent events have not increased modeled downside risk',
    ],
    sector: 'Technology', isDemo: true,
  },
  {
    ticker: 'HDFCBANK', name: 'HDFC Bank', price: 1678.90, change: 26.60,
    changePercent: 1.61, signal: 'BUY', confidence: 78, trend: 'Bullish',
    volatility: 'LOW', crashRisk: 'LOW', sentiment: 'positive',
    explanation: 'Strong banking sector momentum with positive regulatory environment and improving credit quality metrics.',
    reasons: [
      'Banking sector index showing positive trend',
      'Credit growth indicators are strong',
      'Net interest margin stability',
      'Positive institutional buying patterns',
      'Low non-performing asset ratio trends',
    ],
    sector: 'Banking & Finance', isDemo: true,
  },
  {
    ticker: 'RELIANCE', name: 'Reliance Industries', price: 2934.70, change: 16.15,
    changePercent: 0.55, signal: 'HOLD', confidence: 65, trend: 'Sideways',
    volatility: 'MEDIUM', crashRisk: 'MEDIUM', sentiment: 'neutral',
    explanation: 'Mixed signals with positive retail business momentum but uncertainty in energy sector due to global macro conditions.',
    reasons: [
      'Jio subscriber growth remains strong',
      'Retail revenue showing improvement',
      'Energy segment facing global price uncertainty',
      'Mixed institutional flow patterns',
      'Valuation metrics near fair value range',
    ],
    sector: 'Energy', isDemo: true,
  },
  {
    ticker: 'INFY', name: 'Infosys', price: 1856.30, change: -22.15,
    changePercent: -1.18, signal: 'WAIT', confidence: 58, trend: 'Bearish',
    volatility: 'MEDIUM', crashRisk: 'LOW', sentiment: 'neutral',
    explanation: 'Recent guidance concerns have created short-term uncertainty. Waiting for post-earnings stabilization before signal update.',
    reasons: [
      'Post-earnings guidance created uncertainty',
      'Attrition rate improvement is positive',
      'Client spending patterns showing caution',
      'Technical indicators suggest consolidation phase',
      'Waiting for next data point before conviction',
    ],
    sector: 'Technology', isDemo: true,
  },
  {
    ticker: 'TATAMOTORS', name: 'Tata Motors', price: 952.30, change: -16.15,
    changePercent: -1.67, signal: 'SELL', confidence: 71, trend: 'Bearish',
    volatility: 'HIGH', crashRisk: 'MEDIUM', sentiment: 'negative',
    explanation: 'Elevated volatility with negative momentum and increasing competition concerns in the EV segment.',
    reasons: [
      'JLR sales showing weakness in key markets',
      'EV competition intensifying globally',
      'Technical breakdown below key support',
      'Negative news flow regarding supply chain',
      'Rising input costs impacting margins',
    ],
    sector: 'Automobile', isDemo: true,
  },
  {
    ticker: 'NVDA', name: 'NVIDIA Corporation', price: 124.58, change: 3.18,
    changePercent: 2.62, signal: 'BUY', confidence: 85, trend: 'Bullish',
    volatility: 'HIGH', crashRisk: 'MEDIUM', sentiment: 'positive',
    explanation: 'Dominant AI/GPU market position with strong demand outlook. High volatility compensated by growth trajectory.',
    reasons: [
      'AI infrastructure spending boom continues',
      'Data center revenue acceleration',
      'Strong forward guidance from management',
      'Institutional accumulation patterns',
      'Product pipeline remains industry-leading',
    ],
    sector: 'Technology', isDemo: true,
  },
];

export function getStockByTicker(ticker: string): Stock | undefined {
  return mockStocks.find(s => s.ticker === ticker);
}

export function getSignalByTicker(ticker: string): AISignalCard | undefined {
  return mockAISignals.find(s => s.ticker === ticker);
}

export function searchStocks(query: string): Stock[] {
  const q = query.toLowerCase();
  return mockStocks.filter(
    s => s.ticker.toLowerCase().includes(q) ||
         s.name.toLowerCase().includes(q) ||
         s.sector.toLowerCase().includes(q)
  );
}

export function getStocksBySector(sector: string): Stock[] {
  if (sector === 'All') return mockStocks;
  return mockStocks.filter(s => s.sector === sector);
}

export function getStocksByRegion(region: string): Stock[] {
  if (region === 'All') return mockStocks;
  if (region === 'Indian') return mockStocks.filter(s => s.exchange === 'NSE' || s.exchange === 'BSE');
  if (region === 'US') return mockStocks.filter(s => s.exchange === 'NASDAQ' || s.exchange === 'NYSE');
  return mockStocks;
}

export function getTopGainers(): Stock[] {
  return [...mockStocks].sort((a, b) => b.changePercent - a.changePercent).slice(0, 6);
}

export function getTopLosers(): Stock[] {
  return [...mockStocks].sort((a, b) => a.changePercent - b.changePercent).slice(0, 6);
}

export function getMostActive(): Stock[] {
  return [...mockStocks].sort((a, b) => b.volume - a.volume).slice(0, 6);
}
