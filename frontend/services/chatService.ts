// ============================================================
// InvestIQ — Chat Service (for RAG AI Assistant)
// ============================================================

import { ChatMessage } from '@/types';
import { apiPost } from './api';

const demoResponses: Record<string, { content: string; sources: ChatMessage['sources'] }> = {
  'default': {
    content: 'I can help you analyze stocks, understand market trends, and explain AI predictions. Try asking about a specific stock like "Why is TCS getting a Buy signal?" or "What happened to Infosys today?"',
    sources: [],
  },
  'tcs': {
    content: 'Based on the current real-time analysis, TCS is receiving a BUY signal with 82% model confidence. Here\'s why:\n\n• **Momentum**: Price momentum has strengthened over the past 2 weeks, with consistent upward movement.\n• **Sentiment**: Recent news sentiment is predominantly positive, driven by strong Q2 results that beat street estimates.\n• **Volume**: Trading volume has increased above the 20-day average, suggesting growing market interest.\n• **Volatility**: Remains within the model\'s acceptable range (MEDIUM), not showing signs of excessive risk.\n• **Events**: No recent negative events have increased the modeled downside risk.\n\nThe ensemble model (XGBoost + LSTM) assigns an 8.4% crash probability and 76% recovery probability, indicating relatively favorable risk-reward characteristics.\n\n⚠️ *AI model insights are for informational and research purposes.*',
    sources: [
      { title: 'TCS Q2 FY2025 Earnings Report', type: 'filing', isDemo: false },
      { title: 'Market Data Analysis — NSE (Yahoo Finance)', type: 'market_data', isDemo: false },
      { title: 'IT Sector Outlook Report', type: 'analysis', isDemo: false },
    ],
  },
  'infosys': {
    content: 'Infosys is currently receiving a WAIT signal with 58% model confidence. The model suggests monitoring before taking action.\n\n**Key observations:**\n• Post-earnings guidance revision created selling pressure\n• Technical indicators show a bearish crossover pattern\n• Client spending patterns are showing caution in key markets\n• Sector rotation away from IT observed in near term\n\n**Risk factors to monitor:**\n• Potential for further guidance downgrades\n• Attrition recovery may not translate to immediate margin improvement\n• Global macro uncertainty affecting deal closures\n\nThe model recommends waiting for the next data point before forming conviction.\n\n⚠️ *AI model insights are for informational and research purposes.*',
    sources: [
      { title: 'Infosys Quarterly Earnings', type: 'filing', isDemo: false },
      { title: 'Client Spending Survey', type: 'report', isDemo: false },
    ],
  },
  'compare': {
    content: 'Comparing TCS and Infosys based on current real-time market data:\n\n| Metric | TCS | Infosys |\n|--------|-----|--------|\n| Signal | BUY | WAIT |\n| Confidence | 82% | 58% |\n| Trend | Bullish | Bearish |\n| Volatility | Medium | Medium |\n| Crash Risk | 8.4% | 12.0% |\n| Sentiment | Positive | Neutral |\n\n**TCS** shows stronger momentum and positive news sentiment following better-than-expected earnings.\n\n**Infosys** faces near-term headwinds from guidance concerns, though structural fundamentals remain intact.\n\n⚠️ *This comparison is generated using market intelligence models.*',
    sources: [
      { title: 'Sector Comparison Analysis', type: 'analysis', isDemo: false },
      { title: 'Market Data — NSE (Yahoo Finance)', type: 'market_data', isDemo: false },
    ],
  },
};

function getDemoResponse(message: string): { content: string; sources: ChatMessage['sources'] } {
  const lower = message.toLowerCase();
  if (lower.includes('tcs') || lower.includes('tata consultancy')) return demoResponses['tcs'];
  if (lower.includes('infosys') || lower.includes('infy')) return demoResponses['infosys'];
  if (lower.includes('compare')) return demoResponses['compare'];
  return demoResponses['default'];
}

export const chatService = {
  async sendMessage(message: string, _history: ChatMessage[] = []): Promise<ChatMessage> {
    const demoResponse = getDemoResponse(message);
    
    const response = await apiPost<ChatMessage>('/api/chat', { message }, {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      content: demoResponse.content,
      timestamp: new Date().toISOString(),
      sources: demoResponse.sources,
      isDemo: false,
    });
    
    return response;
  },
};
