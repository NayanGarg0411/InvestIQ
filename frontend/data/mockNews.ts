// ============================================================
// InvestIQ — Mock News & Events Data
// ============================================================

import { NewsArticle, MarketEvent } from '@/types';

export const mockNews: NewsArticle[] = [
  {
    id: 'n1', headline: 'TCS Reports Strong Q2 Results, Beats Street Estimates',
    summary: 'Tata Consultancy Services reported quarterly revenue of ₹62,613 crore, up 5.5% YoY, beating analyst estimates. Net profit rose 8.7% driven by operational efficiency and strong deal wins.',
    source: 'Economic Times', url: '#', publishedAt: new Date(Date.now() - 2 * 3600000).toISOString(),
    relatedTickers: ['TCS'], sentiment: 'positive', sentimentScore: 0.82,
    estimatedImpact: 'high', category: 'Earnings', isDemo: true,
  },
  {
    id: 'n2', headline: 'RBI Holds Repo Rate Steady at 6.5%, Maintains Stance',
    summary: 'The Reserve Bank of India maintained the repo rate at 6.5% for the eighth consecutive meeting, citing persistent inflation concerns while acknowledging improving growth momentum.',
    source: 'Mint', url: '#', publishedAt: new Date(Date.now() - 4 * 3600000).toISOString(),
    relatedTickers: ['HDFCBANK', 'ICICIBANK', 'SBIN'], sentiment: 'neutral', sentimentScore: 0.12,
    estimatedImpact: 'high', category: 'Policy', isDemo: true,
  },
  {
    id: 'n3', headline: 'Infosys Faces Headwinds as Client Spending Slows',
    summary: 'Infosys management flagged cautious client spending patterns in key markets, leading to a slight revision in annual guidance. Analysts expect near-term pressure on deal momentum.',
    source: 'Business Standard', url: '#', publishedAt: new Date(Date.now() - 6 * 3600000).toISOString(),
    relatedTickers: ['INFY'], sentiment: 'negative', sentimentScore: -0.54,
    estimatedImpact: 'medium', category: 'Earnings', isDemo: true,
  },
  {
    id: 'n4', headline: 'Reliance Retail Expansion Continues with 200 New Stores',
    summary: 'Reliance Retail announced plans to open 200 new stores across tier-2 and tier-3 cities in the next quarter, strengthening its position in the Indian retail market.',
    source: 'NDTV Profit', url: '#', publishedAt: new Date(Date.now() - 8 * 3600000).toISOString(),
    relatedTickers: ['RELIANCE'], sentiment: 'positive', sentimentScore: 0.65,
    estimatedImpact: 'medium', category: 'Corporate', isDemo: true,
  },
  {
    id: 'n5', headline: 'NVIDIA Data Center Revenue Surges 154% on AI Demand',
    summary: 'NVIDIA reported record data center revenue of $26.3 billion, driven by unprecedented demand for AI training and inference chips across cloud and enterprise customers.',
    source: 'Reuters', url: '#', publishedAt: new Date(Date.now() - 10 * 3600000).toISOString(),
    relatedTickers: ['NVDA'], sentiment: 'positive', sentimentScore: 0.91,
    estimatedImpact: 'high', category: 'Earnings', isDemo: true,
  },
  {
    id: 'n6', headline: 'Auto Sector Faces Supply Chain Disruptions in Southeast Asia',
    summary: 'Major automobile manufacturers are reporting supply chain challenges in Southeast Asia, impacting production schedules and potentially affecting quarterly delivery numbers.',
    source: 'Bloomberg', url: '#', publishedAt: new Date(Date.now() - 12 * 3600000).toISOString(),
    relatedTickers: ['TATAMOTORS'], sentiment: 'negative', sentimentScore: -0.62,
    estimatedImpact: 'medium', category: 'Industry', isDemo: true,
  },
  {
    id: 'n7', headline: 'HDFC Bank Sees Record Net Interest Income Growth',
    summary: 'HDFC Bank reported a 24% increase in net interest income for the quarter, supported by strong loan growth and stable asset quality. The merger integration remains on track.',
    source: 'Financial Express', url: '#', publishedAt: new Date(Date.now() - 14 * 3600000).toISOString(),
    relatedTickers: ['HDFCBANK'], sentiment: 'positive', sentimentScore: 0.78,
    estimatedImpact: 'high', category: 'Earnings', isDemo: true,
  },
  {
    id: 'n8', headline: 'Global Markets Rally on US Fed Rate Cut Expectations',
    summary: 'Global equity markets saw broad-based gains as investors priced in higher probability of a rate cut in the upcoming Federal Reserve meeting. Tech stocks led the advance.',
    source: 'CNBC', url: '#', publishedAt: new Date(Date.now() - 18 * 3600000).toISOString(),
    relatedTickers: ['AAPL', 'MSFT', 'NVDA', 'TSLA'], sentiment: 'positive', sentimentScore: 0.68,
    estimatedImpact: 'high', category: 'Market', isDemo: true,
  },
  {
    id: 'n9', headline: 'ITC\'s FMCG Segment Crosses ₹5,000 Crore Revenue Milestone',
    summary: 'ITC\'s FMCG business achieved a significant milestone with quarterly revenue crossing ₹5,000 crore for the first time, marking the success of its diversification strategy.',
    source: 'Moneycontrol', url: '#', publishedAt: new Date(Date.now() - 22 * 3600000).toISOString(),
    relatedTickers: ['ITC'], sentiment: 'positive', sentimentScore: 0.58,
    estimatedImpact: 'medium', category: 'Earnings', isDemo: true,
  },
  {
    id: 'n10', headline: 'Crude Oil Prices Surge Amid Middle East Tensions',
    summary: 'Brent crude prices jumped over 4% amid escalating geopolitical tensions in the Middle East, raising concerns about energy supply disruptions and inflationary pressures.',
    source: 'Bloomberg', url: '#', publishedAt: new Date(Date.now() - 26 * 3600000).toISOString(),
    relatedTickers: ['RELIANCE'], sentiment: 'negative', sentimentScore: -0.45,
    estimatedImpact: 'high', category: 'Geopolitical', isDemo: true,
  },
];

