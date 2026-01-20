import { useState } from 'react';
import type { CultureItem, Category } from '../types';
import { ItemCard } from './ItemCard';
import { getCategoryDisplayName } from '../types';

interface ItemListProps {
  items: CultureItem[];
  onEdit: (item: CultureItem) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string, newStatus: string) => void;
  showCompleted?: boolean;
}

export const ItemList = ({ items, onEdit, onDelete, onToggleStatus, showCompleted = false }: ItemListProps) => {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter items
  const filteredItems = items.filter(item => {
    // Filter by completion status
    const statusMatch = showCompleted ? item.status === 'completed' : item.status !== 'completed';

    // Filter by category
    const categoryMatch = selectedCategory === 'all' || item.category === selectedCategory;

    // Filter by search query
    const searchMatch = searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.notes?.toLowerCase().includes(searchQuery.toLowerCase());

    return statusMatch && categoryMatch && searchMatch;
  });

  // Sort by priority and date
  const sortedItems = [...filteredItems].sort((a, b) => {
    // Priority order: high > medium > low/none
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    const aPriority = priorityOrder[a.priority as keyof typeof priorityOrder] || 0;
    const bPriority = priorityOrder[b.priority as keyof typeof priorityOrder] || 0;

    if (aPriority !== bPriority) {
      return bPriority - aPriority;
    }

    // If same priority, sort by date (newest first for active, oldest first for completed)
    if (showCompleted && a.dateCompleted && b.dateCompleted) {
      return new Date(b.dateCompleted).getTime() - new Date(a.dateCompleted).getTime();
    }
    return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
  });

  // Get unique categories from items
  const categories: Category[] = ['music-artist', 'music-album', 'podcast', 'movie', 'tv-show', 'book'];

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="mb-3">
          <input
            type="text"
            placeholder="Search items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1 rounded-full text-sm transition-colors ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All ({items.filter(i => showCompleted ? i.status === 'completed' : i.status !== 'completed').length})
          </button>
          {categories.map(category => {
            const count = items.filter(
              i => i.category === category && (showCompleted ? i.status === 'completed' : i.status !== 'completed')
            ).length;
            if (count === 0) return null;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {getCategoryDisplayName(category)} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Items list */}
      {sortedItems.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-gray-500 text-lg">
            {showCompleted
              ? 'No completed items yet. Mark items as complete to see them here!'
              : 'No items yet. Add your first culture item to get started!'}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {sortedItems.map(item => (
            <ItemCard
              key={item.id}
              item={item}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggleStatus={onToggleStatus}
            />
          ))}
        </div>
      )}

      {/* Results count */}
      {sortedItems.length > 0 && (
        <div className="text-sm text-gray-500 text-center">
          Showing {sortedItems.length} of {filteredItems.length} items
        </div>
      )}
    </div>
  );
};
