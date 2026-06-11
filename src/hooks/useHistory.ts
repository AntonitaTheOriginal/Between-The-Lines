import { useState, useEffect } from 'react';
import type { HistoryEntry } from '../types';

const STORAGE_KEY = 'btl_history';
const MAX_HISTORY = 20;

export function useHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  const addEntry = (entry: HistoryEntry) => {
    setHistory(prev => {
      const updated = [entry, ...prev.filter(e => e.id !== entry.id)].slice(0, MAX_HISTORY);
      return updated;
    });
  };

  const clearHistory = () => setHistory([]);

  return { history, addEntry, clearHistory };
}
