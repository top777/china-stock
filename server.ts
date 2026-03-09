import express from 'express';
import { createServer as createViteServer } from 'vite';
import axios from 'axios';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API Routes
  app.get('/api/stock/:code', async (req, res) => {
    const { code } = req.params;
    try {
      // Using a public API (e.g., Tencent Finance)
      // Format: http://qt.gtimg.cn/q=s_sh600519
      // We need to determine if it's sh or sz
      let prefix = '';
      if (code.startsWith('6')) prefix = 'sh';
      else if (code.startsWith('0') || code.startsWith('3')) prefix = 'sz';
      else if (code.length === 5) prefix = 'hk'; // Simple HK check

      const url = `http://qt.gtimg.cn/q=${prefix}${code}`;
      const response = await axios.get(url, { responseType: 'arraybuffer' });
      
      // Decode GBK (Tencent uses GBK)
      const decoder = new TextDecoder('gbk');
      const dataStr = decoder.decode(response.data);
      
      if (dataStr.includes('v_pv_none')) {
        return res.status(404).json({ error: 'Stock not found' });
      }

      // Parse Tencent data format: v_sh600519="1~贵州茅台~600519~1720.50~..."
      const parts = dataStr.split('~');
      if (parts.length < 5) return res.status(500).json({ error: 'Invalid data format' });

      const stockData = {
        name: parts[1],
        code: parts[2],
        price: parseFloat(parts[3]),
        change: parseFloat(parts[31]),
        changePercent: parseFloat(parts[32]),
        high: parseFloat(parts[33]),
        low: parseFloat(parts[34]),
        volume: parts[36], // in lots
        turnover: parts[37], // in 10k
      };

      res.json(stockData);
    } catch (error) {
      console.error('Error fetching stock:', error);
      res.status(500).json({ error: 'Failed to fetch stock data' });
    }
  });

  // Search API (Simple mock search for demo, or real search if available)
  app.get('/api/search', async (req, res) => {
    const { q } = req.query;
    // In a real app, you'd use a search API from a provider
    // For now, we'll return a few popular ones if query matches
    const popular = [
      { name: '贵州茅台', code: '600519' },
      { name: '比亚迪', code: '002594' },
      { name: '宁德时代', code: '300750' },
      { name: '长安汽车', code: '000625' },
      { name: '腾讯控股', code: '00700' },
    ];
    const results = popular.filter(s => s.name.includes(q as string) || s.code.includes(q as string));
    res.json(results);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
