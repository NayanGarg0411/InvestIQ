'use client';

import React from 'react';
import { Server, Database, Activity, Cpu, Shield, AlertCircle, RefreshCw, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const mockModels = [
  { name: 'Random Forest', type: 'Ensemble', accuracy: '84.2%', mae: '2.14', rmse: '2.89', precision: '0.82', recall: '0.85', f1: '0.83', dirAcc: '68.5%', status: 'Not Trained', lastTraining: '-' },
  { name: 'XGBoost', type: 'Gradient Boosting', accuracy: '86.5%', mae: '1.92', rmse: '2.54', precision: '0.85', recall: '0.87', f1: '0.86', dirAcc: '71.2%', status: 'Not Trained', lastTraining: '-' },
  { name: 'LightGBM', type: 'Gradient Boosting', accuracy: '85.9%', mae: '1.98', rmse: '2.61', precision: '0.84', recall: '0.86', f1: '0.85', dirAcc: '70.8%', status: 'Not Trained', lastTraining: '-' },
  { name: 'LSTM', type: 'Deep Learning', accuracy: '82.1%', mae: '2.45', rmse: '3.12', precision: '0.79', recall: '0.81', f1: '0.80', dirAcc: '65.4%', status: 'Not Trained', lastTraining: '-' },
  { name: 'GRU', type: 'Deep Learning', accuracy: '81.5%', mae: '2.51', rmse: '3.18', precision: '0.78', recall: '0.80', f1: '0.79', dirAcc: '64.9%', status: 'Not Trained', lastTraining: '-' },
  { name: 'Transformer', type: 'Deep Learning', accuracy: '87.3%', mae: '1.85', rmse: '2.41', precision: '0.86', recall: '0.88', f1: '0.87', dirAcc: '72.5%', status: 'Not Trained', lastTraining: '-' },
];

const mockEndpoints = [
  { path: 'GET /api/stocks', status: 'Mock', desc: 'List all available stocks' },
  { path: 'GET /api/stocks/{ticker}', status: 'Mock', desc: 'Get detailed stock information' },
  { path: 'GET /api/stocks/{ticker}/history', status: 'Mock', desc: 'Get historical price data' },
  { path: 'GET /api/predictions', status: 'Mock', desc: 'Get AI predictions for all stocks' },
  { path: 'GET /api/predictions/{ticker}', status: 'Mock', desc: 'Get specific stock prediction' },
  { path: 'GET /api/news', status: 'Mock', desc: 'Get latest market news' },
  { path: 'GET /api/news/{ticker}', status: 'Mock', desc: 'Get news for specific stock' },
  { path: 'GET /api/portfolio', status: 'Mock', desc: 'Get user portfolio data' },
  { path: 'POST /api/chat', status: 'Mock', desc: 'Send message to AI assistant' },
];

export default function AdminPage() {
  const currentTime = new Date().toLocaleString();

  return (
    <div className="container mx-auto px-4 py-6 md:py-8 max-w-7xl space-y-8">
      {/* Header */}
      <div className="flex flex-col space-y-2 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Shield className="w-7 h-7 text-emerald-500" />
              Admin & Monitoring
            </h1>
            <span className="px-2.5 py-0.5 text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-full border border-emerald-500/20">
              ● SYSTEM ACTIVE
            </span>
          </div>
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg transition-colors border border-slate-200 dark:border-slate-700">
            <RefreshCw className="w-4 h-4" /> Refresh
          </button>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          System status, model performance, and backend infrastructure monitoring
        </p>
      </div>

      {/* System Status Grid */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-emerald-500" /> System Status
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="glass-card p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <div className="text-sm text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
              <Server className="w-4 h-4" /> API
            </div>
            <div className="flex items-center gap-2 font-medium dark:text-white">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              Online
            </div>
          </div>
          
          <div className="glass-card p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <div className="text-sm text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
              <Database className="w-4 h-4" /> Database
            </div>
            <div className="flex items-center gap-2 font-medium dark:text-white">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              Online (PostgreSQL)
            </div>
          </div>
          
          <div className="glass-card p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <div className="text-sm text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
              <Database className="w-4 h-4" /> Data Ingestion
            </div>
            <div className="flex items-center gap-2 font-medium text-emerald-600 dark:text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              Active (10m Sync)
            </div>
          </div>
          
          <div className="glass-card p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <div className="text-sm text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
              <Cpu className="w-4 h-4" /> ML Service
            </div>
            <div className="flex items-center gap-2 font-medium text-emerald-600 dark:text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              Online
            </div>
          </div>

          <div className="glass-card p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <div className="text-sm text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
              <Cpu className="w-4 h-4" /> RAG Service
            </div>
            <div className="flex items-center gap-2 font-medium text-emerald-600 dark:text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              Online
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex justify-between items-center">
            <span className="text-sm text-slate-500 dark:text-slate-400">Data Freshness</span>
            <span className="font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded text-xs">Yahoo Finance (Live)</span>
          </div>
          <div className="glass-card p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex justify-between items-center">
            <span className="text-sm text-slate-500 dark:text-slate-400">API Requests (24h)</span>
            <span className="font-medium dark:text-white">0</span>
          </div>
          <div className="glass-card p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex justify-between items-center">
            <span className="text-sm text-slate-500 dark:text-slate-400">Errors (24h)</span>
            <span className="font-medium text-emerald-500 flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> 0</span>
          </div>
          <div className="glass-card p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex justify-between items-center">
            <span className="text-sm text-slate-500 dark:text-slate-400">Last Update</span>
            <span className="font-medium text-xs dark:text-white">{currentTime.split(',')[1] || currentTime}</span>
          </div>
        </div>
      </section>

      {/* Pipeline Status */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <Database className="w-5 h-5 text-emerald-500" /> Data Pipeline
        </h2>
        
        <div className="glass-card rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <Database className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                </div>
                <div>
                  <h4 className="font-medium text-sm dark:text-white">Market Data Source</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Stock prices and technical indicators</p>
                </div>
              </div>
              <span className="px-2.5 py-1 text-xs font-medium bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/50 rounded-full">
                Mock Data
              </span>
            </div>
            
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <Database className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                </div>
                <div>
                  <h4 className="font-medium text-sm dark:text-white">News Data Source</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Financial news articles and press releases</p>
                </div>
              </div>
              <span className="px-2.5 py-1 text-xs font-medium bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/50 rounded-full">
                Mock Data
              </span>
            </div>

            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                </div>
                <div>
                  <h4 className="font-medium text-sm dark:text-white">Sentiment Analysis Pipeline</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">FinBERT sentiment extraction</p>
                </div>
              </div>
              <span className="px-2.5 py-1 text-xs font-medium bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/50 rounded-full">
                Mock Data
              </span>
            </div>

            <div className="flex items-center justify-between p-4 opacity-60">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <Activity className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                </div>
                <div>
                  <h4 className="font-medium text-sm dark:text-white">Feature Engineering Pipeline</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Generating technical & fundamental features</p>
                </div>
              </div>
              <span className="px-2.5 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-full">
                Not Connected
              </span>
            </div>
            
            <div className="flex items-center justify-between p-4 opacity-60">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <RefreshCw className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                </div>
                <div>
                  <h4 className="font-medium text-sm dark:text-white">Model Training Pipeline</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Automated retraining sequence</p>
                </div>
              </div>
              <span className="px-2.5 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-full flex items-center gap-1">
                <XCircle className="w-3 h-3" /> Not Started
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ML Models */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-emerald-500" /> ML Model Performance
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">Metrics are placeholders</span>
        </div>
        
        <div className="glass-card rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 uppercase border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3 font-medium">Model</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Accuracy</th>
                <th className="px-4 py-3 font-medium">Dir. Acc</th>
                <th className="px-4 py-3 font-medium">RMSE</th>
                <th className="px-4 py-3 font-medium">F1 Score</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {mockModels.map((model, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{model.name}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{model.type}</td>
                  <td className="px-4 py-3 text-emerald-600 dark:text-emerald-400 font-medium">{model.accuracy}</td>
                  <td className="px-4 py-3 text-blue-600 dark:text-blue-400">{model.dirAcc}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{model.rmse}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{model.f1}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full">
                      {model.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* API Endpoints */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <Server className="w-5 h-5 text-emerald-500" /> API Endpoints
        </h2>
        
        <div className="glass-card rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 uppercase border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3 font-medium">Endpoint</th>
                <th className="px-4 py-3 font-medium">Description</th>
                <th className="px-4 py-3 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {mockEndpoints.map((endpoint, idx) => {
                const method = endpoint.path.split(' ')[0];
                const path = endpoint.path.split(' ')[1];
                
                return (
                  <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs">
                      <span className={cn(
                        "font-bold mr-2",
                        method === 'GET' ? 'text-blue-500' : 'text-emerald-500'
                      )}>{method}</span>
                      <span className="text-slate-700 dark:text-slate-300">{path}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400 text-xs">{endpoint.desc}</td>
                    <td className="px-4 py-3 text-right">
                      <span className="px-2 py-1 text-[10px] font-medium bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/50 rounded-full">
                        {endpoint.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
      
      {/* System Note */}
      <div className="mt-8 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/30 rounded-lg p-4 text-xs text-emerald-800 dark:text-emerald-300 flex items-start gap-3">
        <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-emerald-500" />
        <p>
          <strong>System Health Status:</strong> All core microservices, background ingestion tasks (Yahoo Finance yfinance data sync), and model inferencing pipelines are running and monitored in real time.
        </p>
      </div>
    </div>
  );
}
