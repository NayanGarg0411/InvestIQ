// ============================================================
// InvestIQ — Mock Predictions & Explanations Data
// ============================================================

import { PredictionResult, FeatureContribution, SHAPExplanation, RiskAnalysis } from '@/types';

export const mockPredictions: Record<string, PredictionResult> = {
  TCS: {
    ticker: 'TCS', timestamp: new Date().toISOString(), trend: 'UP', signal: 'BUY',
    confidence: 0.82, volatility: 'MEDIUM', crashProbability: 0.084,
    recoveryProbability: 0.76, sentimentScore: 0.71, expectedReturn: 0.045,
    timeHorizon: '1-2 weeks',
    reasons: [
      'Momentum has strengthened over the past 2 weeks',
      'Recent news sentiment is predominantly positive',
      'Trading volume has increased above 20-day average',
      'Volatility remains within the model\'s acceptable range',
      'Recent events have not increased modeled downside risk',
    ],
    riskFactors: [
      'Global IT spending uncertainty could impact large deals',
      'Currency fluctuation risk from USD/INR movements',
      'Market-wide correction risk remains present',
    ],
    modelUsed: 'Ensemble (XGBoost + LSTM)', isDemo: true,
  },
  INFY: {
    ticker: 'INFY', timestamp: new Date().toISOString(), trend: 'DOWN', signal: 'WAIT',
    confidence: 0.58, volatility: 'MEDIUM', crashProbability: 0.12,
    recoveryProbability: 0.68, sentimentScore: -0.15, expectedReturn: -0.018,
    timeHorizon: '1-2 weeks',
    reasons: [
      'Post-earnings guidance revision created selling pressure',
      'Technical indicators show bearish crossover',
      'Client spending patterns showing caution in key markets',
      'Sector rotation away from IT in near term',
    ],
    riskFactors: [
      'Further guidance downgrades possible',
      'Attrition recovery may not translate to margin improvement quickly',
      'Global macro uncertainty affecting deal closures',
    ],
    modelUsed: 'Ensemble (XGBoost + LSTM)', isDemo: true,
  },
  RELIANCE: {
    ticker: 'RELIANCE', timestamp: new Date().toISOString(), trend: 'SIDEWAYS', signal: 'HOLD',
    confidence: 0.65, volatility: 'MEDIUM', crashProbability: 0.095,
    recoveryProbability: 0.72, sentimentScore: 0.28, expectedReturn: 0.012,
    timeHorizon: '2-4 weeks',
    reasons: [
      'Retail and Jio segments showing strong growth',
      'Energy segment faces global price uncertainty',
      'Mixed institutional flow patterns',
      'Valuation metrics near fair value range',
      'Conglomerate structure provides diversification',
    ],
    riskFactors: [
      'Crude oil price volatility affects refining margins',
      'Telecom ARPU growth may slow',
      'Retail competition intensifying',
    ],
    modelUsed: 'Ensemble (XGBoost + GRU)', isDemo: true,
  },
  HDFCBANK: {
    ticker: 'HDFCBANK', timestamp: new Date().toISOString(), trend: 'UP', signal: 'BUY',
    confidence: 0.78, volatility: 'LOW', crashProbability: 0.052,
    recoveryProbability: 0.85, sentimentScore: 0.62, expectedReturn: 0.038,
    timeHorizon: '2-4 weeks',
    reasons: [
      'Banking sector index showing positive trend',
      'Credit growth indicators are strong',
      'Net interest margin stability post-merger',
      'Positive institutional buying patterns',
      'Low non-performing asset ratio trends',
    ],
    riskFactors: [
      'Post-merger integration risks still present',
      'RBI regulatory changes possible',
      'Rate cut cycle may compress margins eventually',
    ],
    modelUsed: 'Ensemble (LightGBM + LSTM)', isDemo: true,
  },
  ICICIBANK: {
    ticker: 'ICICIBANK', timestamp: new Date().toISOString(), trend: 'UP', signal: 'BUY',
    confidence: 0.74, volatility: 'LOW', crashProbability: 0.06,
    recoveryProbability: 0.82, sentimentScore: 0.55, expectedReturn: 0.032,
    timeHorizon: '2-4 weeks',
    reasons: [
      'Consistent asset quality improvement trend',
      'Strong retail loan book growth',
      'Digital banking initiatives gaining traction',
      'Positive earnings momentum',
    ],
    riskFactors: [
      'Competitive pressure from fintech companies',
      'Exposure to unsecured lending segment',
      'Regulatory environment uncertainty',
    ],
    modelUsed: 'Ensemble (XGBoost + LSTM)', isDemo: true,
  },
  ITC: {
    ticker: 'ITC', timestamp: new Date().toISOString(), trend: 'SIDEWAYS', signal: 'HOLD',
    confidence: 0.62, volatility: 'LOW', crashProbability: 0.045,
    recoveryProbability: 0.88, sentimentScore: 0.35, expectedReturn: 0.015,
    timeHorizon: '1-3 months',
    reasons: [
      'FMCG segment growth continues strongly',
      'Cigarette volume growth stable',
      'Hotels segment showing post-pandemic recovery',
      'Agri-business seasonal patterns positive',
      'Defensive stock characteristics attractive in current market',
    ],
    riskFactors: [
      'Tobacco regulation risk always present',
      'FMCG margin pressure from raw material costs',
      'Hotel business cyclicality',
    ],
    modelUsed: 'Ensemble (Random Forest + GRU)', isDemo: true,
  },
  TATAMOTORS: {
    ticker: 'TATAMOTORS', timestamp: new Date().toISOString(), trend: 'DOWN', signal: 'SELL',
    confidence: 0.71, volatility: 'HIGH', crashProbability: 0.18,
    recoveryProbability: 0.58, sentimentScore: -0.42, expectedReturn: -0.035,
    timeHorizon: '1-2 weeks',
    reasons: [
      'JLR sales showing weakness in key European markets',
      'EV competition intensifying globally',
      'Technical breakdown below key support levels',
      'Negative news flow regarding supply chain disruptions',
      'Rising input costs impacting operating margins',
    ],
    riskFactors: [
      'Further JLR demand deterioration possible',
      'Currency risk from GBP/USD movements',
      'High capital expenditure requirements for EV transition',
    ],
    modelUsed: 'Ensemble (XGBoost + LSTM)', isDemo: true,
  },
  NVDA: {
    ticker: 'NVDA', timestamp: new Date().toISOString(), trend: 'UP', signal: 'BUY',
    confidence: 0.85, volatility: 'HIGH', crashProbability: 0.14,
    recoveryProbability: 0.72, sentimentScore: 0.88, expectedReturn: 0.068,
    timeHorizon: '1-3 months',
    reasons: [
      'AI infrastructure spending boom shows no signs of slowing',
      'Data center revenue acceleration well above expectations',
      'Strong forward guidance from management',
      'Institutional accumulation patterns very strong',
      'Product pipeline (Blackwell) remains industry-leading',
    ],
    riskFactors: [
      'Elevated valuation creates downside risk on any miss',
      'Export restrictions to China may impact revenue',
      'Customer concentration risk',
      'Potential for AI spending cycle to moderate',
    ],
    modelUsed: 'Ensemble (XGBoost + Transformer)', isDemo: true,
  },
};

