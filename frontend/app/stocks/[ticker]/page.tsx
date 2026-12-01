'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { stockService } from '@/services/stockService';
import { getPrediction, getSHAPExplanation, getRiskAnalysis } from '@/data/mockPredictions';
import { getNewsByTicker } from '@/data/mockNews';
import { Stock, PredictionResult, SHAPExplanation, RiskAnalysis, NewsArticle, PricePoint, TimeRange } from '@/types';
import { 
  formatCurrency, 
  formatPercent, 
  formatLargeNumber, 
  getChangeColor, 
  getSignalBgColor,
  getSignalColor,
  DISCLAIMER
} from '@/lib/utils';
import PriceChart from '@/components/charts/PriceChart';
import VolumeChart from '@/components/charts/VolumeChart';
import AIReasoningSection from '@/components/ai/AIReasoningSection';
import SHAPExplanationSection from '@/components/ai/SHAPExplanation';
import RiskDashboard from '@/components/ai/RiskDashboard';
import ChartVisionSection from '@/components/ChartVisionSection';
import { predictionService } from '@/services/predictionService';
import { ChartVisionAnalysis, MultimodalPrediction } from '@/types';
import { 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  Brain, 
  ShieldAlert, 
  Newspaper, 
  ArrowLeft,
  Activity,
  Radio,
  RefreshCw,
  Eye
} from 'lucide-react';

