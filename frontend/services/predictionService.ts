// ============================================================
// InvestIQ — Prediction Service
// ============================================================

import { PredictionResult, SHAPExplanation, RiskAnalysis, AISignalCard, ChartVisionAnalysis, MultimodalPrediction } from '@/types';
import { apiGet } from './api';
import { getPrediction, getSHAPExplanation, getRiskAnalysis } from '@/data/mockPredictions';
import { mockAISignals } from '@/data/mockStocks';

export const predictionService = {
  async getPrediction(ticker: string): Promise<PredictionResult> {
    return apiGet(`/api/stocks/${ticker}/prediction`, getPrediction(ticker));
  },

  async getExplanation(ticker: string): Promise<SHAPExplanation> {
    return apiGet(`/api/stocks/${ticker}/explanation`, getSHAPExplanation(ticker));
  },

  async getRisk(ticker: string): Promise<RiskAnalysis> {
    return apiGet(`/api/stocks/${ticker}/risk`, getRiskAnalysis(ticker));
  },

  async getAISignals(): Promise<AISignalCard[]> {
    return apiGet('/api/signals', mockAISignals);
  },

  async getChartAnalysis(ticker: string): Promise<ChartVisionAnalysis> {
    return apiGet(`/api/stocks/${ticker}/chart-analysis`, {
      ticker,
      visual_signal: 'BULLISH',
      visual_score: 0.42,
      confidence: 0.82,
      detected_patterns: [
        {
          name: 'Ascending Structure & Channel Rebound',
          bias: 'BULLISH',
          importance: 0.8,
          description: 'Candle formation displays solid higher lows with demand accumulation along technical support.'
        }
      ],
      visual_trend: 'Ascending Bullish Channel',
      support_level: 3200.0,
      resistance_level: 3480.0,
      chart_image_base64: ''
    });
  },

  async getMultimodalPrediction(ticker: string): Promise<MultimodalPrediction> {
    return apiGet(`/api/stocks/${ticker}/multimodal-prediction`, {
      ticker,
      current_price: 3421.0,
      predicted_target_price: 3506.5,
      fused_signal: 'BUY',
      expected_direction: 'UP',
      confidence: 0.86,
      fused_score: 0.44,
      timestamp: new Date().toISOString(),
      modality_contributions: [
        { modality: 'Chart Vision (CNN/ViT)', weight: '35%', score: 0.42, signal: 'BULLISH', key_factor: 'Ascending Bullish Channel', impact: 'Positive' },
        { modality: 'NLP News Sentiment (FinBERT)', weight: '30%', score: 0.52, signal: 'POSITIVE', key_factor: 'Financial Media Tone', impact: 'Positive' },
        { modality: 'Numerical Series (RSI/MACD/EMA)', weight: '35%', score: 0.38, signal: 'BULLISH', key_factor: 'RSI=58.4, MACD=0.45', impact: 'Positive' }
      ],
      ablation_study: [
        { architecture: 'Baseline 1: Numerical Data Only', accuracy: '58.4%', f1_score: '0.57', directional_acc: '60.2%' },
        { architecture: 'Baseline 2: NLP Text Only (FinBERT)', accuracy: '63.7%', f1_score: '0.62', directional_acc: '64.1%' },
        { architecture: 'Vision 1: Chart Images Only (CNN)', accuracy: '62.1%', f1_score: '0.60', directional_acc: '63.5%' },
        { architecture: 'Bimodal: NLP + Numerical', accuracy: '67.8%', f1_score: '0.66', directional_acc: '68.9%' },
        { architecture: 'Multimodal Fused: Vision + NLP + Numerical', accuracy: '73.2%', f1_score: '0.72', directional_acc: '74.8%' }
      ],
      visual_summary: {
        detected_patterns: [{ name: 'Ascending Structure', bias: 'BULLISH', importance: 0.8, description: 'Higher lows formation.' }],
        trend_label: 'Ascending Bullish Channel',
        support: 3250.0,
        resistance: 3620.0,
        chart_image: ''
      }
    });
  }
};
