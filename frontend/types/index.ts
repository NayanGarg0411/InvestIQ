// ============================================================
// InvestIQ — Core Type Definitions
// ============================================================

export interface Stock {
  ticker: string;
  name: string;
  exchange: string;
  sector: string;
  industry: string;
  currency: string;
  currentPrice: number;
  previousClose: number;
  change: number;
  changePercent: number;
  dayHigh: number;
  dayLow: number;
  weekHigh52: number;
  weekLow52: number;
  volume: number;
  avgVolume: number;
  marketCap: number;
  pe: number;
  eps: number;
  dividend: number;
  beta: number;
  description: string;
  logo?: string;
  isLive?: boolean;
  dataSource?: string;
  lastUpdated?: string;
}

export interface MarketIndex {
  name: string;
  ticker: string;
  value: number;
  change: number;
  changePercent: number;
  region: 'India' | 'US' | 'Global';
  isLive?: boolean;
  dataSource?: string;
  lastUpdated?: string;
}

export interface PricePoint {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  isLive?: boolean;
  dataSource?: string;
}

export interface PredictionResult {
  ticker: string;
  timestamp: string;
  trend: 'UP' | 'DOWN' | 'SIDEWAYS';
  signal: 'BUY' | 'SELL' | 'HOLD' | 'WAIT';
  confidence: number;
  volatility: 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';
  crashProbability: number;
  recoveryProbability: number;
  sentimentScore: number;
  expectedReturn: number;
  timeHorizon: string;
  reasons: string[];
  riskFactors: string[];
  modelUsed: string;
  isDemo?: boolean;
}

export interface FeatureContribution {
  feature: string;
  impact: number; // -1 to 1
  direction: 'positive' | 'negative';
  importance: 'high' | 'medium' | 'low';
  description: string;
}

export interface SHAPExplanation {
  ticker: string;
  features: FeatureContribution[];
  baseValue: number;
  outputValue: number;
  modelType: string;
  timestamp: string;
  isDemo?: boolean;
}

export interface ChartPattern {
  name: string;
  bias: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  importance: number;
  description: string;
}

export interface ChartVisionAnalysis {
  ticker: string;
  visual_signal: 'BULLISH' | 'BEARISH' | 'CONSOLIDATION';
  visual_score: number;
  confidence: number;
  detected_patterns: ChartPattern[];
  visual_trend: string;
  support_level: number;
  resistance_level: number;
  chart_image_base64: string;
  feature_vector?: {
    visual_momentum: number;
    pattern_strength: number;
    wick_rejection_ratio: number;
    channel_position: number;
  };
}

export interface ModalityContribution {
  modality: string;
  weight: string;
  score: number;
  signal: string;
  key_factor: string;
  impact: 'Positive' | 'Negative' | 'Neutral';
}

export interface AblationBenchmark {
  architecture: string;
  accuracy: string;
  f1_score: string;
  directional_acc: string;
}

export interface MultimodalPrediction {
  ticker: string;
  current_price: number;
  predicted_target_price: number;
  fused_signal: 'BUY' | 'SELL' | 'HOLD';
  expected_direction: 'UP' | 'DOWN' | 'SIDEWAYS';
  confidence: number;
  fused_score: number;
  timestamp: string;
  modality_contributions: ModalityContribution[];
  ablation_study: AblationBenchmark[];
  visual_summary: {
    detected_patterns: ChartPattern[];
    trend_label: string;
    support: number;
    resistance: number;
    chart_image: string;
  };
}

export interface RiskAnalysis {
  ticker: string;
  overallRiskScore: number; // 0-100
  volatilityLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';
  crashProbability: number;
  recoveryProbability: number;
  marketRisk: 'LOW' | 'MEDIUM' | 'HIGH';
  sectorRisk: 'LOW' | 'MEDIUM' | 'HIGH';
  newsRisk: 'LOW' | 'MEDIUM' | 'HIGH';
  liquidityRisk: 'LOW' | 'MEDIUM' | 'HIGH';
  valuationRisk: 'LOW' | 'MEDIUM' | 'HIGH';
  maxDrawdown: number;
  sharpeRatio: number;
  valueAtRisk: number;
  isDemo?: boolean;
}

