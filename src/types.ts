export interface Stock {
  id: string;
  name: string;
  code: string;
  price: number;
  change: number;
  changePercent: number;
  high: number;
  low: number;
  volume: string;
  turnover: string;
  pe: number;
  marketCap: string;
  dividendYield: string;
  circulatingCap: string;
  history: { time: string; price: number }[];
}

export interface IndexData {
  name: string;
  value: number;
  change: number;
  changePercent: number;
  sparkline: number[];
}

export type ViewType = 'market' | 'watchlist' | 'news' | 'profile' | 'search' | 'detail';
