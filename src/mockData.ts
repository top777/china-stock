import { Stock, IndexData } from './types';

export const mockIndices: IndexData[] = [
  {
    name: '上证指数',
    value: 3052.12,
    change: 13.73,
    changePercent: 0.45,
    sparkline: [3040, 3045, 3042, 3050, 3048, 3055, 3052]
  },
  {
    name: '深证成指',
    value: 10234.56,
    change: 121.60,
    changePercent: 1.20,
    sparkline: [10100, 10150, 10120, 10200, 10180, 10250, 10234]
  },
  {
    name: '创业板指',
    value: 2105.88,
    change: -3.15,
    changePercent: -0.15,
    sparkline: [2110, 2108, 2112, 2105, 2107, 2102, 2105]
  }
];

export const mockStocks: Stock[] = [
  {
    id: '1',
    name: '贵州茅台',
    code: '600519.SH',
    price: 1720.50,
    change: 156.10,
    changePercent: 9.98,
    high: 1720.50,
    low: 1665.00,
    volume: '2.45M',
    turnover: '4.12B',
    pe: 28.45,
    marketCap: '2.11T',
    dividendYield: '1.92%',
    circulatingCap: '2.11T',
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, price: 1650 + Math.random() * 100 }))
  },
  {
    id: '2',
    name: '比亚迪',
    code: '002594.SZ',
    price: 245.80,
    change: 16.98,
    changePercent: 7.42,
    high: 248.00,
    low: 230.00,
    volume: '15.2M',
    turnover: '3.7B',
    pe: 18.2,
    marketCap: '715B',
    dividendYield: '0.5%',
    circulatingCap: '420B',
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, price: 230 + Math.random() * 20 }))
  },
  {
    id: '3',
    name: '宁德时代',
    code: '300750.SZ',
    price: 198.30,
    change: 9.65,
    changePercent: 5.12,
    high: 200.00,
    low: 188.00,
    volume: '22.1M',
    turnover: '4.4B',
    pe: 15.8,
    marketCap: '872B',
    dividendYield: '0.8%',
    circulatingCap: '650B',
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, price: 190 + Math.random() * 10 }))
  },
  {
    id: '4',
    name: '中国平安',
    code: '601318.SH',
    price: 42.15,
    change: 1.96,
    changePercent: 4.88,
    high: 43.00,
    low: 40.50,
    volume: '45.8M',
    turnover: '1.9B',
    pe: 8.5,
    marketCap: '768B',
    dividendYield: '5.2%',
    circulatingCap: '768B',
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, price: 40 + Math.random() * 3 }))
  },
  {
    id: '5',
    name: '腾讯控股',
    code: '00700.HK',
    price: 382.40,
    change: 12.00,
    changePercent: 3.25,
    high: 385.00,
    low: 370.00,
    volume: '12.4M',
    turnover: '4.7B',
    pe: 22.4,
    marketCap: '3.6T',
    dividendYield: '0.9%',
    circulatingCap: '3.6T',
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, price: 370 + Math.random() * 20 }))
  },
  {
    id: '6',
    name: '长安汽车',
    code: '000625.SZ',
    price: 15.24,
    change: 0.45,
    changePercent: 3.04,
    high: 15.50,
    low: 14.80,
    volume: '85.2M',
    turnover: '1.3B',
    pe: 12.5,
    marketCap: '151B',
    dividendYield: '2.1%',
    circulatingCap: '120B',
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, price: 14.5 + Math.random() * 1 }))
  }
];
