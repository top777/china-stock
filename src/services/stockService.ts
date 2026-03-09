import axios from 'axios';
import { Stock } from '../types';

export async function fetchStockData(code: string): Promise<Partial<Stock>> {
  try {
    const response = await axios.get(`/api/stock/${code.split('.')[0]}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching stock from API:', error);
    throw error;
  }
}

export async function searchStocks(query: string): Promise<{ name: string; code: string }[]> {
  try {
    const response = await axios.get(`/api/search?q=${query}`);
    return response.data;
  } catch (error) {
    console.error('Error searching stocks:', error);
    return [];
  }
}
