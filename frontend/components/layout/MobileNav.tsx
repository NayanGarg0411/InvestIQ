'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, BarChart3, Brain, Briefcase, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/' },
  { icon: BarChart3, label: 'Markets', href: '/markets' },
  { icon: Brain, label: 'Signals', href: '/signals' },
  { icon: Briefcase, label: 'Portfolio', href: '/portfolio' },
  { icon: Menu, label: 'More', href: '/more' },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 z-40 flex items-center justify-around px-2 pb-safe">
      {navItems.map((item) => {
        const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors",
              isActive 
                ? "text-emerald-500" 
                : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-100"
            )}
          >
            <item.icon className={cn("h-5 w-5", isActive ? "fill-emerald-500/20" : "")} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
