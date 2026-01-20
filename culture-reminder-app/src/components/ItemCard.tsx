import type { CultureItem } from '../types';
import { getCategoryDisplayName, getCategoryIcon } from '../types';

interface ItemCardProps {
  item: CultureItem;
  onEdit: (item: CultureItem) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string, currentStatus: string) => void;
}

export const ItemCard = ({ item, onEdit, onDelete, onToggleStatus }: ItemCardProps) => {
  const categoryName = getCategoryDisplayName(item.category, item.customCategory);
  const categoryIcon = getCategoryIcon(item.category);

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 border-green-200';
      case 'in-progress':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-white border-gray-200';
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className={`border rounded-lg p-4 ${getStatusColor(item.status)} shadow-sm hover:shadow-md transition-shadow`}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2 flex-1">
          <span className="text-2xl">{categoryIcon}</span>
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-gray-900">{item.title}</h3>
            <p className="text-sm text-gray-600">{categoryName}</p>
          </div>
        </div>
        {item.priority && (
          <span className={`px-2 py-1 rounded text-xs font-medium border ${getPriorityColor(item.priority)}`}>
            {item.priority}
          </span>
        )}
      </div>

      {item.notes && (
        <p className="text-sm text-gray-700 mb-3 mt-2">{item.notes}</p>
      )}

      <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
        <span>Added: {formatDate(item.dateAdded)}</span>
        {item.dateCompleted && <span>Completed: {formatDate(item.dateCompleted)}</span>}
      </div>

      <div className="flex gap-2 flex-wrap">
        {item.status !== 'completed' && (
          <>
            <button
              onClick={() => onToggleStatus(item.id, 'completed')}
              className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors"
            >
              Mark Complete
            </button>
            {item.status !== 'in-progress' && (
              <button
                onClick={() => onToggleStatus(item.id, 'in-progress')}
                className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
              >
                Start
              </button>
            )}
          </>
        )}
        {item.status === 'completed' && (
          <button
            onClick={() => onToggleStatus(item.id, 'want-to-try')}
            className="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700 transition-colors"
          >
            Restore
          </button>
        )}
        <button
          onClick={() => onEdit(item)}
          className="px-3 py-1 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200 transition-colors border border-gray-300"
        >
          Edit
        </button>
        <button
          onClick={() => {
            if (confirm(`Are you sure you want to delete "${item.title}"?`)) {
              onDelete(item.id);
            }
          }}
          className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm hover:bg-red-200 transition-colors border border-red-300"
        >
          Delete
        </button>
      </div>
    </div>
  );
};
