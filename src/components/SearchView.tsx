import React, { useState, useEffect } from 'react';
import { Search, X, PlusCircle, Trash2, Loader2 } from 'lucide-react';
import { searchStocks } from '../services/stockService';
import { Stock } from '../types';
import { cn } from '../lib/utils';
import { mockStocks } from '../mockData';

interface SearchViewProps {
  onBack: () => void;
  onStockClick: (stock: Stock) => void;
}

export const SearchView: React.FC<SearchViewProps> = ({ onBack, onStockClick }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{ name: string; code: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState(['贵州茅台', '比亚迪', '腾讯', '长安汽车']);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.trim()) {
        setLoading(true);
        const data = await searchStocks(query);
        setResults(data);
        setLoading(false);
      } else {
        setResults([]);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f5f5]">
      <header className="sticky top-0 z-50 bg-[#f8f5f5]/80 backdrop-blur-md border-b border-red-500/10">
        <div className="flex items-center p-4 gap-4">
          <div className="flex-1">
            <div className="flex items-center h-10 w-full bg-red-500/5 rounded-lg px-3 border border-transparent focus-within:border-red-500/30 transition-all">
              <Search className="w-4 h-4 text-slate-400 mr-2" />
              <input 
                autoFocus
                className="bg-transparent border-none focus:ring-0 w-full text-sm font-medium placeholder:text-slate-400" 
                placeholder="搜索代码/名称/拼音" 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && (
                <X 
                  className="w-4 h-4 text-slate-400 cursor-pointer" 
                  onClick={() => setQuery('')}
                />
              )}
            </div>
          </div>
          <button className="text-red-500 font-semibold text-sm" onClick={onBack}>取消</button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4">
        {query ? (
          <section>
            <div className="flex items-center justify-between mb-2 px-1">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">搜索结果</h3>
              {loading && <Loader2 className="w-3 h-3 animate-spin text-red-500" />}
            </div>
            <div className="space-y-1">
              {results.length > 0 ? results.map(stock => (
                <div 
                  key={stock.code} 
                  className="flex items-center justify-between p-3 bg-white rounded-xl border border-red-500/5 active:bg-slate-50"
                  onClick={() => onStockClick({ id: stock.code, name: stock.name, code: stock.code } as Stock)}
                >
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-900">{stock.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium px-1.5 py-0.5 bg-red-500/10 text-red-500 rounded">
                        {stock.code.startsWith('6') ? 'SH' : 'SZ'}
                      </span>
                      <span className="text-xs text-slate-500">{stock.code}</span>
                    </div>
                  </div>
                  <PlusCircle className="w-5 h-5 text-slate-300" />
                </div>
              )) : !loading && (
                <div className="text-center py-10 text-slate-400">未找到相关结果</div>
              )}
            </div>
          </section>
        ) : (
          <>
            <section className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-slate-900">搜索历史</h3>
                <Trash2 
                  className="w-4 h-4 text-slate-400 cursor-pointer" 
                  onClick={() => setHistory([])}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {history.map(item => (
                  <span 
                    key={item} 
                    className="px-3 py-1.5 bg-slate-100 rounded-full text-xs font-medium text-slate-600 cursor-pointer active:bg-slate-200"
                    onClick={() => setQuery(item)}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-sm font-bold text-slate-900 mb-3">热门搜索</h3>
              <div className="grid grid-cols-2 gap-3">
                {mockStocks.slice(0, 4).map((stock, idx) => (
                  <div 
                    key={stock.id} 
                    className="flex items-center gap-3 p-2 cursor-pointer active:bg-slate-100 rounded-lg"
                    onClick={() => onStockClick(stock)}
                  >
                    <span className={cn(
                      "font-bold italic w-4",
                      idx === 0 ? "text-red-500" : "text-slate-300"
                    )}>{idx + 1}</span>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{stock.name}</span>
                      <span className="text-[10px] text-slate-400">{stock.code}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
};
