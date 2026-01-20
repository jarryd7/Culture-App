import type { AppState, CultureItem } from '../types';
import { DEFAULT_TIME_WINDOWS } from '../types';

const STORAGE_KEY = 'culture-reminder-app';

// Generate unique ID
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Get initial state with default values
const getInitialState = (): AppState => ({
  items: [],
  notificationSettings: {
    enabled: false,
    timeWindows: DEFAULT_TIME_WINDOWS.map(window => ({
      ...window,
      id: generateId(),
    })),
    notificationCooldownDays: 7,
  },
  permissionGranted: false,
});

// Load state from localStorage
export const loadState = (): AppState => {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY);
    if (serializedState === null) {
      return getInitialState();
    }
    const state = JSON.parse(serializedState) as AppState;

    // Ensure state has all required properties (for backward compatibility)
    return {
      ...getInitialState(),
      ...state,
      notificationSettings: {
        ...getInitialState().notificationSettings,
        ...state.notificationSettings,
      },
    };
  } catch (err) {
    console.error('Error loading state from localStorage:', err);
    return getInitialState();
  }
};

// Save state to localStorage
export const saveState = (state: AppState): void => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serializedState);
  } catch (err) {
    console.error('Error saving state to localStorage:', err);
  }
};

// Export state to JSON file
export const exportState = (state: AppState): void => {
  try {
    const dataStr = JSON.stringify(state, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `culture-reminder-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (err) {
    console.error('Error exporting state:', err);
  }
};

// Import state from JSON file
export const importState = (file: File): Promise<AppState> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const state = JSON.parse(content) as AppState;
        resolve(state);
      } catch (err) {
        reject(new Error('Invalid file format'));
      }
    };
    reader.onerror = () => reject(new Error('Error reading file'));
    reader.readAsText(file);
  });
};

// Helper functions for items
export const addItem = (state: AppState, item: Omit<CultureItem, 'id' | 'dateAdded'>): AppState => {
  const newItem: CultureItem = {
    ...item,
    id: generateId(),
    dateAdded: new Date().toISOString(),
  };

  return {
    ...state,
    items: [...state.items, newItem],
  };
};

export const updateItem = (state: AppState, id: string, updates: Partial<CultureItem>): AppState => {
  return {
    ...state,
    items: state.items.map(item =>
      item.id === id ? { ...item, ...updates } : item
    ),
  };
};

export const deleteItem = (state: AppState, id: string): AppState => {
  return {
    ...state,
    items: state.items.filter(item => item.id !== id),
  };
};

export const getActiveItems = (items: CultureItem[]): CultureItem[] => {
  return items.filter(item => item.status !== 'completed');
};

export const getCompletedItems = (items: CultureItem[]): CultureItem[] => {
  return items.filter(item => item.status === 'completed');
};