export default function StockDetailPage() {
  const params = useParams();
  const router = useRouter();
  const ticker = (params?.ticker as string)?.toUpperCase();
  
  const [stock, setStock] = useState<Stock | null>(null);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [shap, setShap] = useState<SHAPExplanation | null>(null);
  const [risk, setRisk] = useState<RiskAnalysis | null>(null);
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [priceHistory, setPriceHistory] = useState<PricePoint[]>([]);
  const [chartAnalysis, setChartAnalysis] = useState<ChartVisionAnalysis | null>(null);
  const [multimodal, setMultimodal] = useState<MultimodalPrediction | null>(null);
  const [timeRange, setTimeRange] = useState<TimeRange>('1M');
  const [activeTab, setActiveTab] = useState<'overview' | 'ai' | 'vision' | 'risk' | 'news'>('overview');
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchStockData = useCallback(async (currentRange: TimeRange = '1M') => {
    if (!ticker) return;
    try {
      setIsRefreshing(true);
      const [fetchedStock, fetchedHistory, fetchedVision, fetchedMulti] = await Promise.all([
        stockService.getByTicker(ticker),
        stockService.getPriceHistory(ticker, currentRange),
        predictionService.getChartAnalysis(ticker),
        predictionService.getMultimodalPrediction(ticker)
      ]);

      if (fetchedStock) {
        setStock(fetchedStock);
        setPriceHistory(fetchedHistory);
        setPrediction(getPrediction(ticker));
        setShap(getSHAPExplanation(ticker));
        setRisk(getRiskAnalysis(ticker));
        setNews(getNewsByTicker(ticker));
        setChartAnalysis(fetchedVision);
        setMultimodal(fetchedMulti);
      }
    } catch (err) {
      console.error('Error fetching stock detail:', err);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, [ticker]);

  useEffect(() => {
    fetchStockData(timeRange);

    // Auto-refresh quote every 15 seconds
    const interval = setInterval(() => {
      fetchStockData(timeRange);
    }, 15000);

    return () => clearInterval(interval);
  }, [fetchStockData, timeRange]);

  const handleTimeRangeChange = async (newRange: string) => {
    const range = newRange as TimeRange;
    setTimeRange(range);
    const history = await stockService.getPriceHistory(ticker, range);
    setPriceHistory(history);
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Activity className="w-8 h-8 text-emerald-500 animate-spin" />
          <p className="text-slate-400 text-sm">Querying real-time market data & time-series for {ticker}...</p>
        </div>
      </div>
    );
  }

  if (!stock) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Stock Not Found</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-6">Could not find market data for ticker "{ticker}".</p>
        <button 
          onClick={() => router.push('/markets')}
          className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
        >
          Back to Markets
        </button>
      </div>
    );
  }

  const isPositiveChange = stock.change >= 0;

  return (
    <div className="space-y-6 pb-12">
      {/* Top Bar Navigation & Info */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => router.back()} 
            className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white w-fit transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <button
            onClick={() => fetchStockData(timeRange)}
            disabled={isRefreshing}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>Update Quote</span>
          </button>
        </div>
        
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{stock.name}</h1>
              <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded text-sm font-bold">
                {stock.ticker}
              </span>
              <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 rounded text-xs font-medium">
                {stock.exchange}
              </span>
              <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <Radio className="w-3 h-3 text-emerald-500 animate-pulse" />
                <span>{stock.isLive ? (stock.dataSource || 'Live Data: Yahoo Finance') : 'Offline Fallback'}</span>
              </span>
            </div>
            
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                {formatCurrency(stock.currentPrice, stock.currency)}
              </span>
              <div className={`flex items-center gap-1 font-semibold ${getChangeColor(stock.change)}`}>
                {isPositiveChange ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                <span className="text-lg">{isPositiveChange ? '+' : ''}{stock.change.toFixed(2)} ({formatPercent(stock.changePercent)})</span>
              </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
              <Clock className="w-3 h-3" /> Live feed connected • Historical 30-day time-series in PostgreSQL
            </p>
          </div>
          
          {prediction && (
            <div className={`flex flex-col items-center justify-center p-4 rounded-xl border ${getSignalBgColor(prediction.signal)} min-w-[170px]`}>
              <span className="text-xs uppercase font-semibold tracking-wider mb-1">AI Decision Signal</span>
              <span className={`text-2xl font-black ${getSignalColor(prediction.signal)}`}>
                {prediction.signal}
              </span>
              <span className="text-xs mt-1 font-semibold opacity-90">
                {Math.round((prediction.confidence > 1 ? prediction.confidence : prediction.confidence * 100))}% Model Confidence
              </span>
            </div>
          )}
        </div>
        
        {/* Real Key Fundamentals */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 glass-card rounded-xl p-4 border border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">Market Cap</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">{formatLargeNumber(stock.marketCap)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">Volume (24h)</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">{(stock.volume / 1000000).toFixed(2)}M</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">P/E Ratio (TTM)</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">{stock.pe > 0 ? stock.pe.toFixed(2) : 'N/A'}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">EPS (TTM)</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">{stock.eps ? stock.eps.toFixed(2) : 'N/A'}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">52W Low - High</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">{stock.weekLow52} - {stock.weekHigh52}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">Beta</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">{stock.beta ? stock.beta.toFixed(2) : '1.0'}</p>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="border-b border-slate-200 dark:border-slate-800">
        <nav className="flex gap-6">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === 'overview' 
                ? 'border-emerald-500 text-emerald-500' 
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            Overview & Technicals
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`pb-3 text-sm font-medium transition-colors border-b-2 flex items-center gap-2 ${
              activeTab === 'ai' 
                ? 'border-emerald-500 text-emerald-500' 
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <Brain className="w-4 h-4" />
            AI Reasoning & SHAP
          </button>
          <button
            onClick={() => setActiveTab('vision')}
            className={`pb-3 text-sm font-medium transition-colors border-b-2 flex items-center gap-2 ${
              activeTab === 'vision' 
                ? 'border-cyan-400 text-cyan-400' 
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <Eye className="w-4 h-4 text-cyan-400" />
            <span className="flex items-center gap-1.5">
              Chart Vision & Multimodal
              <span className="px-1.5 py-0.2 text-[10px] bg-cyan-500/20 text-cyan-300 rounded border border-cyan-500/30 font-semibold">
                NEW
              </span>
            </span>
          </button>
          <button
            onClick={() => setActiveTab('risk')}
            className={`pb-3 text-sm font-medium transition-colors border-b-2 flex items-center gap-2 ${
              activeTab === 'risk' 
                ? 'border-emerald-500 text-emerald-500' 
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            Risk Dashboard
          </button>
          <button
            onClick={() => setActiveTab('news')}
            className={`pb-3 text-sm font-medium transition-colors border-b-2 flex items-center gap-2 ${
              activeTab === 'news' 
                ? 'border-emerald-500 text-emerald-500' 
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <Newspaper className="w-4 h-4" />
            News Intelligence
          </button>
        </nav>
      </div>
      
      {/* Tab Content */}
      <div className="min-h-[500px]">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="glass-card border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Real Historical Price Action</h3>
                <span className="text-xs text-slate-400">Time-series from PostgreSQL ({priceHistory.length} data points)</span>
              </div>
              <PriceChart 
                data={priceHistory} 
                timeRange={timeRange} 
                onTimeRangeChange={handleTimeRangeChange} 
              />
            </div>
            
            <div className="glass-card border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Trading Volume</h3>
              <VolumeChart data={priceHistory} />
            </div>
          </div>
        )}
        
        {activeTab === 'ai' && prediction && shap && (
          <div className="space-y-8">
            <AIReasoningSection prediction={prediction} explanation={shap} />
            <SHAPExplanationSection explanation={shap} />
          </div>
        )}

        {activeTab === 'vision' && (
          <ChartVisionSection 
            chartAnalysis={chartAnalysis} 
            multimodal={multimodal} 
            ticker={ticker} 
          />
        )}
        
        {activeTab === 'risk' && risk && (
          <RiskDashboard risk={risk} />
        )}
        
        {activeTab === 'news' && (
          <div className="space-y-4">
            {news.length === 0 ? (
              <div className="p-8 text-center text-slate-500 dark:text-slate-400 glass-card border border-slate-200 dark:border-slate-800 rounded-xl">
                No recent news articles found for {ticker}.
              </div>
            ) : (
              news.map((article) => (
                <div 
                  key={article.id} 
                  className="glass-card border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-xl p-5 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                          {article.source}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {new Date(article.publishedAt).toLocaleDateString()}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                        {article.headline}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                        {article.summary}
                      </p>
                      
                      <div className="mt-4 flex items-center gap-2">
                        <span className="text-xs text-slate-500 dark:text-slate-400">Sentiment:</span>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                          article.sentiment === 'positive' ? 'bg-emerald-500/10 text-emerald-500' :
                          article.sentiment === 'negative' ? 'bg-red-500/10 text-red-500' :
                          'bg-amber-500/10 text-amber-500'
                        }`}>
                          {article.sentiment.charAt(0).toUpperCase() + article.sentiment.slice(1)} ({article.sentimentScore.toFixed(2)})
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
      
      {/* Footer Disclaimer */}
      <div className="pt-8 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 text-center">
        {DISCLAIMER}
      </div>
    </div>
  );
}
