import { useState } from 'react';
import type { CultureItem, Category, Priority, ItemStatus } from '../types';
import { getCategoryDisplayName, getCategoryIcon } from '../types';

interface ItemFormProps {
  item?: CultureItem;
  onSubmit: (item: Omit<CultureItem, 'id' | 'dateAdded'>) => void;
  onCancel: () => void;
}

export const ItemForm = ({ item, onSubmit, onCancel }: ItemFormProps) => {
  const [title, setTitle] = useState(item?.title || '');
  const [category, setCategory] = useState<Category>(item?.category || 'movie');
  const [customCategory, setCustomCategory] = useState(item?.customCategory || '');
  const [notes, setNotes] = useState(item?.notes || '');
  const [status, setStatus] = useState<ItemStatus>(item?.status || 'want-to-try');
  const [priority, setPriority] = useState<Priority | ''>(item?.priority || '');

  const categories: Category[] = ['music-artist', 'music-album', 'podcast', 'movie', 'tv-show', 'book', 'custom'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('Please enter a title');
      return;
    }

    if (category === 'custom' && !customCategory.trim()) {
      alert('Please enter a custom category name');
      return;
    }

    const formData: Omit<CultureItem, 'id' | 'dateAdded'> = {
      title: title.trim(),
      category,
      customCategory: category === 'custom' ? customCategory.trim() : undefined,
      notes: notes.trim() || undefined,
      status,
      priority: priority || undefined,
      dateCompleted: item?.dateCompleted,
      lastNotified: item?.lastNotified,
    };

    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">
            {item ? 'Edit Item' : 'Add New Item'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Title */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                Title *
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., The Shawshank Redemption, Dark Side of the Moon, etc."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                Category *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors border ${
                      category === cat
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <span className="mr-1">{getCategoryIcon(cat)}</span>
                    {getCategoryDisplayName(cat)}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Category Name */}
            {category === 'custom' && (
              <div>
                <label htmlFor="customCategory" className="block text-sm font-medium text-gray-700 mb-1">
                  Custom Category Name *
                </label>
                <input
                  id="customCategory"
                  type="text"
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  placeholder="e.g., Art Exhibition, Concert, etc."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            )}

            {/* Status */}
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value as ItemStatus)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="want-to-try">Want to Try</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            {/* Priority */}
            <div>
              <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-1">
                Priority (Optional)
              </label>
              <select
                id="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority | '')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">None</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            {/* Notes */}
            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                Notes (Optional)
              </label>
              <textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add any additional notes, thoughts, or reminders..."
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
              >
                {item ? 'Save Changes' : 'Add Item'}
              </button>
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors font-medium border border-gray-300"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
