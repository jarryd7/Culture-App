import { useState, useEffect } from 'react';
import type { AppState } from '../types';
import { loadState, saveState } from '../utils/storage';

export const useLocalStorage = () => {
  const [state, setState] = useState<AppState>(loadState);

  // Save to localStorage whenever state changes
  useEffect(() => {
    saveState(state);
  }, [state]);

  return [state, setState] as const;
};
