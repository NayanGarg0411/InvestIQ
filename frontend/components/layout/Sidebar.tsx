'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  TrendingUp, 
  LayoutDashboard, 
  BarChart3, 
  Brain, 
  LineChart, 
  Briefcase, 
  Newspaper, 
  MessageSquare, 
  Star, 
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/' },
  { icon: BarChart3, label: 'Markets', href: '/markets' },
  { icon: Brain, label: 'AI Signals', href: '/signals' },
  { icon: LineChart, label: 'Stocks', href: '/stocks' },
  { icon: Briefcase, label: 'Portfolio', href: '/portfolio' },
  { icon: Newspaper, label: 'News & Events', href: '/news' },
  { icon: MessageSquare, label: 'AI Assistant', href: '/assistant' },
  { icon: Star, label: 'Watchlist', href: '/watchlist' },
  { icon: Settings, label: 'Admin', href: '/admin' },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={cn(
      "hidden md:flex flex-col h-screen sticky top-0 transition-all duration-300 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950",
      collapsed ? "w-20" : "w-64"
    )}>
      <div className="flex items-center justify-between h-16 px-4 border-b border-slate-200 dark:border-slate-800">
        <Link href="/" className="flex items-center gap-2 overflow-hidden">
          <TrendingUp className="h-8 w-8 text-emerald-500 shrink-0" />
          {!collapsed && <span className="font-bold text-xl text-slate-900 dark:text-white whitespace-nowrap">InvestIQ</span>}
        </Link>
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {collapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group",
                isActive 
                  ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-500" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100",
                collapsed && "justify-center px-0"
              )}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className={cn("h-5 w-5 shrink-0", isActive ? "text-emerald-500" : "")} />
              {!collapsed && (
                <span className="font-medium truncate">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
