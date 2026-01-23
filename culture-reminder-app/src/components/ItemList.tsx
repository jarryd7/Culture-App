import { useState } from 'react';
import type { CultureItem, Category } from '../types';
import { ItemCard } from './ItemCard';
import { getCategoryDisplayName, getCategoryIcon } from '../types';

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
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
        <div className="mb-4">
          <div className="relative">
            <input
              type="text"
              placeholder="🔍 Search by title or notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pl-10 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-700 placeholder-gray-400"
            />
            <span className="absolute left-3 top-3.5 text-xl">🔍</span>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md scale-105'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span>📑</span>
              <span>All</span>
              <span className={`ml-1 px-1.5 py-0.5 rounded text-xs ${
                selectedCategory === 'all' ? 'bg-white/30' : 'bg-gray-200'
              }`}>
                {items.filter(i => showCompleted ? i.status === 'completed' : i.status !== 'completed').length}
              </span>
            </span>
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
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <span>{getCategoryIcon(category)}</span>
                  <span>{getCategoryDisplayName(category)}</span>
                  <span className={`ml-1 px-1.5 py-0.5 rounded text-xs ${
                    selectedCategory === category ? 'bg-white/30' : 'bg-gray-200'
                  }`}>
                    {count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Items list */}
      {sortedItems.length === 0 ? (
        <div className="text-center py-20 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl border-2 border-dashed border-purple-200">
          <div className="mb-6">
            <span className="text-7xl">
              {showCompleted ? '🎉' : '📚 🎬 🎵 🎙️'}
            </span>
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            {showCompleted ? 'No Completed Items Yet' : 'Your Collection Awaits!'}
          </h3>
          <p className="text-gray-600 text-lg mb-6 max-w-md mx-auto">
            {showCompleted
              ? 'Mark items as complete to track everything you\'ve watched, listened to, and read!'
              : 'Start building your list of movies, books, music, and more to discover'}
          </p>
          {!showCompleted && (
            <div className="flex gap-3 justify-center flex-wrap text-sm text-gray-500">
              <span className="flex items-center gap-1">🎬 Movies</span>
              <span>•</span>
              <span className="flex items-center gap-1">📚 Books</span>
              <span>•</span>
              <span className="flex items-center gap-1">🎵 Music</span>
              <span>•</span>
              <span className="flex items-center gap-1">🎙️ Podcasts</span>
              <span>•</span>
              <span className="flex items-center gap-1">📺 TV Shows</span>
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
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
        <div className="text-sm text-gray-500 text-center py-3 bg-gray-50 rounded-lg">
          <span className="font-semibold">Showing {sortedItems.length}</span>
          {filteredItems.length !== items.filter(i => showCompleted ? i.status === 'completed' : i.status !== 'completed').length && (
            <span> of {filteredItems.length} filtered</span>
          )}
          <span> items</span>
        </div>
      )}
    </div>
  );
};