export const mockSHAPExplanations: Record<string, SHAPExplanation> = {
  TCS: {
    ticker: 'TCS',
    features: [
      { feature: 'Price Momentum (14d)', impact: 0.82, direction: 'positive', importance: 'high', description: 'Strong upward price momentum over the past 14 trading days' },
      { feature: 'News Sentiment Score', impact: 0.68, direction: 'positive', importance: 'high', description: 'Aggregate sentiment from recent news articles is positive' },
      { feature: 'Volume Trend', impact: 0.55, direction: 'positive', importance: 'medium', description: 'Trading volume has increased relative to 20-day average' },
      { feature: 'Relative Strength Index', impact: 0.42, direction: 'positive', importance: 'medium', description: 'RSI indicates the stock is not overbought' },
      { feature: 'Volatility (30d)', impact: -0.35, direction: 'negative', importance: 'medium', description: 'Moderate volatility slightly reduces confidence' },
      { feature: 'Sector Performance', impact: 0.38, direction: 'positive', importance: 'medium', description: 'IT sector showing relative strength vs broader market' },
      { feature: 'Fundamental Score', impact: 0.45, direction: 'positive', importance: 'medium', description: 'PE ratio and earnings growth support current valuation' },
      { feature: 'Macro Risk Index', impact: -0.28, direction: 'negative', importance: 'low', description: 'Global macro uncertainty provides slight headwind' },
      { feature: 'Institutional Flow', impact: 0.32, direction: 'positive', importance: 'low', description: 'Net institutional buying observed in recent sessions' },
      { feature: 'Currency Impact', impact: -0.15, direction: 'negative', importance: 'low', description: 'USD/INR movements have mild negative impact on outlook' },
    ],
    baseValue: 0.5, outputValue: 0.82, modelType: 'XGBoost + LSTM Ensemble',
    timestamp: new Date().toISOString(), isDemo: true,
  },
  HDFCBANK: {
    ticker: 'HDFCBANK',
    features: [
      { feature: 'Credit Growth', impact: 0.72, direction: 'positive', importance: 'high', description: 'Bank credit growth rate above industry average' },
      { feature: 'Net Interest Margin', impact: 0.65, direction: 'positive', importance: 'high', description: 'NIM stability post-merger is a positive signal' },
      { feature: 'Asset Quality (NPA)', impact: 0.58, direction: 'positive', importance: 'high', description: 'Gross NPA ratio trending downward' },
      { feature: 'Sector Momentum', impact: 0.48, direction: 'positive', importance: 'medium', description: 'Banking sector index showing uptrend' },
      { feature: 'Price Momentum (14d)', impact: 0.42, direction: 'positive', importance: 'medium', description: 'Positive short-term price momentum' },
      { feature: 'Volatility (30d)', impact: 0.15, direction: 'positive', importance: 'low', description: 'Low volatility supports stability signal' },
      { feature: 'Regulatory Risk', impact: -0.22, direction: 'negative', importance: 'low', description: 'Potential RBI policy changes create mild uncertainty' },
      { feature: 'Merger Integration', impact: -0.18, direction: 'negative', importance: 'low', description: 'Post-merger integration still ongoing' },
    ],
    baseValue: 0.5, outputValue: 0.78, modelType: 'LightGBM + LSTM Ensemble',
    timestamp: new Date().toISOString(), isDemo: true,
  },
  TATAMOTORS: {
    ticker: 'TATAMOTORS',
    features: [
      { feature: 'Price Momentum (14d)', impact: -0.68, direction: 'negative', importance: 'high', description: 'Strong downward momentum over recent sessions' },
      { feature: 'News Sentiment Score', impact: -0.55, direction: 'negative', importance: 'high', description: 'Negative news regarding supply chain and competition' },
      { feature: 'Volatility (30d)', impact: -0.52, direction: 'negative', importance: 'high', description: 'High volatility increases risk assessment' },
      { feature: 'Volume Spike', impact: -0.35, direction: 'negative', importance: 'medium', description: 'Above-average volume on down days suggests selling pressure' },
      { feature: 'Support Level Break', impact: -0.42, direction: 'negative', importance: 'medium', description: 'Price broke below key technical support level' },
      { feature: 'EV Competition', impact: -0.28, direction: 'negative', importance: 'medium', description: 'Increasing competition in EV segment globally' },
      { feature: 'Macro Risk Index', impact: -0.22, direction: 'negative', importance: 'low', description: 'Global auto sector facing cyclical headwinds' },
      { feature: 'Currency Risk', impact: -0.18, direction: 'negative', importance: 'low', description: 'GBP weakness affecting JLR profitability' },
    ],
    baseValue: 0.5, outputValue: 0.29, modelType: 'XGBoost + LSTM Ensemble',
    timestamp: new Date().toISOString(), isDemo: true,
  },
};

