import React, { useState, useEffect } from 'react';
import { ArrowLeft, Search, Share2, Star, TrendingUp, TrendingDown, Maximize2, Activity, Loader2 } from 'lucide-react';
import { Stock } from '../types';
import { cn } from '../lib/utils';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { fetchStockData } from '../services/stockService';

interface StockDetailViewProps {
  stock: Stock;
  onBack: () => void;
}

export const StockDetailView: React.FC<StockDetailViewProps> = ({ stock: initialStock, onBack }) => {
  const [stock, setStock] = useState<Stock>(initialStock);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const realData = await fetchStockData(initialStock.code);
        setStock(prev => ({ ...prev, ...realData }));
      } catch (err) {
        console.error('Failed to load real-time data');
      } finally {
        setLoading(false);
      }
    };
    loadData();
    const interval = setInterval(loadData, 10000); // Refresh every 10s
    return () => clearInterval(interval);
  }, [initialStock.code]);
  return (
    <div className="flex flex-col min-h-screen bg-[#f8f5f5] pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#f8f5f5]/80 backdrop-blur-md border-b border-red-500/10">
        <div className="flex items-center justify-between p-4 max-w-5xl mx-auto w-full">
          <div className="flex items-center gap-3">
            <button 
              className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-red-500/10 transition-colors"
              onClick={onBack}
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-lg font-bold leading-tight">{stock.name}</h1>
              <p className="text-xs font-medium text-slate-500">
                {stock.code} • <span className="text-green-500">交易中</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-red-500/10 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-red-500/10 transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto w-full">
        {/* Price Section */}
        <section className="p-4 md:px-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold tracking-tight text-red-500">{stock.price.toLocaleString()}</span>
              <div className="flex items-center font-semibold text-red-500">
                {stock.changePercent >= 0 ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                <span>{stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}</span>
                <span className="ml-2">({stock.changePercent >= 0 ? '+' : ''}{stock.changePercent}%)</span>
              </div>
            </div>
            <p className="text-sm text-slate-500">截至 10月24日 15:00:00 CST</p>
          </div>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar text-sm py-1">
            <div className="flex flex-col">
              <span className="text-slate-400">最高</span>
              <span className="font-medium text-red-500">{stock.high.toLocaleString()}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-slate-400">最低</span>
              <span className="font-medium text-green-500">{stock.low.toLocaleString()}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-slate-400">成交量</span>
              <span className="font-medium">{stock.volume}</span>
            </div>
          </div>
        </section>

        {/* Chart Controls */}
        <section className="px-4 py-2 border-y border-red-500/5 bg-red-500/5">
          <div className="flex items-center justify-between overflow-x-auto hide-scrollbar gap-4">
            <div className="flex bg-slate-200 p-1 rounded-lg">
              {['分时', '1分', '5分', '15分', '日K', '周K'].map((t, i) => (
                <button 
                  key={t}
                  className={cn(
                    "px-3 py-1 text-xs font-medium rounded transition-all",
                    i === 0 ? "bg-white shadow-sm font-bold" : "text-slate-500"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-1 px-2 py-1 text-xs font-medium border border-slate-300 rounded">
                <Activity className="w-3 h-3" /> 指标
              </button>
              <button className="flex items-center justify-center w-8 h-8 border border-slate-300 rounded">
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Chart Area */}
        <section className="p-4 min-h-[320px] relative">
          <div className="absolute top-6 left-6 flex flex-col gap-1 z-10">
            <div className="flex gap-3 text-[10px] font-mono uppercase tracking-wider">
              <span className="text-blue-500">MA5: 1672.4</span>
              <span className="text-yellow-500">MA10: 1665.1</span>
              <span className="text-purple-500">MA20: 1658.8</span>
            </div>
          </div>
          
          <div className="w-full aspect-video bg-white rounded-xl overflow-hidden p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stock.history}>
                <XAxis dataKey="time" hide />
                <YAxis domain={['auto', 'auto']} hide />
                <Tooltip />
                <Bar dataKey="price">
                  {stock.history.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={index > 0 && entry.price >= stock.history[index-1].price ? '#00a854' : '#ff382e'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Technical Data Grid */}
        <section className="px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-8 border-t border-red-500/10">
          {[
            { label: '今开', value: stock.price - 5 },
            { label: '昨收', value: stock.price - 10 },
            { label: '成交量', value: stock.volume },
            { label: '成交额', value: stock.turnover },
            { label: '市盈率 (TTM)', value: stock.pe },
            { label: '总市值', value: stock.marketCap },
            { label: '股息率', value: stock.dividendYield },
            { label: '流通市值', value: stock.circulatingCap },
          ].map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="text-xs text-slate-500 uppercase font-semibold">{item.label}</span>
              <span className="text-base font-medium">{item.value.toLocaleString()}</span>
            </div>
          ))}
        </section>

        {/* Tabs Section */}
        <section className="mt-4">
          <div className="flex border-b border-red-500/10 px-4 gap-6 overflow-x-auto hide-scrollbar">
            {['盘口', '新闻', '财务', '分析'].map((tab, i) => (
              <button 
                key={tab}
                className={cn(
                  "py-3 text-sm transition-all",
                  i === 0 ? "font-bold text-red-500 border-b-2 border-red-500" : "font-medium text-slate-500"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
          
          {/* Order Book Content */}
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Sell Side */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase mb-2">
                <span>卖盘</span>
                <span>价格</span>
                <span>数量</span>
              </div>
              {[5, 4, 3, 2, 1].map((n) => (
                <div key={`offer-${n}`} className="flex items-center justify-between text-xs py-1 relative">
                  <div className="absolute right-0 top-0 bottom-0 bg-red-500/5" style={{ width: `${Math.random() * 80}%` }}></div>
                  <span className="text-slate-400 relative z-10">卖 {n}</span>
                  <span className="text-red-500 font-medium relative z-10">{(stock.price + n * 0.5).toFixed(2)}</span>
                  <span className="relative z-10">{Math.floor(Math.random() * 500)}</span>
                </div>
              ))}
            </div>
            {/* Buy Side */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase mb-2">
                <span>买盘</span>
                <span>价格</span>
                <span>数量</span>
              </div>
              {[1, 2, 3, 4, 5].map((n) => (
                <div key={`bid-${n}`} className="flex items-center justify-between text-xs py-1 relative">
                  <div className="absolute right-0 top-0 bottom-0 bg-green-500/5" style={{ width: `${Math.random() * 80}%` }}></div>
                  <span className="text-slate-400 relative z-10">买 {n}</span>
                  <span className="text-green-500 font-medium relative z-10">{(stock.price - n * 0.5).toFixed(2)}</span>
                  <span className="relative z-10">{Math.floor(Math.random() * 500)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* News Teaser */}
        <section className="px-4 py-4">
          <h3 className="text-sm font-bold mb-4 uppercase tracking-wider text-slate-400">最新动态</h3>
          <div className="space-y-4">
            <div className="flex gap-4 items-start pb-4 border-b border-red-500/5">
              <div className="flex-1">
                <h4 className="text-sm font-semibold mb-1">{stock.name} 发布季度财报，净利润增长 15%</h4>
                <p className="text-xs text-slate-500">路透社 • 2小时前</p>
              </div>
              <div className="w-20 h-16 bg-slate-200 rounded-lg overflow-hidden shrink-0">
                <img src="https://picsum.photos/seed/finance/200/150" alt="News" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="flex gap-4 items-start pb-4 border-b border-red-500/5">
              <div className="flex-1">
                <h4 className="text-sm font-semibold mb-1">内需回暖预期增强，白酒板块领涨市场</h4>
                <p className="text-xs text-slate-500">财新网 • 5小时前</p>
              </div>
              <div className="w-20 h-16 bg-slate-200 rounded-lg overflow-hidden shrink-0">
                <img src="https://picsum.photos/seed/market/200/150" alt="News" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Action Bar */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-red-500/10 p-4 z-50 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <button className="flex-1 h-12 flex items-center justify-center gap-2 border border-red-500/20 bg-red-500/5 rounded-xl font-bold text-red-500 hover:bg-red-500/10 transition-all">
            <Star className="w-5 h-5" />
            加入自选
          </button>
          <button className="flex-[2] h-12 bg-red-500 text-white rounded-xl font-bold shadow-lg shadow-red-500/30 hover:brightness-110 active:scale-95 transition-all">
            立即交易
          </button>
        </div>
      </footer>
    </div>
  );
};
