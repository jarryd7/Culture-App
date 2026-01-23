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

  const getPriorityStyles = (priority?: string) => {
    switch (priority) {
      case 'high':
        return {
          badge: 'bg-gradient-to-r from-red-500 to-orange-500 text-white',
          border: 'border-l-4 border-red-400',
        };
      case 'medium':
        return {
          badge: 'bg-gradient-to-r from-yellow-400 to-amber-500 text-white',
          border: 'border-l-4 border-yellow-400',
        };
      case 'low':
        return {
          badge: 'bg-gradient-to-r from-blue-400 to-cyan-500 text-white',
          border: 'border-l-4 border-blue-400',
        };
      default:
        return {
          badge: '',
          border: 'border-l-4 border-gray-300',
        };
    }
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-gradient-to-br from-green-50 to-emerald-50';
      case 'in-progress':
        return 'bg-gradient-to-br from-blue-50 to-indigo-50';
      default:
        return 'bg-white';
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

  const priorityStyles = getPriorityStyles(item.priority);

  return (
    <div className={`relative rounded-xl p-5 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${getStatusStyles(item.status)} ${priorityStyles.border}`}>
      {/* Priority Badge */}
      {item.priority && (
        <div className="absolute -top-2 -right-2">
          <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-lg uppercase ${priorityStyles.badge}`}>
            {item.priority}
          </span>
        </div>
      )}

      {/* Status Badge */}
      {item.status === 'in-progress' && (
        <div className="absolute top-3 right-3">
          <span className="px-2 py-1 bg-blue-500 text-white rounded-md text-xs font-semibold flex items-center gap-1">
            <span>⏳</span> In Progress
          </span>
        </div>
      )}
      {item.status === 'completed' && (
        <div className="absolute top-3 right-3">
          <span className="px-2 py-1 bg-green-500 text-white rounded-md text-xs font-semibold flex items-center gap-1">
            <span>✓</span> Done
          </span>
        </div>
      )}

      {/* Main Content */}
      <div className="flex items-start gap-3 mb-3">
        <span className="text-5xl flex-shrink-0">{categoryIcon}</span>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-xl text-gray-900 mb-1 break-words">{item.title}</h3>
          <p className="text-sm font-medium text-purple-600">{categoryName}</p>
        </div>
      </div>

      {/* Notes */}
      {item.notes && (
        <div className="mb-4 mt-3">
          <p className="text-sm text-gray-700 italic bg-gray-50/50 p-3 rounded-lg border border-gray-200">
            "{item.notes}"
          </p>
        </div>
      )}

      {/* Dates */}
      <div className="flex items-center gap-3 text-xs text-gray-500 mb-4 flex-wrap">
        <span className="flex items-center gap-1">
          <span>📅</span>
          <span>Added {formatDate(item.dateAdded)}</span>
        </span>
        {item.dateCompleted && (
          <span className="flex items-center gap-1">
            <span>✅</span>
            <span>Completed {formatDate(item.dateCompleted)}</span>
          </span>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 flex-wrap">
        {item.status !== 'completed' && (
          <>
            <button
              onClick={() => onToggleStatus(item.id, 'completed')}
              className="flex-1 min-w-[100px] px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg text-sm font-semibold hover:from-green-600 hover:to-emerald-700 transition-all shadow-md hover:shadow-lg"
            >
              <span className="flex items-center justify-center gap-1">
                <span>✓</span>
                <span>Complete</span>
              </span>
            </button>
            {item.status !== 'in-progress' && (
              <button
                onClick={() => onToggleStatus(item.id, 'in-progress')}
                className="flex-1 min-w-[100px] px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg text-sm font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg"
              >
                <span className="flex items-center justify-center gap-1">
                  <span>▶</span>
                  <span>Start</span>
                </span>
              </button>
            )}
          </>
        )}
        {item.status === 'completed' && (
          <button
            onClick={() => onToggleStatus(item.id, 'want-to-try')}
            className="flex-1 min-w-[100px] px-4 py-2 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-lg text-sm font-semibold hover:from-gray-600 hover:to-gray-700 transition-all shadow-md hover:shadow-lg"
          >
            <span className="flex items-center justify-center gap-1">
              <span>↩️</span>
              <span>Restore</span>
            </span>
          </button>
        )}
        <button
          onClick={() => onEdit(item)}
          className="px-4 py-2 bg-white text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-all border-2 border-gray-300 hover:border-purple-400 shadow-sm"
        >
          <span className="flex items-center gap-1">
            <span>✎</span>
            <span>Edit</span>
          </span>
        </button>
        <button
          onClick={() => {
            if (confirm(`Are you sure you want to delete "${item.title}"?`)) {
              onDelete(item.id);
            }
          }}
          className="px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-semibold hover:bg-red-100 transition-all border-2 border-red-200 hover:border-red-400 shadow-sm"
        >
          <span className="flex items-center gap-1">
            <span>🗑</span>
            <span>Delete</span>
          </span>
        </button>
      </div>
    </div>
  );
};
