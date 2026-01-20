import type { AppState, CultureItem } from '../types';
import { addItem, updateItem, deleteItem } from '../utils/storage';

export const useItems = (
  state: AppState,
  setState: React.Dispatch<React.SetStateAction<AppState>>
) => {
  const createItem = (item: Omit<CultureItem, 'id' | 'dateAdded'>) => {
    setState(prevState => addItem(prevState, item));
  };

  const editItem = (id: string, updates: Partial<CultureItem>) => {
    setState(prevState => updateItem(prevState, id, updates));
  };

  const removeItem = (id: string) => {
    setState(prevState => deleteItem(prevState, id));
  };

  const markAsCompleted = (id: string) => {
    setState(prevState =>
      updateItem(prevState, id, {
        status: 'completed',
        dateCompleted: new Date().toISOString(),
      })
    );
  };

  const markAsInProgress = (id: string) => {
    setState(prevState =>
      updateItem(prevState, id, {
        status: 'in-progress',
      })
    );
  };

  const updateLastNotified = (id: string) => {
    setState(prevState =>
      updateItem(prevState, id, {
        lastNotified: new Date().toISOString(),
      })
    );
  };

  return {
    items: state.items,
    createItem,
    editItem,
    removeItem,
    markAsCompleted,
    markAsInProgress,
    updateLastNotified,
  };
};