export const mockEvents: MarketEvent[] = [
  {
    id: 'e1', title: 'RBI Monetary Policy Decision',
    description: 'The Reserve Bank of India announced its monetary policy decision, maintaining the repo rate at 6.5%. The committee noted improving GDP growth but persistent food inflation.',
    category: 'policy', timestamp: new Date(Date.now() - 4 * 3600000).toISOString(),
    affectedSectors: ['Banking & Finance', 'Real Estate', 'Infrastructure'],
    affectedTickers: ['HDFCBANK', 'ICICIBANK', 'SBIN'],
    sentiment: 'neutral', impactScore: 7.5,
    aiInterpretation: 'Rate hold is broadly neutral for markets. Banking sector may see stable margins but limited upside from rate cuts. Real estate sector awaits future cuts for demand boost.',
    isDemo: true,
  },
  {
    id: 'e2', title: 'Geopolitical Tensions in Middle East Escalate',
    description: 'Escalating conflict in the Middle East has raised concerns about crude oil supply disruptions and broader geopolitical risk, impacting global market sentiment.',
    category: 'geopolitical', timestamp: new Date(Date.now() - 12 * 3600000).toISOString(),
    affectedSectors: ['Energy', 'Automobile', 'FMCG'],
    affectedTickers: ['RELIANCE', 'TATAMOTORS', 'ITC'],
    sentiment: 'negative', impactScore: 8.2,
    aiInterpretation: 'Market uncertainty has increased. Volatility models are showing elevated risk in energy-dependent sectors. Oil-importing companies may face margin pressure. Defence and gold-related stocks may see temporary positive interest.',
    isDemo: true,
  },
  {
    id: 'e3', title: 'Major IT Earnings Season Begins',
    description: 'Indian IT bellwethers TCS, Infosys, and Wipro are reporting Q2 results. Market focus is on deal pipeline commentary, margin trajectory, and guidance for the rest of the fiscal year.',
    category: 'earnings', timestamp: new Date(Date.now() - 24 * 3600000).toISOString(),
    affectedSectors: ['Technology'],
    affectedTickers: ['TCS', 'INFY', 'WIPRO'],
    sentiment: 'neutral', impactScore: 7.8,
    aiInterpretation: 'Earnings data is being processed by models. Initial analysis suggests TCS results exceeded expectations, while Infosys guidance is cautious. Sector-wide impact depends on commentary about discretionary spending recovery.',
    isDemo: true,
  },
  {
    id: 'e4', title: 'US Federal Reserve Rate Decision Expected',
    description: 'The US Federal Reserve is expected to announce a 25bps rate cut, the first in this cycle. Markets are pricing in a 78% probability of a cut.',
    category: 'economic', timestamp: new Date(Date.now() - 36 * 3600000).toISOString(),
    affectedSectors: ['Technology', 'Banking & Finance'],
    affectedTickers: ['AAPL', 'MSFT', 'NVDA', 'HDFCBANK'],
    sentiment: 'positive', impactScore: 8.8,
    aiInterpretation: 'Rate cut expectations are broadly positive for equity markets. Technology stocks typically benefit from lower rates. Emerging market flows may improve if US rates decline. Monitor actual announcement vs expectations.',
    isDemo: true,
  },
  {
    id: 'e5', title: 'New Government Policy on EV Subsidies',
    description: 'The Indian government announced enhanced subsidies for electric vehicle manufacturers and buyers, with additional incentives for battery manufacturing.',
    category: 'regulatory', timestamp: new Date(Date.now() - 48 * 3600000).toISOString(),
    affectedSectors: ['Automobile', 'Technology'],
    affectedTickers: ['TATAMOTORS'],
    sentiment: 'positive', impactScore: 6.5,
    aiInterpretation: 'Policy is structurally positive for EV-focused companies. Tata Motors\' EV segment may benefit from higher subsidies. Short-term market reaction depends on subsidy quantum vs expectations.',
    isDemo: true,
  },
];

export function getNewsByTicker(ticker: string): NewsArticle[] {
  return mockNews.filter(n => n.relatedTickers.includes(ticker));
}

export function getNewsBySentiment(sentiment: string): NewsArticle[] {
  if (sentiment === 'all') return mockNews;
  return mockNews.filter(n => n.sentiment === sentiment);
}

export function getEventsByCategory(category: string): MarketEvent[] {
  if (category === 'all') return mockEvents;
  return mockEvents.filter(e => e.category === category);
}