export const mockRiskAnalysis: Record<string, RiskAnalysis> = {
  TCS: {
    ticker: 'TCS', overallRiskScore: 38, volatilityLevel: 'MEDIUM',
    crashProbability: 0.084, recoveryProbability: 0.76,
    marketRisk: 'MEDIUM', sectorRisk: 'LOW', newsRisk: 'LOW',
    liquidityRisk: 'LOW', valuationRisk: 'MEDIUM',
    maxDrawdown: -12.5, sharpeRatio: 1.42, valueAtRisk: -3.2, isDemo: true,
  },
  INFY: {
    ticker: 'INFY', overallRiskScore: 52, volatilityLevel: 'MEDIUM',
    crashProbability: 0.12, recoveryProbability: 0.68,
    marketRisk: 'MEDIUM', sectorRisk: 'MEDIUM', newsRisk: 'MEDIUM',
    liquidityRisk: 'LOW', valuationRisk: 'MEDIUM',
    maxDrawdown: -18.3, sharpeRatio: 0.95, valueAtRisk: -4.8, isDemo: true,
  },
  RELIANCE: {
    ticker: 'RELIANCE', overallRiskScore: 45, volatilityLevel: 'MEDIUM',
    crashProbability: 0.095, recoveryProbability: 0.72,
    marketRisk: 'MEDIUM', sectorRisk: 'MEDIUM', newsRisk: 'MEDIUM',
    liquidityRisk: 'LOW', valuationRisk: 'MEDIUM',
    maxDrawdown: -15.2, sharpeRatio: 1.18, valueAtRisk: -3.8, isDemo: true,
  },
  HDFCBANK: {
    ticker: 'HDFCBANK', overallRiskScore: 28, volatilityLevel: 'LOW',
    crashProbability: 0.052, recoveryProbability: 0.85,
    marketRisk: 'LOW', sectorRisk: 'LOW', newsRisk: 'LOW',
    liquidityRisk: 'LOW', valuationRisk: 'LOW',
    maxDrawdown: -8.7, sharpeRatio: 1.65, valueAtRisk: -2.1, isDemo: true,
  },
  TATAMOTORS: {
    ticker: 'TATAMOTORS', overallRiskScore: 72, volatilityLevel: 'HIGH',
    crashProbability: 0.18, recoveryProbability: 0.58,
    marketRisk: 'HIGH', sectorRisk: 'HIGH', newsRisk: 'HIGH',
    liquidityRisk: 'MEDIUM', valuationRisk: 'MEDIUM',
    maxDrawdown: -28.5, sharpeRatio: 0.52, valueAtRisk: -7.8, isDemo: true,
  },
  NVDA: {
    ticker: 'NVDA', overallRiskScore: 55, volatilityLevel: 'HIGH',
    crashProbability: 0.14, recoveryProbability: 0.72,
    marketRisk: 'MEDIUM', sectorRisk: 'MEDIUM', newsRisk: 'LOW',
    liquidityRisk: 'LOW', valuationRisk: 'HIGH',
    maxDrawdown: -22.4, sharpeRatio: 1.85, valueAtRisk: -5.5, isDemo: true,
  },
};

