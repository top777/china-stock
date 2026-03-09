import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MarketView } from './components/MarketView';
import { SearchView } from './components/SearchView';
import { StockDetailView } from './components/StockDetailView';
import { BottomNav } from './components/BottomNav';
import { ViewType, Stock } from './types';

export default function App() {
  const [activeView, setActiveView] = useState<ViewType>('market');
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);

  const handleStockClick = (stock: Stock) => {
    setSelectedStock(stock);
    setActiveView('detail');
  };

  const renderView = () => {
    switch (activeView) {
      case 'market':
        return (
          <MarketView 
            onSearchClick={() => setActiveView('search')} 
            onStockClick={handleStockClick}
          />
        );
      case 'search':
        return (
          <SearchView 
            onBack={() => setActiveView('market')} 
            onStockClick={handleStockClick}
          />
        );
      case 'detail':
        return selectedStock ? (
          <StockDetailView 
            stock={selectedStock} 
            onBack={() => setActiveView('market')} 
          />
        ) : null;
      case 'watchlist':
        return (
          <div className="flex flex-col items-center justify-center min-h-screen text-slate-400">
            <p className="text-lg font-medium">自选列表为空</p>
            <button 
              onClick={() => setActiveView('market')}
              className="mt-4 px-6 py-2 bg-red-500 text-white rounded-full font-bold"
            >
              去发现股票
            </button>
          </div>
        );
      case 'news':
        return (
          <div className="flex flex-col items-center justify-center min-h-screen text-slate-400">
            <p className="text-lg font-medium">暂无最新资讯</p>
          </div>
        );
      case 'profile':
        return (
          <div className="flex flex-col items-center justify-center min-h-screen text-slate-400">
            <p className="text-lg font-medium">个人中心</p>
            <p className="text-sm">请登录以查看您的个人信息</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f5f5] font-sans selection:bg-red-500/20">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeView + (selectedStock?.id || '')}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {renderView()}
        </motion.div>
      </AnimatePresence>

      {activeView !== 'search' && activeView !== 'detail' && (
        <BottomNav activeView={activeView} onViewChange={setActiveView} />
      )}
    </div>
  );
}
