import React from 'react';
import { Search, Bell } from 'lucide-react';
import { mockIndices, mockStocks } from '../mockData';
import { Stock } from '../types';
import { cn } from '../lib/utils';

interface MarketViewProps {
  onSearchClick: () => void;
  onStockClick: (stock: Stock) => void;
}

export const MarketView: React.FC<MarketViewProps> = ({ onSearchClick, onStockClick }) => {
  return (
    <div className="flex flex-col min-h-screen bg-[#f8f5f5] pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#f8f5f5]/80 backdrop-blur-md border-b border-red-500/10 px-4 py-3">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex-1" onClick={onSearchClick}>
            <div className="flex items-center h-10 w-full bg-red-500/5 rounded-lg px-3 gap-2 border border-red-500/10">
              <Search className="w-4 h-4 text-red-500/60" />
              <span className="text-sm text-slate-400">搜索股票名称 / 代码</span>
            </div>
          </div>
          <button className="p-2 text-red-500">
            <Bell className="w-6 h-6" />
          </button>
        </div>
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="font-medium text-slate-600 uppercase tracking-wider">交易中</span>
          </div>
          <div className="text-slate-500">09:30 - 15:00 (CST)</div>
        </div>
      </header>

      {/* Indices */}
      <section className="px-4 py-6 overflow-x-auto">
        <div className="flex gap-4 min-w-max">
          {mockIndices.map((index) => (
            <div key={index.name} className="w-48 bg-white p-4 rounded-xl border border-red-500/5 shadow-sm">
              <p className="text-sm font-medium text-slate-600">{index.name}</p>
              <p className="text-xl font-bold mt-1">{index.value.toLocaleString()}</p>
              <div className={cn(
                "flex items-center gap-1 mt-0.5",
                index.change >= 0 ? "text-red-500" : "text-green-500"
              )}>
                <span className="text-sm font-semibold">
                  {index.change >= 0 ? '+' : ''}{index.changePercent}%
                </span>
              </div>
              <div className="mt-3 h-10 w-full">
                <svg className="w-full h-full" viewBox="0 0 100 30">
                  <path
                    d={`M0,${30 - index.sparkline[0] / 100} ${index.sparkline.map((v, i) => `L${(i / (index.sparkline.length - 1)) * 100},${30 - (v - Math.min(...index.sparkline)) * 2}`).join(' ')}`}
                    fill="none"
                    stroke={index.change >= 0 ? "#ff382e" : "#00a854"}
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="px-4 py-2 grid grid-cols-4 gap-4 mb-6">
        {[
          { icon: '📈', label: '涨幅榜' },
          { icon: '📉', label: '跌幅榜' },
          { icon: '🗺️', label: '热力图' },
          { icon: '📅', label: '日历' },
        ].map((action) => (
          <div key={action.label} className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-xl">
              {action.icon}
            </div>
            <span className="text-xs font-medium text-slate-600 text-center">{action.label}</span>
          </div>
        ))}
      </section>

      {/* Top Gainers */}
      <main className="flex-1 bg-white rounded-t-[2rem] shadow-2xl border-t border-red-500/5 px-4 pt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">领涨股票</h2>
          <button className="text-sm font-medium text-red-500 flex items-center">
            更多 <span className="ml-1">›</span>
          </button>
        </div>
        
        <div className="space-y-1">
          <div className="grid grid-cols-12 px-2 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
            <div className="col-span-6">名称 / 代码</div>
            <div className="col-span-3 text-right">最新价</div>
            <div className="col-span-3 text-right">涨跌幅</div>
          </div>

          {mockStocks.map((stock) => (
            <div 
              key={stock.id} 
              className="grid grid-cols-12 items-center px-2 py-4 border-b border-slate-50 active:bg-slate-50 transition-colors cursor-pointer"
              onClick={() => onStockClick(stock)}
            >
              <div className="col-span-6">
                <p className="font-bold text-slate-900">{stock.name}</p>
                <p className="text-xs text-slate-500">{stock.code}</p>
              </div>
              <div className="col-span-3 text-right">
                <p className="font-bold">{stock.price.toLocaleString()}</p>
              </div>
              <div className="col-span-3 text-right">
                <span className={cn(
                  "inline-block px-2 py-1 rounded font-bold text-sm",
                  stock.changePercent >= 0 ? "bg-red-500/10 text-red-500" : "bg-green-500/10 text-green-500"
                )}>
                  {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
