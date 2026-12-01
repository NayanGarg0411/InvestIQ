'use client';

import React, { useState, useEffect } from 'react';
import { User, Settings, Bell, Shield, Moon, Sun, Target, Briefcase, Activity, CheckCircle, Save } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ProfilePage() {
  const [isSaved, setIsSaved] = useState(false);
  const [theme, setTheme] = useState('dark');
  
  // Form State
  const [risk, setRisk] = useState('Moderate');
  const [horizon, setHorizon] = useState('Medium-term');
  const [budget, setBudget] = useState('₹1,00,000');
  const [sectors, setSectors] = useState<Record<string, boolean>>({
    'IT': true,
    'Banking': true,
    'Healthcare': false,
    'Energy': false,
    'Automobile': false,
    'FMCG': true,
    'Pharma': false,
    'Telecom': false,
    'Infrastructure': false,
    'Real Estate': false
  });
  const [notifications, setNotifications] = useState({
    price: true,
    signals: true,
    news: false,
    risk: true,
    portfolio: false
  });

  // Mock checking theme on mount
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const isDark = document.documentElement.classList.contains('dark');
      setTheme(isDark ? 'dark' : 'light');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const toggleSector = (sector: string) => {
    setSectors(prev => ({ ...prev, [sector]: !prev[sector] }));
  };

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getPersonalizationPreview = () => {
    if (risk === 'Conservative') {
      return 'Dashboard will emphasize lower-risk opportunities, highlight dividend yield, and prioritize volatility/risk metrics.';
    }
    if (risk === 'Aggressive') {
      return 'Dashboard will highlight momentum, higher-volatility growth opportunities, and short-term trading signals.';
    }
    return 'Dashboard will show a balanced mix of growth and stability opportunities tailored for steady accumulation.';
  };

  return (
    <div className="container mx-auto px-4 py-6 md:py-8 max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <User className="w-7 h-7 text-emerald-500" />
            Profile & Preferences
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Manage your account, investment profile, and app settings
          </p>
        </div>
        
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-medium transition-colors"
        >
          {isSaved ? <CheckCircle className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          {isSaved ? 'Saved Successfully' : 'Save Changes'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Column: Profile Info & App Settings */}
        <div className="space-y-6">
          {/* Profile Card */}
          <div className="glass-card p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center">
            <div className="w-24 h-24 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 mx-auto mb-4 flex items-center justify-center border-4 border-white dark:border-slate-800 shadow-sm">
              <User className="w-10 h-10" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Portfolio Analyst</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">analyst@investiq.ai</p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium text-slate-600 dark:text-slate-300">
              <Shield className="w-3.5 h-3.5 text-emerald-500" /> Pro Member since 2024
            </div>
          </div>

          {/* App Settings */}
          <div className="glass-card p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <Settings className="w-4 h-4 text-emerald-500" /> App Settings
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium dark:text-white">Theme</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{theme === 'dark' ? 'Dark mode' : 'Light mode'}</div>
                </div>
                <button 
                  onClick={toggleTheme}
                  className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="glass-card p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <Bell className="w-4 h-4 text-emerald-500" /> Notifications
            </h3>
            
            <div className="space-y-3">
              {[
                { key: 'price', label: 'Price Alerts', desc: 'Major price movements' },
                { key: 'signals', label: 'Signal Changes', desc: 'When AI changes rating' },
                { key: 'news', label: 'News Alerts', desc: 'Important market news' },
                { key: 'risk', label: 'Risk Alerts', desc: 'Volatility warnings' },
                { key: 'portfolio', label: 'Portfolio Updates', desc: 'Weekly summaries' }
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium dark:text-white">{item.label}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</div>
                  </div>
                  <button 
                    onClick={() => toggleNotification(item.key as keyof typeof notifications)}
                    className={cn(
                      "w-10 h-5 rounded-full relative transition-colors",
                      notifications[item.key as keyof typeof notifications] 
                        ? "bg-emerald-500" 
                        : "bg-slate-300 dark:bg-slate-700"
                    )}
                  >
                    <span className={cn(
                      "absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform",
                      notifications[item.key as keyof typeof notifications] ? "translate-x-5" : "translate-x-0"
                    )}></span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Investment Profile */}
        <div className="md:col-span-2 space-y-6">
          <div className="glass-card p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-6">
              <Target className="w-5 h-5 text-emerald-500" /> Investment Profile
            </h3>

            {/* Risk Appetite */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-3">
                Risk Appetite
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'Conservative', desc: 'Capital preservation' },
                  { id: 'Moderate', desc: 'Balanced growth' },
                  { id: 'Aggressive', desc: 'Maximum returns' }
                ].map((item) => (
                  <div 
                    key={item.id}
                    onClick={() => setRisk(item.id)}
                    className={cn(
                      "cursor-pointer rounded-lg border p-3 transition-colors",
                      risk === item.id 
                        ? "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-500" 
                        : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                    )}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className={cn(
                        "w-4 h-4 rounded-full border flex items-center justify-center",
                        risk === item.id ? "border-emerald-500" : "border-slate-300 dark:border-slate-600"
                      )}>
                        {risk === item.id && <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>}
                      </div>
                      <span className={cn("text-sm font-medium", risk === item.id ? "text-emerald-700 dark:text-emerald-400" : "dark:text-white")}>
                        {item.id}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 pl-6">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Investment Horizon & Budget */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-3">
                  Investment Horizon
                </label>
                <div className="space-y-2">
                  {['Short-term (< 1 year)', 'Medium-term (1-3 years)', 'Long-term (3+ years)'].map((opt) => (
                    <label key={opt} className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="horizon" 
                        checked={horizon === opt}
                        onChange={() => setHorizon(opt)}
                        className="text-emerald-500 focus:ring-emerald-500/20"
                      />
                      <span className="text-sm text-slate-700 dark:text-slate-300">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-3">
                  Typical Investment Size
                </label>
                <select 
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 dark:text-white"
                >
                  <option>₹10,000</option>
                  <option>₹50,000</option>
                  <option>₹1,00,000</option>
                  <option>₹5,00,000</option>
                  <option>Custom</option>
                </select>
              </div>
            </div>

            {/* Preferred Sectors */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-3">
                Preferred Sectors
              </label>
              <div className="flex flex-wrap gap-2">
                {Object.keys(sectors).map((sector) => (
                  <button
                    key={sector}
                    onClick={() => toggleSector(sector)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-medium border transition-colors",
                      sectors[sector]
                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
                        : "bg-transparent text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                    )}
                  >
                    {sector}
                  </button>
                ))}
              </div>
            </div>

            {/* Preview Box */}
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4 border border-slate-200 dark:border-slate-700 flex gap-3">
              <Activity className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">Personalization Active</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {getPersonalizationPreview()}
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