export interface NewsArticle {
  id: string;
  headline: string;
  summary: string;
  source: string;
  url: string;
  publishedAt: string;
  relatedTickers: string[];
  sentiment: 'positive' | 'neutral' | 'negative';
  sentimentScore: number;
  estimatedImpact: 'low' | 'medium' | 'high';
  category: string;
  isDemo?: boolean;
}

export interface MarketEvent {
  id: string;
  title: string;
  description: string;
  category: 'geopolitical' | 'economic' | 'earnings' | 'regulatory' | 'corporate' | 'natural' | 'policy' | 'technology';
  timestamp: string;
  affectedSectors: string[];
  affectedTickers: string[];
  sentiment: 'positive' | 'neutral' | 'negative';
  impactScore: number;
  aiInterpretation: string;
  isDemo?: boolean;
}

export interface AISignalCard {
  ticker: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  signal: 'BUY' | 'SELL' | 'HOLD' | 'WAIT';
  confidence: number;
  trend: 'Bullish' | 'Bearish' | 'Sideways';
  volatility: 'LOW' | 'MEDIUM' | 'HIGH';
  crashRisk: 'LOW' | 'MEDIUM' | 'HIGH';
  sentiment: 'positive' | 'neutral' | 'negative';
  explanation: string;
  reasons: string[];
  sector: string;
  isDemo?: boolean;
}

export interface PortfolioHolding {
  ticker: string;
  name: string;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
  investedValue: number;
  currentValue: number;
  pnl: number;
  pnlPercent: number;
  dayChange: number;
  dayChangePercent: number;
  signal: 'BUY' | 'SELL' | 'HOLD' | 'WAIT';
  sector: string;
}

export interface Portfolio {
  totalInvested: number;
  currentValue: number;
  totalPnl: number;
  totalPnlPercent: number;
  dayChange: number;
  dayChangePercent: number;
  holdings: PortfolioHolding[];
  sectorAllocation: { sector: string; value: number; percentage: number }[];
  insights: string[];
}

export interface WatchlistItem {
  ticker: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  signal: 'BUY' | 'SELL' | 'HOLD' | 'WAIT';
  confidence: number;
  sentiment: 'positive' | 'neutral' | 'negative';
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  addedAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  sources?: ChatSource[];
  isDemo?: boolean;
}

export interface ChatSource {
  title: string;
  type: 'filing' | 'news' | 'market_data' | 'analysis' | 'report' | 'prediction';
  url?: string;
  isDemo?: boolean;
}

export interface UserPreferences {
  riskAppetite: 'conservative' | 'moderate' | 'aggressive';
  investmentHorizon: 'short' | 'medium' | 'long';
  budget: number;
  preferredSectors: string[];
  theme: 'dark' | 'light';
  notifications: boolean;
}

export interface ModelMetrics {
  modelName: string;
  accuracy: number;
  mae: number;
  rmse: number;
  precision: number;
  recall: number;
  f1: number;
  directionalAccuracy: number;
  lastTrainingDate: string;
  status: 'active' | 'training' | 'failed' | 'stale';
  isDemo: boolean;
}

export interface SystemStatus {
  api: 'online' | 'degraded' | 'offline';
  database: 'online' | 'degraded' | 'offline';
  redis: 'online' | 'degraded' | 'offline';
  mlService: 'online' | 'degraded' | 'offline';
  ragService: 'online' | 'degraded' | 'offline';
  dataFreshness: string;
  lastUpdate: string;
  apiRequests24h: number;
  errors24h: number;
  avgLatencyMs: number;
}

export type TimeRange = '1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | '3Y' | '5Y';
export type SignalType = 'BUY' | 'SELL' | 'HOLD' | 'WAIT';
export type SentimentType = 'positive' | 'neutral' | 'negative';
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';

// Type aliases for compatibility across components
export type AISignal = AISignalCard & {
  companyName?: string;
  currentPrice?: number;
  priceChange?: number;
  priceChangePercent?: number;
  expectedDirection?: string;
};
export type StockInfo = Stock & {
  price?: number;
  signal?: string;
  sentiment?: string;
};
