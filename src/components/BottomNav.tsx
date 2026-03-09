import React from 'react';
import { LayoutDashboard, Star, Newspaper, User } from 'lucide-react';
import { ViewType } from '../types';
import { cn } from '../lib/utils';

interface BottomNavProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeView, onViewChange }) => {
  const items: { id: ViewType; icon: React.ReactNode; label: string }[] = [
    { id: 'market', icon: <LayoutDashboard className="w-6 h-6" />, label: '行情' },
    { id: 'watchlist', icon: <Star className="w-6 h-6" />, label: '自选' },
    { id: 'news', icon: <Newspaper className="w-6 h-6" />, label: '资讯' },
    { id: 'profile', icon: <User className="w-6 h-6" />, label: '我的' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-red-500/10 pb-6 pt-2 flex items-center justify-around z-50">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onViewChange(item.id)}
          className={cn(
            "flex flex-col items-center gap-1 transition-all",
            activeView === item.id ? "text-red-500" : "text-slate-400 hover:text-red-500"
          )}
        >
          {item.icon}
          <span className={cn(
            "text-[10px]",
            activeView === item.id ? "font-bold" : "font-medium"
          )}>
            {item.label}
          </span>
        </button>
      ))}
    </nav>
  );
};