export function getPrediction(ticker: string): PredictionResult {
  return mockPredictions[ticker] || {
    ticker, timestamp: new Date().toISOString(), trend: 'SIDEWAYS', signal: 'HOLD',
    confidence: 0.50, volatility: 'MEDIUM', crashProbability: 0.10,
    recoveryProbability: 0.70, sentimentScore: 0.0, expectedReturn: 0.0,
    timeHorizon: '1-2 weeks',
    reasons: ['Insufficient data for high-confidence prediction', 'Model is using default parameters'],
    riskFactors: ['Limited historical data available', 'No sector-specific model trained yet'],
    modelUsed: 'Default Ensemble', isDemo: true,
  };
}

export function getSHAPExplanation(ticker: string): SHAPExplanation {
  return mockSHAPExplanations[ticker] || {
    ticker,
    features: [
      { feature: 'Price Momentum', impact: 0.3, direction: 'positive', importance: 'medium', description: 'Default momentum analysis' },
      { feature: 'Volume', impact: 0.2, direction: 'positive', importance: 'low', description: 'Default volume analysis' },
      { feature: 'Volatility', impact: -0.15, direction: 'negative', importance: 'low', description: 'Default volatility assessment' },
    ],
    baseValue: 0.5, outputValue: 0.5, modelType: 'Default Model',
    timestamp: new Date().toISOString(), isDemo: true,
  };
}

export function getRiskAnalysis(ticker: string): RiskAnalysis {
  return mockRiskAnalysis[ticker] || {
    ticker, overallRiskScore: 50, volatilityLevel: 'MEDIUM',
    crashProbability: 0.10, recoveryProbability: 0.70,
    marketRisk: 'MEDIUM', sectorRisk: 'MEDIUM', newsRisk: 'MEDIUM',
    liquidityRisk: 'MEDIUM', valuationRisk: 'MEDIUM',
    maxDrawdown: -15.0, sharpeRatio: 1.0, valueAtRisk: -4.0, isDemo: true,
  };
}
